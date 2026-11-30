import { DEFAULT_APPEARANCE, isAppearanceValue, type Appearance } from './appearance.ts';
/** 每日塔罗 World 的工具、选牌面板与本地状态。 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { EventEnvelope, RunPhase, ToolDef, World, WorldHost, WorldWebUiDecl } from 'cortico/core/types.ts';
import { nowIso } from 'cortico/core/util.ts';
import { DAILY_TAROT_CONFIG_GROUP, type DailyTarotConfigSection } from './config.ts';
import { findTarotCard, type TarotCard } from './deck.ts';
import { READING_NOTICE } from './reading-notice.ts';
import { describePosition } from './spread-catalog.ts';
import { isCardId, loadCardImage, TarotOverlay } from './overlay.ts';
import { CARD_MEANINGS } from './meanings.ts';
import { drawFromDeck, effectiveReversedRate, formatDrawnReading, isSpreadId, orientCard, shuffledDeck, SPREADS, SPREAD_DESCRIPTION, SPREAD_IDS, type DrawnCard, type DrawOptions, type SpreadId } from './spreads.ts';

const ENV_PROMPT_FILE = fileURLToPath(new URL('./ENV_PROMPT.md', import.meta.url));
const STATE_FILENAME = 'daily-tarot-state.json';

interface DailyLockRecord {
  date: string;
  card: DrawnCard;
}

export const TABLE_OPENED = 'daily-tarot.table-opened';

const QUICK_OPEN_COMMAND = /^(?:塔罗占卜|每日占卜|今日塔罗|今天的塔罗|每日塔罗|每日一抽|抽塔罗|抽张塔罗)[。！!？?\s」”]*$/u;
const LOCAL_OPEN_COMMAND = /^(?:请|麻烦)?(?:帮我)?(?:直接)?(?:打开|开启|唤起)(?:一下)?\s*(每日一抽|单张|时间流|二选一|身心灵|关系洞察|事业|学业|凯尔特十字|马蹄|年度回顾与展望|现状·行动·走向|助力·挑战·行动)\s*(?:塔罗)?(?:箱庭|牌桌)[，,。！!\s]*(?:我(?:想|要)?(?:自己|亲自)(?:选牌|抽牌|翻牌))?[。！!\s」”]*$/u;
const COMMAND_SPREADS: Record<string, SpreadId> = {
  每日一抽: 'daily', 单张: 'daily', 时间流: 'timeline', 二选一: 'choice',
  身心灵: 'mind_body_spirit', 关系洞察: 'relationship', 事业: 'career', 学业: 'career', 凯尔特十字: 'celtic_cross', 马蹄: 'horseshoe', 年度回顾与展望: 'year_ahead',
  '现状·行动·走向': 'situation_action', '助力·挑战·行动': 'resources_action',
};

export const READING_COMPLETED = 'daily-tarot.reading-completed';

interface Reading {
  date: string;
  spread: SpreadId;
  cards: DrawnCard[];
  question?: string;
  createdAt?: string;
  transcript?: string[];
}

interface PersistedState {
  dailyByDate: Record<string, DrawnCard>;
  readings: Reading[];
}

interface ReadingTranscript {
  state: 'waiting' | 'reading' | 'finished';
  lines: string[];
  cursor: number;
  archiveReading?: Reading;
}

interface PanelDraw {
  date: string;
  spread: SpreadId;
  deck: TarotCard[];
  options: DrawOptions;
  selected: Map<number, DrawnCard>;
  reading?: Reading;
  question?: string;
  deferSave?: boolean;
  saved?: boolean;
  delivery?: Promise<unknown>;
  transcript?: ReadingTranscript;
}

const READING_STYLES = {
  gentle: '温柔疗愈：用共情的语气与温和的建议。',
  objective: '客观直白：清楚区分牌意、推测和建议。',
  concise: '简短金句：用少量句子给出核心牌意和行动提示。',
};

export interface DailyTarotWorldOptions {
  /** `worlds.daily-tarot` 的活引用。 */
  cfg: DailyTarotConfigSection;
  persistAppearance?: (patch: Partial<Appearance>) => void;
  timezone: string;
  dataDir?: string;
}

