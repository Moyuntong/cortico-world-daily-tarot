import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { EventEnvelope, ToolCallContext } from 'cortico/core/types.ts';
import { dryMountWorld, fakeWorldContext } from 'cortico/extensions/dry-mount.ts';
import { DAILY_TAROT } from '../src/definition.ts';
import { MAJOR_ARCANA, MINOR_ARCANA, TAROT_DECK } from '../src/deck.ts';
import { CARD_MEANINGS } from '../src/meanings.ts';
import { FakeHost } from './helpers/fake-host.ts';
import { SPREADS, SPREAD_LAYOUTS, SPREAD_IDS } from '../src/spread-catalog.ts';
import { TarotOverlay } from "../src/overlay.ts";


let scratchDir: string;
beforeEach(() => {
  scratchDir = mkdtempSync(join(tmpdir(), 'daily-tarot-world-'));
});
afterEach(() => {
  rmSync(scratchDir, { recursive: true, force: true });
});

describe('Daily Tarot World', () => {
  it('干装载不报失败: 装载器会接受它', async () => {
    const report = await dryMountWorld(DAILY_TAROT, { scratchDir });
    expect(report.failures).toEqual([]);
  });

  it('牌库包含完整 78 张韦特塔罗且 ID 唯一', () => {
    expect(MAJOR_ARCANA).toHaveLength(22);
    expect(MINOR_ARCANA).toHaveLength(56);
    expect(TAROT_DECK).toHaveLength(78);
    const ids = new Set(TAROT_DECK.map((c) => c.id));
    expect(ids.size).toBe(78);
  });

  it('start/stop 正常执行且启动时不主动推送事件', async () => {
    const world = DAILY_TAROT.create(fakeWorldContext(DAILY_TAROT, { scratchDir }));
    const host = new FakeHost();
    await world.start(host);
    expect(host.events).toEqual([]);
    await world.stop();
  });

  it('tarot_today 当天锁定第一张牌并在重启后保持一致', async () => {
    const ctx = fakeWorldContext(DAILY_TAROT, { scratchDir });
    const world1 = DAILY_TAROT.create(ctx);
    const todayTool1 = world1.tools().find((t) => t.name === 'tarot_today')!;
    const drawTool1 = world1.tools().find((t) => t.name === 'tarot_draw')!;
    const call = {} as ToolCallContext;

    const firstResult = await todayTool1.handler({}, call);
    expect(typeof firstResult).toBe('string');
    expect(firstResult).toContain('[今日已锁定]');
    expect(firstResult).toContain('[今日指引]');
    expect(existsSync(join(ctx.dataDir!, 'daily-tarot-state.json'))).toBe(true);

    // 同一天再次调用 tarot_today 返回同一张
    const secondResult = await todayTool1.handler({}, call);
    expect(secondResult).toContain('返回今日锁定的同一张牌');

    // 同一天调用 tarot_draw({ spread: 'daily' }) 也返回同一张
    const viaDraw = await drawTool1.handler({ spread: 'daily' }, call);
    expect(viaDraw).toContain('返回今日锁定的同一张牌');

    // 重新构造实例（模拟重启）依然读取同一张锁定牌
    const world2 = DAILY_TAROT.create(ctx);
    const todayTool2 = world2.tools().find((t) => t.name === 'tarot_today')!;
    const afterRestart = await todayTool2.handler({}, call);
    expect(afterRestart).toContain('返回今日锁定的同一张牌');
    const vars = await world2.envPromptVars();
    expect(vars?.['daily-tarot.today']).toContain('今日已锁定：');
  });

  it('tarot_draw timeline 抽取 3 张不重复的过去/现在/未来牌', async () => {
    const ctx = fakeWorldContext(DAILY_TAROT, { scratchDir });
    ctx.persist({ allowReversed: false });
    const world = DAILY_TAROT.create(ctx);
    const drawTool = world.tools().find((t) => t.name === 'tarot_draw')!;
    const call = {} as ToolCallContext;

    const result = (await drawTool.handler(
      { spread: 'timeline', question: '最近的工作项目走向' },
      call,
    )) as string;

    expect(result).toContain('时间流牌阵');
    expect(result).toContain('问题: 最近的工作项目走向');
    expect(result).toContain('- [过去]');
    expect(result).toContain('- [现在]');
    expect(result).toContain('- [未来]');
    // allowReversed: false 时不应出现逆位
    expect(result).not.toContain('逆位');
  });

  it('不支持的牌阵返回失败回执', async () => {
    const ctx = fakeWorldContext(DAILY_TAROT, { scratchDir });
    const world = DAILY_TAROT.create(ctx);
    const drawTool = world.tools().find((t) => t.name === 'tarot_draw')!;
    const result = await drawTool.handler({ spread: 'unknown' }, {} as ToolCallContext);
    expect(result).toEqual({
      text: '不支持的牌阵 "unknown"，可用牌阵：daily、timeline、choice、mind_body_spirit、relationship、career、situation_action、resources_action、lens、mirror、boundary、week_review、creative、horseshoe、celtic_cross、year_ahead。',
      failed: true,
    });
  });

  it('全部 78 张牌都有完整意象与正逆位释义，且 tarot_card_info 支持按 ID/中英文名查询', async () => {
    for (const card of TAROT_DECK) {
      const m = CARD_MEANINGS[card.id];
      expect(m, `missing meaning for ${card.id}`).toBeDefined();
      expect(m.imagery.length).toBeGreaterThan(0);
      expect(m.upright.length).toBeGreaterThan(0);
      expect(m.reversed.length).toBeGreaterThan(0);
    }

    const ctx = fakeWorldContext(DAILY_TAROT, { scratchDir });
    const world = DAILY_TAROT.create(ctx);
    const infoTool = world.tools().find((t) => t.name === 'tarot_card_info')!;
    const call = {} as ToolCallContext;

    const byId = (await infoTool.handler({ card: 'major-00' }, call)) as string;
    expect(byId).toContain('愚者 (The Fool)');
    expect(byId).toContain('牌面意象:');
    expect(byId).toContain('正位');
    expect(byId).toContain('逆位');

    const byZh = (await infoTool.handler({ card: '圣杯五' }, call)) as string;
    expect(byZh).toContain('圣杯五 (Five of Cups)');

    const byEn = (await infoTool.handler({ card: 'ace of wands' }, call)) as string;
    expect(byEn).toContain('权杖王牌 (Ace of Wands)');

    const missing = await infoTool.handler({ card: '不存在的牌' }, call);
    expect(missing).toMatchObject({ failed: true });
  });
});

