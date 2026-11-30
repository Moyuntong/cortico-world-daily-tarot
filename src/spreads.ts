import { randomInt } from 'node:crypto';
import { MAJOR_ARCANA, TAROT_DECK, type TarotCard } from './deck.ts';

export type SpreadId = 'daily' | 'timeline' | 'choice' | 'mind_body_spirit' | 'relationship' | 'career';

export interface SpreadPosition {
  index: number;
  labelZh: string;
  labelEn: string;
}

export interface SpreadSpec {
  id: SpreadId;
  nameZh: string;
  nameEn: string;
  description: string;
  positions: readonly SpreadPosition[];
}

function spread(id: SpreadId, nameZh: string, nameEn: string, positions: [string, string][]): SpreadSpec {
  return {
    id, nameZh, nameEn,
    description: positions.map(([zh]) => zh).join(' / '),
    positions: positions.map(([labelZh, labelEn], index) => ({ index, labelZh, labelEn })),
  };
}

export const SPREADS: Readonly<Record<SpreadId, SpreadSpec>> = {
  daily: {
    id: 'daily',
    nameZh: '每日一抽',
    nameEn: 'Daily Draw',
    description: '单张今日指引，当天锁定第一张结果。',
    positions: [{ index: 0, labelZh: '今日指引', labelEn: 'Daily Guidance' }],
  },
  timeline: {
    id: 'timeline',
    nameZh: '时间流牌阵',
    nameEn: 'Timeline Spread',
    description: '三张牌阵，依次对应过去、现在与未来。',
    positions: [
      { index: 0, labelZh: '过去', labelEn: 'Past' },
      { index: 1, labelZh: '现在', labelEn: 'Present' },
      { index: 2, labelZh: '未来', labelEn: 'Future' },
    ],
  },
  choice: spread('choice', '二选一', 'Choice', [
    ['现状', 'Current Situation'], ['选项 A 走向', 'Option A'], ['选项 B 走向', 'Option B'], ['核心建议', 'Advice'],
  ]),
  mind_body_spirit: spread('mind_body_spirit', '身心灵圣三角', 'Mind, Body and Spirit', [
    ['身', 'Body'], ['心', 'Mind'], ['灵', 'Spirit'],
  ]),
  relationship: spread('relationship', '关系洞察', 'Relationship', [
    ['你的视角', 'Your Perspective'], ['对方视角', 'Their Perspective'], ['关系现状', 'Relationship'], ['发展建议', 'Advice'],
  ]),
  career: spread('career', '事业／学业发展', 'Career or Study', [
    ['当前基础', 'Foundation'], ['阻碍／挑战', 'Challenge'], ['助力资源', 'Resources'], ['近期走向', 'Near-term Direction'],
  ]),
};

export const SPREAD_IDS = Object.keys(SPREADS) as SpreadId[];
export const SPREAD_DESCRIPTION = SPREAD_IDS.map((id) => `${id}: ${SPREADS[id].description}`).join('; ');

export function isSpreadId(value: unknown): value is SpreadId {
  return typeof value === 'string' && Object.hasOwn(SPREADS, value);
}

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
  return Number.isFinite(opts.reversedRate) ? Math.max(0, Math.min(1, opts.reversedRate!)) : 0.5;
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
