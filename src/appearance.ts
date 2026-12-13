export const APPEARANCE_OPTIONS = {
  theme: {
    'star-velvet': '暗夜星绒',
    parchment: '复古羊皮纸',
    'forest-ink': '墨绿森林',
    'indigo-tide': '靛蓝潮汐',
    'ruby-night': '酒红剧院',
    'blush': '樱花和纸',
    'aurora': '极光雪原',
    'celadon': '青瓷晓雾',
  },
  cardBack: {
    'star-stripe': '星纹斜线',
    'botanical': '绿叶藤纹',
    'gold-lattice': '古金菱格',
    'moon-orbit': '月相星轨',
    'sun-dawn': '日冕光芒',
    'silk-moth': '蝶翼星尘',
  },
  cardFace: {
    'pamela-a': '1910 年韦特彩印版',
    'roses-lilies': '1909 年玫瑰与百合版',
  },
} as const;

export type Appearance = {
  [Key in keyof typeof APPEARANCE_OPTIONS]: keyof (typeof APPEARANCE_OPTIONS)[Key];
};

export const DEFAULT_APPEARANCE: Appearance = {
  theme: 'star-velvet',
  cardBack: 'star-stripe',
  cardFace: 'pamela-a',
};

export function isAppearanceValue<Key extends keyof Appearance>(key: Key, value: unknown): value is Appearance[Key] {
  return typeof value === 'string' && Object.hasOwn(APPEARANCE_OPTIONS[key], value);
}

export function cardAssetPath(id: string, face: Appearance['cardFace']): string {
  return face === 'roses-lilies' ? `roses-lilies/${id}.jpg` : `${id}.jpg`;
}
