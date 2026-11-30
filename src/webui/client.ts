import type { WebUiClientBundle, WebUiPanelContext } from 'cortico/web/shared/client-panel.ts';
import type { DrawnCard, SpreadPosition } from '../spreads.ts';
import './style.css';

interface Table {
  token: string;
  size: number;
  positions: SpreadPosition[];
}

interface History {
  date: string;
  month: string;
  readings: { date: string; cards: DrawnCard[]; spread: string; question?: string }[];
}

const spreads = {
  daily: '每日一抽',
  timeline: '时间流',
  choice: '二选一',
  mind_body_spirit: '身心灵圣三角',
  relationship: '关系洞察',
  career: '事业／学业',
};

function cardLabel(card: DrawnCard): string {
  return `${card.nameZh} · ${card.orientation === 'reversed' ? '逆位' : '正位'}`;
}

function mount(ctx: WebUiPanelContext): void {
  const { ui, signal } = ctx;
  const table = ui.sheet({ title: '塔罗牌桌' });
  const archive = ui.sheet({ title: '抽牌日历与历史' });
  const spread = ui.select({
    value: 'daily',
    options: Object.entries(spreads).map(([value, label]) => ({ value, label })),
  });
  const shuffle = ui.button('洗牌', { variant: 'primary' });
  const retry = ui.button('重试发送解牌请求');
  retry.hidden = true;
  const controls = ui.actions();
  controls.append(ui.field('牌阵', spread), shuffle, retry);
  const status = ui.h('p', null, '选择牌阵后洗牌。');
  status.setAttribute('role', 'status');
  const board = ui.h('div', 'daily-tarot-board');
  table.body.append(controls, status, board);

  const month = ui.h('input', 'field');
  month.type = 'month';
  const calendar = ui.h('div', 'daily-tarot-calendar');
  const records = ui.h('div', 'daily-tarot-records');
  const historyStatus = ui.h('p');
  historyStatus.setAttribute('role', 'status');
  archive.body.append(ui.field('月份', month), historyStatus, calendar, records);
  ctx.root.append(table.el, archive.el);

  let current: Table | undefined;
  let revealed = 0;
  let busy = false;
  let finished = false;
  let historyRequest = 0;
  let selectedDate: string | undefined;
  let history: History | undefined;

  function showRecords(): void {
    if (!history) return;
    const entries = history.readings.filter((entry) => !selectedDate || selectedDate === entry.date);
    records.replaceChildren(ui.h('h4', null, selectedDate ?? '本月记录'));
    if (selectedDate) {
      const clear = ui.button('查看整月');
      clear.dataset.clearDate = '';
      records.append(clear);
    }
    if (!entries.length) records.append(ui.placeholder('暂无抽牌记录'));
    for (const entry of entries) {
      const item = ui.h('article');
      item.append(ui.h('strong', null, `${entry.date} · ${spreads[entry.spread as keyof typeof spreads]}`));
      if (entry.question) item.append(ui.h('p', null, entry.question));
      const cards = ui.h('ul');
      for (const card of entry.cards) {
        cards.append(ui.h('li', null, `${card.position.labelZh} · ${cardLabel(card)}`));
      }
      item.append(cards);
      records.append(item);
    }
  }

  async function loadHistory(): Promise<void> {
    const request = ++historyRequest;
    try {
      const result = await ctx.invoke<History>('history', month.value ? [month.value] : []);
      if (signal.aborted || request !== historyRequest) return;
      history = result;
      month.value = result.month;
      calendar.replaceChildren(...['日', '一', '二', '三', '四', '五', '六'].map((day) => ui.h('span', null, day)));
      const start = new Date(`${result.month}-01T00:00:00Z`);
      const end = new Date(start);
      end.setUTCMonth(end.getUTCMonth() + 1, 0);
      for (let i = 0; i < start.getUTCDay(); i++) calendar.append(ui.h('span'));
      const daily = new Map(result.readings.filter((entry) => entry.spread === 'daily').map((entry) => [entry.date, entry.cards[0]]));
      for (let i = 1; i <= end.getUTCDate(); i++) {
        const date = `${result.month}-${String(i).padStart(2, '0')}`;
        const card = daily.get(date);
        const day = ui.button(String(i));
        day.dataset.date = date;
        day.setAttribute('aria-label', card ? `${date} ${cardLabel(card)}` : date);
        if (date === result.date) day.setAttribute('aria-current', 'date');
        if (card) day.append(ui.h('span', null, cardLabel(card)));
        calendar.append(day);
      }
      historyStatus.textContent = '';
      showRecords();
    } catch {
      if (!signal.aborted && request === historyRequest) historyStatus.textContent = '读取历史失败，请重新选择月份。';
    }
  }

  function setBusy(value: boolean): void {
    busy = value;
    spread.disabled = shuffle.disabled = retry.disabled = value;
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
      status.textContent = '已请求桌宠在主聊天解牌。';
    } catch {
      if (signal.aborted) return;
      retry.hidden = false;
      status.textContent = '牌阵已保存，发送解牌请求失败。';
    }
  }

  shuffle.addEventListener('click', async () => {
    setBusy(true);
    try {
      const next = await ctx.invoke<Table>('shuffle', [spread.value]);
      if (signal.aborted) return;
      current = next;
      revealed = 0;
      finished = false;
      retry.hidden = true;
      board.replaceChildren();
      for (let index = 0; index < next.size; index++) {
        const button = ui.h('button', 'daily-tarot-card', '✦');
        button.type = 'button';
        button.dataset.index = String(index);
        button.setAttribute('aria-label', `翻开第 ${index + 1} 张牌背`);
        board.append(button);
      }
      status.textContent = `请选择 ${next.positions.length} 张牌 · ${next.positions[0].labelZh}`;
    } catch {
      if (!signal.aborted) status.textContent = '洗牌失败，请重试。';
    } finally {
      if (!signal.aborted) setBusy(false);
    }
  }, { signal });

  spread.addEventListener('change', () => {
    current = undefined;
    retry.hidden = true;
    board.replaceChildren();
    status.textContent = '点击洗牌开始。';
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
      button.dataset.revealed = 'true';
      const face = ui.h('span', 'daily-tarot-face', card.nameZh);
      face.dataset.orientation = card.orientation;
      button.setAttribute('aria-label', `${card.position.labelZh} · ${cardLabel(card)}`);
      button.replaceChildren(face, ui.h('small', null, card.position.labelZh),
        ui.h('small', null, card.orientation === 'reversed' ? '逆位' : '正位'));
      revealed += 1;
      finished = complete;
      if (complete) {
        status.textContent = '翻牌完成，正在发送解牌请求。';
        void loadHistory();
        await publish();
      } else {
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

  month.addEventListener('change', () => {
    selectedDate = undefined;
    void loadHistory();
  }, { signal });
  calendar.addEventListener('click', (event) => {
    const date = (event.target as Element).closest('button')?.dataset.date;
    if (!date) return;
    selectedDate = date;
    showRecords();
  }, { signal });
  records.addEventListener('click', (event) => {
    if (!(event.target as Element).closest('[data-clear-date]')) return;
    selectedDate = undefined;
    showRecords();
  }, { signal });
  void loadHistory();
}

export default { panels: { 'tarot-table': { mount } } } satisfies WebUiClientBundle;
