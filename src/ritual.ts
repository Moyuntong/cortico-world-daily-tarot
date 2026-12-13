import type { WorldHost } from 'cortico/core/types.ts';
import { nowIso } from 'cortico/core/util.ts';
import { CARD_MEANINGS } from './meanings.ts';
import type { Preferences, Reading, Observation } from './table.ts';

export const INVITATION = 'daily-tarot.invitation';
export const LOOK_TOGETHER = 'daily-tarot.look-together';

export function invitationDue(local: string, prefs: Preferences, day: string, resetHour: number): boolean {
  // For a 04:00 reset, 02:00 belongs to the previous tarot day.
  const startsNextDay = Number(prefs.inviteTime.slice(0, 2)) < resetHour;
  const pastMidnight = local.slice(0, 10) > day;
  return (
    prefs.invitation &&
    (pastMidnight !== startsNextDay ? pastMidnight : local.slice(11, 16) >= prefs.inviteTime)
  );
}

interface Round {
  id: string;
  date: string;
  options: readonly string[];
  answer?: { coo: string; reason: string };
  sent: Promise<unknown>;
}

/** One private choice for the day's card. No user answer is sent to the model. */
export class LookTogether {
  private round?: Round;
  private readonly timezone: string;
  constructor(timezone: string) {
    this.timezone = timezone;
  }

  async begin(host: WorldHost, reading: Reading, id: string): Promise<void> {
    if (reading.observation) return;
    if (this.round?.date === reading.date) {
      await this.round.sent;
      return;
    }
    const card = reading.cards[0];
    const options = CARD_MEANINGS[card.cardId]?.symbolism;
    if (!options?.length) throw new Error('没有可用的画面线索');
    const sent = host.pushEvent(
      {
        type: LOOK_TOGETHER,
        source: 'daily-tarot',
        ts: nowIso(this.timezone),
        text: [
          '用户邀请你一起看今天的牌。请先独立选一个吸引你的画面细节，用 tarot_notice 提交本轮编号、所选原词和一句理由。',
          '在牌桌揭晓前不要在聊天里说出选择，不猜测用户的选择，不代抽或提前解牌。可以不参与。',
          '本轮编号：' + id,
          '牌名：' + card.nameZh,
          '可选原词：' + JSON.stringify(options),
        ].join('\n'),
      },
      { trigger: 'flush' },
    );
    const round: Round = { id, date: reading.date, options, sent };
    this.round = round;
    try {
      await sent;
    } catch (error) {
      if (this.round === round) this.round = undefined;
      throw error;
    }
  }

  answer(date: string, id: unknown, choice: unknown, reason: unknown) {
    const round = this.round;
    if (!round || round.id !== id || round.date !== date)
      return { failed: true as const, text: '这一轮已结束或不存在。' };
    if (round.answer) return '你的选择已锁定，不可更改。请等牌桌揭晓。';
    if (
      typeof choice !== 'string' ||
      !round.options.includes(choice) ||
      typeof reason !== 'string' ||
      !reason.trim() ||
      reason.trim().length > 120
    )
      return { failed: true as const, text: '请选择给出的一个原词，理由限 1–120 字。' };
    round.answer = { coo: choice, reason: reason.trim() };
    return '选择已锁定。用户将在牌桌揭晓，无需在聊天中复述。';
  }

  ready(date: string) {
    return this.round?.date === date && Boolean(this.round.answer);
  }

  reveal(date: string, choice: unknown): Observation {
    const round = this.round;
    if (
      !round?.answer ||
      round.date !== date ||
      typeof choice !== 'string' ||
      !round.options.includes(choice)
    ) {
      throw new Error('双方还没有选好');
    }
    return { user: choice, ...round.answer };
  }

  clear() {
    this.round = undefined;
  }
}
