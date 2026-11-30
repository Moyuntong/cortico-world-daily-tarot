import { describeTools, type WorldDefinition } from 'cortico/world.ts';
import { DAILY_TAROT_DEFAULTS, TAROT_DISPLAY_NAME, tarotConfigOptions, type DailyTarotConfigSection } from './config.ts';
import { DAILY_TAROT_TOOL_DECLS, DailyTarotWorld, READING_COMPLETED, TABLE_OPENED } from './world.ts';

export const DAILY_TAROT: WorldDefinition<DailyTarotConfigSection> = {
  id: 'daily-tarot',
  label: TAROT_DISPLAY_NAME,
  configOptions: tarotConfigOptions,
  defaults: () => ({ ...DAILY_TAROT_DEFAULTS }),
  // `ctx.cfg` 是 `worlds.daily-tarot` 的活引用：热改的键现读即生效。
  create: (ctx) =>
    new DailyTarotWorld({
      cfg: ctx.cfg,
      persistAppearance: (patch) => ctx.persist(patch),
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
        zh: '从配置的韦特牌库抽牌并存档，支持每日一抽、时间流、二选一、身心灵、关系及事业／学业牌阵。',
        en: 'Draws and saves a daily, timeline, choice, mind/body/spirit, relationship, or career/study reading.',
      },
      tarot_list_spreads: {
        zh: '列出所有可用牌阵、牌数、适用场景与牌位解释。',
        en: 'Lists all spreads, card counts, use cases, and position meanings.',
      },
      tarot_open_table: {
        zh: '打开本机透明抽牌箱庭，供操作者亲自选牌。窗口不可用时尝试浏览器。',
        en: 'Opens the local interactive tarot table, with a browser fallback.',
      },
      tarot_history: {
        zh: '按日期、最近天数或条数查询牌阵和当时的解牌存档。',
        en: 'Reads saved spreads and spoken readings by date, number of days, or record count.',
      },
      tarot_card_info: {
        zh: '按牌 ID 或中英文牌名按需查询某张韦特塔罗的经典画面意象与正逆位精简释义。',
        en: 'Looks up Rider-Waite imagery and upright/reversed meanings for a specific card on demand.',
      },
    }),
    events: [{
      type: TABLE_OPENED,
      description: { zh: '本机文字开桌指令的执行结果。', en: 'Result of opening the table from a local typed command.' },
      trigger: 'preempt',
    }, {
      type: READING_COMPLETED,
      description: {
        zh: '操作者在牌桌翻完牌阵，请在主聊天解牌。',
        en: 'The operator finished revealing a spread and requests a reading in chat.',
      },
      trigger: 'flush',
    }],
  },
};
