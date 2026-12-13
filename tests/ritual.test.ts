import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fakeWorldContext } from 'cortico/extensions/dry-mount.ts';
import type { DeferredEventSpec, ToolCallContext, WorldHost } from 'cortico/core/types.ts';
import { DAILY_TAROT } from '../src/definition.ts';
import { DailyTarotWorld } from '../src/world.ts';
import { invitationDue, LOOK_TOGETHER } from '../src/ritual.ts';
import { CARD_MEANINGS } from '../src/meanings.ts';
import { collect, cut, riffle } from '../src/mixing.ts';
import { priorDate, rearrange, PREFERENCES, type DeskInfo, type Deal } from '../src/table.ts';
import { MAJOR_ARCANA } from '../src/deck.ts';
import { FakeHost } from './helpers/fake-host.ts';
import * as spreads from '../src/spreads.ts';

let scratchDir: string;
let world: DailyTarotWorld;
let host: FakeHost;
let statePath: string;
const call = <T = unknown>(method: string, ...args: unknown[]) =>
  world.webUi().invoke!('tarot-table', method, args) as Promise<T>;
const deal = () => call<Deal>('shuffle', 'daily');
const info = () => call<DeskInfo>('desk');
const draw = async () => {
  const { token } = await deal();
  await call('reveal', token, 0);
  return (await info()).today!;
};
const tool = (args: Record<string, unknown>) =>
  world
    .tools()
    .find((t) => t.name === 'tarot_notice')!
    .handler(args, {} as ToolCallContext);
