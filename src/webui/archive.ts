import { journal } from './journal.ts';
import { SPREADS, type SpreadId } from '../spread-catalog.ts';
import type { DrawnCard } from '../spreads.ts';
import type { Reading, Target as ArchiveTarget } from '../table.ts';
import { el as element, button as makeButton, face, icon, cardLabel, type View } from './ui.ts';

interface History {
  date: string;
  month: string;
  readings: Reading[];
}
export function archive(v: View, target?: ArchiveTarget) {
  const ctx = v.ctx;
  const wrapper = element('div', 'dt-scroll dt-archive');
  const loadFace = (img: HTMLImageElement) => v.image(img);
  let history: History | undefined,
    selectedDate = target?.date,
    historyRequest = 0;
  const controller = new AbortController();
  const signal = controller.signal;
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

  const week = element('div', 'dt-week');
  function showWeek() {
    if (signal.aborted) return;
    week.replaceChildren();
    for (const day of v.desk.week) {
      const card = day.card;
      const tile = makeButton(day.date.slice(5).replace('-', ' / '), 'dt-day');
      tile.disabled = !card;
      if (card) {
        const img = face(card.cardId, card.orientation);
        tile.prepend(img);
        tile.append(element('small', null, card.nameZh));
        tile.setAttribute('aria-label', day.date + ' · 查看' + cardLabel(card) + '的记录');
        tile.title = [cardLabel(card), day.note].filter(Boolean).join(' · ');
        if (day.note) tile.append(element('small', 'dt-excerpt', day.note));
        void loadFace(img);
        tile.onclick = () => {
          selectedDate = day.date;
          void loadHistory(day.date.slice(0, 7), { date: day.date, spread: 'daily' });
        };
      } else tile.prepend(element('i', null, '✧'));
      week.append(tile);
    }
  }
  wrapper.append(element('h4', null, '近七日 · 点牌回看每日一抽'), week, historyStatus, historyGrid);
  v.modal.show('抽牌日历与历史', wrapper, 'large', () => controller.abort());
  showWeek();
  v.root.addEventListener('tarot-journal', showWeek, { signal });
  void v
    .refresh()
    .then(showWeek)
    .catch(() => {});
  function showRecords(target?: ArchiveTarget): void {
    if (!history) return;
    for (const day of calendar.querySelectorAll<HTMLButtonElement>('[data-date]')) {
      day.setAttribute('aria-pressed', String(day.dataset.date === selectedDate));
    }
    const entries = history.readings.filter((entry) => !selectedDate || selectedDate === entry.date);
    const heading = element('div', 'tarot-history-heading');
    heading.append(
      element('h3', null, selectedDate ?? '本月记录'),
      element('span', null, `${entries.length} 条`),
    );
    records.replaceChildren(heading);
    if (selectedDate) {
      const clear = makeButton('查看整月');
      clear.dataset.clearDate = '';
      heading.append(clear);
    }
    if (!entries.length)
      records.append(
        element('p', 'tarot-history-empty', selectedDate ? '这一天没有抽牌记录。' : '这个月还没有抽牌记录。'),
      );
    const focused =
      target &&
      entries.find((entry) =>
        target.id ? entry.id === target.id : entry.date === target.date && entry.spread === target.spread,
      );
    if (focused) entries.sort((a, b) => Number(b === focused) - Number(a === focused));
    entries.forEach((entry, index) => {
      const item = element('details', 'tarot-history-entry');
      const summary = element('summary');
      const name = SPREADS[entry.spread as SpreadId]?.nameZh ?? entry.spread;
      summary.append(element('strong', null, name));
      const time = entry.createdAt?.slice(11, 16);
      summary.append(
        element(
          'small',
          null,
          [entry.date, time, `${entry.cards.length} 张`, entry.transcript?.length ? '含解牌原文' : '']
            .filter(Boolean)
            .join(' · '),
        ),
      );
      item.append(summary);
      const content = element('div', 'tarot-history-entry-body');
      if (entry.question) content.append(element('p', 'tarot-question', entry.question));
      const cards = element('div', 'tarot-history-cards');
      for (const card of entry.cards) {
        const figure = element('figure');
        const img = face(card.cardId, card.orientation);
        img.alt = card.nameZh;
        const caption = element('figcaption');
        caption.append(
          element('small', null, card.position.labelZh),
          element('strong', null, cardLabel(card)),
        );
        const zoom = makeButton(card.nameZh, 'dt-zoom', undefined, () => v.detail(card.cardId));
        zoom.setAttribute('aria-label', '查看牌义 · ' + cardLabel(card));
        zoom.replaceChildren(img, icon('book'));
        figure.append(zoom, caption);
        cards.append(figure);
      }
      content.append(cards);
      if (entry.spread === 'daily') content.append(journal(v, entry));
      if (entry.observation) {
        const o = entry.observation;
        content.append(
          element('p', 'dt-pair-note', '我看见了' + o.user + '，Coo 看见了' + o.coo + '。' + o.reason),
        );
      }
      if (entry.cards.length && entry.cards.every((c) => c.cardId)) {
        content.append(makeButton('制作纪念卡', 'dt-quiet', 'share', () => v.share(entry)));
      }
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
      if (focused ? entry === focused : index === 0) {
        item.open = true;
        loadImages();
      } else
        item.addEventListener('toggle', () => {
          if (item.open) loadImages();
        });
    });
  }

  async function loadHistory(targetMonth = month.value, target?: ArchiveTarget): Promise<void> {
    const request = ++historyRequest;
    historyStatus.textContent = '正在载入历史…';
    try {
      const result = await ctx.invoke<History>('history', targetMonth ? [targetMonth] : []);
      if (signal.aborted || request !== historyRequest) return;
      history = result;
      month.value = result.month;
      if (selectedDate && !selectedDate.startsWith(result.month + '-')) selectedDate = undefined;
      calendar.replaceChildren(
        ...['日', '一', '二', '三', '四', '五', '六'].map((day) =>
          element('span', 'tarot-calendar-weekday', day),
        ),
      );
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
        day.setAttribute(
          'aria-label',
          [date, count ? `${count} 条记录` : '无记录', card ? cardLabel(card) : '']
            .filter(Boolean)
            .join('，'),
        );
        if (date === result.date) day.setAttribute('aria-current', 'date');
        if (count) day.append(element('span', 'tarot-calendar-count', `${count} 次`));
        if (card) day.append(element('span', 'tarot-calendar-card', card.nameZh));
        calendar.append(day);
      }
      historyStatus.textContent = '';
      showRecords(target);
      if (target) records.scrollIntoView({ block: 'nearest' });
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

  previous.addEventListener('click', () => shiftMonth(-1), { signal });
  nextMonth.addEventListener('click', () => shiftMonth(1), { signal });
  today.addEventListener(
    'click',
    () => {
      selectedDate = v.desk.date;
      void loadHistory('');
    },
    { signal },
  );
  refresh.addEventListener(
    'click',
    () => {
      void loadHistory();
    },
    { signal },
  );
  month.addEventListener(
    'change',
    () => {
      selectedDate = undefined;
      void loadHistory();
    },
    { signal },
  );
  calendar.addEventListener(
    'click',
    (event) => {
      const date = (event.target as Element).closest('button')?.dataset.date;
      if (!date) return;
      selectedDate = selectedDate === date ? undefined : date;
      showRecords();
    },
    { signal },
  );
  records.addEventListener(
    'click',
    (event) => {
      if (!(event.target as Element).closest('[data-clear-date]')) return;
      selectedDate = undefined;
      showRecords();
    },
    { signal },
  );

  void loadHistory(target?.date.slice(0, 7) ?? '', target);
}
