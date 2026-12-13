import { describe, it, expect, vi, afterEach } from 'vitest';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import type { ToolCallContext } from 'cortico/core/types.ts';
import { FIELDWORK } from '../src/fieldwork.ts';
import { TAROT_DECK } from '../src/deck.ts';
import { CARD_MEANINGS } from '../src/meanings.ts';
import { LESSONS } from '../src/lessons.ts';
import { STUDY_FILE, StudyStore } from '../src/study-store.ts';
import {
  changeStudy,
  emptyStudy,
  dueItems,
  nextStudy,
  validStudy,
  type StudyInfo,
  hintOf,
  narrationText,
  topicOf,
} from '../src/study.ts';
import { TUTOR } from '../src/tutor.ts';
import { DailyTarotWorld } from '../src/world.ts';
import { DAILY_TAROT_DEFAULTS } from '../src/config.ts';
import { SPREAD_LAYOUTS, SPREAD_IDS, SPREADS, describePosition } from '../src/spread-catalog.ts';
import { recommendSpread } from '../src/spread-recommendation.ts';
import { FakeHost } from './helpers/fake-host.ts';
import { TarotOverlay } from '../src/overlay.ts';
const scratch: string[] = [];
function temp() {
  const dir = mkdtempSync(join(tmpdir(), 'tarot-education-'));
  scratch.push(dir);
  return dir;
}
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  for (const dir of scratch.splice(0)) rmSync(dir, { recursive: true, force: true });
});
const date = '2026-12-31';
describe('learning path', () => {
  it('covers all cards with distinct questions and two different readings of one upright position', () => {
    expect(new Set(Object.values(FIELDWORK).map((l) => l.look)).size).toBe(78);
    for (const c of TAROT_DECK) {
      const f = FIELDWORK[c.id];
      expect(f.resource).not.toEqual(f.obstacle);
      expect(f.look.endsWith('？')).toBe(true);
      expect(CARD_MEANINGS[c.id].symbolism.length).toBeGreaterThan(1);
    }
  });
  it('has two checks with different cards, a distinct answer and guidance for each lesson', () => {
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(16);
    for (const l of LESSONS) {
      expect(SPREADS[l.spread]).toBeTruthy();
      expect(l.checks[0].card).not.toBe(l.checks[1].card);
      for (const c of l.checks) {
        expect(new Set(c.options).size).toBe(3);
        expect(FIELDWORK[c.card]).toBeTruthy();
        expect(c.because.length).toBeGreaterThan(12);
      }
    }
  });
  it('anchors the opening, hint and transfer exercise to the active picture, never to private text', () => {
    const cues = new Set<string>();
    for (const l of LESSONS) {
      expect(l.transfer).not.toBe(l.practice);
      for (const step of [0, 1] as const) {
        const topic = { key: l.id, step, text: '私密文字', answer: '私密回答' };
        const check = l.checks[step];
        expect(topicOf(topic).question).toContain(check.opening);
        expect(narrationText(topic, 'question')).toContain(check.opening);
        expect(narrationText(topic, 'hint')).toBe(check.hint);
        expect(hintOf(topic)).not.toContain(check.options[0]);
        expect(hintOf(topic)).not.toContain('私密');
        cues.add(check.hint);
      }
    }
    expect(cues.size).toBe(32);
    expect(LESSONS[0].transfer).toContain('杯子');
    for (const card of TAROT_DECK) {
      for (const mode of ['observe', 'resource', 'obstacle', 'reverse'] as const) {
        const topic = { key: card.id, mode };
        expect(narrationText(topic, 'hint')).toContain(CARD_MEANINGS[card.id].symbolism[0]);
      }
    }
  });
  it('schedules errors before new topics, resumes at the next picture and keeps early repeats from advancing the interval', () => {
    const make = (step: 0 | 1, answer = 0) => ({ kind: 'answer' as const, key: 'see', step, answer });
    let s = emptyStudy();
    const view = (d = date) => ({ ...s, date: d, local: true });
    expect(nextStudy(view())).toBe('see');
    expect(() => changeStudy(s, make(1), date)).toThrow();
    s = changeStudy(s, make(0, 1), date);
    expect(dueItems(view())).toEqual(['see']);
    expect(s.records.see.passed).toBe(0);
    s = changeStudy(s, make(0), date);
    expect(s.records.see.next).toBe(1);
    s = changeStudy(s, make(1), date);
    expect(s.records.see.due).toBe('2027-01-01');
    expect(nextStudy(view())).toBe('attention');
    s = changeStudy(s, make(0), date);
    expect(s.records.see.due).toBe('2027-01-01');
    s = changeStudy(s, make(1), '2027-01-01');
    expect(s.records.see.due).toBe('2027-01-04');
    s = changeStudy(s, make(0, 2), '2027-01-04');
    expect(s.records.see.retry).toBe(true);
    expect(s.records.see.stage).toBe(0);
    s = changeStudy(s, make(0), '2027-01-04');
    expect(s.records.see.due).toBe('2027-01-05');
    expect(validStudy(s)).toBe(true);
  });
  it('tracks open reflection separately from graded items, protects files and rejects stale tabs and invalid keys', () => {
    const dir = temp(),
      store = new StudyStore(dir);
    expect(store.read(date).revision).toBe(0);
    const add = { revision: 0, action: { kind: 'reflect', key: 'cups-05', again: true } };
    const first = store.read(date, add);
    expect(dueItems(first)).toEqual(['cups-05']);
    expect(() => store.read(date, add)).toThrow();
    expect(() =>
      store.read(date, { revision: 1, action: { kind: 'reflect', key: 'see', again: true } }),
    ).toThrow();
    expect(() =>
      store.read(date, { revision: 1, action: { kind: 'note', key: '__proto__', text: 'abc' } }),
    ).toThrow();
    const p = join(dir, STUDY_FILE);
    if (process.platform !== 'win32') expect(statSync(p).mode & 0o077).toBe(0);
    expect(new StudyStore(dir).read(date)).toEqual(first);
    writeFileSync(p, '{"schema":1,"records":0}');
    expect(() => store.read(date, add)).toThrow();
    expect(readFileSync(p, 'utf8')).toBe('{"schema":1,"records":0}');
  });
  it('keeps dated notes, deletes one version, never clears without explicit action', () => {
    const store = new StudyStore();
    const note = (revision: number, text: string) =>
      store.read(date, { revision, action: { kind: 'note', key: 'major-00', text } });
    note(0, '第一次');
    const second = note(1, '我改变了主意');
    expect(second.notes).toHaveLength(2);
    const without = store.read(date, { revision: 2, action: { kind: 'remove', id: 1 } });
    expect(without.notes[0].text).toBe('我改变了主意');
    expect(() => store.read(date, { revision: 3, action: { kind: 'clear' } })).toThrow();
    expect(
      store.read(date, { revision: 3, action: { kind: 'clear', confirm: '删除全部学习记录' } }).notes,
    ).toEqual([]);
  });
  it('integrates each spread with layouts, positional guidance, and focused recommendations', () => {
    expect(SPREAD_IDS.length).toBe(16);
    for (const id of SPREAD_IDS) {
      const positions = SPREADS[id].positions;
      expect(SPREAD_LAYOUTS[id]).toHaveLength(positions.length);
      expect(new Set(SPREAD_LAYOUTS[id].map((p) => p.join())).size).toBe(positions.length);
      for (const p of positions) expect(describePosition(id, p.index).length).toBeGreaterThan(3);
    }
    for (const id of ['lens', 'boundary', 'creative', 'week_review', 'mirror'] as const)
      expect(recommendSpread(SPREADS[id].nameZh)?.spread).toBe(id);
  });
});
describe('learning inside Coo', () => {
  it('requires preview, never attaches by default, scopes the reply and isolates notes from regular readings', async () => {
    const dataDir = temp();
    const world = new DailyTarotWorld({
      dataDir,
      timezone: 'Asia/Shanghai',
      cfg: { ...DAILY_TAROT_DEFAULTS },
    });
    const host = new FakeHost();
    await world.start(host);
    const invoke = (method: string, ...args: unknown[]) => world.webUi().invoke!('tarot-table', method, args);
    const reply = world.tools().find((t) => t.name === 'tarot_tutor_reply')!;
    const send = (round: string, line: string) => reply.handler({ round, line }, {} as ToolCallContext);
    try {
      const note = '这句绝不应被自动带上';
      await invoke('study', { revision: 0, action: { kind: 'note', key: 'see', text: note } });
      expect(host.events).toHaveLength(0);
      await expect(invoke('coach', { topic: { key: 'see' } })).rejects.toThrow();
      const req = { confirmed: true, topic: { key: 'see', step: 0 }, answer: note };
      const { round } = (await invoke('coach', req)) as { round: string };
      expect(host.events[0].type).toBe(TUTOR);
      expect(JSON.stringify(host.events)).not.toContain(note);
      expect(host.events[0].text).toContain(FIELDWORK['major-00'].look);
      expect(host.events[0].text).not.toContain(LESSONS[0].checks[0].options[0]);
      expect(host.pushOpts[0]?.trigger).toBe('flush');
      await expect(invoke('coach', req)).rejects.toThrow();
      expect(await send('invalid', 'test')).toHaveProperty('failed', true);
      await send(round, '如果跟着他的视线走，你会先看到哪里？');
      expect(await invoke('coached', round)).toMatchObject({
        state: 'replied',
        line: '如果跟着他的视线走，你会先看到哪里？',
      });
      expect(await send(round, '不能改答案')).toHaveProperty('failed', true);
      const next = (await invoke('coach', { ...req, attach: true, answer: '本次同意发送' })) as {
        round: string;
      };
      expect(host.events[1].text).toContain('本次同意发送');
      expect(JSON.stringify(host.events)).not.toContain(note);
      expect(await invoke('coached', round)).toEqual({ state: 'ended' });
      world.onEventsSettled([host.events[1]], 'discarded');
      expect(await invoke('coached', next.round)).toEqual({ state: 'ended' });
      expect(existsSync(join(dataDir, 'daily-tarot-state.json'))).toBe(false);
      expect(((await invoke('study')) as StudyInfo).notes[0].text).toBe(note);
      expect(JSON.stringify(world.envPromptVars())).not.toContain(note);
    } finally {
      await world.stop();
    }
  });
  it('opens study without drawing and observes reset hour on different calendar days', async () => {
    const dataDir = temp();
    const world = new DailyTarotWorld({
      dataDir,
      timezone: 'Asia/Shanghai',
      cfg: { ...DAILY_TAROT_DEFAULTS, dailyResetHour: 4 },
    });
    const open = vi
      .spyOn(TarotOverlay.prototype, 'open')
      .mockResolvedValue({ mode: 'overlay', url: 'http://127.0.0.1/' });
    const host = new FakeHost();
    await world.start(host);
    try {
      await world
        .tools()
        .find((t) => t.name === 'tarot_open_table')!
        .handler({ study: true, spread: 'daily' }, {} as ToolCallContext);
      expect(open).toHaveBeenCalledWith('daily', undefined, true);
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2026-12-31T19:59:59Z'));
      const info = () => world.webUi().invoke!('tarot-table', 'study', []) as Promise<StudyInfo>;
      expect((await info()).date).toBe('2026-12-31');
      vi.setSystemTime(new Date('2026-12-31T20:00:00Z'));
      expect((await info()).date).toBe('2027-01-01');
      expect(existsSync(join(dataDir, 'daily-tarot-state.json'))).toBe(false);
    } finally {
      await world.stop();
    }
  });
});
it('retains the original while planning and updating a seven-day reflection across the year', () => {
  const store = new StudyStore(temp());
  store.read(date, {
    revision: 0,
    action: { kind: 'note', key: 'cups-05', mode: 'resource', text: '两只杯子仍然立着' },
  });
  const plan = store.read(date, { revision: 1, action: { kind: 'plan', id: 1, on: true } });
  expect(plan.notes[0].revisit?.due).toBe('2027-01-07');
  const action = { kind: 'revisit', view: 'revise', id: 1, text: '我还看见一座桥。' };
  const updated = store.read('2027-01-07', { revision: 2, action });
  expect(updated.notes[0].text).toBe('两只杯子仍然立着');
  expect(updated.notes[0].revisit?.result?.text).toBe(action.text);
  expect(() => store.read('2027-01-07', { revision: 3, action })).toThrow();
  expect(validStudy(store.read('2027-01-07'))).toBe(true);
});
it('opens the course on the local phrase only and deduplicates the chat tool follow-up', async () => {
  const world = new DailyTarotWorld({ cfg: { ...DAILY_TAROT_DEFAULTS }, timezone: 'Asia/Shanghai' });
  const open = vi
    .spyOn(TarotOverlay.prototype, 'open')
    .mockResolvedValue({ url: 'http://127.0.0.1/', mode: 'overlay' });
  const host = new FakeHost();
  let cursor = 0,
    message = '今天不学塔罗';
  host.store.latestCursor = () => cursor;
  host.store.range = () => [
    {
      cursor,
      type: 'desktop-pet.message',
      source: 'desktop-pet',
      origin: 'external',
      ts: new Date().toISOString(),
      text: message,
      senderKey: 'desktop-pet.chat',
      meta: { via: 'chat', text: message },
    },
  ];
  await world.start(host);
  const tick = () =>
    world.onRunPhase({ state: 'delivering', running: [], enteredAt: new Date().toISOString() });
  try {
    cursor++;
    tick();
    await Promise.resolve();
    expect(open).not.toHaveBeenCalled();
    cursor++;
    message = '学塔罗';
    tick();
    tick();
    await vi.waitFor(() => expect(host.events).toHaveLength(1));
    expect(open).toHaveBeenCalledWith('daily', undefined, true);
    await world
      .tools()
      .find((t) => t.name === 'tarot_open_table')!
      .handler({ spread: 'daily', study: true }, {} as ToolCallContext);
    expect(open).toHaveBeenCalledTimes(1);
    expect(host.events[0].text).toContain('学塔罗');
  } finally {
    await world.stop();
  }
});
it('constructs local narration from vetted prompts and rejects invalid card pairs', async () => {
  const { narrationText } = await import('../src/study.ts');
  const topic = { key: 'major-00', second: 'cups-05', answer: '我的札记', question: '提供给读题器的文字' };
  const text = narrationText(topic, 'question');
  expect(text).toContain('愚者');
  expect(text).toContain('圣杯五');
  expect(text).not.toContain(topic.answer);
  expect(text).not.toContain(topic.question);
  expect(() => narrationText({ key: 'major-00', second: 'major-00' }, 'question')).toThrow();
  expect(() => narrationText({ key: 'major-00', second: 'unknown' }, 'question')).toThrow();
  const save = changeStudy(
    emptyStudy(),
    { kind: 'note', key: 'major-00', second: 'cups-05', text: '从这里开始' },
    date,
  );
  expect(validStudy(save)).toBe(true);
  expect(save.notes[0].second).toBe('cups-05');
});
