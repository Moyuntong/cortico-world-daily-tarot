import { recommendSpread } from '../spread-recommendation.ts';
import { APPEARANCE_OPTIONS, DEFAULT_APPEARANCE, type Appearance } from '../appearance.ts';
import type { WebUiClientBundle, WebUiPanelContext } from 'cortico/web/shared/client-panel.ts';
import type { DrawnCard } from '../spreads.ts';
import { SPREADS, SPREAD_IDS, SPREAD_LAYOUTS, type SpreadId, type SpreadPosition } from '../spread-catalog.ts';
import './style.css';

interface Table {
  token: string;
  size: number;
  positions: SpreadPosition[];
}

interface History {
  date: string;
  month: string;
  readings: { date: string; cards: DrawnCard[]; spread: string; question?: string; createdAt?: string; transcript?: string[] }[];
}

export interface TableContext {
  root: HTMLElement;
  signal: AbortSignal;
  invoke<T = unknown>(method: string, args?: unknown[]): Promise<T>;
  cardImage(id: string, face: Appearance['cardFace']): Promise<string>;
  every(callback: () => void, ms: number): () => void;
  watchAppearance(callback: (appearance: Appearance) => void): void;
}

interface TableOptions {
  spread?: SpreadId;
  question?: string;
  close?: () => void;
}

function element<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string | null, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}

function makeButton(label: string, primary = false): HTMLButtonElement {
  const node = element('button', primary ? 'tarot-button tarot-primary' : 'tarot-button', label);
  node.type = 'button';
  return node;
}

function cardLabel(card: DrawnCard): string {
  return `${card.nameZh} · ${card.orientation === 'reversed' ? '逆位' : '正位'}`;
}