it('兼容旧版每日锁定，并按 World 时区的刷新小时切换日期', async () => {
  const ctx = fakeWorldContext(DAILY_TAROT, { scratchDir });
  const date = '2026-11-28';
  const card = { position: { index: 0, labelZh: '今日指引' }, nameZh: '愚者', orientation: 'upright', keywords: [] };
  writeFileSync(join(ctx.dataDir!, 'daily-tarot-state.json'), JSON.stringify({ daily: { date, card } }));
  ctx.persist({ dailyResetHour: 4 });
  const world = DAILY_TAROT.create({ ...ctx, timezone: 'Asia/Shanghai' });
  const today = world.tools().find((tool) => tool.name === 'tarot_today')!;
  const history = world.tools().find((tool) => tool.name === 'tarot_history')!;
  const call = {} as ToolCallContext;
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date('2026-11-28T19:59:59Z'));
    expect(await today.handler({}, call)).toContain('同一张牌');
    vi.setSystemTime(new Date('2026-11-28T20:00:00Z'));
    expect(await today.handler({}, call)).toContain('日期: 2026-11-29');
    expect(await history.handler({ date }, call)).toContain('愚者');
    expect(await history.handler({ limit: 1 }, call)).toContain('日期: 2026-11-29');
  } finally {
    vi.useRealTimers();
  }
});

