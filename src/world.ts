/** 每日塔罗 World：78 张韦特塔罗牌库、每日一抽（当天锁定）与时间流牌阵（过去/现在/未来）。 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ToolDef, World, WorldHost, WorldWebUiDecl } from 'cortico/core/types.ts';
import { nowIso } from 'cortico/core/util.ts';
import { DAILY_TAROT_CONFIG_GROUP, type DailyTarotConfigSection } from './config.ts';
import { findTarotCard } from './deck.ts';
import { CARD_MEANINGS } from './meanings.ts';
import { drawFromDeck, formatDrawnReading, SPREADS, type DrawnCard, type SpreadId } from './spreads.ts';

const ENV_PROMPT_FILE = fileURLToPath(new URL('./ENV_PROMPT.md', import.meta.url));
const STATE_FILENAME = 'daily-tarot-state.json';

interface DailyLockRecord {
  date: string;
  card: DrawnCard;
}

interface PersistedState {
  daily?: DailyLockRecord;
}

export interface DailyTarotWorldOptions {
  /** `worlds.daily-tarot` 的活引用。 */
  cfg: DailyTarotConfigSection;
  timezone: string;
  dataDir?: string;
}

/** 全部工具的声明；定义里的 describe 与 `tools()` 都取它。 */
export const DAILY_TAROT_TOOL_DECLS: ReadonlyArray<Omit<ToolDef, 'handler'>> = [
  {
    name: 'tarot_today',
    description:
      "Get today's locked Daily Tarot card from the 78-card Rider-Waite deck. Draws and locks the first card if not yet drawn today; returns the same locked card on subsequent calls today.",
    tags: ['read'],
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {},
    },
  },
  {
    name: 'tarot_draw',
    description:
      'Draw tarot cards from the 78-card Rider-Waite deck. Supports "daily" (single card locked for today) and "timeline" (3-card Past/Present/Future spread).',
    tags: ['read'],
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        spread: {
          type: 'string',
          enum: ['daily', 'timeline'],
          description: 'Spread to draw: "daily" (single locked card) or "timeline" (Past / Present / Future).',
        },
        question: {
          type: 'string',
          description: 'Optional user question or topic for the reading.',
        },
      },
      required: ['spread'],
    },
  },
  {
    name: 'tarot_card_info',
    description:
      'Look up Rider-Waite tarot card imagery and upright/reversed meanings on demand by card ID (e.g. "major-00", "cups-05") or Chinese/English card name.',
    tags: ['read'],
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        card: {
          type: 'string',
          description: 'Card ID (e.g. "major-00", "wands-01") or card name in Chinese/English (e.g. "愚者", "The Fool", "圣杯五").',
        },
      },
      required: ['card'],
    },
  },
];

export class DailyTarotWorld implements World {
  readonly id = 'daily-tarot';
  private dailyLock: DailyLockRecord | undefined;

  constructor(private readonly opts: DailyTarotWorldOptions) {
    this.dailyLock = this.loadDailyLock();
  }

  /** 只报值；前缀文本一律来自 ENV_PROMPT.md 模板。 */
  envPromptVars(): Record<string, string> {
    const today = this.todayDate();
    const locked = this.dailyLock?.date === today ? this.dailyLock.card : undefined;
    const todayStatus = locked
      ? `今日已锁定：${locked.nameZh}（${locked.orientation === 'upright' ? '正位' : '逆位'}）`
      : '今日尚未抽牌';
    return {
      'daily-tarot.today': todayStatus,
      'daily-tarot.allowReversed': this.opts.cfg.allowReversed ? '开启' : '关闭',
    };
  }

  tools(): ToolDef[] {
    return [this.todayTool(), this.drawTool(), this.cardInfoTool()];
  }

  webUi(): WorldWebUiDecl {
    return {
      config: [DAILY_TAROT_CONFIG_GROUP],
      promptDocs: [
        {
          key: 'worlds.daily-tarot.envPrompt',
          title: 'Daily Tarot · 环境提示词',
          description: '每日塔罗 World 进 system 前缀的那一段。',
          path: ENV_PROMPT_FILE,
          role: 'envPrompt',
          vars: [
            { name: 'daily-tarot.today', description: '今日每日一抽的当前锁定状态。' },
            { name: 'daily-tarot.allowReversed', description: '当前是否允许抽到逆位。' },
          ],
        },
      ],
    };
  }