export function mountTable(ctx: TableContext, options: TableOptions = {}): void {
  const { signal } = ctx;
  const root = element('div', 'daily-tarot');
  let appearance = DEFAULT_APPEARANCE;
  const table = element('section', 'tarot-section');
  const archive = element('section', 'tarot-section');
  const header = element('header', 'tarot-header');
  header.append(element('h2', null, '塔罗箱庭'));
  if (options.close) {
    const close = makeButton('关闭');
    close.classList.add('tarot-close');
    close.addEventListener('click', options.close, { signal });
    header.append(close);
  }
  const customization = element('details', 'tarot-appearance');
  customization.append(element('summary', null, '外观'));
  const fields = element('div', 'tarot-appearance-fields');
  const feedback = element('small', 'tarot-appearance-status');
  feedback.setAttribute('role', 'status');
  const labels = { theme: '背景', cardBack: '牌背', cardFace: '牌面' } as const;
  const selectors = new Map<keyof Appearance, HTMLSelectElement>();
  for (const key of Object.keys(labels) as Array<keyof Appearance>) {
    const field = element('label', null, labels[key]);
    const select = element('select');
    select.disabled = true;
    for (const [value, label] of Object.entries(APPEARANCE_OPTIONS[key])) {
      const option = element('option', null, label);
      option.value = value;
      select.append(option);
    }
    selectors.set(key, select);
    select.addEventListener('change', async () => {
      for (const input of selectors.values()) input.disabled = true;
      feedback.textContent = '';
      try {
        const updated = await ctx.invoke<Appearance>('appearance', [key, select.value]);
        if (!signal.aborted) applyAppearance(updated);
      } catch {
        if (!signal.aborted) {
          select.value = appearance[key];
          feedback.textContent = '外观未能保存，请重试。';
        }
      } finally {
        if (!signal.aborted) for (const input of selectors.values()) input.disabled = false;
      }
    }, { signal });
    field.append(select);
    fields.append(field);
  }
  customization.append(fields, feedback);
  table.append(header, customization);
  const choices = element('div', 'tarot-choices');
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', '选择牌阵');
  let spread = options.spread ?? 'daily';
  let manualSelection = Boolean(options.spread && options.spread !== 'daily');
  const spreadButtons = SPREAD_IDS.map((id) => {
    const spec = SPREADS[id];
    const choice = makeButton(spec.nameZh);
    choice.dataset.spread = id;
    choice.setAttribute('aria-pressed', String(id === spread));
    choice.append(element('small', null, `${spec.positions.length} 张 · ${spec.use}`));
    choices.append(choice);
    return choice;
  });
  const questionField = element('div', 'tarot-question-field');
  const questionLabel = element('label', null, '想聊的问题（选填）');
  const question = element('textarea');
  question.rows = 2;
  question.maxLength = 1000;
  question.value = options.question ?? '';
  question.placeholder = '例如：最近在两个项目之间犹豫，我想理清自己在意什么。';
  questionLabel.append(question);
  const suggestion = element('p', 'tarot-spread-suggestion');
  suggestion.setAttribute('role', 'status');
  suggestion.hidden = true;
  questionField.append(questionLabel, element('small', null, '可写下背景或此刻的想法。洗牌时使用，随该次新记录保存在本地。'));
  const shuffle = makeButton('洗牌', true);
  shuffle.classList.add('tarot-shuffle');
  const quickShuffle = makeButton('按当前牌阵洗牌', true);
  quickShuffle.classList.add('tarot-shuffle');
  quickShuffle.hidden = true;
  quickShuffle.addEventListener('click', () => shuffle.click(), { signal });
  const suggestionRow = element('div', 'tarot-suggestion-row');
  suggestionRow.append(suggestion, quickShuffle);
  questionField.append(suggestionRow);
  const retry = makeButton('重试发送解牌请求');
  retry.hidden = true;
  const controls = element('div', 'tarot-controls');
  controls.append(shuffle, retry);
  const status = element('p', 'tarot-status', '选择牌阵后洗牌。');
  status.setAttribute('role', 'status');
  const board = element('div', 'daily-tarot-board');
  const results = element('div', 'tarot-results');
  const stage = element('div', 'tarot-stage');
  stage.append(board, results);
  const reading = element('section', 'tarot-reading');
  reading.hidden = true;
  const readingStatus = element('p', 'tarot-status');
  readingStatus.setAttribute('role', 'status');
  const transcript = element('div', 'tarot-transcript');
  transcript.setAttribute('role', 'log');
  transcript.setAttribute('aria-label', '桌宠的解牌文字');
  reading.append(element('h3', null, '桌宠解牌'), readingStatus, transcript);
  const notice = element('footer', 'tarot-reading-notice', '塔罗仅供自我观察，不构成指导意见，请勿用于重大决策。');
  table.append(questionField, choices, controls, status, stage, reading, notice);
  root.append(table);
  ctx.root.append(root);

  const month = element('input', 'tarot-month');
  month.type = 'month';
  month.setAttribute('aria-label', '选择月份');
  const calendar = element('div', 'daily-tarot-calendar');
  const records = element('div', 'daily-tarot-records');
  const historyStatus = element('p', 'tarot-status');
  historyStatus.setAttribute('role', 'status');
  const monthStats = element('p', 'tarot-history-stats');
  const navigator = element('div', 'tarot-history-nav');
  const previous = makeButton('上月');
  const nextMonth = makeButton('下月');
  const today = makeButton('今天');
  const refresh = makeButton('刷新');
  navigator.append(previous, month, nextMonth, today, refresh);
  const calendarPanel = element('div', 'tarot-history-calendar-panel');
  calendarPanel.append(navigator, monthStats, calendar);
  const historyGrid = element('div', 'tarot-history-grid');
  historyGrid.append(calendarPanel, records);
  archive.append(element('h2', null, '抽牌日历与历史'), historyStatus, historyGrid);
  if (!options.close) root.append(archive);

  let current: Table | undefined;
  let revealed = 0;
  let busy = false;
  let finished = false;
  let historyRequest = 0;
  let selectedDate: string | undefined;
  let history: History | undefined;
  let stopReading: (() => void) | undefined;

  function applyAppearance(next: Appearance): void {
    const changed = appearance.cardFace !== next.cardFace;
    appearance = next;
    root.dataset.theme = next.theme;
    root.dataset.cardBack = next.cardBack;
    for (const [key, input] of selectors) input.value = next[key];
    if (changed) {
      for (const image of root.querySelectorAll<HTMLImageElement>('img[data-card-id]')) {
        if (!image.closest('details:not([open])')) void loadFace(image);
      }
    }
  }

  async function loadFace(image: HTMLImageElement): Promise<void> {
    const face = appearance.cardFace;
    try {
      const source = await ctx.cardImage(image.dataset.cardId!, face);
      if (!signal.aborted && image.isConnected && appearance.cardFace === face) image.src = source;
    } catch {
      if (!signal.aborted && appearance.cardFace === face && !image.getAttribute('src')) {
        image.alt = '牌图暂不可用';
      }
    }
  }

  applyAppearance(DEFAULT_APPEARANCE);
  ctx.watchAppearance((updated) => {
    applyAppearance(updated);
    for (const input of selectors.values()) input.disabled = false;
  });

  function updateRecommendation(): void {
    const recommended = recommendSpread(question.value);
    if (!manualSelection && !current) spread = recommended?.spread ?? options.spread ?? 'daily';
    suggestion.hidden = !question.value.trim();
    quickShuffle.hidden = !recommended;
    suggestion.textContent = recommended
      ? `推荐「${SPREADS[recommended.spread].nameZh}」。${recommended.reason}${spread !== recommended.spread ? ` 当前选择：${SPREADS[spread].nameZh}。` : ''}`
      : '还看不出更适合哪种牌阵。可以补一句你想比较、回顾或理清什么，也可以直接选。';
    for (const button of spreadButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.spread === spread));
      button.dataset.recommended = String(button.dataset.spread === recommended?.spread);
    }
  }

  question.addEventListener('input', updateRecommendation, { signal });
  updateRecommendation();

  function showSlots(id: SpreadId): void {
    const layout = SPREAD_LAYOUTS[id];
    results.style.setProperty('--layout-columns', String(Math.max(...layout.map(([x]) => x)) + 2));
    results.dataset.spread = id;
    stage.dataset.large = String(layout.length >= 7);
    results.replaceChildren(...SPREADS[id].positions.map((position) => {
      const [x, y] = layout[position.index];
      const slot = element('div', 'tarot-slot');
      slot.style.gridColumn = `${x + 1} / span 2`;
      slot.style.gridRow = String(y + 1);
      const outline = element('div', 'tarot-slot-outline', String(position.index + 1));
      outline.setAttribute('aria-hidden', 'true');
      slot.append(outline, element('small', 'tarot-slot-label', position.labelZh));
      return slot;
    }));
  }

  function moveIntoSlot(scene: HTMLElement, source: DOMRect): Promise<void> {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || typeof scene.animate !== 'function') return Promise.resolve();
    const target = scene.getBoundingClientRect();
    if (!target.width || !target.height) return Promise.resolve();
    const animation = scene.animate([
      { transform: `translate(${source.left - target.left}px, ${source.top - target.top}px) scale(${source.width / target.width}, ${source.height / target.height})` },
      { transform: 'none' },
    ], { duration: 460, easing: 'cubic-bezier(.22,.72,.24,1)' });
    return animation.finished.then(() => undefined, () => undefined);
  }

  function resetReading(): void {
    stopReading?.();
    stopReading = undefined;
    transcript.replaceChildren();
    reading.hidden = true;
    delete stage.dataset.complete;
    board.hidden = false;
  }

  function watchReading(token: string): void {
    stopReading?.();
    readingStatus.textContent = '等待桌宠解牌…';
    let pending = false;
    let count = 0;
    const refresh = async () => {
      if (pending) return;
      pending = true;
      try {
        const result = await ctx.invoke<{ state: string; lines: string[] }>('transcript', [token]);
        if (signal.aborted || current?.token !== token || reading.hidden) return;
        for (const line of result.lines.slice(count)) transcript.append(element('p', null, line));
        count = result.lines.length;
        if (result.state === 'finished') {
          readingStatus.textContent = count ? '' : '这轮没有收到桌宠的解牌文字。';
          stopReading?.();
          if (!options.close) void loadHistory();
        } else if (count) readingStatus.textContent = '桌宠正在解牌…';
      } catch {
        if (!signal.aborted && current?.token === token) readingStatus.textContent = '暂时无法同步解牌，正在重试…';
      } finally {
        pending = false;
      }
    };
    stopReading = ctx.every(() => { void refresh(); }, 600);
    void refresh();
  }

  function showRecords(): void {
    if (!history) return;
    for (const day of calendar.querySelectorAll<HTMLButtonElement>('[data-date]')) {
      day.setAttribute('aria-pressed', String(day.dataset.date === selectedDate));
    }
    const entries = history.readings.filter((entry) => !selectedDate || selectedDate === entry.date);
    const heading = element('div', 'tarot-history-heading');
    heading.append(element('h3', null, selectedDate ?? '本月记录'), element('span', null, `${entries.length} 条`));
    records.replaceChildren(heading);
    if (selectedDate) {
      const clear = makeButton('查看整月');
      clear.dataset.clearDate = '';
      heading.append(clear);
    }
    if (!entries.length) records.append(element('p', 'tarot-history-empty', selectedDate ? '这一天没有抽牌记录。' : '这个月还没有抽牌记录。'));
    entries.forEach((entry, index) => {
      const item = element('details', 'tarot-history-entry');
      const summary = element('summary');
      const name = SPREADS[entry.spread as SpreadId]?.nameZh ?? entry.spread;
      summary.append(element('strong', null, name));
      const time = entry.createdAt?.slice(11, 16);
      summary.append(element('small', null, [entry.date, time, `${entry.cards.length} 张`, entry.transcript?.length ? '含解牌原文' : ''].filter(Boolean).join(' · ')));
      item.append(summary);
      const content = element('div', 'tarot-history-entry-body');
      if (entry.question) content.append(element('p', 'tarot-question', entry.question));
      const cards = element('div', 'tarot-history-cards');
      for (const card of entry.cards) {
        const figure = element('figure');
        const img = element('img');
        img.dataset.cardId = card.cardId;
        img.dataset.orientation = card.orientation;
        img.alt = card.nameZh;
        const caption = element('figcaption');
        caption.append(element('small', null, card.position.labelZh), element('strong', null, cardLabel(card)));
        figure.append(img, caption);
        cards.append(figure);
      }
      content.append(cards);
      if (entry.transcript?.length) {
        const original = element('div', 'tarot-history-transcript');
        original.append(element('h4', null, '当时的解牌'));
        for (const line of entry.transcript) original.append(element('p', null, line));
        content.append(original);
      } else {
        content.append(element('p', 'tarot-history-missing', '这条记录没有保存当时的解牌原文。'));
      }
      item.append(content);
      records.append(item);
      const loadImages = () => {
        for (const img of cards.querySelectorAll('img')) void loadFace(img);
      };
      if (index === 0) {
        item.open = true;
        loadImages();
      } else item.addEventListener('toggle', () => { if (item.open) loadImages(); });
    });
  }

  async function loadHistory(targetMonth = month.value): Promise<void> {
    const request = ++historyRequest;
    historyStatus.textContent = '正在载入历史…';
    try {
      const result = await ctx.invoke<History>('history', targetMonth ? [targetMonth] : []);
      if (signal.aborted || request !== historyRequest) return;
      history = result;
      month.value = result.month;
      if (selectedDate && !selectedDate.startsWith(result.month + '-')) selectedDate = undefined;
      calendar.replaceChildren(...['日', '一', '二', '三', '四', '五', '六'].map((day) => element('span', 'tarot-calendar-weekday', day)));
      const start = new Date(`${result.month}-01T00:00:00Z`);
      const end = new Date(start);
      end.setUTCMonth(end.getUTCMonth() + 1, 0);
      for (let i = 0; i < start.getUTCDay(); i++) calendar.append(element('span'));
      const counts = new Map<string, number>();
      const daily = new Map<string, DrawnCard>();
      for (const entry of result.readings) {
        counts.set(entry.date, (counts.get(entry.date) ?? 0) + 1);
        if (entry.spread === 'daily') daily.set(entry.date, entry.cards[0]);
      }
      monthStats.textContent = `${counts.size} 天有记录 · ${result.readings.length} 次抽牌`;
      for (let i = 1; i <= end.getUTCDate(); i++) {
        const date = `${result.month}-${String(i).padStart(2, '0')}`;
        const card = daily.get(date);
        const count = counts.get(date) ?? 0;
        const day = makeButton(String(i));
        day.dataset.date = date;
        day.dataset.hasDraw = String(count > 0);
        day.setAttribute('aria-label', [date, count ? `${count} 条记录` : '无记录', card ? cardLabel(card) : ''].filter(Boolean).join('，'));
        if (date === result.date) day.setAttribute('aria-current', 'date');
        if (count) day.append(element('span', 'tarot-calendar-count', `${count} 次`));
        if (card) day.append(element('span', 'tarot-calendar-card', card.nameZh));
        calendar.append(day);
      }
      historyStatus.textContent = '';
      showRecords();
    } catch {
      if (!signal.aborted && request === historyRequest) {
        month.value = history?.month ?? '';
        historyStatus.textContent = '读取历史失败，可以点击「刷新」重试。';
      }
    }
  }

  function shiftMonth(offset: number): void {
    if (!history) return;
    const target = new Date(history.month + '-01T00:00:00Z');
    target.setUTCMonth(target.getUTCMonth() + offset);
    selectedDate = undefined;
    void loadHistory(target.toISOString().slice(0, 7));
  }

  function setBusy(value: boolean): void {
    busy = value;
    shuffle.disabled = quickShuffle.disabled = retry.disabled = question.disabled = value;
    for (const choice of spreadButtons) choice.disabled = value;
    for (const button of board.querySelectorAll('button')) {
      button.disabled = value || finished || button.dataset.revealed === 'true';
    }
  }

  async function publish(): Promise<void> {
    if (!current) return;
    try {
      await ctx.invoke('publish', [current.token]);
      if (signal.aborted) return;
      retry.hidden = true;
      status.textContent = '翻牌完成';
      watchReading(current.token);
    } catch {
      if (signal.aborted) return;
      retry.hidden = false;
      status.textContent = '牌阵已保存，发送解牌请求失败。';
      readingStatus.textContent = '可以重试发送解牌请求。';
    }
  }

  shuffle.addEventListener('click', async () => {
    setBusy(true);
    try {
      const next = await ctx.invoke<Table>('shuffle', [spread, question.value.trim()]);
      if (signal.aborted) return;
      resetReading();
      current = next;
      revealed = 0;
      finished = false;
      retry.hidden = true;
      board.replaceChildren();
      showSlots(spread);
      // Leave a wider exposed edge on every card when the fan shares the table with a large spread.
      const rowSize = next.positions.length >= 7 ? 16 : 26;
      for (let start = 0; start < next.size; start += rowSize) {
        const count = Math.min(rowSize, next.size - start);
        const fan = element('div', 'tarot-fan');
        for (let offset = 0; offset < count; offset++) {
          const index = start + offset;
          const button = element('button', 'daily-tarot-card', '✦');
          button.type = 'button';
          button.dataset.index = String(index);
          const fraction = count === 1 ? 0 : offset / (count - 1) * 2 - 1;
          button.style.setProperty('--offset', String(fraction));
          button.style.setProperty('--arc', String(fraction ** 2));
          button.setAttribute('aria-label', `翻开第 ${index + 1} 张牌背`);
          fan.append(button);
        }
        board.append(fan);
      }
      status.textContent = `请选择 ${next.positions.length} 张牌 · ${next.positions[0].labelZh}`;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      controls.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
    } catch {
      if (!signal.aborted) status.textContent = '洗牌失败，请重试。';
    } finally {
      if (!signal.aborted) setBusy(false);
    }
  }, { signal });

  choices.addEventListener('click', (event) => {
    const selected = (event.target as Element).closest<HTMLButtonElement>('[data-spread]');
    if (!selected || busy) return;
    manualSelection = true;
    if (selected.dataset.spread === spread) return;
    spread = selected.dataset.spread as SpreadId;
    for (const choice of spreadButtons) choice.setAttribute('aria-pressed', String(choice === selected));
    resetReading();
    current = undefined;
    retry.hidden = true;
    board.replaceChildren();
    results.replaceChildren();
    status.textContent = '点击洗牌开始。';
    updateRecommendation();
  }, { signal });

  board.addEventListener('click', async (event) => {
    const button = (event.target as Element).closest('button');
    if (!button || !current || busy || finished || button.dataset.revealed) return;
    setBusy(true);
    try {
      const { card, complete } = await ctx.invoke<{ card: DrawnCard; complete: boolean }>(
        'reveal', [current.token, Number(button.dataset.index)],
      );
      if (signal.aborted) return;
      const source = button.getBoundingClientRect();
      button.dataset.revealed = 'true';
      button.setAttribute('aria-label', `${card.position.labelZh} · ${cardLabel(card)}`);
      const result = element('figure', 'tarot-result');
      const scene = element('div', 'tarot-flip-scene');
      const flip = element('div', 'tarot-flip');
      flip.append(element('div', 'tarot-flip-back', '✦'));
      const front = element('div', 'tarot-flip-front');
      const img = element('img');
      img.alt = card.nameEn;
      img.dataset.orientation = card.orientation;
      img.dataset.cardId = card.cardId;
      front.append(img);
      flip.append(front);
      scene.append(flip);
      const caption = element('figcaption');
      caption.append(element('small', null, card.position.labelZh), element('strong', null, card.nameZh),
        element('span', 'tarot-orientation', card.orientation === 'reversed' ? '逆位' : '正位'));
      result.append(scene, caption);
      const slot = results.children[card.position.index];
      slot.replaceChildren(result);
      void loadFace(img);
      revealed += 1;
      finished = complete;
      if (complete) {
        stage.dataset.complete = 'true';
        board.hidden = true;
        reading.hidden = false;
        readingStatus.textContent = '正在发送解牌请求…';
        status.textContent = '翻牌完成，正在发送解牌请求。';
        const token = current.token;
        void moveIntoSlot(scene, source).then(() => {
          if (signal.aborted || current?.token !== token) return;
          const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
          const target = stage.getBoundingClientRect().height > window.innerHeight * .72 ? reading : stage;
          target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
        });
        if (!options.close) void loadHistory();
        await publish();
      } else {
        void moveIntoSlot(scene, source);
        status.textContent = `下一张 · ${current.positions[revealed].labelZh}`;
      }
    } catch (error) {
      if (!signal.aborted) status.textContent = error instanceof Error ? error.message : '翻牌失败，请重试。';
    } finally {
      if (!signal.aborted) setBusy(false);
    }
  }, { signal });

  retry.addEventListener('click', async () => {
    setBusy(true);
    await publish();
    if (!signal.aborted) setBusy(false);
  }, { signal });

  previous.addEventListener('click', () => shiftMonth(-1), { signal });
  nextMonth.addEventListener('click', () => shiftMonth(1), { signal });
  today.addEventListener('click', () => {
    selectedDate = history?.date;
    void loadHistory('');
  }, { signal });
  refresh.addEventListener('click', () => { void loadHistory(); }, { signal });
  month.addEventListener('change', () => {
    selectedDate = undefined;
    void loadHistory();
  }, { signal });
  calendar.addEventListener('click', (event) => {
    const date = (event.target as Element).closest('button')?.dataset.date;
    if (!date) return;
    selectedDate = selectedDate === date ? undefined : date;
    showRecords();
  }, { signal });
  records.addEventListener('click', (event) => {
    if (!(event.target as Element).closest('[data-clear-date]')) return;
    selectedDate = undefined;
    showRecords();
  }, { signal });
  if (!options.close) void loadHistory();
}