it('牌桌按所选牌位翻牌，保存一次，并并发发送一次解牌事件', async () => {
  const ctx = fakeWorldContext(DAILY_TAROT, { scratchDir });
  const world = DAILY_TAROT.create(ctx);
  ctx.persist({ deckScope: 'major-only', reversedRate: 1 });
  const host = new FakeHost();
  await world.start(host);
  const invoke = world.webUi!().invoke!;
  const panel = 'tarot-table';
  const { token, size } = await invoke(panel, 'shuffle', ['choice']) as { token: string; size: number };
  expect(size).toBe(22);
  await expect(invoke(panel, 'publish', [token])).rejects.toThrow();
  const ids = new Set<string>();
  for (const index of [7, 4, 12, 2]) {
    const result = await invoke(panel, 'reveal', [token, index]) as {
      card: { cardId: string; orientation: string };
      complete: boolean;
    };
    expect(result.card.cardId).toMatch(/^major-/);
    expect(result.card.orientation).toBe('reversed');
    expect(result.complete).toBe(index === 2);
    expect(await invoke(panel, 'reveal', [token, index])).toEqual(result);
    ids.add(result.card.cardId);
  }
  expect(ids.size).toBe(4);
  await Promise.all([invoke(panel, 'publish', [token]), invoke(panel, 'publish', [token])]);
  expect(host.events).toHaveLength(1);
  expect(host.events[0]).toMatchObject({ type: 'daily-tarot.reading-completed' });
  expect(host.pushOpts[0]).toEqual({ trigger: 'flush' });
  expect(host.events[0].text).toContain('对方视角只谈可观察的互动');
  expect(host.events[0].text.match(/逆位参考：/g)).toHaveLength(4);
  for (const id of ids) {
    expect(host.events[0].text).toContain(CARD_MEANINGS[id].imagery);
    expect(host.events[0].text).toContain(CARD_MEANINGS[id].reversed);
  }
  const restarted = DAILY_TAROT.create(ctx);
  const history = await restarted.webUi!().invoke!(panel, 'history', []) as { readings: unknown[] };
  expect(history.readings).toHaveLength(1);
});