function create() {
  const ctx = fakeWorldContext(DAILY_TAROT, { scratchDir });
  statePath = join(ctx.dataDir, 'daily-tarot-state.json');
  return new DailyTarotWorld({
    cfg: ctx.cfg,
    timezone: 'Asia/Shanghai',
    dataDir: ctx.dataDir,
    persistAppearance: ctx.persist,
  });
}
beforeEach(async () => {
  scratchDir = mkdtempSync(join(tmpdir(), 'tarot-040-'));
  world = create();
  host = new FakeHost();
  await world.start(host);
});
afterEach(async () => {
  await world.stop();
  vi.useRealTimers();
  vi.restoreAllMocks();
  rmSync(scratchDir, { recursive: true, force: true });
});
describe('真实的牌序与练习', () => {
  it('按揉洗后的位置收牌，切走上面的一叠，重试仍然是同一张', async () => {
    const order = collect(
      [
        { id: 2, x: 4, y: 1 },
        { id: 0, x: 9, y: 1 },
        { id: 1, x: 2, y: 1 },
      ],
      false,
    );
    expect(order).toEqual([1, 2, 0]);
    expect(cut(order, 2)).toEqual([0, 1, 2]);
    const shuffled = vi.spyOn(spreads, 'shuffledDeck').mockImplementation(() => [...MAJOR_ARCANA]);
    for (const n of [0, 3, 21]) {
      const { token } = await deal();
      const plan = { order: cut([...MAJOR_ARCANA.keys()], n), spread: 'daily', practice: true, question: '' };
      await call('arrange', token, plan);
      await call('arrange', token, plan);
      expect(await call('reveal', token, 0)).toMatchObject({ card: { cardId: MAJOR_ARCANA[n].id } });
      await expect(call('arrange', token, plan)).rejects.toThrow();
      await expect(call('publish', token)).rejects.toThrow();
    }
    expect(shuffled).toHaveBeenCalledTimes(3);
    expect((await info()).today).toBeUndefined();
    expect(host.events).toHaveLength(0);
  });
  it.each([22, 78])('洗 %i 张不重不漏，不改输入', (size) => {
    const cards = Array.from({ length: size }, (_, i) => i);
    for (let attempt = 0; attempt < 50; attempt++) {
      const next = riffle(cut(cards, attempt % size));
      expect([...next].sort((a, b) => a - b)).toEqual(cards);
      expect(rearrange(cards, next)).toEqual(next);
    }
  });
  it('拒绝残缺、重复、越界或偷换牌面，正式局只存一次', async () => {
    const { token, size } = await deal();
    const order = Array.from({ length: size }, (_, i) => i);
    for (const bad of [
      null,
      {},
      [1, 2],
      [9, ...order.slice(1)],
      [size, ...order.slice(1)],
      ['0', ...order.slice(1)],
      [-1, ...order.slice(1)],
    ]) {
      await expect(
        call('arrange', token, { order: bad, practice: false, spread: 'daily', question: '' }),
      ).rejects.toThrow();
    }
    await call('arrange', token, { order, practice: false, spread: 'timeline', question: '三张' });
    for (const i of [2, 4, 6]) await call('reveal', token, i);
    expect(await call('history')).toMatchObject({ readings: [{ spread: 'timeline', question: '三张' }] });
    expect((await info()).today).toBeUndefined();
  });
  it('已锁定的今日牌不受练习、换肤、再次打开影响', async () => {
    const today = await draw();
    const { token, size } = await deal();
    await call('arrange', token, {
      order: Array.from({ length: size }, (_, i) => size - i - 1),
      spread: 'daily',
      question: '',
      practice: true,
    });
    await call('reveal', token, 3);
    await call('appearance', 'theme', 'blush');
    await call('preferences', 'accent', 'jade');
    expect((await info()).today).toEqual(today);
    expect((await info()).week.at(-1)?.card).toEqual(today.cards[0]);
    expect(await call('history')).toEqual(expect.objectContaining({ readings: [today] }));
    expect(host.events).toHaveLength(0);
  });
});
describe('一起看', () => {
  it('不偷看、不冒充 Coo、先分别锁定再揭晓，重启后可以回看', async () => {
    const today = await draw();
    const symbols = CARD_MEANINGS[today.cards[0].cardId].symbolism;
    const day = today.date;
    await Promise.all([call('together', day), call('together', day)]);
    expect(host.events.map((e) => e.type)).toEqual([LOOK_TOGETHER]);
    expect(await call('observed', day)).toEqual({ ready: false });
    await expect(call('observe', day, symbols[1])).rejects.toThrow();
    const round = /本轮编号：([^\n]+)/.exec(host.events[0].text)![1];
    const answer = { round, choice: symbols[0], reason: '喜欢这处画面' };
    for (const patch of [{ round: 'old' }, { choice: '牌外内容' }, { reason: '' }, { reason: 'x'.repeat(121) }])
      expect(await tool({ ...answer, ...patch })).toMatchObject({ failed: true });
    expect(await tool(answer)).toContain('锁定');
    expect(await tool({ ...answer, choice: symbols[1] })).toContain('不可更改');
    expect(await call('observed', day)).toEqual({ ready: true });
    expect((await info()).today).not.toHaveProperty('observation');
    await expect(call('observe', day, 'bad')).rejects.toThrow();
    const result = { ready: true, observation: { user: symbols[1], coo: symbols[0], reason: answer.reason } };
    expect(await call('observe', day, symbols[1])).toEqual(result);
    expect(await call('observe', day, symbols[0])).toEqual(result);
    expect(host.events).toHaveLength(1);
    await world.stop();
    world = create();
    await world.start(host);
    expect((await info()).today!.observation).toEqual(result.observation);
    expect(await call('together', day)).toEqual(result);
    expect(host.events).toHaveLength(1);
  });
  it('无当天牌或日期错误时不发邀约', async () => {
    await expect(call('together', (await info()).date)).rejects.toThrow();
    await draw();
    await expect(call('together', '2020-01-01')).rejects.toThrow();
    expect(host.events).toHaveLength(0);
  });
});
describe('温和的每日邀请', () => {
  function capture() {
    const queue: { render: DeferredEventSpec['render'] }[] = [];
    (host as WorldHost).pushDeferred = (item, opts) => {
      expect(opts?.trigger).toBe('piggyback');
      queue.push(item);
    };
    return queue;
  }
  it('默认关闭，开启后随交流送一次，重启不会二次提醒，也不代抽', async () => {
    const queue = capture();
    await call('preferences', 'inviteTime', '00:00');
    expect(queue).toHaveLength(0);
    await call('preferences', 'invitation', true);
    await call('preferences', 'invitation', true);
    expect(queue).toHaveLength(1);
    expect(await queue[0].render()).toContain('今日塔罗');
    expect(await queue[0].render()).toBeNull();
    expect((await info()).today).toBeUndefined();
    await world.stop();
    world = create();
    await world.start(host);
    await call('preferences', 'inviteTime', '00:00');
    await call('preferences', 'invitation', true);
    expect(queue).toHaveLength(1);
  });
  it('待投递时已经抽过、关闭或过期，取消邀请', async () => {
    const queue = capture();
    await call('preferences', 'inviteTime', '00:00');
    await call('preferences', 'invitation', true);
    await call('preferences', 'invitation', false);
    expect(await queue[0].render()).toBeNull();
    await call('preferences', 'invitation', true);
    await draw();
    expect(await queue[1].render()).toBeNull();
    expect(host.events).toHaveLength(0);
  });
  it('凌晨四点换日时，凌晨两点属于前一个塔罗日', () => {
    const prefs = { ...PREFERENCES, invitation: true, inviteTime: '02:00' };
    const day = '2026-12-31';
    expect(invitationDue(day + 'T23:55', prefs, day, 4)).toBe(false);
    expect(invitationDue('2027-01-01T01:59', prefs, day, 4)).toBe(false);
    expect(invitationDue('2027-01-01T02:00', prefs, day, 4)).toBe(true);
    expect(invitationDue('2027-01-01T03:59', { ...prefs, inviteTime: '08:00' }, day, 4)).toBe(true);
    expect(priorDate('2027-01-01', 1)).toBe(day);
  });
  it('每日设置和音效只接受明确的合法值', async () => {
    for (const [key, value] of [
      ['inviteTime', '25:00'],
      ['inviteTime', '2:9'],
      ['invitation', 'yes'],
      ['motion', 'none'],
      ['accent', 'xyz'],
      ['enabled', false],
      ['__proto__', {}],
    ])
      await expect(call('preferences', key, value)).rejects.toThrow();
    expect(await call('preferences')).toEqual(PREFERENCES);
  });
  it('损坏的原记录不允许被覆盖', async () => {
    await world.stop();
    writeFileSync(statePath, '{not-json');
    world = create();
    await world.start(host);
    await expect(draw()).rejects.toThrow('无法读取');
    expect(readFileSync(statePath, 'utf8')).toBe('{not-json');
  });
});