function mount(ctx: WebUiPanelContext): void {
  const images = new Map<string, Promise<string>>();
  const urls = new Set<string>();
  ctx.signal.addEventListener('abort', () => {
    for (const url of urls) URL.revokeObjectURL(url);
  }, { once: true });

  mountTable({
    root: ctx.root,
    signal: ctx.signal,
    invoke: (method, args) => ctx.invoke(method, args),
    cardImage(id, face) {
      const key = `${face}/${id}`;
      let pending = images.get(key);
      if (!pending) {
        pending = ctx.invokeBinary('card-image', [id, face]).then((blob) => {
          if (ctx.signal.aborted) throw new Error('Panel closed');
          const url = URL.createObjectURL(blob);
          urls.add(url);
          return url;
        }).catch((error) => {
          images.delete(key);
          throw error;
        });
        images.set(key, pending);
      }
      return pending;
    },
    every(callback, ms) {
      const timer = ctx.interval(callback, ms);
      return () => timer.dispose();
    },
    watchAppearance(callback) {
      const refresh = async () => {
        try {
          const settings = await ctx.invoke<Appearance>('settings');
          if (!ctx.signal.aborted) callback(settings);
        } catch { /* Keep the last theme while the connection is unavailable. */ }
      };
      void refresh();
      ctx.interval(() => { void refresh(); }, 2000);
    },
  });
}

