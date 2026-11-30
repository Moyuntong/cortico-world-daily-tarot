import { randomInt } from 'node:crypto';
import { TAROT_DECK, type TarotCard } from './deck.ts';

export type SpreadId = 'daily' | 'timeline';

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

/**
 * 牌阵注册表：第一版支持「每日一抽」与「时间流」，后续扩展复杂牌阵只需在此追加定义。
 */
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
};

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
  /** 可选注入随机数函数以便单元测试确定性验证。 */
  nextInt?: (maxExclusive: number) => number;
}

export function drawFromDeck(spreadId: SpreadId, opts: DrawOptions): DrawnCard[] {
  const spec = SPREADS[spreadId];
  const count = spec.positions.length;
  const pickInt = opts.nextInt ?? ((max: number) => randomInt(0, max));

  // Fisher-Yates 部分洗牌，保证不重复抽取 count 张
  const pool: TarotCard[] = [...TAROT_DECK];
  const chosen: TarotCard[] = [];
  for (let i = 0; i < count; i++) {
    const j = i + pickInt(pool.length - i);
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
    chosen.push(pool[i]);
  }

  return chosen.map((card, idx) => {
    const isReversed = opts.allowReversed ? pickInt(2) === 1 : false;
    return {
      position: spec.positions[idx],
      cardId: card.id,
      nameZh: card.nameZh,
      nameEn: card.nameEn,
      orientation: isReversed ? 'reversed' : 'upright',
      keywords: isReversed ? card.reversedKeywords : card.uprightKeywords,
    };
  });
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
