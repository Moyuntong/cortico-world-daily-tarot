import { APPEARANCE_OPTIONS, DEFAULT_APPEARANCE, type Appearance } from './appearance.ts';
import type { ConfigGroup } from 'cortico/core/types.ts';

/** config.json 的 worlds.daily-tarot 段，默认禁用；bot 或部署可启用。 */
export interface DailyTarotConfigSection extends Appearance {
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
    title: 'Daily Tarot',
    properties: {
      'worlds.daily-tarot.theme': {
        type: 'string', title: '牌桌主题', enum: Object.keys(APPEARANCE_OPTIONS.theme), 'x-hot': true,
      },
      'worlds.daily-tarot.cardBack': {
        type: 'string', title: '牌背', enum: Object.keys(APPEARANCE_OPTIONS.cardBack), 'x-hot': true,
      },
      'worlds.daily-tarot.cardFace': {
        type: 'string', title: '牌面版本', enum: Object.keys(APPEARANCE_OPTIONS.cardFace), 'x-hot': true,
      },
      'worlds.daily-tarot.deckScope': {
        type: 'string', title: '牌库范围', enum: ['full', 'major-only'], 'x-hot': true,
      },
      'worlds.daily-tarot.reversedRate': {
        type: 'number', title: '逆位概率', minimum: 0, maximum: 1, 'x-hot': true,
      },
      'worlds.daily-tarot.dailyResetHour': {
        type: 'integer', title: '每日刷新小时', minimum: 0, maximum: 23, 'x-hot': true,
      },
      'worlds.daily-tarot.readingStyle': {
        type: 'string', title: '解牌风格', enum: ['gentle', 'objective', 'concise'], 'x-hot': true,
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
