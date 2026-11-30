import type { ConfigGroup } from 'cortico/core/types.ts';

/** config.json 的 worlds.daily-tarot 段，默认禁用；bot 或部署可启用。 */
export interface DailyTarotConfigSection {
  enabled: boolean;
  /** 抽牌时是否包含逆位；热改。 */
  allowReversed: boolean;
}

export const DAILY_TAROT_DEFAULTS: DailyTarotConfigSection = {
  enabled: false,
  allowReversed: true,
};

/** World 配置的 JSON Schema 声明。 */
export const DAILY_TAROT_CONFIG_GROUP: ConfigGroup = {
  id: 'world:daily-tarot',
  owner: 'world:daily-tarot',
  schema: {
    type: 'object',
    title: 'Daily Tarot',
    properties: {
      'worlds.daily-tarot.allowReversed': {
        type: 'boolean',
        title: '允许逆位',
        description: '开启后抽牌将按 50% 概率出现逆位，关闭则全部为正位。',
        'x-hot': true,
      },
    },
  },
};