  async start(_host: WorldHost): Promise<void> {
    // 第一版暂不主动推送事件，保持纯工具按需调用。
  }

  async stop(): Promise<void> {}

  private todayDate(): string {
    return nowIso(this.opts.timezone).slice(0, 10);
  }

  private stateFilePath(): string | undefined {
    return this.opts.dataDir ? join(this.opts.dataDir, STATE_FILENAME) : undefined;
  }

  private loadDailyLock(): DailyLockRecord | undefined {
    const file = this.stateFilePath();
    if (!file || !existsSync(file)) return undefined;
    try {
      const raw = JSON.parse(readFileSync(file, 'utf8')) as PersistedState;
      if (raw.daily && typeof raw.daily.date === 'string' && raw.daily.card) {
        return raw.daily;
      }
    } catch {
      // 状态文件损坏时忽略，重新抽牌后覆盖写入。
    }
    return undefined;
  }

  private saveDailyLock(record: DailyLockRecord): void {
    this.dailyLock = record;
    const file = this.stateFilePath();
    if (!file || !this.opts.dataDir) return;
    mkdirSync(this.opts.dataDir, { recursive: true });
    const payload: PersistedState = { daily: record };
    writeFileSync(file, JSON.stringify(payload, null, 2), 'utf8');
  }

  private resolveDailyDraw(question?: string): string {
    const today = this.todayDate();
    if (this.dailyLock?.date === today) {
      return formatDrawnReading(today, SPREADS.daily, [this.dailyLock.card], {
        locked: true,
        alreadyDrawn: true,
        question,
      });
    }
    const [card] = drawFromDeck('daily', { allowReversed: this.opts.cfg.allowReversed });
    this.saveDailyLock({ date: today, card });
    return formatDrawnReading(today, SPREADS.daily, [card], {
      locked: true,
      alreadyDrawn: false,
      question,
    });
  }

  private todayTool(): ToolDef {
    return {
      ...DAILY_TAROT_TOOL_DECLS[0],
      handler: async () => this.resolveDailyDraw(),
    };
  }

  private drawTool(): ToolDef {
    return {
      ...DAILY_TAROT_TOOL_DECLS[1],
      handler: async (args) => {
        const spread = String(args.spread ?? '') as SpreadId;
        const question = typeof args.question === 'string' && args.question.trim()
          ? args.question.trim()
          : undefined;

        if (spread === 'daily') {
          return this.resolveDailyDraw(question);
        }
        if (spread === 'timeline') {
          const today = this.todayDate();
          const cards = drawFromDeck('timeline', { allowReversed: this.opts.cfg.allowReversed });
          return formatDrawnReading(today, SPREADS.timeline, cards, { question });
        }
        return {
          text: `不支持的牌阵 "${spread}"，可用牌阵：daily、timeline。`,
          failed: true,
        };
      },
    };
  }

  private cardInfoTool(): ToolDef {
    return {
      ...DAILY_TAROT_TOOL_DECLS[2],
      handler: async (args) => {
        const query = String(args.card ?? '').trim();
        const card = findTarotCard(query);
        if (!card) {
          return {
            text: `未找到塔罗牌 "${query}"，请传入牌 ID（如 major-00、cups-05）或中英文牌名。`,
            failed: true,
          };
        }
        const meaning = CARD_MEANINGS[card.id];
        const arcanaLabel = card.arcana === 'major' ? '大阿卡纳' : `小阿卡纳 · ${card.suit}`;
        const lines = [
          `${card.nameZh} (${card.nameEn}) [${card.id} | ${arcanaLabel}]`,
        ];
        if (meaning) {
          lines.push(`牌面意象: ${meaning.imagery}`);
          lines.push(`正位 (${card.uprightKeywords.join('、')}): ${meaning.upright}`);
          lines.push(`逆位 (${card.reversedKeywords.join('、')}): ${meaning.reversed}`);
        }
        return lines.join('\n');
      },
    };
  }
}
