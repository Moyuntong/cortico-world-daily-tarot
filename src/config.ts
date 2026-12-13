import { ACCENTS, MOTIONS, PREFERENCES, type Preferences } from './table.ts';
import { APPEARANCE_OPTIONS, DEFAULT_APPEARANCE, type Appearance } from './appearance.ts';
import type { ConfigGroup } from 'cortico/core/types.ts';

export const TAROT_DISPLAY_NAME = '塔罗占卜-Daily Tarot';
const CONFIG_OPTIONS = {
  ...APPEARANCE_OPTIONS,
  accent: ACCENTS,
  motion: MOTIONS,
  deckScope: { full: '完整牌库（78 张）', 'major-only': '仅大阿卡纳（22 张）' },
  readingStyle: { gentle: '温柔疗愈', objective: '客观直白', concise: '简短凝练' },
} as const;

export function tarotConfigOptions(kind: string): { value: string; label: string }[] {
  const key = kind.slice('daily-tarot:'.length) as keyof typeof CONFIG_OPTIONS;
  if (!kind.startsWith('daily-tarot:') || !Object.hasOwn(CONFIG_OPTIONS, key)) return [];
  return Object.entries(CONFIG_OPTIONS[key]).map(([value, label]) => ({ value, label }));
}

/** config.json 的 worlds.daily-tarot 段，默认禁用；bot 或部署可启用。 */
export interface DailyTarotConfigSection extends Appearance, Preferences {
  enabled: boolean;
  /** 抽牌时是否包含逆位；热改。 */
  allowReversed: boolean;
  deckScope: 'full' | 'major-only';
  reversedRate: number;
  dailyResetHour: number;
  readingStyle: 'gentle' | 'objective' | 'concise';
}

export const DAILY_TAROT_DEFAULTS: DailyTarotConfigSection = {
  enabled: false,
  ...DEFAULT_APPEARANCE,
  ...PREFERENCES,
  allowReversed: true,
  deckScope: 'full',
  reversedRate: 0.25,
  dailyResetHour: 0,
  readingStyle: 'gentle',
};

/** World 配置的 JSON Schema 声明。 */
export const DAILY_TAROT_CONFIG_GROUP: ConfigGroup = {
  id: 'world:daily-tarot',
  owner: 'world:daily-tarot',
  schema: {
    type: 'object',
    title: TAROT_DISPLAY_NAME,
    properties: {
      'worlds.daily-tarot.theme': {
        type: 'string',
        title: '牌桌主题',
        enum: Object.keys(CONFIG_OPTIONS.theme),
        'x-options': 'daily-tarot:theme',
        'x-hot': true,
      },
      'worlds.daily-tarot.cardBack': {
        type: 'string',
        title: '牌背',
        enum: Object.keys(CONFIG_OPTIONS.cardBack),
        'x-options': 'daily-tarot:cardBack',
        'x-hot': true,
      },
      'worlds.daily-tarot.cardFace': {
        type: 'string',
        title: '牌面版本',
        enum: Object.keys(CONFIG_OPTIONS.cardFace),
        'x-options': 'daily-tarot:cardFace',
        'x-hot': true,
      },
      'worlds.daily-tarot.accent': {
        type: 'string',
        title: '点缀色',
        enum: Object.keys(ACCENTS),
        'x-options': 'daily-tarot:accent',
        'x-hot': true,
      },
      'worlds.daily-tarot.motion': {
        type: 'string',
        title: '牌桌动效',
        enum: Object.keys(MOTIONS),
        'x-options': 'daily-tarot:motion',
        'x-hot': true,
      },
      'worlds.daily-tarot.sounds': { type: 'boolean', title: '纸牌音效', 'x-hot': true },
      'worlds.daily-tarot.invitation': {
        type: 'boolean',
        title: '每日邀约',
        description: '到点后随下次交流邀请一次，已抽则跳过。不会自动开桌或抽牌。',
        'x-hot': true,
      },
      'worlds.daily-tarot.inviteTime': {
        type: 'string',
        title: '邀约时间（24 小时制，例如 09:00）',
        'x-hot': true,
      },
      'worlds.daily-tarot.deckScope': {
        type: 'string',
        title: '牌库范围',
        enum: Object.keys(CONFIG_OPTIONS.deckScope),
        'x-options': 'daily-tarot:deckScope',
        'x-hot': true,
      },
      'worlds.daily-tarot.reversedRate': {
        type: 'number',
        title: '逆位概率',
        'x-scale': 0.01,
        'x-suffix': '%',
        minimum: 0,
        maximum: 1,
        'x-hot': true,
      },
      'worlds.daily-tarot.dailyResetHour': {
        type: 'integer',
        title: '每日刷新时间',
        'x-suffix': '点',
        minimum: 0,
        maximum: 23,
        'x-hot': true,
      },
      'worlds.daily-tarot.readingStyle': {
        type: 'string',
        title: '解牌风格',
        enum: Object.keys(CONFIG_OPTIONS.readingStyle),
        'x-options': 'daily-tarot:readingStyle',
        'x-hot': true,
      },
      'worlds.daily-tarot.allowReversed': {
        type: 'boolean',
        title: '允许逆位',
        description: '开启后按设定概率抽取逆位，关闭则全部为正位。',
        'x-hot': true,
      },
    },
  },
};