/** 全部工具的声明；定义里的 describe 与 `tools()` 都取它。 */
export const DAILY_TAROT_TOOL_DECLS: ReadonlyArray<Omit<ToolDef, 'handler'>> = [
  {
    name: 'tarot_today',
    description:
      "Get today's locked Daily Tarot card from the configured Rider-Waite deck. Draws and locks the first card if not yet drawn today; returns the same locked card on subsequent calls today.",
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
      `Draw and save a Rider-Waite reading. Available spreads: ${SPREAD_DESCRIPTION}.`,
    tags: ['read'],
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        spread: {
          type: 'string',
          enum: SPREAD_IDS,
          description: SPREAD_DESCRIPTION,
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
  {
    name: 'tarot_history',
    description: '回查抽牌结果和当时保存的桌宠解牌原文。问最近五天用 days: 5（含今天的五个塔罗日期）；最近五条才用 limit: 5。',
    tags: ['read'],
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        date: { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$' },
        days: { type: 'integer', minimum: 1, maximum: 31, description: '最近几个塔罗日期，含当天。与 date 二选一。' },
        spread: { type: 'string', enum: SPREAD_IDS, description: '可选牌阵过滤；只查每日一抽用 daily。' },
        limit: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
      },
    },
  },
  {
    name: 'tarot_list_spreads',
    description: 'List the available tarot spreads with their card count, use cases, and position explanations.',
    tags: ['read'],
    parameters: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'tarot_open_table',
    description: '打开本机塔罗箱庭或浏览器牌桌。用户说「打开箱庭」「开桌」「我自己选牌」时调用。二选一用 choice。调用只打开选牌界面，等用户亲手翻牌。',
    tags: ['act'],
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        spread: { type: 'string', enum: SPREAD_IDS, description: SPREAD_DESCRIPTION },
        question: { type: 'string', maxLength: 1000 },
      },
      required: ['spread'],
    },
  },
];

export class DailyTarotWorld implements World {
  readonly id = 'daily-tarot';
  private state: PersistedState;
  private host?: WorldHost;
  private overlay?: TarotOverlay;
  private localChatCursor = 0;
  private activeTranscript?: ReadingTranscript;
  private commandOpen?: { spread: SpreadId; at: number; result: ReturnType<DailyTarotWorld['openTable']> };
  private readonly drafts = new Map<string, PanelDraw>();

  constructor(private readonly opts: DailyTarotWorldOptions) {
    this.state = this.loadState();
  }

  /** 只报值；前缀文本一律来自 ENV_PROMPT.md 模板。 */
  envPromptVars(): Record<string, string> {
    const today = this.todayDate();
    const locked = this.state.dailyByDate[today];
    const todayStatus = locked
      ? `今日已锁定：${locked.nameZh}（${locked.orientation === 'upright' ? '正位' : '逆位'}）`
      : '今日尚未抽牌';
    return {
      'daily-tarot.today': todayStatus,
      'daily-tarot.reversedRate': String(effectiveReversedRate(this.opts.cfg)),
      'daily-tarot.deckScope': this.opts.cfg.deckScope === 'major-only' ? '仅大阿卡纳' : '完整 78 张',
      'daily-tarot.dailyResetHour': String(this.resetHour()),
      'daily-tarot.readingStyle': READING_STYLES[this.opts.cfg.readingStyle] ?? READING_STYLES.gentle,
    };
  }

