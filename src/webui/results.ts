import { journal } from './journal.ts';
import { SPREAD_LAYOUTS, SPREADS, type SpreadId } from '../spread-catalog.ts';
import type { DrawnCard } from '../spreads.ts';
import { CARD_MEANINGS } from '../meanings.ts';
import type { Observation, Reading, Target } from '../table.ts';
import { el, button, face, cardLabel, icon, type View } from './ui.ts';
import type { Source } from './hand.ts';
import { enlarge } from './academy.ts';
import { cardNotes } from './panels.ts';
import { archive } from './archive.ts';

type Choice = { ready: boolean; observation?: Observation };

export function slots(root: HTMLElement, spread: SpreadId) {
  const layout = SPREAD_LAYOUTS[spread],
    col = Math.max(...layout.map(([x]) => x)) + 2,
    rows = Math.max(...layout.map(([, y]) => y)) + 1;
  root.dataset.spread = spread;
  root.style.setProperty('--cols', String(col));
  root.style.setProperty('--rows', String(rows));
  root.replaceChildren(
    ...SPREADS[spread].positions.map((p, i) => {
      const [x, y] = layout[i],
        cell = el('div', 'dt-slot');
      cell.style.gridColumn = x + 1 + ' / span 2';
      cell.style.gridRow = String(y + 1);
      cell.append(el('div', 'dt-outline', String(i + 1)), el('small', null, p.labelZh));
      cell.classList.toggle('dt-next', i === 0);
      return cell;
    }),
  );
}

export async function reveal(
  v: View,
  root: HTMLElement,
  card: DrawnCard,
  back: HTMLCanvasElement,
  from?: Source,
) {
  const cell = root.children[card.position.index];
  if (!cell) return;
  const img = face(card.cardId, card.orientation);
  const single = root.dataset.spread === 'daily';
  const target = button((single ? '放大牌面' : '查看牌义') + ' · ' + cardLabel(card), 'dt-zoom');
  img.alt = card.nameZh;
  target.replaceChildren(img);
  target.title = target.getAttribute('aria-label')!;
  if (single) {
    const hint = el('span', 'dt-magnify', '点牌放大');
    hint.prepend(icon('zoom'));
    target.append(hint);
    target.onclick = () => enlarge(v, card.cardId, card.orientation === 'reversed', 140);
  } else {
    // Until the last card lands there is no reading panel to switch.
    target.onclick = () => v.detail(card.cardId);
    target.append(icon('book'));
  }
  const caption = el('small', null, card.position.labelZh);
  const name = el('strong', null, cardLabel(card));
  cell.classList.remove('dt-next');
  cell.nextElementSibling?.classList.add('dt-next');
  cell.replaceChildren(target, caption, name);
  const loaded = v.image(img);
  if (!from || v.reduced() || typeof target.animate !== 'function') return;
  const b = target.getBoundingClientRect();
  if (!b.width) return;
  const move = el('div', 'dt-flight');
  const cover = el('canvas');
  cover.width = back.width;
  cover.height = back.height;
  cover.getContext('2d')!.drawImage(back, 0, 0);
  move.append(cover);
  const paper = el('div', 'dt-flying-face');
  move.append(paper);
  const shell = v.root.getBoundingClientRect();
  Object.assign(move.style, {
    left: b.left - shell.left + 'px',
    top: b.top - shell.top + 'px',
    width: b.width + 'px',
    height: b.height + 'px',
  });
  v.root.append(move);
  target.style.visibility = 'hidden';
  const dx = from.left + from.width / 2 - b.left - b.width / 2,
    dy = from.top + from.height / 2 - b.top - b.height / 2;
  const lift = move.animate(
    [
      {
        transform:
          'translate(' +
          dx +
          'px,' +
          dy +
          'px) rotate(' +
          from.angle +
          'deg) scale(' +
          from.width / b.width +
          ')',
      },
      {
        transform:
          'translate(' +
          dx * 0.38 +
          'px,' +
          (dy * 0.38 - 18) +
          'px) rotate(-4deg) scale(' +
          Math.min(1.36, from.width / b.width + 0.12) +
          ')',
        offset: 0.52,
      },
      { transform: 'none' },
    ],
    { duration: 365, easing: 'cubic-bezier(.22,.68,.23,1)' },
  );
  await Promise.all([
    lift.finished.catch(() => {}),
    Promise.race([loaded.then(() => img.decode()).catch(() => {}), new Promise((r) => setTimeout(r, 450))]),
  ]);
  if (v.ctx.signal.aborted || !target.isConnected) {
    move.remove();
    return;
  }
  paper.append(img.cloneNode());
  await move
    .animate(
      [
        { transform: 'perspective(900px) rotateY(0deg)' },
        { transform: 'perspective(900px) rotateY(180deg)' },
      ],
      { duration: 300, easing: 'cubic-bezier(.3,.1,.25,1)', fill: 'forwards' },
    )
    .finished.catch(() => {});
  target.style.visibility = '';
  move.remove();
}