it('lists every spread and exposes structured card reference data', async () => {
  const world = DAILY_TAROT.create(fakeWorldContext(DAILY_TAROT, { scratchDir }));
  const tools = world.tools();
  const call = {} as ToolCallContext;
  const list = await tools.find((tool) => tool.name === 'tarot_list_spreads')!.handler({}, call);
  expect(list).toContain('关系洞察（relationship，4 张）');
  expect(list).toContain('对方视角：从提问者角度观察');
  for (const card of TAROT_DECK) {
    expect(CARD_MEANINGS[card.id]).toMatchObject({
      element: expect.any(String),
      numerology: expect.any(String),
      symbolism: expect.arrayContaining([expect.any(String)]),
    });
  }
  const image = await world.webUi!().invoke!('tarot-table', 'card-image', ['major-00']);
  expect(image).toMatchObject({ $binary: { mime: 'image/jpeg', base64: expect.stringMatching(/^\/9j\//) } });
});

it('opens a named table from fresh local typed chat even when the model skips the tool', async () => {
  const world = DAILY_TAROT.create(fakeWorldContext(DAILY_TAROT, { scratchDir }));
  const host = new FakeHost();
  let cursor = 10;
  let message = '打开二选一塔罗箱庭，我自己选牌';
  host.store.latestCursor = () => cursor;
  host.store.range = () => [{
    cursor, type: 'desktop-pet.message', source: 'desktop-pet', origin: 'external',
    ts: new Date().toISOString(), text: message, senderKey: 'desktop-pet.chat',
    meta: { via: 'chat', text: message },
  }];
  const open = vi.spyOn(TarotOverlay.prototype, 'open').mockResolvedValue({ url: 'http://127.0.0.1/', mode: 'overlay' });
  try {
    await world.start(host);
    world.onRunPhase?.({ state: 'delivering', running: [], enteredAt: new Date().toISOString() });
    await Promise.resolve();
    expect(open).not.toHaveBeenCalled();
    cursor++;
    message = '不要打开二选一塔罗箱庭';
    world.onRunPhase?.({ state: 'delivering', running: [], enteredAt: new Date().toISOString() });
    await Promise.resolve();
    expect(open).not.toHaveBeenCalled();
    cursor++;
    message = '打开二选一塔罗箱庭，我自己选牌';
    world.onRunPhase?.({ state: 'delivering', running: [], enteredAt: new Date().toISOString() });
    world.onRunPhase?.({ state: 'delivering', running: [], enteredAt: new Date().toISOString() });
    await vi.waitFor(() => expect(host.events).toHaveLength(1));
    expect(open).toHaveBeenCalledWith('choice', undefined);
    expect(host.events[0].type).toBe('daily-tarot.table-opened');
    const tool = world.tools().find((entry) => entry.name === 'tarot_open_table')!;
    await tool.handler({ spread: 'choice' }, {} as ToolCallContext);
    expect(open).toHaveBeenCalledTimes(1);
    for (const [index, phrase] of ['塔罗占卜', '每日占卜', '今日塔罗！'].entries()) {
      cursor++;
      message = phrase;
      world.onRunPhase?.({ state: 'delivering', running: [], enteredAt: new Date().toISOString() });
      await vi.waitFor(() => expect(host.events).toHaveLength(index + 2));
      expect(open).toHaveBeenLastCalledWith('daily', undefined);
    }
  } finally {
    open.mockRestore();
    await world.stop();
  }
});

it('shows the spoken text verbatim only for the turn that receives the completed reading', async () => {
  const world = DAILY_TAROT.create(fakeWorldContext(DAILY_TAROT, { scratchDir }));
  const host = new FakeHost();
  const records: EventEnvelope[] = [];
  host.store.latestCursor = () => records.at(-1)?.cursor ?? 1;
  host.store.range = (query) => records.filter((event) =>
    event.cursor >= (query.fromCursor ?? 0) && event.cursor <= (query.toCursor ?? Infinity)
    && (!query.source || query.source === event.source));
  const speech = (cursor: number, ...parts: string[]): EventEnvelope => ({
    cursor, source: 'desktop-pet', origin: 'external', ts: new Date().toISOString(),
    type: 'desktop-pet.self', text: 'do not use envelope text',
    meta: { kind: 'say', beats: parts.map((text) => ({ text })) },
  });
  try {
    await world.start(host);
    const call = (method: string, args: unknown[]) => world.webUi!().invoke!('tarot-table', method, args);
    const { token } = await call('shuffle', ['timeline']) as { token: string };
    for (const index of [0, 1, 2]) await call('reveal', [token, index]);
    const published = await call('publish', [token]) as { archive: { id: string; date: string; spread: string } };
    expect(published.archive).toEqual({ id: expect.any(String), date: expect.any(String), spread: 'timeline' });
    records.push(speech(2, '开场前的其他聊天'));
    expect(await call('transcript', [token])).toEqual({ state: 'waiting', lines: [] });
    world.onEventsSettled?.(host.events, 'delivered');
    records.push(speech(3, '过去：', '先看第一张。'), speech(4, '现在有两个选择。\n慢慢来。'));
    expect(await call('transcript', [token])).toEqual({
      state: 'reading', lines: ['过去：先看第一张。', '现在有两个选择。\n慢慢来。'],
    });
    records.push({ ...speech(5, '新的提问'), type: 'desktop-pet.message' }, speech(6, '下一轮聊天的答复'));
    world.onTurnEnded?.();
    expect(await call('transcript', [token])).toEqual({
      state: 'finished', lines: ['过去：先看第一张。', '现在有两个选择。\n慢慢来。'],
    });
    const reopened = DAILY_TAROT.create(fakeWorldContext(DAILY_TAROT, { scratchDir }));
    const entries = await reopened.webUi!().invoke!('tarot-table', 'history', []);
    expect(entries).toMatchObject({ readings: [{ ...published.archive, transcript: ['过去：先看第一张。', '现在有两个选择。\n慢慢来。'] }] });
    const history = reopened.tools().find((tool) => tool.name === 'tarot_history')!;
    const reply = await history.handler({ days: 5 }, {} as ToolCallContext);
    expect(reply).toContain('当时的解牌原文');
    expect(reply).toContain('过去：先看第一张。');
    expect(reply).not.toContain('下一轮聊天的答复');
  } finally {
    await world.stop();
  }
});

it('deals the full configured deck for daily draws and keeps the previously locked card', async () => {
  const ctx = fakeWorldContext(DAILY_TAROT, { scratchDir });
  const world = DAILY_TAROT.create(ctx);
  const call = (method: string, args: unknown[]) => world.webUi!().invoke!('tarot-table', method, args);
  const first = await call('shuffle', ['daily']) as { token: string; size: number; positions: unknown[] };
  expect(first.size).toBe(78);
  expect(first.positions).toHaveLength(1);
  const result = await call('reveal', [first.token, 77]);
  expect(result).toMatchObject({ complete: true });
  await expect(call('reveal', [first.token, 0])).rejects.toThrow();
  const repeat = await call('shuffle', ['daily']) as { token: string; size: number };
  expect(repeat.size).toBe(78);
  expect(await call('reveal', [repeat.token, 17])).toEqual(result);

  ctx.persist({ deckScope: 'major-only' });
  expect(await call('shuffle', ['daily'])).toMatchObject({ size: 22 });
});

it('maps every position to its own slot and deals all cards of the larger spreads', async () => {
  for (const id of SPREAD_IDS) {
    expect(SPREAD_LAYOUTS[id]).toHaveLength(SPREADS[id].positions.length);
    expect(new Set(SPREAD_LAYOUTS[id].map((position) => position.join(','))).size).toBe(SPREADS[id].positions.length);
  }
  const world = DAILY_TAROT.create(fakeWorldContext(DAILY_TAROT, { scratchDir }));
  const call = (method: string, args: unknown[]) => world.webUi!().invoke!('tarot-table', method, args);
  for (const id of ['horseshoe', 'celtic_cross', 'year_ahead'] as const) {
    const table = await call('shuffle', [id]) as { token: string; positions: unknown[] };
    expect(table.positions).toHaveLength(SPREADS[id].positions.length);
    for (let index = 0; index < table.positions.length; index++) {
      expect(await call('reveal', [table.token, index])).toMatchObject({
        card: { position: { index } }, complete: index === table.positions.length - 1,
      });
    }
  }
});

it('persists only validated appearance fields and serves distinct artwork for each edition', async () => {
  const ctx = fakeWorldContext(DAILY_TAROT, { scratchDir });
  const world = DAILY_TAROT.create(ctx);
  const invoke = world.webUi!().invoke!;
  expect(await invoke('tarot-table', 'appearance', ['theme', 'forest-ink'])).toMatchObject({ theme: 'forest-ink' });
  expect(await invoke('tarot-table', 'appearance', ['cardBack', 'gold-lattice'])).toMatchObject({ cardBack: 'gold-lattice' });
  expect(await invoke('tarot-table', 'appearance', ['cardFace', 'roses-lilies'])).toMatchObject({ cardFace: 'roses-lilies' });
  await expect(invoke('tarot-table', 'appearance', ['enabled', false])).rejects.toThrow();
  await expect(invoke('tarot-table', 'appearance', ['cardFace', '../bad'])).rejects.toThrow();
  const restarted = DAILY_TAROT.create(ctx);
  expect(await restarted.webUi!().invoke!('tarot-table', 'settings', [])).toEqual({
    theme: 'forest-ink', cardBack: 'gold-lattice', cardFace: 'roses-lilies',
  });
  const classic = await invoke('tarot-table', 'card-image', ['major-00', 'pamela-a']);
  const roses = await invoke('tarot-table', 'card-image', ['major-00', 'roses-lilies']);
  expect(roses).toMatchObject({ $binary: { mime: 'image/jpeg', base64: expect.stringMatching(/^\/9j\//) } });
  expect(roses).not.toEqual(classic);
});

it('queries calendar days including today, with an optional daily-only filter', async () => {
  vi.useFakeTimers();
  try {
    const world = DAILY_TAROT.create(fakeWorldContext(DAILY_TAROT, { scratchDir }));
    const tools = world.tools();
    const draw = tools.find((tool) => tool.name === 'tarot_draw')!;
    const history = tools.find((tool) => tool.name === 'tarot_history')!;
    const call = {} as ToolCallContext;
    for (const day of [2, 3, 7]) {
      vi.setSystemTime(new Date(`2026-12-0${day}T12:00:00Z`));
      await draw.handler({ spread: 'daily' }, call);
      await draw.handler({ spread: 'timeline' }, call);
    }
    const result = await history.handler({ days: 5, spread: 'daily' }, call) as string;
    expect(result).toContain('2026-12-03 至 2026-12-07');
    expect(result).toContain('日期: 2026-12-03');
    expect(result).not.toContain('2026-12-02');
    expect(result).not.toContain('时间流');
    expect(result).toContain('没有保存当时的解牌原文');
  } finally {
    vi.useRealTimers();
  }
});
