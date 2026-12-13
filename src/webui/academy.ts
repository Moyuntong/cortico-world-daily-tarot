import { FIELDWORK } from '../fieldwork.ts';
import { CHAPTERS, LESSONS, lessonFor, type Lesson } from '../lessons.ts';
import { TAROT_DECK } from '../deck.ts';
import { CARD_MEANINGS } from '../meanings.ts';
import { SPREADS } from '../spread-catalog.ts';
import {
  REVISIONS,
  pendingNotes,
  NOTE_LIMIT,
  dueItems,
  nextStudy,
  titleOf,
  topicOf,
  hintOf,
  type StudyAction,
  type StudyInfo,
  type CoachTopic,
  type StudyNote,
} from '../study.ts';
import { button, el, face, icon, label, type View } from './ui.ts';
import { inviteCoach, Reader } from './coach.ts';
import './academy.css';

type Tab = 'path' | 'cards' | 'review' | 'notes';
type Mode = NonNullable<CoachTopic['mode']>;
const ord = (n: number) => String(n).padStart(2, '0');
function line(...items: HTMLElement[]) {
  const row = el('div', 'dt-study-row');
  row.append(...items);
  return row;
}
function badge(text: string) {
  return el('small', 'dt-kicker', text);
}
function title(text: string) {
  return el('h3', 'dt-study-title', text);
}
function paragraph(text: string) {
  return el('p', null, text);
}
function actions<T extends string>(choices: Record<T, string>, selected: T, apply: (key: T) => void) {
  const row = el('div', 'dt-study-tabs');
  for (const key of Object.keys(choices) as T[]) {
    const b = button(choices[key], '', undefined, () => apply(key));
    b.setAttribute('aria-pressed', String(key === selected));
    row.append(b);
  }
  return row;
}