interface ResultOptions {
  entry: Reading;
  token?: string;
  practice: boolean;
  together: boolean;
  existing?: boolean;
  reset: () => void;
}
export function readingPanel(v: View, results: HTMLElement, body: HTMLElement, o: ResultOptions): () => void {
  const { ctx } = v,
    { entry, token } = o;
  let live = true,
    choiceStop: (() => void) | undefined,
    textStop: (() => void) | undefined;
  let target: Target = entry;
  const card = entry.cards[0],
    single = entry.cards.length === 1;
  const top = el('div', 'dt-result-top');
  const meta = el('div', 'dt-reading-meta');
  const context = o.practice ? '自由练习  /  未存档' : entry.date.replaceAll('-', '  ·  ');
  meta.append(el('small', 'dt-kicker', single ? context : SPREADS[entry.spread].nameZh + '  ·  ' + context));
  const heading = el('div', 'dt-card-heading');
  heading.setAttribute('aria-live', 'polite');
  heading.setAttribute('aria-atomic', 'true');
  top.append(meta, heading);
  if (entry.question) top.append(el('p', 'dt-topic', entry.question));
  const study = el('div', 'dt-study');
  const faces = results.querySelectorAll<HTMLButtonElement>('.dt-zoom');
  const table = results.parentElement!;
  const actions = el('div', 'dt-actions');
  const compactActions = single && o.practice;
  if (compactActions) actions.classList.add('dt-card-tools');
  function select(index: number) {
    const active = entry.cards[index];
    const position = single ? '' : index + 1 + ' · ' + active.position.labelZh + '   /   ';
    heading.replaceChildren(el('h3', null, cardLabel(active)), el('span', null, position + active.nameEn));
    const tools = compactActions ? actions : el('div', 'dt-card-tools');
    tools.append(button('用这张牌练习', 'dt-quiet', 'learn', () => v.learn(active.cardId)));
    if (!single) {
      faces.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      const other = entry.cards[index + 1] ?? entry.cards[0];
      tools.append(
        button('放大牌面', 'dt-quiet', 'zoom', () =>
          enlarge(v, active.cardId, active.orientation === 'reversed'),
        ),
        button('两牌连读', 'dt-quiet', 'stack', () => v.learn(active.cardId, other.cardId)),
      );
    }
    study.replaceChildren(cardNotes(active.cardId, active.orientation));
    if (!compactActions) study.append(tools);
    body.scrollTop = 0;
  }
  if (!single) {
    const cue = el('div', 'dt-switch-hint', '点牌切换详解');
    cue.prepend(icon('touch'));
    const backToSpread = button('回到牌阵', 'dt-link dt-back-spread', 'fan', () => {
      table.scrollTop = 0;
      results.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
    });
    cue.append(backToSpread);
    top.append(cue);
    faces.forEach((button, i) => {
      const c = entry.cards[i];
      button.title = '查看' + c.position.labelZh + ' · ' + cardLabel(c) + '的详解';
      button.setAttribute('aria-label', button.title);
      button.onclick = () => {
        select(i);
        if (backToSpread.offsetWidth) {
          table.scrollTop += body.getBoundingClientRect().top - table.getBoundingClientRect().top - 8;
        }
      };
    });
  }
  select(0);
  const pair = el('div', 'dt-pair');
  const text = el('div', 'dt-speech');
  text.setAttribute('role', 'log');
  const status = el('p', 'dt-response');
  status.setAttribute('role', 'status');
  const jump = button('Coo 解牌', 'dt-link', 'chevron', () => {
    const scroller = getComputedStyle(body).overflowY === 'auto' ? body : table;
    scroller.scrollTop += status.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 10;
    status.focus({ preventScroll: true });
  });
  status.tabIndex = -1;
  jump.hidden = true;
  meta.append(jump);
  const retry = button('重试解牌', 'dt-quiet', 'arrow', () => void publish());
  retry.hidden = true;
  const story = button('查看本次记录', 'dt-quiet', 'calendar', () => archive(v, target));
  story.hidden = o.practice;
  const share = button('制作纪念卡', 'dt-main', 'share', () => v.share(entry));

  actions.append(share, story);
  if (o.practice) actions.append(button('再练一次', 'dt-quiet', 'turn', o.reset));
  body.replaceChildren(top, pair, study, status, text, retry);
  if (!o.practice && entry.spread === 'daily') body.append(journal(v, entry));
  body.append(actions);
  body.scrollTop = 0;

  function displayAnswer(obs: Observation) {
    entry.observation = obs;
    pair.replaceChildren(
      el('h4', null, '我选了' + obs.user + '，Coo 选了' + obs.coo),
      el('p', null, obs.reason),
    );
    study.hidden = false;
    if (!o.existing && token)
      pair.append(
        button('再听 Coo 解牌', 'dt-link', 'mark', function () {
          pair.querySelector('button')?.remove();
          void publish();
        }),
      );
  }

  async function together() {
    const symbols = CARD_MEANINGS[card.cardId]?.symbolism;
    if (!symbols) return;
    let choice = '',
      ready = false,
      pending = false,
      cycles = 0,
      stopped = false,
      invited = false;
    const caption = el('h4', null, '你第一眼看见了什么？'),
      list = el('div', 'dt-options');
    const state = el('p', 'dt-response', '等待 Coo 选好，双方的选择会一起揭晓。');
    const skip = button(o.existing ? '暂不共玩' : '跳过，直接解牌', 'dt-link', 'arrow', () => {
      stopped = true;
      choiceStop?.();
      pair.replaceChildren();
      study.hidden = false;
      if (!o.existing) void publish();
    });
    const check = button('再检查一次', 'dt-quiet', undefined, () => {
      cycles = 0;
      check.hidden = true;
      choiceStop?.();
      choiceStop = undefined;
      void poll(invited ? 'observed' : 'together');
    });
    check.hidden = true;
    for (const part of symbols) {
      const btn = button(part, '', undefined, () => {
        choice = part;
        for (const b of list.querySelectorAll('button')) b.setAttribute('aria-pressed', String(btn === b));
        if (ready) void poll('observe');
        else state.textContent = '已选「' + choice + '」，等 Coo 选好再揭晓。';
      });
      list.append(btn);
    }
    pair.replaceChildren(caption, list, state, check, skip);
    study.hidden = true;
    async function poll(action: 'together' | 'observed' | 'observe') {
      if (!live || stopped || pending || ctx.signal.aborted) return;
      pending = true;
      try {
        const result = await ctx.invoke<Choice>(action, [
          entry.date,
          action === 'observe' ? choice : undefined,
        ]);
        if (!live || stopped || ctx.signal.aborted) return;
        invited = true;
        if (result.observation) {
          stopped = true;
          choiceStop?.();
          displayAnswer(result.observation);
          return;
        }
        ready = result.ready;
        if (ready) {
          choiceStop?.();
          if (choice) {
            pending = false;
            void poll('observe');
            return;
          }
          state.textContent = 'Coo 已经选好，轮到你了。';
        } else if (++cycles >= 55) {
          choiceStop?.();
          choiceStop = undefined;
          check.hidden = false;
          state.textContent = '暂时没收到 Coo 的选择，你可以稍后再看或跳过。';
        } else if (action === 'together' || !choiceStop) {
          choiceStop = ctx.every(() => void poll('observed'), 900);
        }
      } catch {
        if (!live || stopped) return;
        choiceStop?.();
        choiceStop = undefined;
        state.textContent = '没有收到选择，可以重试或跳过。';
        check.hidden = false;
      } finally {
        pending = false;
      }
    }
    await poll('together');
  }

  async function publish() {
    if (!token || !live || o.practice) return;
    retry.hidden = true;
    jump.hidden = false;
    status.textContent = '正在请 Coo 解牌…';
    try {
      const result = await ctx.invoke<{ archive: Target }>('publish', [token]);
      if (!live || ctx.signal.aborted) return;
      target = result.archive;
      let pending = false,
        cycles = 0,
        count = 0;
      async function refresh() {
        if (!live || pending || ctx.signal.aborted) return;
        pending = true;
        try {
          const r = await ctx.invoke<{ state: string; lines: string[] }>('transcript', [token]);
          if (!live || ctx.signal.aborted) return;
          for (const line of r.lines.slice(count)) text.append(el('p', null, line));
          count = r.lines.length;
          if (r.state === 'finished') {
            textStop?.();
            status.textContent = count ? 'Coo 的解牌' : '本轮没有收到解牌原文。';
          } else status.textContent = count ? 'Coo 正在解牌…' : '正在等 Coo 回应…';
        } catch {
          status.textContent = '暂时无法同步解牌，正在重试…';
        } finally {
          pending = false;
        }
        if (++cycles >= 180) {
          textStop?.();
          status.textContent = '同步已暂停，可从聊天或抽牌历史回看。';
        }
      }
      textStop = ctx.every(() => void refresh(), 750);
      void refresh();
    } catch {
      if (!live) return;
      status.textContent = '解牌请求未送达，请重试。';
      retry.hidden = false;
    }
  }

  if (o.existing) {
    if (entry.observation) displayAnswer(entry.observation);
    else if (single && CARD_MEANINGS[card.cardId])
      pair.append(button('和 Coo 一起看', 'dt-quiet', 'heart', () => void together()));
    if (entry.transcript?.length) {
      jump.hidden = false;
      status.textContent = '当时的解牌';
      for (const line of entry.transcript) text.append(el('p', null, line));
    }
  } else if (!o.practice) {
    if (o.together && single) void together();
    else void publish();
  }
  return () => {
    live = false;
    textStop?.();
    choiceStop?.();
  };
}
