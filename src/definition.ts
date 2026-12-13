import { TUTOR } from './tutor.ts';
import { INVITATION, LOOK_TOGETHER } from './ritual.ts';
import { describeTools, type WorldDefinition } from 'cortico/world.ts';
import {
  DAILY_TAROT_DEFAULTS,
  TAROT_DISPLAY_NAME,
  tarotConfigOptions,
  type DailyTarotConfigSection,
} from './config.ts';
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
      tarot_tutor_reply: {
        zh: '仅在用户邀请陪练时，把一句开放追问送回学习页。',
        en: 'Return one observation question to the learner after an explicit invitation.',
      },
      tarot_notice: {
        zh: '受邀一起看牌时，选择你留意到的画面细节并写下一句理由。',
        en: 'Lock an independent visual choice and a short reason when invited to look at a card together.',
      },
      tarot_today: {
        zh: '获取今日「每日一抽」塔罗牌（当天首次抽取后锁定，再次查询返回同一张）。',
        en: "Returns today's locked Daily Tarot card (draws on first call of the day).",
      },
      tarot_draw: {
        zh: '从配置的韦特牌库抽牌并存档，支持每日一抽、事实与联想、镜中两面等 16 种牌阵。',
        en: 'Draws and saves any of the 16 available spreads.',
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
    events: [
      {
        type: TUTOR,
        description: {
          zh: '用户预览并确认了本轮看图陪练请求。',
          en: 'User confirmed a specific study prompt after preview.',
        },
        trigger: 'flush',
      },
      {
        type: LOOK_TOGETHER,
        description: {
          zh: '受邀独立选择一处牌面细节。',
          en: 'Invitation to pick an image detail independently.',
        },
        trigger: 'flush',
      },
      {
        type: INVITATION,
        description: {
          zh: '开启每日邀请且今天未抽时，顺带提醒一次。',
          en: 'Optional daily invitation if still undrawn.',
        },
        trigger: 'piggyback',
      },
      {
        type: TABLE_OPENED,
        description: {
          zh: '本机文字开桌指令的执行结果。',
          en: 'Result of opening the table from a local typed command.',
        },
        trigger: 'preempt',
      },
      {
        type: READING_COMPLETED,
        description: {
          zh: '操作者在牌桌翻完牌阵，请在主聊天解牌。',
          en: 'The operator finished revealing a spread and requests a reading in chat.',
        },
        trigger: 'flush',
      },
    ],
  },
};
