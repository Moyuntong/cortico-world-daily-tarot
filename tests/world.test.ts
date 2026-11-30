import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { ToolCallContext } from 'cortico/core/types.ts';
import { dryMountWorld, fakeWorldContext } from 'cortico/extensions/dry-mount.ts';
import { DAILY_TAROT } from '../src/definition.ts';
import { MAJOR_ARCANA, MINOR_ARCANA, TAROT_DECK } from '../src/deck.ts';
import { CARD_MEANINGS } from '../src/meanings.ts';
import { FakeHost } from './helpers/fake-host.ts';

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

  it('start/stop 正常执行且第一版不主动推送事件', async () => {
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
      text: '不支持的牌阵 "unknown"，可用牌阵：daily、timeline。',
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
