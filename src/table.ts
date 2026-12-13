import type { DrawnCard } from './spreads.ts';
import type { SpreadId, SpreadPosition } from './spread-catalog.ts';

export const ACCENTS = {
  auto: '随主题',
  honey: '琥珀金',
  jade: '薄荷青',
  rose: '蔷薇粉',
  mist: '雾蓝',
  lilac: '藤紫',
} as const;
export const MOTIONS = { system: '随系统', calm: '减弱', full: '完整' } as const;
export interface Preferences {
  accent: keyof typeof ACCENTS;
  motion: keyof typeof MOTIONS;
  sounds: boolean;
  invitation: boolean;
  inviteTime: string;
}
export const PREFERENCES: Preferences = {
  accent: 'auto',
  motion: 'system',
  sounds: false,
  invitation: false,
  inviteTime: '09:00',
};

export function preferencePatch(key: unknown, value: unknown): Partial<Preferences> {
  if (key === 'accent' && typeof value === 'string' && Object.hasOwn(ACCENTS, value))
    return { accent: value as Preferences['accent'] };
  if (key === 'motion' && typeof value === 'string' && Object.hasOwn(MOTIONS, value))
    return { motion: value as Preferences['motion'] };
  if ((key === 'invitation' || key === 'sounds') && typeof value === 'boolean') return { [key]: value };
  if (key === 'inviteTime' && typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value))
    return { inviteTime: value };
  throw new Error('无效的牌桌设置');
}

export interface Observation {
  user: string;
  coo: string;
  reason: string;
}
export interface Reading {
  date: string;
  spread: SpreadId;
  cards: DrawnCard[];
  question?: string;
  createdAt?: string;
  id?: string;
  transcript?: string[];
  observation?: Observation;
  note?: string;
}
export interface Target {
  date: string;
  id?: string;
  spread: SpreadId;
}
export interface Deal {
  token: string;
  size: number;
  positions: SpreadPosition[];
  date: string;
}
export interface DeskInfo {
  preview?: boolean;
  date: string;
  size: number;
  today?: Reading;
  preferences: Preferences;
  week: { date: string; card?: DrawnCard; note?: string; observation?: Observation }[];
}
export interface Arrangement {
  spread: SpreadId;
  order: number[];
  question: string;
  practice: boolean;
}

// The browser can move opaque positions only. Card identities stay in the World.
export function rearrange<T>(deck: readonly T[], order: unknown): T[] {
  if (
    !Array.isArray(order) ||
    order.length !== deck.length ||
    new Set(order).size !== deck.length ||
    !order.every((i) => Number.isInteger(i) && i >= 0 && i < deck.length)
  )
    throw new Error('牌序无效，请重新洗牌');
  return Array.from(order, (i) => deck[i]);
}

export function priorDate(date: string, delta: number): string {
  return new Date(Date.parse(date + 'T00:00:00Z') - delta * 86_400_000).toISOString().slice(0, 10);
}
