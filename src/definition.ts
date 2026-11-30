import { describeTools, type WorldDefinition } from 'cortico/world.ts';
import { DAILY_TAROT_DEFAULTS, type DailyTarotConfigSection } from './config.ts';
import { DAILY_TAROT_TOOL_DECLS, DailyTarotWorld } from './world.ts';

export const DAILY_TAROT: WorldDefinition<DailyTarotConfigSection> = {
  id: 'daily-tarot',
  label: 'Daily Tarot',
  defaults: () => ({ ...DAILY_TAROT_DEFAULTS }),
  // `ctx.cfg` 是 `worlds.daily-tarot` 的活引用：热改的键现读即生效。
  create: (ctx) =>
    new DailyTarotWorld({
      cfg: ctx.cfg,
      timezone: ctx.timezone,
      dataDir: ctx.dataDir,
    }),
  // 自描述：可能出现的全部工具与会推出的全部事件，不进提示词。
  describe: {
    tools: describeTools(DAILY_TAROT_TOOL_DECLS, {
      tarot_today: {
        zh: '获取今日「每日一抽」塔罗牌（当天首次抽取后锁定，再次查询返回同一张）。',
        en: "Returns today's locked Daily Tarot card (draws on first call of the day).",
      },
      tarot_draw: {
        zh: '使用完整 78 张韦特塔罗牌阵抽牌，支持每日一抽（daily）与时间流牌阵（timeline：过去/现在/未来）。',
        en: 'Draws from the 78-card Rider-Waite deck using "daily" or "timeline" (Past/Present/Future) spread.',
      },
      tarot_card_info: {
        zh: '按牌 ID 或中英文牌名按需查询某张韦特塔罗的经典画面意象与正逆位精简释义。',
        en: 'Looks up Rider-Waite imagery and upright/reversed meanings for a specific card on demand.',
      },
    }),
    events: [],
  },
};