  tools(): ToolDef[] {
    return [this.todayTool(), this.drawTool(), this.cardInfoTool(), {
      ...DAILY_TAROT_TOOL_DECLS[3],
      handler: async (args) => {
        const { date, days, spread } = args;
        const limit = args.limit ?? (days === undefined && date === undefined ? 10 : 100);
        if ((date !== undefined && (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)))
          || (days !== undefined && (date !== undefined || typeof days !== 'number' || !Number.isInteger(days) || days < 1 || days > 31))
          || (spread !== undefined && !isSpreadId(spread))
          || typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1 || limit > 100) {
          return { text: '请提供有效日期、1–31 天或 1–100 条，日期与天数二选一。', failed: true };
        }
        const today = this.todayDate();
        const from = typeof days === 'number'
          ? new Date(Date.parse(today + 'T00:00:00Z') - (days - 1) * 86_400_000).toISOString().slice(0, 10)
          : undefined;
        const history = this.state.readings.filter((reading) => (!date || reading.date === date)
          && (!from || (reading.date >= from && reading.date <= today))
          && (!spread || spread === reading.spread));
        const results = history.slice(-limit).reverse();
        const parts = [
          from ? `查询范围：${from} 至 ${today}（含首尾）。` : '',
          history.length > limit ? `共 ${history.length} 条，返回最近 ${limit} 条。` : '',
          ...results.map((reading) => `${this.format(reading)}\n${reading.transcript?.length
            ? '当时的解牌原文：\n' + reading.transcript.join('\n')
            : '这条记录没有保存当时的解牌原文。'}`),
          results.length ? '' : '没有抽牌记录。',
        ];
        return parts.filter(Boolean).join('\n\n');
      },
    }, {
      ...DAILY_TAROT_TOOL_DECLS[4],
      handler: async () => SPREAD_IDS.map((id) => {
        const spread = SPREADS[id];
        const positions = spread.positions.map(({ index, labelZh }) =>
          `  ${index + 1}. ${labelZh}：${describePosition(id, index)}`).join('\n');
        return `${spread.nameZh}（${id}，${spread.positions.length} 张） · ${spread.use}\n${positions}`;
      }).join('\n\n'),
    }, {
      ...DAILY_TAROT_TOOL_DECLS[5],
      handler: async ({ spread, question }) => {
        if (!isSpreadId(spread)) return { text: '请先选择有效牌阵。', failed: true };
        const recent = this.commandOpen;
        if (recent?.spread === spread && !question && Date.now() - recent.at < 20_000) return recent.result;
        return this.openTable(spread, typeof question === 'string' ? question.trim().slice(0, 1000) : undefined);
      },
    }];
  }

  private async openTable(spread: SpreadId, question?: string): Promise<string | { text: string; failed: true }> {
    if (!this.overlay) return { text: '箱庭未就绪，可使用 WebUI 牌桌。', failed: true };
    try {
      const { url, mode } = await this.overlay.open(spread, question);
      if (mode === 'overlay') return '塔罗箱庭已打开，等待操作者选牌。';
      const status = mode === 'browser' ? '已尝试打开系统浏览器' : '请手动打开牌桌';
      return `${status}：${url}（本机链接，30 分钟内有效）`;
    } catch {
      return { text: '无法启动箱庭服务，可使用 WebUI 牌桌。', failed: true };
    }
  }

  onRunPhase(phase: RunPhase): void {
    const host = this.host;
    if (phase.state !== 'delivering' || !host) return;
    // The host calls this hook on its main loop stack. Read and open off that stack.
    queueMicrotask(() => {
      if (this.host !== host) return;
      void this.handleLocalOpenCommand(host).catch(() => host.log.warn('本机箱庭指令处理失败'));
    });
  }

  onEventsSettled(events: readonly EventEnvelope[], outcome: 'delivered' | 'discarded'): void {
    for (const event of events) {
      const token = event.meta?.tableToken;
      if (event.type !== READING_COMPLETED || typeof token !== 'string') continue;
      const transcript = this.drafts.get(token)?.transcript;
      if (!transcript || transcript.state !== 'waiting') continue;
      if (outcome === 'discarded') {
        transcript.state = 'finished';
        continue;
      }
      this.onTurnEnded();
      transcript.cursor = this.host?.store.latestCursor() ?? event.cursor;
      transcript.state = 'reading';
      const reading = this.drafts.get(token)?.reading;
      if (reading && this.state.readings.includes(reading)) transcript.archiveReading = reading;
      this.activeTranscript = transcript;
    }
  }

  onTurnEnded(): void {
    this.captureSpeech();
    const transcript = this.activeTranscript;
    this.activeTranscript = undefined;
    if (!transcript) return;
    transcript.state = 'finished';
    const reading = transcript.archiveReading;
    if (!reading || reading.transcript?.length || !transcript.lines.length) return;
    const index = this.state.readings.indexOf(reading);
    if (index < 0) return;
    const readings = [...this.state.readings];
    readings[index] = { ...reading, transcript: [...transcript.lines] };
    try {
      this.saveState({ ...this.state, readings });
    } catch {
      this.host?.log.warn('未能保存解牌原文');
    }
  }

  private captureToolReading(reading: Reading): void {
    const host = this.host;
    if (!host) return;
    if (this.activeTranscript) {
      // Two readings inside one turn have no reliable boundary in the spoken output.
      this.activeTranscript.archiveReading = undefined;
      return;
    }
    this.activeTranscript = {
      state: 'reading', lines: [], cursor: host.store.latestCursor(), archiveReading: reading,
    };
  }

  private captureSpeech(): void {
    const host = this.host;
    const transcript = this.activeTranscript;
    if (!host || !transcript || transcript.state !== 'reading') return;
    const toCursor = host.store.latestCursor();
    if (toCursor <= transcript.cursor) return;
    const events = host.store.range({ source: 'desktop-pet', fromCursor: transcript.cursor + 1, toCursor });
    transcript.cursor = toCursor;
    for (const event of events) {
      if (event.type === 'desktop-pet.message' || event.type === 'desktop-pet.speech' || event.type === 'desktop-pet.answer') {
        transcript.state = 'finished';
        return;
      }
      if (event.type !== 'desktop-pet.self' || event.meta?.kind !== 'say' || !Array.isArray(event.meta.beats)) continue;
      const spoken = event.meta.beats.map((beat) => typeof beat?.text === 'string' ? beat.text : '').join('');
      if (spoken.trim()) transcript.lines.push(spoken);
    }
  }

  private async handleLocalOpenCommand(host: WorldHost): Promise<void> {
    const latest = host.store.latestCursor();
    if (latest <= this.localChatCursor) return;
    const events = host.store.range({ source: 'desktop-pet', fromCursor: this.localChatCursor + 1, toCursor: latest, limit: 80 });
    this.localChatCursor = latest;
    const event = [...events].reverse().find((entry) => entry.type === 'desktop-pet.message'
      && (entry.senderKey === 'desktop-pet.chat' || entry.senderKey === 'desktop-pet.text')
      && (entry.meta?.via === 'chat' || entry.meta?.via === 'bubble')
      && entry.contextDelivery !== 'archive-only');
    const text = event?.meta?.text;
    const command = typeof text === 'string' ? text.trim() : '';
    const spreadName = LOCAL_OPEN_COMMAND.exec(command)?.[1];
    const spread = QUICK_OPEN_COMMAND.test(command) ? 'daily' : spreadName && COMMAND_SPREADS[spreadName];
    if (!event || !spread || !(Math.abs(Date.now() - Date.parse(event.ts)) <= 30_000)) return;
    const result = this.openTable(spread);
    this.commandOpen = { spread, at: Date.now(), result };
    const outcome = await result;
    if (this.host !== host) return;
    await host.pushEvent({
      type: TABLE_OPENED, source: this.id, ts: nowIso(this.opts.timezone),
      text: `本机已处理操作者的「${SPREADS[spread].nameZh}」开桌指令。实际结果：${typeof outcome === 'string' ? outcome : outcome.text}。根据这个结果回复操作者。`,
      meta: { requestCursor: event.cursor },
    }, { trigger: 'preempt' });
  }

  webUi(): WorldWebUiDecl {
    return {
      panels: [
        { id: 'tarot-table', title: '塔罗牌桌', description: READING_NOTICE },
        { id: 'tarot-guide', title: '使用手册' },
      ],
      invoke: async (panel, method, args) => {
        if (panel !== 'tarot-table') throw new Error('未知面板');
        return this.invokePanel(method, args);
      },
      config: [DAILY_TAROT_CONFIG_GROUP],
      promptDocs: [
        {
          key: 'worlds.daily-tarot.envPrompt',
          title: '环境提示词',
          description: '每日塔罗 World 进 system 前缀的那一段。',
          path: ENV_PROMPT_FILE,
          role: 'envPrompt',
          vars: [
            { name: 'daily-tarot.today', description: '今日每日一抽的当前锁定状态。' },
            { name: 'daily-tarot.reversedRate', description: '当前实际逆位概率。' },
            { name: 'daily-tarot.deckScope', description: '当前牌库范围。' },
            { name: 'daily-tarot.dailyResetHour', description: '世界时区的换日小时。' },
            { name: 'daily-tarot.readingStyle', description: '操作者偏好的解牌风格。' },
          ],
        },
      ],
    };
  }

  async start(host: WorldHost): Promise<void> {
    this.host = host;
    this.localChatCursor = host.store.latestCursor();
    this.overlay = new TarotOverlay(
      (method, args) => this.invokePanel(method, args, true),
      () => this.appearance(),
    );
  }

  async stop(): Promise<void> {
    this.onTurnEnded();
    this.host = undefined;
    this.commandOpen = undefined;
    await this.overlay?.close();
    this.overlay = undefined;
    this.drafts.clear();
  }

  private resetHour(): number {
    const hour = this.opts.cfg.dailyResetHour;
    return Number.isInteger(hour) && hour >= 0 && hour <= 23 ? hour : 0;
  }

  private todayDate(): string {
    const local = nowIso(this.opts.timezone);
    // Subtract from the wall-clock value so a DST transition cannot shift the boundary.
    const wallClock = Date.parse(local.slice(0, 23) + 'Z');
    return new Date(wallClock - this.resetHour() * 3_600_000).toISOString().slice(0, 10);
  }

  private stateFilePath(): string | undefined {
    return this.opts.dataDir ? join(this.opts.dataDir, STATE_FILENAME) : undefined;
  }

  private loadState(): PersistedState {
    const file = this.stateFilePath();
    if (file && existsSync(file)) {
      try {
        const raw = JSON.parse(readFileSync(file, 'utf8')) as Partial<PersistedState> & { daily?: DailyLockRecord };
        if (raw.dailyByDate && Array.isArray(raw.readings)) {
          return { dailyByDate: raw.dailyByDate, readings: raw.readings };
        }
        if (raw.daily?.card && /^\d{4}-\d{2}-\d{2}$/.test(raw.daily.date)) {
          const { date, card } = raw.daily;
          return { dailyByDate: { [date]: card }, readings: [{ date, spread: 'daily', cards: [card] }] };
        }
      } catch {
        // Ignore an unreadable state file and start with an empty history.
      }
    }
    return { dailyByDate: {}, readings: [] };
  }

  private saveReading(reading: Reading): void {
    reading.createdAt ??= nowIso(this.opts.timezone);
    this.saveState({
      dailyByDate: reading.spread === 'daily'
        ? { ...this.state.dailyByDate, [reading.date]: reading.cards[0] }
        : this.state.dailyByDate,
      readings: [...this.state.readings, reading],
    });
  }

  private saveState(next: PersistedState): void {
    const file = this.stateFilePath();
    if (file && this.opts.dataDir) {
      mkdirSync(this.opts.dataDir, { recursive: true });
      writeFileSync(file + '.tmp', JSON.stringify(next, null, 2), 'utf8');
      renameSync(file + '.tmp', file);
    }
    this.state = next;
  }

  private format(reading: Reading, alreadyDrawn = false): string {
    return formatDrawnReading(reading.date, SPREADS[reading.spread], reading.cards, {
      locked: reading.spread === 'daily',
      alreadyDrawn,
      question: reading.question,
    });
  }

  private formatWithReferences(reading: Reading, alreadyDrawn = false): string {
    const references = reading.cards.flatMap((card, index) => {
      const meaning = CARD_MEANINGS[card.cardId];
      if (!meaning) return [];
      const orientation = card.orientation === 'reversed' ? '逆位' : '正位';
      return [
        `- ${card.position.labelZh} · ${card.nameZh}（${orientation}）：${describePosition(reading.spread, index)}`,
        `  韦特画面：${meaning.imagery} 关键符号：${meaning.symbolism.join('、')}。`,
        `  元素：${meaning.element}。数字／阶位：${meaning.numerology}。`,
        `  ${orientation}参考：${meaning[card.orientation]}`,
      ];
    });
    return [this.format(reading, alreadyDrawn), ...(references.length ? ['', '本地韦特牌义参考', ...references] : [])].join('\n');
  }

  private resolveDailyDraw(question?: string): string {
    const date = this.todayDate();
    const existing = this.state.dailyByDate[date];
    const reading: Reading = {
      date, spread: 'daily', question,
      cards: existing ? [existing] : drawFromDeck('daily', this.opts.cfg),
    };
    if (!existing) {
      this.saveReading(reading);
      this.captureToolReading(reading);
    }
    return this.formatWithReferences(reading, Boolean(existing));
  }

  private appearance(): Appearance {
    const { theme, cardBack, cardFace } = this.opts.cfg;
    return {
      theme: isAppearanceValue('theme', theme) ? theme : DEFAULT_APPEARANCE.theme,
      cardBack: isAppearanceValue('cardBack', cardBack) ? cardBack : DEFAULT_APPEARANCE.cardBack,
      cardFace: isAppearanceValue('cardFace', cardFace) ? cardFace : DEFAULT_APPEARANCE.cardFace,
    };
  }

  private async invokePanel(method: string, [first, second]: unknown[], overlay = false): Promise<unknown> {
    if (method === 'settings') return this.appearance();
    if (method === 'appearance') {
      if (!this.opts.persistAppearance) throw new Error('保存外观设置不可用');
      if (first === 'theme' && isAppearanceValue(first, second)) this.opts.persistAppearance({ theme: second });
      else if (first === 'cardBack' && isAppearanceValue(first, second)) this.opts.persistAppearance({ cardBack: second });
      else if (first === 'cardFace' && isAppearanceValue(first, second)) this.opts.persistAppearance({ cardFace: second });
      else throw new Error('无效外观选项');
      return this.appearance();
    }
    if (method === 'card-image' && isCardId(first)) {
      const face = isAppearanceValue('cardFace', second) ? second : DEFAULT_APPEARANCE.cardFace;
      return { $binary: { mime: 'image/jpeg', base64: (await loadCardImage(first, face)).toString('base64') } };
    }
    if (method === 'history') {
      const date = this.todayDate();
      const month = first ?? date.slice(0, 7);
      if (typeof month !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error('月份格式无效');
      const readings = this.state.readings.filter((reading) => reading.date.slice(0, 7) === month);
      return { date, month, readings: readings.reverse() };
    }
    if (method === 'shuffle') {
      if (!isSpreadId(first)) throw new Error('未知牌阵');
      const options = { ...this.opts.cfg };
      const date = this.todayDate();
      const token = randomUUID();
      const deck = shuffledDeck(options);
      if (this.drafts.size >= 64) this.drafts.delete(this.drafts.keys().next().value!);
      this.drafts.set(token, {
        date, spread: first, deck, options, selected: new Map(),
        question: typeof second === 'string' ? second.trim().slice(0, 1000) || undefined : undefined,
        deferSave: overlay && first !== 'daily',
      });
      return {
        token, size: deck.length,
        positions: SPREADS[first].positions,
      };
    }

    const draft = typeof first === 'string' ? this.drafts.get(first) : undefined;
    if (!draft) throw new Error('本轮选牌已失效，请重新洗牌');
    if (method === 'reveal') {
      if (draft.spread === 'daily' && draft.date !== this.todayDate() && !draft.reading) {
        throw new Error('每日一抽已刷新，请重新洗牌');
      }
      if (typeof second !== 'number' || !Number.isInteger(second) || !draft.deck[second]) throw new Error('牌位无效');
      const previous = draft.selected.get(second);
      if (previous) return { card: previous, complete: Boolean(draft.reading) };

      const position = SPREADS[draft.spread].positions[draft.selected.size];
      if (!position) throw new Error('本轮翻牌已完成');
      const locked = draft.spread === 'daily' ? this.state.dailyByDate[draft.date] : undefined;
      const card = locked ?? orientCard(draft.deck[second], position, draft.options);
      const complete = position.index === SPREADS[draft.spread].positions.length - 1;
      if (complete) {
        const reading: Reading = {
          date: draft.date, spread: draft.spread, cards: [...draft.selected.values(), card],
          question: draft.question,
        };
        if (!locked && !draft.deferSave) this.saveReading(reading);
        draft.saved = Boolean(locked) || !draft.deferSave;
        draft.reading = reading;
      }
      draft.selected.set(second, card);
      return { card, complete };
    }
    if (method === 'transcript' && draft.transcript) {
      this.captureSpeech();
      const { state, lines } = draft.transcript;
      return { state, lines };
    }
    if (method === 'publish' && draft.reading && this.host) {
      if (!draft.saved) {
        this.saveReading(draft.reading);
        draft.saved = true;
      }
      if (!draft.delivery) draft.transcript = { state: 'waiting', lines: [], cursor: 0 };
      draft.delivery ??= this.host.pushEvent({
        type: READING_COMPLETED,
        ts: nowIso(this.opts.timezone),
        source: this.id,
        text: `操作者在塔罗牌桌完成翻牌。请在同一轮通过桌宠的说话功能解读以下结果。牌桌会同步你实际说出的文字。按「逐牌：画面与牌位 → 整副牌的联系（多张牌）→ 一个反思问题」输出；对方视角只谈可观察的互动，未来只谈条件情景。\n${READING_NOTICE}\n${this.formatWithReferences(draft.reading)}`,
        meta: { tableToken: first },
      }, { trigger: 'flush' }).catch((error) => {
        draft.delivery = undefined;
        draft.transcript = undefined;
        throw error;
      });
      await draft.delivery;
      return { delivered: true };
    }
    throw new Error('当前无法执行该牌桌操作');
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
        const spread = args.spread;
        const question = typeof args.question === 'string' && args.question.trim()
          ? args.question.trim()
          : undefined;

        if (spread === 'daily') {
          return this.resolveDailyDraw(question);
        }
        if (isSpreadId(spread)) {
          const reading = {
            date: this.todayDate(), spread, cards: drawFromDeck(spread, this.opts.cfg), question,
          };
          this.saveReading(reading);
          this.captureToolReading(reading);
          return this.formatWithReferences(reading);
        }
        return {
          text: `不支持的牌阵 "${String(spread ?? '')}"，可用牌阵：${SPREAD_IDS.join('、')}。`,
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
          lines.push(`元素: ${meaning.element} | 数字／阶位: ${meaning.numerology}`);
          lines.push(`视觉符号: ${meaning.symbolism.join('、')}`);
          lines.push(`牌面意象: ${meaning.imagery}`);
          lines.push(`正位 (${card.uprightKeywords.join('、')}): ${meaning.upright}`);
          lines.push(`逆位 (${card.reversedKeywords.join('、')}): ${meaning.reversed}`);
        }
        return lines.join('\n');
      },
    };
  }
}
