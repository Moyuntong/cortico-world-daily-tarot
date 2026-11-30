import { DAILY_TAROT_DEFAULTS } from './config.ts';
import { randomInt } from 'node:crypto';
import { MAJOR_ARCANA, TAROT_DECK, type TarotCard } from './deck.ts';

import { SPREADS, type SpreadId, type SpreadSpec, type SpreadPosition } from './spread-catalog.ts';
export { SPREADS, SPREAD_IDS, SPREAD_DESCRIPTION, isSpreadId } from './spread-catalog.ts';
export type { SpreadId, SpreadSpec, SpreadPosition } from './spread-catalog.ts';

export interface DrawnCard {
  position: SpreadPosition;
  cardId: string;
  nameZh: string;
  nameEn: string;
  orientation: 'upright' | 'reversed';
  keywords: readonly string[];
}

export interface DrawOptions {
  allowReversed: boolean;
  deckScope?: 'full' | 'major-only';
  reversedRate?: number;
  /** 可选注入随机数函数以便单元测试确定性验证。 */
  nextInt?: (maxExclusive: number) => number;
}

function pickInt(opts: DrawOptions, max: number): number {
  return opts.nextInt ? opts.nextInt(max) : randomInt(max);
}

export function shuffledDeck(opts: DrawOptions, count?: number): TarotCard[] {
  const pool = [...(opts.deckScope === 'major-only' ? MAJOR_ARCANA : TAROT_DECK)];
  const size = count ?? pool.length;
  for (let i = 0; i < size; i++) {
    const j = i + pickInt(opts, pool.length - i);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, size);
}

export function orientCard(card: TarotCard, position: SpreadPosition, opts: DrawOptions): DrawnCard {
  const rate = effectiveReversedRate(opts);
  const reversed = rate > 0 && pickInt(opts, 1_000_000) < rate * 1_000_000;
  return {
    position,
    cardId: card.id,
    nameZh: card.nameZh,
    nameEn: card.nameEn,
    orientation: reversed ? 'reversed' : 'upright',
    keywords: reversed ? card.reversedKeywords : card.uprightKeywords,
  };
}

export function effectiveReversedRate(opts: DrawOptions): number {
  if (!opts.allowReversed) return 0;
  return Number.isFinite(opts.reversedRate) ? Math.max(0, Math.min(1, opts.reversedRate!)) : DAILY_TAROT_DEFAULTS.reversedRate;
}

export function drawFromDeck(spreadId: SpreadId, opts: DrawOptions): DrawnCard[] {
  const { positions } = SPREADS[spreadId];
  return shuffledDeck(opts, positions.length).map((card, index) => orientCard(card, positions[index], opts));
}

export function formatDrawnReading(
  date: string,
  spread: SpreadSpec,
  cards: readonly DrawnCard[],
  opts?: { locked?: boolean; alreadyDrawn?: boolean; question?: string },
): string {
  const lines: string[] = [
    `日期: ${date} | 牌阵: ${spread.nameZh} (${spread.nameEn})${opts?.locked ? ' [今日已锁定]' : ''}`,
  ];
  if (opts?.question) {
    lines.push(`问题: ${opts.question}`);
  }
  if (opts?.alreadyDrawn) {
    lines.push('说明: 今天已抽取过每日一抽，返回今日锁定的同一张牌。');
  }
  for (const item of cards) {
    const orient = item.orientation === 'upright' ? '正位' : '逆位';
    lines.push(
      `- [${item.position.labelZh}] ${item.nameZh} (${item.nameEn}) · ${orient} | 关键词: ${item.keywords.join('、')}`,
    );
  }
  return lines.join('\n');
}
