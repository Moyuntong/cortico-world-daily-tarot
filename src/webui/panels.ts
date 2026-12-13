import { APPEARANCE_OPTIONS, type Appearance } from '../appearance.ts';
import { TAROT_DECK } from '../deck.ts';
import { CARD_MEANINGS } from '../meanings.ts';
import { SPREAD_IDS, SPREAD_LAYOUTS, SPREADS, type SpreadId } from '../spread-catalog.ts';
import { ACCENTS, MOTIONS, type Preferences } from '../table.ts';
import { palette, makeBack } from './art.ts';
import { enlarge } from './academy.ts';
import type { DrawnCard } from '../spreads.ts';
import { el, button, toggle, face, icon, type View } from './ui.ts';

export function spreads(v: View, selected: SpreadId, pick: (id: SpreadId) => void) {
  const content = el('div', 'dt-types');
  const groups: Record<string, SpreadId[]> = {
    全部: SPREAD_IDS,
    读图与探索: ['daily', 'lens', 'mirror', 'mind_body_spirit'],
    关系与选择: ['relationship', 'boundary', 'choice'],
    学业与创作: ['career', 'creative', 'resources_action', 'situation_action'],
    复盘与展望: ['timeline', 'week_review', 'year_ahead'],
    综合分析: ['horseshoe', 'celtic_cross'],
  };
  const filters = el('div', 'dt-study-tabs dt-categories');
  for (const [name, ids] of Object.entries(groups)) {
    const b = button(name, '', undefined, () => {
      for (const tab of filters.querySelectorAll('button'))
        tab.setAttribute('aria-pressed', String(tab === b));
      for (const tile of grid.querySelectorAll<HTMLElement>('[data-spread]'))
        tile.hidden = !ids.includes(tile.dataset.spread as SpreadId);
      grid.scrollTop = 0;
    });
    b.setAttribute('aria-pressed', String(name === '全部'));
    filters.append(b);
  }
  const grid = el('div', 'dt-scroll dt-type-grid');
  for (const id of SPREAD_IDS) {
    const spec = SPREADS[id];
    const item = button(spec.nameZh, 'dt-spread-tile', undefined, () => {
      v.modal.close();
      pick(id);
    });
    item.dataset.spread = id;
    item.setAttribute('aria-pressed', String(selected === id));
    const layout = SPREAD_LAYOUTS[id],
      mini = el('div', 'dt-layout');
    const columns = Math.max(...layout.map(([x]) => x)) + 2,
      rows = Math.max(...layout.map(([, y]) => y)) + 1;
    const size = Math.min(17, 112 / columns, 37 / (rows * 1.45));
    for (const [x, y] of layout) {
      const slot = el('i');
      Object.assign(slot.style, {
        width: size * 0.79 + 'px',
        height: size * 1.27 + 'px',
        left: 'calc(50% + ' + ((x - columns / 2) * 0.5 * size + size * 0.105) + 'px)',
        top: 'calc(50% + ' + ((y - rows * 0.5) * 1.45 + 0.09) * size + 'px)',
      });
      mini.append(slot);
    }
    item.prepend(mini);
    item.append(el('small', null, spec.positions.length + ' 张'), el('p', null, spec.use));
    item.title = spec.positions.map((p) => p.labelZh).join(' · ');
    grid.append(item);
  }
  content.append(filters, grid);
  v.modal.show('选择牌阵', content, 'spreads');
}

// The table and the library use the same text. Only the table has a drawn direction.
export function cardNotes(id: string, drawn?: DrawnCard['orientation']) {
  const notes = el('div', 'dt-card-notes');
  const card = TAROT_DECK.find((c) => c.id === id);
  const info = CARD_MEANINGS[id];
  if (!card || !info) return notes;
  const symbols = el('div', 'dt-symbols');
  symbols.append(icon('mark'), el('span', null, info.symbolism.join('  ·  ')));
  notes.append(el('p', 'dt-imagery', info.imagery), symbols);
  const order =
    drawn === 'reversed' ? (['reversed', 'upright'] as const) : (['upright', 'reversed'] as const);
  for (const direction of order) {
    const upright = direction === 'upright';
    const words = upright ? card.uprightKeywords : card.reversedKeywords;
    const section = el('section', 'dt-meaning');
    section.dataset.orientation = direction;
    const heading = el('h4');
    heading.append(el('strong', null, upright ? '正位' : '逆位'), el('span', null, words.join(' / ')));
    if (direction === drawn) {
      section.classList.add('dt-drawn');
      heading.append(el('small', null, '本次抽到'));
    }
    section.append(heading, el('p', null, info[direction]));
    notes.append(section);
  }
  return notes;
}

