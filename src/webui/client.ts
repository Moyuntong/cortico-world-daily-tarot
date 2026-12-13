import './style.css';
import type { WebUiClientBundle, WebUiPanelContext } from 'cortico/web/shared/client-panel.ts';
import { DEFAULT_APPEARANCE } from '../appearance.ts';
import type { Appearance } from '../appearance.ts';
import type { DrawnCard } from '../spreads.ts';
import { SPREADS, type SpreadId } from '../spread-catalog.ts';
import { recommendSpread } from '../spread-recommendation.ts';
import { PREFERENCES, type Arrangement, type Deal, type DeskInfo, type Reading } from '../table.ts';
import { button, el, icon, label, makeSound, Modal, toggle, type TableContext, type View } from './ui.ts';
import { makeBack, paintSky, palette } from './art.ts';
import { Hand, type Source } from './hand.ts';
import { archive } from './archive.ts';
import { cardDetail, customize, library, spreads } from './panels.ts';
import { readingPanel, reveal, slots } from './results.ts';
import { souvenir } from './share.ts';
import { academy } from './academy.ts';

interface TableOptions {
  study?: boolean;
  spread?: SpreadId;
  question?: string;
  close?: () => void;
}
type Phase = 'setup' | 'draw' | 'done';

export function mountTable(ctx: TableContext, options: TableOptions = {}) {
  const { signal } = ctx;
  let phase: Phase = 'setup',
    spread = options.spread ?? 'daily',
    question = options.question ?? '';
  let manual = !!options.spread && options.spread !== 'daily';
  let practice = false,
    pair = false,
    viewingToday = false,
    busy = true,
    ready = false,
    generation = 0;
  let deal: Deal | undefined,
    cards: DrawnCard[] = [],
    stopReading: (() => void) | undefined;
  let back: HTMLCanvasElement;
  const root = el('div', 'daily-tarot');
  const sky = el('canvas', 'dt-sky');
  sky.setAttribute('aria-hidden', 'true');
  const main = el('section', 'dt-main-view');
  root.append(sky, main);
  ctx.root.append(root);
  const modal = new Modal(root, main, signal);
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const v: View = {
    ctx,
    root,
    modal,
    desk: { date: '', size: 78, preferences: PREFERENCES, week: [] },
    look: DEFAULT_APPEARANCE,
    palette: palette(DEFAULT_APPEARANCE.theme, 'auto'),
    reduced: () =>
      v.desk.preferences.motion === 'calm' || (v.desk.preferences.motion === 'system' && media.matches),
    async refresh() {
      const desk = await ctx.invoke<DeskInfo>('desk');
      if (signal.aborted) return;
      v.desk = desk;
      if (desk.preview) practice = true;
      apply();
      render();
    },
    apply,
    async image(img) {
      const id = img.dataset.cardId,
        edition = v.look.cardFace;
      if (!id || img.dataset.edition === edition) return;
      try {
        const src = await ctx.cardImage(id, edition);
        if (!signal.aborted && v.look.cardFace === edition && img.dataset.cardId === id) {
          img.src = src;
          img.dataset.edition = edition;
        }
      } catch {
        if (!img.getAttribute('src')) img.alt = '牌图暂不可用';
      }
    },
    share: (entry) => souvenir(v, entry),
    detail: (id) => cardDetail(v, id),
    learn: (id, second) => academy(v, id, second),
    practiceSpread(id) {
      if (phase !== 'setup' || busy || !ready) return false;
      manual = true;
      spread = id;
      practice = true;
      pair = false;
      modal.close();
      render();
      return true;
    },
  };

  const head = el('header', 'dt-head');
  const brand = el('div', 'dt-brand');
  const logo = el('i');
  logo.append(icon('mark'));
  brand.append(logo, el('strong', null, '塔罗箱庭'), el('small', null, 'DAILY TAROT'));
  const nav = el('nav', 'dt-tools');
  nav.setAttribute('aria-label', '牌桌工具');
  const changeSpread = button('切换牌阵', 'dt-nav dt-spread-nav', 'fan', chooseSpread);
  changeSpread.setAttribute('aria-haspopup', 'dialog');
  const lessons = button('学塔罗', 'dt-nav dt-learn-nav', 'learn', () => v.learn());
  lessons.title = '进入学塔罗 · 4 章 16 课、练牌、复习和札记';
  const historyButton = button('历史', 'dt-nav', 'calendar', () => archive(v));
  nav.append(
    changeSpread,
    lessons,
    button('图鉴', 'dt-nav', 'book', () => library(v)),
    historyButton,
    button('外观', 'dt-nav', 'palette', () => customize(v)),
    button('设置', 'dt-nav', 'settings', () => customize(v, true)),
  );
  const home = button('返回牌桌', 'dt-home', 'back', returnHome);
  home.title = '返回牌桌 · Esc';
  home.setAttribute('aria-keyshortcuts', 'Escape');
  head.append(brand, home, nav);
  if (options.close) head.append(button('关闭箱庭', 'dt-icon dt-close', 'close', options.close));

  const table = el('div', 'dt-table');
  const intro = el('div', 'dt-intro');
  const eyebrow = el('div', 'dt-eyebrow'),
    date = el('span');
  eyebrow.append(el('i'), date, el('i'));
  const title = button('每日一抽', 'dt-title', 'chevron', chooseSpread);
  title.setAttribute('aria-haspopup', 'dialog');
  const ask = button('写下问题', 'dt-ask', 'write', questionEditor);
  const modes = el('div', 'dt-modes');
  const play = toggle('自由练习', false, (on) => {
    practice = on;
    render();
  });
  const coo = toggle('和 Coo 一起看', false, (on) => {
    pair = on;
    render();
  });
  modes.append(coo, play);
  const shortcuts = el('div', 'dt-shortcuts');
  shortcuts.append(ask);
  intro.append(eyebrow, title, shortcuts);
  const drawHead = el('div', 'dt-draw-head');
  const resetButton = button('重新洗牌', 'dt-quiet', 'back', () => reset());
  const progress = el('strong');
  const remaining = el('span');
  drawHead.append(resetButton, progress, remaining);
  const results = el('div', 'dt-results');
  const finish = el('div', 'dt-finish');
  const felt = el('div', 'dt-felt');
  const surface = el('canvas', 'dt-hand');
  const marks = el('div', 'dt-cut-marks');
  const leftCount = el('span'),
    rightCount = el('span');
  marks.append(leftCount, rightCount);
  felt.append(surface, marks);
  const dock = el('div', 'dt-dock');
  const hint = el('div', 'dt-hint');
  hint.setAttribute('role', 'status');
  const actions = el('div', 'dt-controls');
  const shuffle = button('一键洗牌', 'dt-quiet', 'shuffle', () => void fan(true));
  const primary = button('展开选牌', 'dt-main', 'fan', () => void fan(false));
  const cut = button('切牌', 'dt-quiet', 'cut', () => hand.cutStart());
  const gather = button('收拢', 'dt-quiet', 'fan', () => {
    hand.gather();
    sound('drop');
  });
  const cancelCut = button('取消', 'dt-quiet', undefined, () => hand.gather());
  const finishCut = button('完成切牌', 'dt-main', 'check', () => hand.cutFinish());
  const cutSlider = el('input', 'dt-range');
  cutSlider.type = 'range';
  cutSlider.min = '1';
  cutSlider.setAttribute('aria-label', '切牌位置');
  cutSlider.oninput = () => hand.setCut(Number(cutSlider.value));
  const counter = el('div', 'dt-counter');
  counter.setAttribute('aria-live', 'polite');
  const lock = button('查看今日牌', 'dt-main', 'moon', () => showToday());
  const tryAgain = button('重新连接', 'dt-main', 'back', () => void reset());
  actions.append(shuffle, gather, primary, cut, cancelCut, cutSlider, finishCut, lock, tryAgain);
  dock.append(hint, actions, counter, modes);
  table.append(intro, drawHead, results, finish, felt, dock);
  const foot = el('footer', 'dt-foot');
  const meta = el('span');
  foot.append(meta, el('span', null, '仅供自我观察，请勿据此做重大决定。'));
  const error = el('p', 'dt-error');
  error.setAttribute('role', 'alert');
  error.hidden = true;
  main.append(head, table, foot, error);
  const sound = makeSound(signal, () => v.desk.preferences.sounds);
  const hand = new Hand(surface, signal, {
    change: render,
    highlight,
    choose: (id, source) => void pick(id, source),
    sound,
    reduced: v.reduced,
  });
  let lastSkin = '';
  const background = new ResizeObserver(() => paintSky(sky, v.palette, v.look.theme));
  background.observe(root);
  media.addEventListener('change', apply, { signal });
  signal.addEventListener(
    'abort',
    () => {
      stopReading?.();
      background.disconnect();
    },
    { once: true },
  );

  function apply() {
    const { theme, cardBack, cardFace } = v.look,
      { accent } = v.desk.preferences;
    const skin = [theme, cardBack, accent, cardFace].join('.');
    root.dataset.reduced = String(v.reduced());
    root.dataset.theme = theme;
    if (skin === lastSkin) return;
    lastSkin = skin;
    const colors = (v.palette = palette(theme, accent));
    for (const [key, value] of Object.entries(colors))
      if (typeof value === 'string') root.style.setProperty('--dt-' + key, value);
    root.dataset.light = String(colors.light);
    paintSky(sky, colors, theme);
    back = makeBack(colors, cardBack);
    hand.skin(back);
    for (const image of root.querySelectorAll<HTMLImageElement>('img[data-card-id]')) {
      if (!image.closest('details:not([open])') && (image.src || !image.closest('.dt-library')))
        void v.image(image);
    }
  }

  function chooseSpread() {
    if (busy || !ready) return;
    spreads(v, spread, (id) => {
      if (id === spread) {
        manual = true;
        return;
      }
      const switchTo = () => {
        manual = true;
        spread = id;
        if (phase === 'setup') {
          if (hand.mode === 'cut') hand.gather();
          render();
        } else void reset();
      };
      if (phase === 'draw' && cards.length) {
        const body = el('div', 'dt-scroll');
        const actions = el('div', 'dt-actions');
        actions.append(
          button('继续抽牌', 'dt-quiet', 'back', () => modal.close()),
          button('确认切换', 'dt-main', 'fan', () => {
            modal.close();
            switchTo();
          }),
        );
        body.append(
          el('p', null, '已经翻开 ' + cards.length + ' 张。现在切换会结束这一局，未完成的牌阵不会存入历史。'),
          actions,
        );
        modal.show('换成「' + SPREADS[id].nameZh + '」？', body);
        return;
      }
      switchTo();
    });
  }
  async function returnHome() {
    if (phase !== 'done' || busy || modal.open) return;
    if (viewingToday) {
      // A read-only visit to today's card should not discard the waiting deal or question.
      clearReading();
      render();
      const day = v.desk.date;
      void v
        .refresh()
        .then(() => {
          if (!signal.aborted && phase === 'setup' && !busy && day !== v.desk.date) void reset();
        })
        .catch(() => {});
    } else await reset();
    if (!signal.aborted && !modal.open) {
      (isLocked() ? felt.querySelector<HTMLButtonElement>('.dt-locked') : title)?.focus({
        preventScroll: true,
      });
    }
  }
  // Leave inner dialogs to Modal. In the standalone window, a second Escape can close the table.
  document.addEventListener(
    'keydown',
    (event) => {
      if (
        event.key !== 'Escape' ||
        event.defaultPrevented ||
        modal.open ||
        phase !== 'done' ||
        !root.isConnected
      )
        return;
      if (event.target !== document.body && event.target instanceof Node && !root.contains(event.target))
        return;
      event.preventDefault();
      event.stopPropagation();
      if (!event.repeat) void returnHome();
    },
    { signal },
  );

  function questionEditor() {
    const body = el('div', 'dt-scroll dt-editor');
    const field = el('textarea');
    field.value = question;
    field.maxLength = 1000;
    field.rows = 4;
    field.placeholder = '例如，我在两个项目之间犹豫，想理清自己的选择。';
    field.setAttribute('aria-label', '想聊的问题');
    const note = el('p'),
      use = button('使用推荐牌阵', 'dt-quiet');
    const done = button('确认', 'dt-main', 'check', () => {
      question = field.value.trim();
      if (!manual) spread = recommendSpread(question)?.spread ?? options.spread ?? 'daily';
      modal.close();
      render();
    });
    use.onclick = () => {
      const recommended = recommendSpread(field.value);
      if (recommended) {
        spread = recommended.spread;
        manual = true;
        done.click();
      }
    };
    function suggest() {
      const r = recommendSpread(field.value);
      use.hidden = !r;
      note.textContent = r
        ? '推荐「' + SPREADS[r.spread].nameZh + '」。' + r.reason
        : '可留空。正式抽牌时，问题会随牌阵存入本机档案并用于解牌。';
    }
    field.oninput = suggest;
    suggest();
    const buttons = el('div', 'dt-actions');
    buttons.append(use, done);
    body.append(field, note, buttons);
    modal.show('写下你的问题', body);
    field.focus();
  }

  function isLocked() {
    return !practice && spread === 'daily' && Boolean(v.desk.today);
  }
  function render() {
    const idle = phase === 'setup',
      drawing = phase === 'draw',
      locked = idle && isLocked();
    const mixing = hand.mode === 'mix',
      cutting = hand.mode === 'cut';
    const spec = SPREADS[spread];
    root.dataset.phase = phase;
    root.dataset.mode = hand.mode;
    brand.hidden = phase === 'done';
    home.hidden = phase !== 'done';
    intro.hidden = !idle;
    drawHead.hidden = !drawing;
    results.hidden = idle;
    finish.hidden = phase !== 'done';
    felt.hidden = phase === 'done';
    dock.hidden = phase === 'done';
    surface.hidden = locked;
    hand.disabled = busy || locked || phase === 'done';
    surface.tabIndex = hand.disabled ? -1 : 0;
    date.textContent = v.desk.preview
      ? '体验版  ·  自由练习  ·  不存档'
      : practice
        ? '自由练习  ·  不存档'
        : v.desk.date.replaceAll('-', '  /  ') + '     ·     ' + spec.positions.length + ' 张';
    if (title.getAttribute('aria-label') !== spec.nameZh) label(title, spec.nameZh, 'chevron');
    title.title = '切换牌阵 · ' + spec.use;
    if (ask.getAttribute('aria-label') !== (question || '写下问题（可选）'))
      label(ask, question || '写下问题（可选）', 'write');
    shortcuts.hidden = ask.hidden = practice || locked;
    if (locked) {
      const c = v.desk.today!.cards[0];
      let card = felt.querySelector<HTMLButtonElement>('.dt-locked');
      if (!card) {
        card = button('查看今日牌', 'dt-locked', undefined, showToday);
        card.replaceChildren();
        felt.append(card);
      }
      if (card.dataset.card !== c.cardId) {
        const img = el('img', 'dt-face');
        img.alt = c.nameZh;
        img.dataset.cardId = c.cardId;
        img.dataset.orientation = c.orientation;
        card.dataset.card = c.cardId;
        card.setAttribute('aria-label', '查看今日牌 · ' + c.nameZh);
        card.replaceChildren(img, icon('book'));
        void v.image(img);
      }
    } else felt.querySelector('.dt-locked')?.remove();
    modes.hidden = !idle || cutting || !ready || !!v.desk.preview;
    historyButton.hidden = !!v.desk.preview;
    play.setAttribute('aria-checked', String(practice));
    coo.hidden = spread !== 'daily' || practice || locked;
    coo.setAttribute('aria-checked', String(pair));
    marks.hidden = !cutting;
    if (cutting) {
      cutSlider.max = String(hand.order.length - 1);
      cutSlider.value = String(hand.cutAt);
      leftCount.textContent = hand.cutAt + ' 张';
      rightCount.textContent = hand.order.length - hand.cutAt + ' 张';
    }
    actions.hidden = drawing;
    primary.hidden = cut.hidden = !ready || cutting || locked;
    shuffle.hidden = primary.hidden || mixing;
    gather.hidden = primary.hidden || !mixing;
    lock.hidden = !locked || !ready;
    cancelCut.hidden = cutSlider.hidden = finishCut.hidden = !cutting;
    tryAgain.hidden = ready || busy;
    counter.hidden = !drawing;
    if (drawing) {
      progress.textContent =
        cards.length +
        1 +
        ' / ' +
        spec.positions.length +
        '   ·   ' +
        (spec.positions[cards.length]?.labelZh ?? '成阵');
      remaining.textContent = '余 ' + hand.available.length + ' 张';
      highlight();
    }
    const message = !ready
      ? busy
        ? '正在准备牌桌…'
        : '牌桌连接失败，请重试'
      : locked
        ? '今天已翻开「' + v.desk.today!.cards[0].nameZh + '」，自由练习不会改变它'
        : drawing
          ? '轻点一张牌，或按住向上抽出'
          : cutting
            ? '拖动滑杆或左右划过牌堆，决定从哪里切开'
            : hand.mode === 'weave'
              ? '正在交错洗牌…'
              : mixing
                ? '继续揉洗，或收拢牌堆  ·  已洗 ' + hand.mixes + ' 次'
                : hand.mixes
                  ? '已洗 ' + hand.mixes + ' 次  ·  继续拖动，或展开选牌'
                  : '按住牌堆拖动，亲手洗牌';
    if (hint.textContent !== message) {
      hint.replaceChildren();
      if (idle && ready && !locked && !cutting && hand.mode !== 'weave') hint.append(icon('touch'));
      hint.append(document.createTextNode(message));
    }
    surface.setAttribute(
      'aria-label',
      message + (drawing ? '。左右方向键选牌，Home 和 End 跳到两端，回车翻牌。' : '。可用方向键或回车。'),
    );
    for (const b of [
      ask,
      changeSpread,
      title,
      play,
      coo,
      shuffle,
      primary,
      cut,
      gather,
      cancelCut,
      cutSlider,
      finishCut,
      resetButton,
      home,
      lock,
    ])
      b.disabled = busy;
    if (!ready) changeSpread.disabled = title.disabled = true;
    meta.textContent = (v.desk.size === 78 ? '韦特全牌' : '大阿卡纳') + '  ·  ' + v.desk.size + ' 张';
  }

  function highlight() {
    const available = hand.available;
    const index = available.indexOf(hand.selected);
    counter.textContent =
      index < 0 ? '沿牌边移动，选中的牌会抬起' : '第 ' + (index + 1) + ' / ' + available.length + ' 张';
  }

  function report(e: unknown) {
    error.hidden = false;
    error.textContent = e instanceof Error ? e.message : '牌桌暂不可用，请重试。';
  }
  function clearReading() {
    stopReading?.();
    stopReading = undefined;
    error.hidden = true;
    phase = 'setup';
    viewingToday = false;
    table.scrollTop = 0;
    results.replaceChildren();
    finish.replaceChildren();
  }
  async function reset() {
    if (phase === 'done') question = '';
    const id = ++generation;
    clearReading();
    ready = false;
    busy = true;
    cards = [];
    deal = undefined;
    hand.reset(v.desk.size);
    render();
    try {
      await v.refresh();
      if (signal.aborted || id !== generation) return;
      deal = await ctx.invoke<Deal>('shuffle', [spread, '']);
      if (signal.aborted || id !== generation) return;
      ready = true;
      hand.reset(deal.size);
    } catch (e) {
      report(e);
    } finally {
      if (!signal.aborted && id === generation) {
        busy = false;
        render();
      }
    }
  }

  async function fan(auto: boolean) {
    if (!deal || busy || !ready || isLocked()) return;
    busy = true;
    error.hidden = true;
    render();
    try {
      if (auto) await hand.auto();
      else if (hand.mode === 'mix') hand.gather();
      if (signal.aborted) return;
      const plan: Arrangement = { order: hand.order, spread, practice, question: practice ? '' : question };
      const r = await ctx.invoke<Pick<Deal, 'date' | 'positions'>>('arrange', [deal.token, plan]);
      if (signal.aborted) return;
      Object.assign(deal, r);
      phase = 'draw';
      slots(results, spread);
      render();
      hand.resize();
      hand.spread();
      sound('drop');
    } catch (e) {
      ready = false;
      report(e);
    } finally {
      busy = false;
      render();
    }
  }
  function complete(entry: Reading, existing = false) {
    viewingToday = existing;
    phase = 'done';
    render();
    stopReading = readingPanel(v, results, finish, {
      entry,
      practice,
      together: pair,
      existing,
      token: existing ? undefined : deal?.token,
      reset: () => void returnHome(),
    });
  }
  function showToday() {
    if (busy || phase !== 'setup' || !v.desk.today) return;
    const entry = v.desk.today;
    slots(results, 'daily');
    complete(entry, true);
    void reveal(v, results, entry.cards[0], back);
  }
  async function pick(id: number, source: Source) {
    if (!deal || busy || phase !== 'draw') return;
    busy = true;
    error.hidden = true;
    render();
    try {
      const { card, complete: done } = await ctx.invoke<{ card: DrawnCard; complete: boolean }>('reveal', [
        deal.token,
        id,
      ]);
      if (signal.aborted) return;
      if (card.position.index !== cards.length) throw new Error('牌位不同步，请重新洗牌。');
      cards.push(card);
      hand.remove(id);
      if (done) {
        phase = 'done';
        render();
      }
      await reveal(v, results, card, back, source);
      if (signal.aborted) return;
      if (done) complete({ date: deal.date, spread, cards, question: practice ? undefined : question });
      else sound('drop');
    } catch (e) {
      hand.stopLift();
      report(e);
    } finally {
      if (!signal.aborted) {
        busy = false;
        render();
      }
    }
  }
  apply();
  ctx.watchAppearance((look) => {
    v.look = look;
    apply();
  });
  void reset().then(() => {
    if (!signal.aborted && options.study && ready && !modal.open) v.learn();
  });
  ctx.every(() => {
    if (phase !== 'setup' || busy || modal.open || document.hidden) return;
    const day = v.desk.date;
    void v
      .refresh()
      .then(() => {
        if (
          !signal.aborted &&
          !busy &&
          phase === 'setup' &&
          (day !== v.desk.date || v.desk.size !== deal?.size)
        )
          void reset();
      })
      .catch(() => {
        /* Manual actions display connection errors. */
      });
  }, 60_000);
}
function mount(ctx: WebUiPanelContext): void {
  const images = new Map<string, Promise<string>>();
  const urls = new Set<string>();
  ctx.signal.addEventListener(
    'abort',
    () => {
      for (const url of urls) URL.revokeObjectURL(url);
    },
    { once: true },
  );

  mountTable({
    root: ctx.root,
    signal: ctx.signal,
    invoke: (method, args) => ctx.invoke(method, args),
    cardImage(id, face) {
      const key = `${face}/${id}`;
      let pending = images.get(key);
      if (!pending) {
        pending = ctx
          .invokeBinary('card-image', [id, face])
          .then((blob) => {
            if (ctx.signal.aborted) throw new Error('Panel closed');
            const url = URL.createObjectURL(blob);
            urls.add(url);
            return url;
          })
          .catch((error) => {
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
        } catch {
          /* Keep the last theme while the connection is unavailable. */
        }
      };
      void refresh();
      ctx.interval(() => {
        void refresh();
      }, 2000);
    },
  });
}

function mountGuide(ctx: WebUiPanelContext) {
  const box = el('section', 'daily-tarot dt-guide');
  box.append(el('h2', null, '塔罗箱庭 · 使用手册'));
  for (const [title, content] of [
    [
      '开始',
      '说「今日塔罗」或「打开二选一塔罗箱庭」。点上方「切换牌阵」或牌阵名可选择 16 种牌阵，也可以写下问题，查看推荐。',
    ],
    [
      '学塔罗',
      '说「学塔罗」或点牌桌上方的「学塔罗」。16 节课都先让你看图，再换牌试一次。练牌有 78 张独立题目，可以放大、同牌换位、做札记和跨天复习。',
    ],
    [
      '请 Coo 追问',
      '每次先预览，默认只发牌与题目。自愿勾选才附上本次回答。主聊天是否出声取决于桌宠语音设置。「本机朗读」仅使用设备的本地中文音色。',
    ],
    ['洗牌', '在牌堆上按住拖动，继续揉洗到满意，收拢、切牌或直接展开。点击一键洗牌可以快速开局。'],
    [
      '抽牌',
      '整副牌在下方一次摊开。沿牌边移动，轻点或向上抽出。也可聚焦牌堆后用左右方向键、Home 和 End 定位，回车翻牌。抽完即可看画面和正逆位详解。单牌点图放大，多牌点不同的牌切换详解。',
    ],
    [
      '一起看',
      '每日一抽可选“和 Coo 一起看”。各自选一处细节，等双方都选好才揭晓。没收到回应可以跳过。自由练习不记入历史，不会请求 Coo 解牌。',
    ],
    [
      '回看与分享',
      '解牌页左上角可「返回牌桌」，也可按 Esc。历史中可查最近七天、整月或指定日期。每日牌可留一句本机随记。每种牌阵都可生成纪念卡，只包含预览中的内容。',
    ],
    [
      '每日邀约',
      '在设置里开启并选时间。到了时间、当天尚未抽牌时，随下次交流邀请一次。回复「今日塔罗」即可，忽略也不会代抽。',
    ],
  ])
    box.append(el('h3', null, title), el('p', null, content));
  box.append(el('small', null, '塔罗仅供自我观察，请勿据此做重大决定。'));
  ctx.root.append(box);
}

export default {
  panels: { 'tarot-table': { mount }, 'tarot-guide': { mount: mountGuide } },
} satisfies WebUiClientBundle;