function mountGuide(ctx: WebUiPanelContext): void {
  const root = element('div', 'daily-tarot');
  const guide = element('section', 'tarot-section tarot-guide');
  guide.append(element('h2', null, '使用手册'));
  const instructions = [
    ['呼出箱庭', '在 Coo 聊天里单独发「今日塔罗」「每日占卜」或「塔罗占卜」。也可以说「打开二选一塔罗箱庭，我自己选牌」，或从扩展的「塔罗牌桌」开始。'],
    ['写问题，选牌阵', '问题可留空。填写后会高亮一个推荐牌阵，并说明理由。你可以用推荐，也可以点选其他牌阵，再点洗牌。'],
    ['亲手翻牌', '从牌扇里点牌，牌会逐张进入右侧对应位置。翻完会自动滚到成阵或解牌区域。每日一抽当天锁定。'],
    ['读解牌和回顾', '箱庭会显示 Coo 实际说出的文字，右上角可以关闭。在抽牌日历查看记录，或问 Coo「最近五天我抽了什么，当时怎么解的？」。没有存档原文的旧记录会注明。'],
  ];
  const steps = element('ol');
  for (const [title, body] of instructions) {
    const item = element('li');
    item.append(element('strong', null, title), element('p', null, body));
    steps.append(item);
  }
  guide.append(steps, element('p', 'tarot-reading-notice', '塔罗仅供自我观察，不构成指导意见，请勿用于重大决策。'));
  root.append(guide);
  ctx.root.append(root);
}

export default { panels: { 'tarot-table': { mount }, 'tarot-guide': { mount: mountGuide } } } satisfies WebUiClientBundle;
