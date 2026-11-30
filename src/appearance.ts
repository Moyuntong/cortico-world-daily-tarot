export const APPEARANCE_OPTIONS = {
  theme: {
    'star-velvet': '暗夜星绒',
    parchment: '复古羊皮纸',
    'forest-ink': '墨绿森林',
  },
  cardBack: {
    'star-stripe': '星纹斜线',
    'botanical': '绿叶藤纹',
    'gold-lattice': '古金菱格',
  },
  cardFace: {
    'pamela-a': '1910 · Pamela-A',
    'roses-lilies': '1909 · 玫瑰与百合',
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