export function cardDetail(v: View, id: string) {
  const card = TAROT_DECK.find((c) => c.id === id);
  if (!card) return;
  const wrap = el('div', 'dt-scroll dt-detail'),
    img = face(id);
  img.alt = card.nameZh;
  const print = button('放大牌面', 'dt-paper', undefined, () => enlarge(v, id, false, 130));
  print.replaceChildren(img, icon('zoom'));
  const body = el('div');
  body.append(
    el('small', 'dt-kicker', card.nameEn),
    el('h3', null, card.nameZh),
    cardNotes(id),
    button('用这张牌练习', 'dt-main', 'learn', () => v.learn(id)),
  );
  wrap.append(print, body);
  v.modal.show('牌面详解', wrap, 'wide');
  void v.image(img);
}

export function library(v: View) {
  const body = el('div', 'dt-scroll');
  const search = el('input', 'dt-search');
  search.type = 'search';
  search.placeholder = '搜索牌名或关键词，如「勇气」';
  search.setAttribute('aria-label', '搜索塔罗牌');
  const suits = el('div', 'dt-tabs');
  const grid = el('div', 'dt-library');
  let suit = 'all';
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          void v.image(entry.target as HTMLImageElement);
        }
    },
    { root: body, rootMargin: '120px' },
  );
  function render() {
    observer.disconnect();
    grid.replaceChildren();
    for (const b of suits.querySelectorAll('button'))
      b.setAttribute('aria-pressed', String(b.dataset.suit === suit));
    const needle = search.value.trim().toLowerCase();
    for (const card of TAROT_DECK) {
      if (suit !== 'all' && (card.suit ?? 'major') !== suit) continue;
      if (
        needle &&
        ![
          card.nameZh,
          card.nameEn,
          ...card.uprightKeywords,
          ...card.reversedKeywords,
          ...CARD_MEANINGS[card.id].symbolism,
        ]
          .join(' ')
          .toLowerCase()
          .includes(needle)
      )
        continue;
      const tile = button(card.nameZh, 'dt-lib-card', undefined, () => v.detail(card.id));
      const img = face(card.id);
      tile.prepend(img);
      grid.append(tile);
      observer.observe(img);
    }
    if (!grid.children.length) grid.append(el('p', 'dt-empty', '没有找到匹配的牌'));
  }
  for (const [key, name] of Object.entries({
    all: '全部',
    major: '大阿卡纳',
    wands: '权杖',
    cups: '圣杯',
    swords: '宝剑',
    pentacles: '星币',
  })) {
    const b = button(name, '', undefined, () => {
      suit = key;
      render();
    });
    b.dataset.suit = key;
    suits.append(b);
  }
  search.oninput = render;
  body.append(search, suits, el('p', 'dt-pick-hint', '点一张牌，查看画面和正逆位详解'), grid);
  v.modal.show('韦特图鉴 · 78 张', body, 'wide', () => observer.disconnect());
  render();
}