// Keep the card usable at small sizes and let the reader compare both printings
// without overwriting their table appearance.
export function enlarge(v: View, id: string, rotated: boolean, initial = 100) {
  const wrap = el('div', 'dt-scroll dt-loupe');
  const strip = el('div', 'dt-enlarged');
  const faceNode = el('img');
  faceNode.alt = titleOf(id);
  faceNode.draggable = false;
  const zoom = el('input');
  zoom.type = 'range';
  zoom.min = '100';
  zoom.max = '320';
  zoom.step = '10';
  zoom.value = String(initial);
  zoom.setAttribute('aria-label', '画面放大比例');
  const amount = el('span', null, '100%');
  let edition = v.look.cardFace,
    live = true,
    revision = 0;
  const sync = () => {
    resize();
    amount.textContent = zoom.value + '%';
    faceNode.style.transform = rotated ? 'rotate(180deg)' : '';
  };
  zoom.oninput = sync;
  const turn = button('转动牌面', 'dt-quiet', 'turn', () => {
    rotated = !rotated;
    sync();
  });
  const switcher = button('', 'dt-quiet', 'stack', () => {
    edition = edition === 'pamela-a' ? 'roses-lilies' : 'pamela-a';
    void load();
  });
  const part = el('div', 'dt-zoom-inner');
  async function load() {
    const stamp = ++revision;
    label(switcher, edition === 'pamela-a' ? '换看 1909 版' : '换看 1910 版', 'stack');
    try {
      const src = await v.ctx.cardImage(id, edition);
      if (live && stamp === revision) {
        faceNode.onload = () => {
          if (!live || stamp !== revision) return;
          strip.scrollTop = (strip.scrollHeight - strip.clientHeight) / 2;
          strip.scrollLeft = (strip.scrollWidth - strip.clientWidth) / 2;
        };
        faceNode.src = src;
      }
    } catch {
      faceNode.alt = '牌图暂不可用';
    }
  }
  const resize = () => {
    const base = Math.max(108, Math.min(strip.clientWidth - 8, (strip.clientHeight - 8) * 0.56));
    part.style.width = Math.floor((base * Number(zoom.value)) / 100) + 'px';
  };
  part.append(faceNode);
  strip.append(part);
  wrap.append(strip, line(zoom, amount, turn, switcher));
  const watcher = new ResizeObserver(resize);
  v.modal.show(titleOf(id) + ' · 看细节', wrap, 'wide', () => {
    live = false;
    watcher.disconnect();
  });
  watcher.observe(strip);
  sync();
  void load();
}
export function academy(v: View, startKey?: string, pairKey?: string) {
  const root = el('div', 'dt-academy');
  const content = el('div', 'dt-scroll dt-study-body');
  const error = el('div', 'dt-study-error');
  error.hidden = true;
  error.setAttribute('role', 'alert');
  const header = el('div', 'dt-school-head');
  const viewer = el('div', 'dt-school-page');
  const reader = new Reader(v);
  let replayStep: 0 | 1 | undefined;
  let live = true,
    tab: Tab = startKey ? 'cards' : 'path',
    busy = false,
    info: StudyInfo,
    opened = '',
    mode: Mode = 'observe',
    filter = 'all',
    needle = '',
    position = 0;
  const drafts = new Map<string, string>();
  const replies = new Map<string, string>();
  const savedScroll: Record<Tab, number> = { path: 0, cards: 0, notes: 0, review: 0 };
  const stop = () => {
    reader.stop();
  };
  root.addEventListener('tarot-pause', stop);
  v.ctx.signal.addEventListener('abort', stop, { once: true });
  content.append(viewer);
  root.append(header, error, content);
  viewer.append(paragraph('正在打开学习记录…'));
  v.modal.show('学塔罗', root, 'academy', () => {
    live = false;
    stop();
    v.ctx.signal.removeEventListener('abort', stop);
  });
  const alive = () => live && !v.ctx.signal.aborted;
  function failed(first = false) {
    error.hidden = false;
    error.replaceChildren(
      el(
        'span',
        null,
        first
          ? '暂时读不到学习记录。已保留原文件。'
          : '没有保存成功。另一窗口可能已更新记录，重新载入后可再试。',
      ),
      button('重新载入', 'dt-quiet', 'turn', () => void load()),
    );
  }
  async function load() {
    if (busy) return;
    try {
      busy = true;
      const current = await v.ctx.invoke<StudyInfo>('study');
      if (!alive()) return;
      info = current;
      error.hidden = true;
      const key = opened || startKey;
      startKey = undefined;
      if (key && pairKey) compare(key, pairKey);
      else if (key) work(key, mode, replayStep);
      else home(tab);
    } catch {
      if (alive()) failed(true);
    } finally {
      busy = false;
    }
  }
  async function save(action: StudyAction) {
    if (!alive() || busy) return false;
    busy = true;
    error.hidden = true;
    root.setAttribute('aria-busy', 'true');
    try {
      const current = await v.ctx.invoke<StudyInfo>('study', [{ revision: info.revision, action }]);
      if (!alive()) return false;
      info = current;
      return true;
    } catch {
      if (alive()) failed();
      return false;
    } finally {
      busy = false;
      root.removeAttribute('aria-busy');
    }
  }
  function display(...parts: HTMLElement[]) {
    stop();
    viewer.replaceChildren(...parts);
    content.scrollTop = 0;
    content.tabIndex = -1;
    if (root.isConnected) content.focus({ preventScroll: true });
    if (!v.reduced())
      viewer.animate?.(
        [
          { opacity: 0.4, transform: 'translateY(5px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 210, easing: 'ease-out' },
      );
  }
  function picture(id: string, alt = '') {
    const img = face(id);
    img.alt = alt;
    void v.image(img);
    return img;
  }
  function status(key: string) {
    const r = info.records[key];
    if (!r) return '';
    if (r.retry) return '再试一次';
    if (r.passed === 1) return '继续第 2 题';
    if (r.due <= info.date) return '到期复习';
    return r.due.slice(5).replace('-', ' / ') + ' 复习';
  }
  function home(page: Tab) {
    opened = '';
    replayStep = undefined;
    pairKey = undefined;
    stop();
    const due = [...dueItems(info), ...pendingNotes(info)];
    tab = page;
    header.replaceChildren(
      actions<Tab>(
        {
          path: '课程',
          cards: '练牌',
          review: '复习' + (due.length ? ' · ' + due.length : ''),
          notes: '札记' + (info.notes.length ? ' · ' + info.notes.length : ''),
        },
        tab,
        home,
      ),
    );
    if (page === 'path') path();
    else if (page === 'cards') cards();
    else if (page === 'notes') notes();
    else reviews();
    if (!info.local) viewer.prepend(el('p', 'dt-study-preview', '独立体验中，学习记录仅在本次窗口有效。'));
    content.scrollTop = savedScroll[tab];
  }
  function path() {
    const key = nextStudy(info),
      lesson = lessonFor(key),
      r = info.records[key];
    const step = r?.next ?? 0;
    const hero = el('div', 'dt-school-hero'),
      text = el('div'),
      art = el('div', 'dt-school-fan');
    const complete = LESSONS.filter((l) => info.records[l.id]?.passed === 2).length;
    const titleText = lesson?.title ?? titleOf(key);
    const artId = lesson?.checks[step].card ?? key;
    const side = ['major-17', 'major-09', 'major-19', 'major-02'].filter((id) => id !== artId);
    art.append(picture(side[0]), picture(side[1]), picture(artId));
    const tip = lesson?.focus ?? FIELDWORK[key].look;
    const primary = r?.retry
      ? '再练一次'
      : r?.passed === 1
        ? '继续第 2 题'
        : r?.passed === 2
          ? '复习这一题'
          : complete
            ? '继续学习'
            : '开始第一课';
    text.append(
      badge('韦特读图课    /    完成 ' + complete + ' / ' + LESSONS.length + ' 课'),
      title(titleText),
      paragraph(tip + (lesson ? '。先说说你看见了什么，再换一张牌试。' : '')),
      line(
        button(primary, 'dt-main', 'arrow', () => work(key)),
        button('学习方法', 'dt-link', 'info', about),
      ),
    );
    hero.append(text, art);
    const route = el('div', 'dt-chapters');
    for (const [index, name] of CHAPTERS.entries()) {
      const group = el('section', 'dt-chapter');
      const h = el('h4');
      h.append(badge(['I', 'II', 'III', 'IV'][index]), el('strong', null, name));
      group.append(h);
      for (const l of LESSONS.filter((l) => l.chapter === index)) {
        const record = info.records[l.id];
        const b = button(l.title, 'dt-class', undefined, () => work(l.id));
        b.dataset.lesson = l.id;
        b.prepend(el('small', null, ord(LESSONS.indexOf(l) + 1)));
        const note = el('small', null, status(l.id));
        b.append(note, icon(record?.passed === 2 && !record.retry ? 'check' : 'right'));
        if (record?.passed === 2) b.dataset.done = 'true';
        if (key === l.id) b.dataset.current = 'true';
        group.append(b);
      }
      route.append(group);
    }
    display(hero, route);
  }
  function about() {
    const body = el('div', 'dt-scroll');
    for (const [head, txt] of [
      [
        '先说，再对照',
        '先用自己的话说一遍，想看例子时再点示范。每课要在两幅不同的图上答对观察题。札记与个人感受不计分。',
      ],
      [
        '课程之外',
        '练牌可自由挑选 78 张牌。放大原图，试试同一张在助力、阻碍和逆位时的变化。只学大牌时也能查阅完整图鉴。',
      ],
      [
        '跨天复习',
        '答错或自评想再练的内容排在前面。复习间隔依次为 1、3、7、14、30 天，沿用 Coo 时区和换日时间。同一天提前练习不会加速。',
      ],
      [
        '资料与边界',
        '画面以 Pamela Colman Smith 的牌图为准，参考 A. E. Waite 的《塔罗图解》。花色联想、逆位读法和同牌换位是本课使用的练习方式。解读保留多种可能，仅用于自我观察。',
      ],
      [
        '谁能看见',
        '学习进度与札记独立保存。请 Coo 陪练会先预览，只有当次主动附上的文字会随题目发给 Coo。题目、提示和示范都可用本机中文音色朗读。',
      ],
    ])
      body.append(el('h4', null, head), paragraph(txt));
    v.modal.show('怎样学这套课', body);
  }
  function cards() {
    const head = el('div', 'dt-school-tools');
    const total = Object.keys(info.records).filter((k) => Object.hasOwn(FIELDWORK, k)).length;
    const intro = el('div');
    intro.append(badge('逐张精读    /    已练 ' + total + ' · 78 张'), title('挑一张，先看画面'));
    const today = v.desk.today?.cards[0].cardId;
    const buttons = line();
    if (today) buttons.append(button('练今日牌', 'dt-quiet', 'moon', () => work(today)));
    const random = button('随机练一张', 'dt-main', 'shuffle', () => {
      const list = matches();
      const unseen = list.filter((c) => !info.records[c.id]);
      const pool = unseen.length ? unseen : list;
      if (pool.length) work(pool[Math.floor(Math.random() * pool.length)].id);
    });
    buttons.append(
      button('两牌连读', 'dt-quiet', 'stack', () => compare()),
      random,
    );
    head.append(intro, buttons);
    const search = el('input');
    search.type = 'search';
    search.placeholder = '按牌名或画面细节查找，如「小白狗」';
    search.setAttribute('aria-label', '查找练习牌');
    search.value = needle;
    const tray = el('div', 'dt-school-deck');
    const tabs = el('div');
    const pagination = el('div', 'dt-page-numbers');
    function matches() {
      const match = needle.toLowerCase().trim().replaceAll('小白狗', '白狗');
      return TAROT_DECK.filter(
        (c) =>
          (filter === 'all' || (c.suit ?? 'major') === filter) &&
          (!match ||
            [
              c.nameZh,
              c.nameEn,
              CARD_MEANINGS[c.id].imagery,
              ...CARD_MEANINGS[c.id].symbolism,
              ...c.uprightKeywords,
              ...c.reversedKeywords,
            ]
              .join(' ')
              .toLowerCase()
              .includes(match)),
      );
    }
    function paint() {
      tabs.replaceChildren(
        actions(
          { all: '全部', major: '大牌', wands: '权杖', cups: '圣杯', swords: '宝剑', pentacles: '星币' },
          filter,
          (t) => {
            filter = t;
            position = 0;
            paint();
          },
        ),
      );
      const results = matches();
      random.disabled = !results.length;
      tray.replaceChildren();
      pagination.replaceChildren();
      if (!results.length) {
        tray.append(paragraph('没找到这张牌。试试牌名或画面里的物件。'));
        return;
      }
      for (const c of results.slice(position * 12, position * 12 + 12)) {
        const b = button(c.nameZh, 'dt-practice-item', undefined, () => work(c.id));
        b.prepend(picture(c.id));
        const rec = info.records[c.id];
        if (rec) b.append(el('small', null, rec.due <= info.date ? '待复习' : '已练过'));
        tray.append(b);
      }
      if (results.length > 12) {
        for (let p = 0; p < Math.ceil(results.length / 12); p++) {
          const b = button(String(p + 1), '', undefined, () => {
            position = p;
            paint();
            content.scrollTop = 0;
          });
          b.setAttribute('aria-pressed', String(p === position));
          pagination.append(b);
        }
      }
    }
    search.oninput = () => {
      needle = search.value;
      position = 0;
      paint();
    };
    paint();
    display(head, search, tabs, tray, pagination);
  }
  function reviews() {
    const due = dueItems(info),
      all = Object.keys(info.records),
      memo = pendingNotes(info),
      total = due.length + memo.length;
    const future = all
      .filter((k) => info.records[k].due > info.date)
      .sort((a, b) => info.records[a].due.localeCompare(info.records[b].due));
    const banner = el('div', 'dt-study-intro');
    banner.append(
      badge('间隔复习    /    ' + info.date.replaceAll('-', ' · ')),
      title(total ? '今天有 ' + total + ' 项可以练' : '今天的复习已清空'),
      paragraph('先独立回想，再打开旧札记。需要重试的题会排在前面。'),
    );
    const list = el('div', 'dt-review-list');
    if (memo.length) {
      list.append(el('h4', null, '七日回看'));
      for (const n of memo)
        list.append(
          button(n.date + '  ·  ' + titleOf(n.key) + '  ·  重读当时的想法', 'dt-review-item', 'note', () =>
            revisit(n),
          ),
        );
    }
    if (!all.length && !memo.length)
      banner.replaceChildren(
        title('还没有待复习的内容'),
        paragraph('完成一节课，或在练牌里做一次自评，明天就能回来复习。'),
        button('从第一课开始', 'dt-main', 'arrow', () => work(LESSONS[0].id)),
      );
    for (const group of [due, future]) {
      if (group.length) list.append(el('h4', null, group === due ? '现在可以练' : '接下来'));
      for (const k of group) {
        const r = info.records[k];
        const b = button(titleOf(k), 'dt-review-item', undefined, () => work(k));
        b.prepend(icon(lessonFor(k) ? 'learn' : 'stack'));
        b.append(el('small', null, status(k)), icon('right'));
        if (r.retry) b.dataset.retry = 'true';
        list.append(b);
      }
    }
    display(banner, list);
  }
  function remove(n: StudyNote) {
    const panel = el('div', 'dt-scroll');
    const removeButton = button('删除这条札记', 'dt-main', 'check', async () => {
      if (await save({ kind: 'remove', id: n.id })) {
        if (panel.isConnected) v.modal.back();
        home('notes');
      }
    });
    panel.append(
      paragraph('只删除这次保存的内容。其他日期的札记和学习进度不变。'),
      line(
        button('保留', 'dt-quiet', 'back', () => v.modal.back()),
        removeButton,
      ),
    );
    v.modal.show('确定删除这条札记？', panel);
  }
  function noteBlock(n: StudyNote, withActions = false) {
    const block = el('article', 'dt-noteblock');
    const role = { resource: '助力位', obstacle: '阻碍位', reverse: '逆位', observe: '' }[
      n.mode ?? 'observe'
    ];
    const pictureId = lessonFor(n.key)?.checks[n.step ?? 0].card;
    const caption = [
      titleOf(n.key),
      n.second ? '接 ' + titleOf(n.second) : pictureId ? titleOf(pictureId) : role,
    ]
      .filter(Boolean)
      .join(' · ');
    block.append(badge(n.date.replaceAll('-', ' · ') + '    /    ' + caption), el('p', null, n.text));
    const r = n.revisit;
    if (r?.result)
      block.append(
        badge(r.result.date + '    /    ' + REVISIONS[r.result.view]),
        el('p', null, r.result.text),
      );
    else if (r) block.append(badge((r.due <= info.date ? '已到回看日  ' : '回看日  ') + r.due));
    if (withActions) {
      const row = line(
        button('重读一次', 'dt-link', 'turn', () =>
          n.second
            ? compare(n.key, n.second)
            : work(n.key, n.mode, lessonFor(n.key) ? (n.step ?? 0) : undefined),
        ),
      );
      const plan = button(r ? '取消回看' : '七天后回看', 'dt-link', 'calendar', async () => {
        if (await save({ kind: 'plan', id: n.id, on: !r })) {
          savedScroll[tab] = content.scrollTop;
          home(tab);
        }
      });
      if (r && !r.result) row.append(button('写下变化', 'dt-link', 'write', () => revisit(n)));
      if (!r?.result) row.append(plan);
      row.append(button('删除', 'dt-link', undefined, () => remove(n)));
      block.append(row);
    }
    return block;
  }
  function revisit(n: StudyNote) {
    if (!n.revisit || n.revisit.result) return;
    const form = el('div', 'dt-scroll dt-revisit');
    const id = lessonFor(n.key)?.checks[n.step ?? 0].card ?? n.key;
    const art = picture(id, titleOf(id));
    art.classList.add('dt-review-art');
    if (n.mode === 'reverse' || n.key === 'reversal') art.dataset.orientation = 'reversed';
    const before = el('details');
    before.append(el('summary', null, '展开 ' + n.date + ' 的原话'), noteBlock(n));
    const choice = el('div');
    let status: keyof typeof REVISIONS = 'open';
    const render = () =>
      choice.replaceChildren(
        actions(REVISIONS, status, (value) => {
          status = value;
          render();
        }),
      );
    render();
    const now = el('textarea');
    now.rows = 4;
    now.maxLength = NOTE_LIMIT;
    now.placeholder = '后来实际发生了…… 这让我重新看见……';
    now.setAttribute('aria-label', '我现在的理解');
    const commit = button('保存这次回看', 'dt-main', 'check', async () => {
      if (await save({ kind: 'revisit', id: n.id, view: status, text: now.value })) {
        if (form.isConnected) v.modal.back();
        home('notes');
      }
    });
    now.oninput = () => {
      commit.disabled = !now.value.trim();
    };
    commit.disabled = true;
    const spread = line(art);
    if (n.second) {
      const other = picture(n.second, titleOf(n.second));
      other.classList.add('dt-review-art');
      spread.append(other);
    }
    form.append(
      spread,
      paragraph('先独立读一次，再对照旧札记。哪件真实发生的事让你保留或修订了想法？'),
      before,
      choice,
      now,
      line(commit),
    );
    v.modal.show('七日回看 · ' + titleOf(id), form);
  }
  function notes() {
    const intro = el('div', 'dt-study-intro');
    intro.append(
      badge('我的札记    /    ' + (info.local ? '仅存本机' : '仅本次体验')),
      title('上次，我看见了什么？'),
      paragraph('留一份原话，七天后再看。到期的札记会出现在复习页，不会主动打扰你。'),
    );
    const list = el('div', 'dt-study-notes');
    const search = el('input');
    search.type = 'search';
    search.setAttribute('aria-label', '搜索学习札记');
    search.placeholder = '搜索札记、日期或牌名';
    let limit = 20;
    function refresh() {
      const results = info.notes.filter((n) =>
        (titleOf(n.key) + n.date + n.text + (n.revisit?.result?.text ?? ''))
          .toLowerCase()
          .includes(search.value.trim().toLowerCase()),
      );
      list.replaceChildren(...results.slice(0, limit).map((n) => noteBlock(n, true)));
      if (!results.length)
        list.append(
          paragraph(info.notes.length ? '暂无匹配的札记。' : '学一课或挑一张牌，写下第一句属于你的解释。'),
        );
      if (results.length > limit)
        list.append(
          button('再看 20 条', 'dt-quiet', 'chevron', () => {
            limit += 20;
            refresh();
          }),
        );
    }
    search.oninput = () => {
      limit = 20;
      refresh();
    };
    refresh();
    const data = line(button('管理学习记录', 'dt-link', 'settings', manage));
    display(intro, search, list, data);
  }
  function manage() {
    const form = el('div', 'dt-scroll');
    const copy = button('复制札记与复习进度', 'dt-quiet', 'copy', async () => {
      const doc = JSON.stringify(
        {
          date: info.date,
          notes: info.notes.map((n) => ({ ...n, title: titleOf(n.key) })),
          records: info.records,
        },
        null,
        2,
      );
      try {
        await navigator.clipboard.writeText(doc);
        msg.textContent = '已复制，请妥善保存。';
      } catch {
        const f = el('textarea');
        f.rows = 5;
        f.readOnly = true;
        f.value = doc;
        msg.replaceChildren(f);
        f.focus();
        f.select();
      }
    });
    const msg = paragraph('');
    const field = el('input');
    field.placeholder = '删除全部学习记录';
    field.setAttribute('aria-label', '输入删除全部学习记录确认');
    const erase = button('清空学习记录', 'dt-quiet', undefined, async () => {
      if (field.value !== '删除全部学习记录') return;
      if (await save({ kind: 'clear', confirm: field.value })) {
        drafts.clear();
        replies.clear();
        if (form.isConnected) v.modal.back();
        home('path');
      }
    });
    field.oninput = () => {
      erase.disabled = field.value !== '删除全部学习记录';
    };
    erase.disabled = true;
    form.append(
      paragraph('复制的内容包含个人札记。请只粘贴到你信任的地方。'),
      copy,
      msg,
      el('h4', null, '重置学习'),
      paragraph(
        '输入「删除全部学习记录」后可清空本机课程进度、复习与学习札记，无法撤销。你的正式抽牌、每日随记和主聊天均会保留。',
      ),
      field,
      line(erase),
    );
    v.modal.show('管理学习记录', form);
  }
  function compare(a = 'pentacles-07', b = 'pentacles-08') {
    if (!opened) savedScroll[tab] = content.scrollTop;
    opened = a;
    pairKey = b;
    const topic: CoachTopic = { key: a, second: b };
    const k = a + '>' + b;
    const switchSides = () => compare(b, a);
    header.replaceChildren(
      button('练牌', 'dt-link', 'back', () => home('cards')),
      badge('两牌连读    /    正位原图'),
      button('交换顺序', 'dt-link', 'shuffle', switchSides),
    );
    const table = el('div', 'dt-lesson dt-compare');
    const tray = el('div', 'dt-card-stage dt-double');
    const pick = (slot: 0 | 1) => {
      const wrap = el('div', 'dt-scroll');
      const box = el('input');
      box.type = 'search';
      box.placeholder = '输入牌名';
      box.setAttribute('aria-label', '选择牌名');
      const list = el('div', 'dt-picknames');
      const paint = () => {
        list.replaceChildren();
        for (const c of TAROT_DECK) {
          if (
            c.id === (slot ? a : b) ||
            !(c.nameZh + c.nameEn).toLowerCase().includes(box.value.trim().toLowerCase())
          )
            continue;
          const tile = button(c.nameZh, '', undefined, () => {
            v.modal.back();
            if (slot) compare(a, c.id);
            else compare(c.id, b);
          });
          tile.setAttribute('aria-pressed', String(c.id === (slot ? b : a)));
          list.append(tile);
        }
        if (!list.children.length) list.append(paragraph('换个名字试试。两张牌不能相同。'));
      };
      box.oninput = paint;
      paint();
      wrap.append(box, list);
      v.modal.show(slot ? '换右边的牌' : '换左边的牌', wrap, 'wide');
    };
    for (const index of [0, 1] as const) {
      const side = el('div', 'dt-pair-side'),
        id = index ? b : a;
      const print = button('放大' + titleOf(id), 'dt-paper', undefined, () => enlarge(v, id, false));
      print.prepend(picture(id));
      print.append(icon('zoom'));
      side.append(
        print,
        el('strong', null, titleOf(id)),
        button(index ? '换右牌' : '换左牌', 'dt-link', 'turn', () => pick(index)),
      );
      tray.append(side);
    }
    const body = el('section', 'dt-workbench');
    const words = el('textarea', 'dt-observation');
    words.placeholder = '从……到……，我注意到……';
    words.rows = 3;
    words.maxLength = NOTE_LIMIT;
    words.setAttribute('aria-label', '我的两牌连读');
    words.value = drafts.get(k) ?? '';
    const status = el('small', null, '仅自己可见');
    status.setAttribute('role', 'status');
    const submit = button('记入札记', 'dt-link', 'write', async () => {
      const text = words.value;
      if (!text.trim()) return;
      if (await save({ kind: 'note', key: a, second: b, text })) {
        status.textContent = info.local ? '已存本机，未发给 Coo' : '仅在体验窗口内保存';
        if (words.value === text) submit.disabled = true;
      }
    });
    submit.disabled = !words.value.trim();
    words.oninput = () => {
      drafts.set(k, words.value);
      submit.disabled = !words.value.trim();
      status.textContent = '仅自己可见';
    };
    body.append(
      badge('图像练习    /    先左后右'),
      title('把两个动作连成一句话'),
      paragraph('分别找一个动词。用「从……到……」把它们串起来，再交换顺序，看看故事哪里变了。'),
    );
    const original = drafts.get(b + '>' + a) || info.notes.find((n) => n.key === b && n.second === a)?.text;
    if (original) {
      const prior = el('details', 'dt-earlier');
      prior.append(el('summary', null, '对照相反顺序的读法'), paragraph(original));
      body.append(prior);
    }
    body.append(words, line(status, submit));
    const show = button('给我提示', 'dt-quiet', 'mark');
    const help = el('div', 'dt-example');
    help.hidden = true;
    help.append(
      el('h4', null, titleOf(a)),
      paragraph(FIELDWORK[a].look),
      el('h4', null, titleOf(b)),
      paragraph(FIELDWORK[b].look),
    );
    if ((a === 'pentacles-07' && b === 'pentacles-08') || (a === 'pentacles-08' && b === 'pentacles-07')) {
      help.append(
        el('h4', null, '示范'),
        paragraph(
          a === 'pentacles-07'
            ? '从停下端详，到专注凿刻。看清进度后，我想挑一个细节再练一次。'
            : '从反复凿刻，到停下端详。我做了一阵，想先看看练习改变了什么。',
        ),
      );
    } else
      help.append(
        el('h4', null, '再往前一步'),
        paragraph('如果两张牌同时发生，试把连接词换成「一边……一边……」。哪种读法更贴近你的处境？'),
      );
    show.onclick = () => {
      help.hidden = !help.hidden;
      label(show, help.hidden ? '给我提示' : '收起提示', 'mark');
    };
    const response = el('div', 'dt-tutor-line');
    const receive = (text: string) => {
      replies.set(k, text);
      response.replaceChildren(badge('Coo 的追问'), paragraph(text));
    };
    if (replies.get(k)) receive(replies.get(k)!);
    const strip = line(show, reader.control(topic, 'question'));
    if (!v.desk.preview)
      strip.prepend(
        button('请 Coo 追问', 'dt-quiet', 'voice', () => inviteCoach(v, topic, words.value, receive)),
      );
    body.append(
      strip,
      response,
      help,
      line(
        button('交换顺序再读', 'dt-main', 'shuffle', switchSides),
        button('学连读方法', 'dt-link', 'learn', () => work('link')),
      ),
    );
    table.append(tray, body);
    display(table);
  }
  function work(key: string, selected: Mode = 'observe', oldStep?: 0 | 1) {
    replayStep = oldStep;
    pairKey = undefined;
    if (!opened) savedScroll[tab] = content.scrollTop;
    opened = key;
    mode = selected;
    const l = lessonFor(key);
    const record = info.records[key];
    // The note records the picture that was visible at save time.
    // Reading it must not rewrite the separate graded exercise cursor.
    const replay = l && oldStep !== undefined;
    const step = oldStep ?? record?.next ?? 0;
    const topic: CoachTopic = l ? { key, step } : { key, mode };
    const { card, question } = topicOf(topic);
    const id = card.id;
    const fields = FIELDWORK[id];
    const imageDetails = CARD_MEANINGS[id];
    const rev = mode === 'reverse' || l?.id === 'reversal';
    const page = el('div', 'dt-lesson');
    page.dataset.key = key;
    const left = el('div', 'dt-card-stage');
    const print = button('放大牌面', 'dt-paper', undefined, () => enlarge(v, id, rev));
    const img = picture(id, card.nameZh);
    img.dataset.orientation = rev ? 'reversed' : 'upright';
    print.prepend(img);
    print.append(icon('zoom'));
    left.append(
      print,
      el('strong', null, card.nameZh + (rev ? ' · 逆位' : '')),
      badge(card.nameEn.toUpperCase()),
    );
    const right = el('section', 'dt-workbench');
    page.append(left, right);
    const ret = button(
      { path: '课程', cards: '练牌', review: '复习', notes: '札记' }[tab],
      'dt-link',
      'back',
      () => home(tab),
    );
    header.replaceChildren(
      ret,
      badge(
        l
          ? '第 ' +
              ord(LESSONS.indexOf(l) + 1) +
              ' 课    /    ' +
              (replay ? '札记重读' : step ? '换图再试' : '观察练习')
          : '逐张精读    /    ' + card.nameZh,
      ),
      button('学习方法', 'dt-link', 'info', about),
    );
    const keyDraft = key + '/' + step + '/' + mode;
    const reading = el('textarea', 'dt-observation');
    reading.maxLength = NOTE_LIMIT;
    reading.rows = 2;
    reading.placeholder = '我看到…… 这让我想到……（也可以先在心里说）';
    reading.setAttribute('aria-label', '我自己的理解');
    reading.value = drafts.get(keyDraft) ?? '';
    const counter = el('small');
    const saveNote = button('记入札记', 'dt-link', 'write', async () => {
      const raw = reading.value;
      if (!raw.trim()) return;
      if (await save({ kind: 'note', key, text: raw, mode, step })) {
        if (reading.value === raw) {
          reading.value = '';
          update();
          // Keep the text available for a voluntary one-off preview only.
          justSaved = raw;
        }
        counter.textContent = info.local ? '已存本机，未发给 Coo' : '仅在体验窗口内保存';
        refreshNotes();
      }
    });
    let justSaved = '';
    function update() {
      saveNote.disabled = !reading.value.trim();
      counter.textContent = reading.value.length ? reading.value.length + ' / ' + NOTE_LIMIT : '仅自己可见';
      drafts.set(keyDraft, reading.value);
      justSaved = '';
    }
    reading.oninput = update;
    update();
    const recorded = el('div', 'dt-earlier');
    function refreshNotes() {
      const prior = info.notes.filter((n) => n.key === key && (!l || (n.step ?? 0) === step) && !n.second);
      recorded.replaceChildren();
      if (!prior.length) return;
      const details = el('details');
      details.append(
        el('summary', null, '对照我的旧札记 · ' + prior.length),
        ...prior.slice(0, 10).map((n) => noteBlock(n)),
      );
      if (prior.length > 10) details.append(button('在札记里看全部', 'dt-link', 'note', () => home('notes')));
      recorded.append(details);
    }
    refreshNotes();
    const top = el('div');
    top.append(badge(l ? l.focus : imageDetails.numerology), title(l?.title ?? card.nameZh + ' · 同牌换位'));
    const ask = el('div', 'dt-prompt');
    const firstLook = l ? (step === 1 ? '换一幅图。' : '') + l.checks[step].opening : question;
    ask.append(el('strong', null, firstLook));
    const noteRow = line(counter, saveNote);
    noteRow.classList.add('dt-private');
    const tutor = el('div', 'dt-tutor-line');
    const previousReply = replies.get(keyDraft);
    if (previousReply) tutor.append(badge('Coo 的追问'), paragraph(previousReply));
    const coaching = button('请 Coo 追问', 'dt-quiet', 'voice', () =>
      inviteCoach(v, topic, reading.value || justSaved, (text) => {
        replies.set(keyDraft, text);
        tutor.replaceChildren(badge('Coo 的追问'), paragraph(text));
      }),
    );
    const hear = reader.control(topic, 'question');
    const helps = line();
    if (!v.desk.preview) helps.append(coaching);
    helps.append(hear);
    const hints = el('div', 'dt-guidebox');
    const hintsList = el('div');
    const first = button('给我提示', 'dt-link', 'mark');
    const show = button('看示范', 'dt-link', 'book');
    const hintSteps = imageDetails.symbolism.slice(l ? 0 : 1);
    const cue = el('div', 'dt-study-cue');
    const cueText = paragraph(hintOf(topic));
    cueText.setAttribute('role', 'status');
    cue.append(cueText, reader.control(topic, 'hint'));
    let n = 0;
    first.onclick = () => {
      if (hints.hidden) {
        hints.hidden = false;
        first.setAttribute('aria-expanded', 'true');
      } else {
        hintsList.append(el('span', 'dt-hint-chip', hintSteps[n++]));
      }
      if (n === hintSteps.length) {
        first.disabled = true;
        label(first, '提示已展开', 'mark');
      } else label(first, '再给一条', 'mark');
      revealBelow(hints);
    };
    first.setAttribute('aria-expanded', 'false');
    hints.hidden = true;
    hints.append(cue, hintsList);
    const demo = el('div', 'dt-example');
    demo.hidden = true;
    const example = l
      ? step === 0
        ? l.example
        : '回想上一张的示范。' + l.example
      : mode === 'resource'
        ? fields.resource
        : mode === 'obstacle'
          ? fields.obstacle
          : mode === 'reverse'
            ? imageDetails.reversed
            : imageDetails.upright;
    const explanation = l?.idea ?? imageDetails.imagery;
    demo.append(
      el('h4', null, l ? '这一课的方法' : '画面与常见联想'),
      paragraph(explanation),
      el('h4', null, l && step ? '上一张的读法' : '一种读法'),
      paragraph(example),
    );
    if (!l)
      demo.append(
        paragraph(imageDetails.element + '  ·  ' + imageDetails.numerology),
        button('图鉴里对照正逆位', 'dt-link', 'book', () => v.detail(id)),
      );
    else demo.append(el('h4', null, '留给你的一步'), paragraph(step ? l.transfer : l.practice));
    demo.append(reader.control(topic, 'example'));
    show.onclick = () => {
      demo.hidden = !demo.hidden;
      show.setAttribute('aria-expanded', String(!demo.hidden));
      label(show, demo.hidden ? '看示范' : '收起示范', 'book');
      if (!demo.hidden) revealBelow(demo);
      else reader.stop();
    };
    if (!l)
      top.append(
        actions<Mode>(
          { observe: '看画面', resource: '助力位', obstacle: '阻碍位', reverse: '试读逆位' },
          mode,
          (m) => work(key, m),
        ),
      );
    right.append(top, ask, reading, noteRow, helps, tutor);
    const controls = line(first, show);
    const outcome = el('div', 'dt-outcome');
    right.append(controls, hints, demo, outcome, recorded);
    const later = el('div', 'dt-after');
    const pathButton = button('回到课程', 'dt-link', 'learn', () => home('path'));
    function revealBelow(block: HTMLElement) {
      requestAnimationFrame(() => {
        if (!block.isConnected) return;
        const diff = block.getBoundingClientRect().bottom - content.getBoundingClientRect().bottom + 12;
        const max = block.getBoundingClientRect().top - content.getBoundingClientRect().top - 12;
        if (diff > 0 && max > 0) content.scrollTop += Math.min(diff, max);
      });
    }
    function onward(current?: Lesson) {
      const rec = info.records[key];
      const next = nextStudy(info);
      const go = button(
        (next === key
          ? '再练一次'
          : dueItems(info).length
            ? '继续复习'
            : lessonFor(next)
              ? '下一课'
              : '下一张') +
          ' · ' +
          titleOf(next),
        'dt-main',
        'arrow',
        () => work(next),
      );
      later.replaceChildren(
        paragraph(
          rec.retry
            ? '已放进复习页，随时可以再练。'
            : '下次复习在 ' + rec.due.replaceAll('-', ' / ') + '。可以先去试试别的题目。',
        ),
        line(go, pathButton),
      );
      if (current) {
        const run = button('用「' + SPREADS[current.spread].nameZh + '」自由练习', 'dt-link', 'fan', () => {
          if (!v.practiceSpread(current.spread))
            later.append(paragraph('请先完成牌桌上正在进行的抽牌，再来切换练习。'));
        });
        later.append(run);
        if (current.id === 'link') later.append(button('试试两牌连读', 'dt-link', 'stack', () => compare()));
      }
      outcome.append(later);
      revealBelow(later);
    }
    if (replay) {
      controls.prepend(button('回到当前进度', 'dt-main', 'arrow', () => work(key)));
      outcome.append(paragraph('这里重读的是札记里的原图。可以另记一条感受，做题和复习进度保持不变。'));
    } else if (l) {
      const questionSet = l.checks[step];
      const choices = button('查看选项', 'dt-main', 'arrow', () => {
        choices.hidden = true;
        const sheet = el('div', 'dt-answer-list');
        sheet.append(el('strong', null, questionSet.ask));
        const answerIndices = [0, 1, 2];
        for (let i = 2; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [answerIndices[i], answerIndices[j]] = [answerIndices[j], answerIndices[i]];
        }
        for (const [ix, index] of answerIndices.entries()) {
          const b = button(questionSet.options[index], 'dt-option', undefined, async () => {
            if (!(await save({ kind: 'answer', key, step, answer: index }))) return;
            for (const item of sheet.querySelectorAll('button')) item.disabled = true;
            b.dataset.selected = index === 0 ? 'yes' : 'no';
            const reply = el('div', 'dt-feedback');
            reply.setAttribute('role', 'status');
            reply.append(
              el('strong', null, index === 0 ? (step ? '换图也读对了' : '有画面依据') : '再回到画里看一眼'),
              paragraph(questionSet.because),
            );
            outcome.append(reply);
            if (index !== 0) {
              const retry = button('重试这一题', 'dt-main', 'turn', () => work(key));
              reply.append(line(retry, pathButton));
              revealBelow(reply);
            } else if (!step) {
              reply.append(
                line(
                  button('换一张牌试试', 'dt-main', 'arrow', () => work(key)),
                  button('先看示范', 'dt-link', 'book', () => {
                    if (demo.hidden) show.click();
                    else revealBelow(demo);
                  }),
                ),
              );
              revealBelow(reply);
            } else onward(l);
          });
          b.prepend(el('i', null, 'ABC'[ix]));
          sheet.append(b);
        }
        outcome.replaceChildren(sheet);
        revealBelow(sheet);
      });
      controls.prepend(choices);
    } else {
      const rate = button('对照后自评', 'dt-main', 'check', () => {
        rate.hidden = true;
        const panel = el('div', 'dt-feedback');
        const assess = async (again: boolean) => {
          if (!(await save({ kind: 'reflect', key, again }))) return;
          panel.replaceChildren(el('strong', null, again ? '留到下一轮再想想' : '这张牌已加入复习'));
          onward();
        };
        panel.append(
          el('strong', null, '能说出一处细节和两种读法吗？'),
          paragraph('选择你现在的感受。这里记录的是自评，不评判你的个人联想。'),
          line(
            button('还想练', 'dt-quiet', 'turn', () => void assess(true)),
            button('能说清依据', 'dt-main', 'check', () => void assess(false)),
          ),
        );
        outcome.replaceChildren(panel);
        revealBelow(panel);
      });
      controls.prepend(rate);
      const swap = button('换一张练', 'dt-link', 'shuffle', () => {
        const pool = TAROT_DECK.filter((c) => c.id !== key && !info.records[c.id]);
        work(
          pool.length
            ? pool[Math.floor(Math.random() * pool.length)].id
            : TAROT_DECK[(TAROT_DECK.indexOf(card) + 1) % TAROT_DECK.length].id,
        );
      });
      right.append(
        line(
          swap,
          button('两牌连读', 'dt-link', 'stack', () =>
            compare(id, id === 'major-09' ? 'major-00' : 'major-09'),
          ),
          button('去看课程', 'dt-link', 'learn', () => home('path')),
        ),
      );
    }
    display(page);
  }
  void load();
}