describe('一日随记与正式局落盘', () => {
  it('仅存本机，回看可编辑、删除，不进入 Coo 历史工具和共玩邀请', async () => {
    const { date } = await draw();
    const privateText = '本机草稿-经过街角的花店';
    expect(await call('note', date)).toBe('');
    expect(await call('note', date, { before: '', text: ' ' + privateText + ' ' })).toBe(privateText);
    expect((await info()).week.at(-1)?.note).toBe(privateText);
    await expect(call('note', date, { before: '', text: '另一窗口' })).rejects.toThrow();
    await call('together', date);
    expect(JSON.stringify(host.events)).not.toContain(privateText);
    const history = await world
      .tools()
      .find((t) => t.name === 'tarot_history')!
      .handler({ date }, {} as ToolCallContext);
    expect(JSON.stringify(history)).not.toContain(privateText);
    await world.stop();
    world = create();
    await world.start(host);
    expect(await call('note', date)).toBe(privateText);
    await call('note', date, { before: privateText, text: '' });
    expect((await info()).today?.note).toBeUndefined();
    expect(readFileSync(statePath, 'utf8')).not.toContain(privateText);
  });
  it('练习、未抽、日期不存在或太长的随记不能写入', async () => {
    const { date } = await info();
    await expect(call('note', date, { before: '', text: '先写' })).rejects.toThrow();
    await draw();
    await expect(call('note', date, { before: '', text: '字'.repeat(181) })).rejects.toThrow();
    await expect(call('note', '2025-01-01', { before: '', text: '旧随记' })).rejects.toThrow();
    expect((await info()).today?.note).toBeUndefined();
  });
  it('原生箱庭最后一张翻开就保存，关闭中途局不写历史，重复发布不重复保存', async () => {
    const overlay = world as unknown as {
      invokePanel(method: string, args: unknown[], overlay: boolean): Promise<unknown>;
    };
    const api = (method: string, ...args: unknown[]) => overlay.invokePanel(method, args, true);
    const { token, size } = (await api('shuffle', 'timeline', '')) as Deal;
    await api('arrange', token, {
      order: Array.from({ length: size }, (_, i) => i),
      practice: false,
      spread: 'timeline',
      question: '',
    });
    await api('reveal', token, 0);
    await api('reveal', token, 1);
    expect(await call('history')).toMatchObject({ readings: [] });
    await api('reveal', token, 2);
    expect(await call('history')).toMatchObject({ readings: [{ spread: 'timeline' }] });
    await Promise.all([api('publish', token), api('publish', token)]);
    expect(await call('history')).toMatchObject({ readings: [{ spread: 'timeline' }] });
    expect(host.events).toHaveLength(1);
  });
});