export function customize(v: View, settings = false) {
  const body = el('div', 'dt-scroll dt-custom');
  const feedback = el('p', 'dt-save-status');
  feedback.setAttribute('role', 'status');
  let busy = false;
  async function change(key: keyof Appearance | keyof Preferences, value: string | boolean) {
    if (busy) return;
    busy = true;
    const isVisual = Object.hasOwn(APPEARANCE_OPTIONS, key);
    const before = v.look,
      prefs = v.desk.preferences;
    if (isVisual) v.look = { ...before, [key]: value };
    else v.desk.preferences = { ...prefs, [key]: value };
    v.apply();
    sync();
    feedback.textContent = '正在保存…';
    for (const b of body.querySelectorAll('button,input')) (b as HTMLButtonElement).disabled = true;
    try {
      if (isVisual) v.look = await v.ctx.invoke<Appearance>('appearance', [key, value]);
      else v.desk.preferences = await v.ctx.invoke<Preferences>('preferences', [key, value]);
      feedback.textContent = v.desk.preview ? '已在体验窗口应用' : '已保存到本机';
    } catch {
      v.look = before;
      v.desk.preferences = prefs;
      feedback.textContent = '未能保存，请重试。';
    } finally {
      busy = false;
      for (const b of body.querySelectorAll('button,input')) (b as HTMLButtonElement).disabled = false;
      if (!v.ctx.signal.aborted) {
        v.apply();
        sync();
      }
    }
  }
  const preview = el('div', 'dt-preview');
  const previewFace = face('major-19');
  previewFace.alt = '太阳牌预览';
  const time = el('input');
  time.type = 'time';
  time.setAttribute('aria-label', '每日邀约时间');
  time.onchange = () => {
    if (time.value) void change('inviteTime', time.value);
    else sync();
  };
  function sync() {
    for (const btn of body.querySelectorAll('button[data-key]')) {
      const b = btn as HTMLButtonElement;
      const k = b.dataset.key!;
      const current = Object.hasOwn(APPEARANCE_OPTIONS, k)
        ? v.look[k as keyof Appearance]
        : v.desk.preferences[k as keyof Preferences];
      if (typeof current === 'boolean') b.setAttribute('aria-checked', String(current));
      else b.setAttribute('aria-pressed', String(b.dataset.value === current));
    }
    time.value = v.desk.preferences.inviteTime;
    if (!settings) {
      for (const b of body.querySelectorAll<HTMLButtonElement>('[data-key=accent]')) {
        b.querySelector('i')!.style.background = palette(
          v.look.theme,
          b.dataset.value as Preferences['accent'],
        ).accent;
      }
      preview.replaceChildren(makeBack(v.palette, v.look.cardBack), previewFace);
      void v.image(previewFace);
      for (const b of body.querySelectorAll<HTMLButtonElement>('[data-key=cardBack]')) {
        b.querySelector('canvas')?.remove();
        b.prepend(makeBack(v.palette, b.dataset.value as Appearance['cardBack']));
      }
    }
  }
  function options(
    key: keyof Appearance | 'accent' | 'motion',
    title: string,
    values: Record<string, string>,
  ) {
    const group = el('div', 'dt-prefs dt-' + key);
    for (const [value, label] of Object.entries(values)) {
      const btn = button(label, '', undefined, () => void change(key, value));
      btn.dataset.key = key;
      btn.dataset.value = value;
      if (key === 'theme' || key === 'accent') {
        const dot = el('i');
        if (key === 'theme') {
          const p = palette(value as Appearance['theme'], 'auto');
          dot.style.background = 'linear-gradient(130deg,' + p.glow + ',' + p.sky + ')';
        } else dot.style.background = palette(v.look.theme, value as Preferences['accent']).accent;
        btn.prepend(dot);
      }
      group.append(btn);
    }
    body.append(el('h4', null, title), group);
  }
  if (!settings) {
    body.append(preview);
    options('theme', '桌布风格', APPEARANCE_OPTIONS.theme);
    options('accent', '点缀色', ACCENTS);
    options('cardBack', '牌背纹样', APPEARANCE_OPTIONS.cardBack);
    options('cardFace', '牌面版本', APPEARANCE_OPTIONS.cardFace);
  } else {
    const pref = v.desk.preferences;
    const invite = toggle('每日邀约', pref.invitation, (on) => void change('invitation', on));
    invite.dataset.key = 'invitation';
    const sound = toggle('洗牌与翻牌音效', pref.sounds, (on) => void change('sounds', on));
    sound.dataset.key = 'sounds';
    const row = el('label', 'dt-time', '邀约时间');
    row.append(time);
    if (!v.desk.preview)
      body.append(
        invite,
        row,
        el(
          'p',
          null,
          '按 Coo 时区，到点后随下一次自然交流邀请一次。没回应就跳过，已抽不提醒，也不会替你抽。',
        ),
      );
    else body.append(el('p', null, '体验版仅供本机练习。本窗口的外观与音效设置在退出时还原。'));
    body.append(sound);
    options('motion', '动画幅度', MOTIONS);
    body.append(
      el('h4', null, '手势与键盘'),
      el(
        'p',
        null,
        '在牌堆上拖动洗牌，收拢后可切牌。整副牌一次展开。沿牌边移动，轻点或向上抽出。键盘聚焦牌堆后可用左右方向键移动，Home 和 End 跳至两端，回车选择。解牌后点左上角「返回牌桌」或按 Esc。',
      ),
      el(
        'p',
        null,
        '想反复试手感，可以开启自由练习。牌库范围、逆位概率和每日换日时间在 Coo 的扩展配置里设置。',
      ),
    );
  }
  body.append(feedback);
  v.modal.show(settings ? '牌桌设置' : '装扮牌桌', body, 'side');
  sync();
}
