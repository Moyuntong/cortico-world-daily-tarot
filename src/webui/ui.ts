import type { Appearance } from '../appearance.ts';
import type { DrawnCard } from '../spreads.ts';
import type { DeskInfo } from '../table.ts';
import type { Palette } from './art.ts';

export interface TableContext {
  root: HTMLElement;
  signal: AbortSignal;
  invoke<T = unknown>(method: string, args?: unknown[]): Promise<T>;
  cardImage(id: string, face: Appearance['cardFace']): Promise<string>;
  every(callback: () => void, ms: number): () => void;
  watchAppearance(callback: (appearance: Appearance) => void): void;
  saveImage?(canvas: HTMLCanvasElement): Promise<boolean>;
}

export interface View {
  ctx: TableContext;
  root: HTMLElement;
  modal: Modal;
  desk: DeskInfo;
  look: Appearance;
  palette: Palette;
  reduced(): boolean;
  refresh(): Promise<void>;
  apply(): void;
  image(img: HTMLImageElement): Promise<void>;
  share(entry: import('../table.ts').Reading): void;
  detail(id: string): void;
  learn(id?: string, second?: string): void;
  practiceSpread(id: import('../spread-catalog.ts').SpreadId): boolean;
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  cls?: string | null,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}

const paths = {
  learn: 'M1.5 8.5 12 3l10.5 5.5L12 14 1.5 8.5ZM5 11v5.5Q12 22 19 16.5V11M22 9v7',
  voice: 'M3 9v6M7 5v14M12 2v20M17 6v12M21 10v4',
  stop: 'M5 5h14v14H5z',
  zoom: 'M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0M15 15l6 6M7 10h6M10 7v6',
  turn: 'M3 11a9 9 0 1 1 3 7M3 5v6h6',
  stack: 'M8 3h13v17H8zM4 6l-2 12 3 1M11 12h7m-3.5-4v8',
  note: 'M4 3h15v18H4zM8 3v18M12 8h4m-4 4h4',
  mark: 'M12 1l2 8 8 3-8 2-2 9-2-9-8-2 8-3z M4 2v5M1.5 4.5h5 M19 17v5m-2.5-2.5h5',
  calendar:
    'M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM7 3v4m10-4v4M3 10h18M7 14h1m3.5 0h1m3.5 0h1M7 17h1m3.5 0h1',
  palette:
    'M12 3a9 9 0 1 0 0 18c2 0 2.5-2 1.5-3.5C12 15 14 14 16 14h1c3 0 4-2 4-4 0-4-4-7-9-7z M7 10h.1m3.4-3.2h.2m4.5.6h.2m2.2 3h.2M6 14h.2',
  book: 'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14M5 9h4M5 12h3',
  settings:
    'M4 6h4m4 0h8M4 12h10m4 0h2M4 18h3m4 0h9M8 6a2 2 0 1 1 4 0a2 2 0 1 1-4 0M14 12a2 2 0 1 1 4 0a2 2 0 1 1-4 0M7 18a2 2 0 1 1 4 0a2 2 0 1 1-4 0',
  close: 'M5 5l14 14 M19 5L5 19',
  chevron: 'M6 9l6 6 6-6',
  shuffle: 'M3 6h2q3 0 7 6t7 6h2m-4-4 4 4-4 4M3 18h2q2 0 4.5-3M14 9q3-3 5-3h2m-4-4 4 4-4 4',
  cut: 'M12 3l10 5-10 5L2 8z M2 12l10 5 10-5M2 16l10 5 10-5',
  fan: 'M9 3h6v16H9zM7 6L3 7l4 13m10-14 4 1-4 13',
  write: 'M15 5l4 4M4 20l1-5L17 3a2 2 0 0 1 3 3L8 19zM12 20h9',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  share: 'M12 15V2M7 7l5-5 5 5M5 11H3v10h18V11h-2',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  back: 'M10 5l-7 7 7 7M3 12h17',
  moon: 'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Zm-3-11v6m-3-3h6',
  check: 'M4 12l5 5L20 6',
  info: 'M12 11v6m0-10h.1M3 12a9 9 0 1 1 18 0 9 9 0 1 1-18 0',
  heart: 'M12 20S2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-10 12-10 12Z',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  copy: 'M8 8h12v13H8zM4 16V3h12v2',
  touch:
    'M9 12V4a1.7 1.7 0 1 1 3.4 0v7-3a1.6 1.6 0 0 1 3.2 0v3-2a1.6 1.6 0 0 1 3.2 0v3a1.5 1.5 0 0 1 3 0v3c0 3-2 5-4 7h-7l-7-8c-1-2 1-3 2-2l3 2z',
};
export type Icon = keyof typeof paths;
export function icon(name: Icon) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  for (const [k, v] of Object.entries({
    viewBox: '0 0 24 24',
    width: '18',
    height: '18',
    stroke: 'currentColor',
    fill: 'none',
    'stroke-width': '1.7',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  }))
    svg.setAttribute(k, v);
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', paths[name]);
  svg.append(path);
  return svg;
}
export function button(text: string, cls = '', image?: Icon, onClick?: () => void) {
  const b = el('button', 'dt-btn ' + cls);
  b.type = 'button';
  label(b, text, image);
  if (onClick) b.addEventListener('click', onClick);
  return b;
}
export function label(b: HTMLButtonElement, text: string, image?: Icon) {
  b.replaceChildren();
  if (image) b.append(icon(image));
  b.append(el('span', null, text));
  b.setAttribute('aria-label', text);
  if (b.classList.contains('dt-icon') || b.classList.contains('dt-nav')) b.title = text;
}
export function toggle(label: string, checked: boolean, change: (v: boolean) => void) {
  const b = button(label, 'dt-toggle');
  b.setAttribute('role', 'switch');
  b.setAttribute('aria-checked', String(checked));
  b.append(el('i'));
  b.onclick = () => change(b.getAttribute('aria-checked') !== 'true');
  return b;
}
export function cardLabel(card: DrawnCard) {
  return card.nameZh + ' · ' + (card.orientation === 'reversed' ? '逆位' : '正位');
}
export function face(id: string, orientation = 'upright') {
  const img = el('img', 'dt-face');
  img.dataset.cardId = id;
  img.dataset.orientation = orientation;
  img.alt = '';
  img.draggable = false;
  return img;
}
export class Modal {
  private readonly shade = el('div', 'dt-shade');
  private readonly panel = el('section', 'dt-panel');
  private readonly views: {
    title: string;
    node: HTMLElement;
    close?: () => void;
    size: string;
    focus: HTMLElement | null;
  }[] = [];
  private readonly main: HTMLElement;
  private previous: HTMLElement | null = null;

  constructor(root: HTMLElement, main: HTMLElement, signal: AbortSignal) {
    this.main = main;
    this.shade.hidden = true;
    this.panel.tabIndex = -1;
    this.panel.setAttribute('role', 'dialog');
    this.panel.setAttribute('aria-modal', 'true');
    this.shade.append(this.panel);
    root.append(this.shade);
    this.shade.onclick = (e) => {
      if (e.target === this.shade) this.close();
    };
    root.ownerDocument.addEventListener(
      'keydown',
      (e) => {
        if (this.shade.hidden || !this.shade.isConnected) return;
        if (e.key === 'Escape') {
          e.stopPropagation();
          e.preventDefault();
          this.back();
          return;
        }
        if (e.key !== 'Tab') return;
        const items = Array.from(
          this.panel.querySelectorAll<HTMLElement>('input,button,select,textarea,[tabindex="0"]'),
        ).filter((n) => n.offsetWidth > 0 && !n.matches(':disabled'));
        const first = items[0],
          last = items.at(-1);
        if (e.shiftKey && (e.target === first || e.target === this.panel)) {
          e.preventDefault();
          last?.focus();
        }
        if (!e.shiftKey && e.target === last) {
          e.preventDefault();
          first?.focus();
        }
      },
      { signal },
    );
  }
  get open() {
    return !this.shade.hidden;
  }
  show(title: string, node: HTMLElement, size = 'normal', close?: () => void) {
    const focus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!this.views.length) this.previous = focus;
    else this.views.at(-1)?.node.dispatchEvent(new Event('tarot-pause'));
    this.views.push({ title, node, close, size, focus });
    this.main.inert = true;
    this.shade.hidden = false;
    this.render();
  }
  private render() {
    const v = this.views.at(-1)!;
    const head = el('header', 'dt-panel-head');
    if (this.views.length > 1) head.append(button('返回', 'dt-icon', 'back', () => this.back()));
    head.append(
      el('h3', null, v.title),
      button('关闭面板', 'dt-icon', 'close', () => this.close()),
    );
    this.panel.dataset.size = v.size;
    this.panel.setAttribute('aria-label', v.title);
    this.panel.replaceChildren(head, v.node);
    this.panel.focus({ preventScroll: true });
    v.node.dispatchEvent(new Event('tarot-resume'));
  }
  back() {
    if (this.views.length < 2) {
      this.close();
      return;
    }
    const old = this.views.pop()!;
    old.close?.();
    this.render();
    old.focus?.focus({ preventScroll: true });
  }
  close() {
    while (this.views.length) this.views.pop()!.close?.();
    this.panel.replaceChildren();
    this.shade.hidden = true;
    this.main.inert = false;
    this.previous?.focus({ preventScroll: true });
  }
}

export function makeSound(signal: AbortSignal, enabled: () => boolean) {
  type Cue = 'slide' | 'drop' | 'turn';
  const clips = new Map<Cue, AudioBuffer>();
  let ac: AudioContext | undefined;
  let lastMotion = -Infinity;
  let lastCue = -Infinity;

  // Brief, uneven contacts between card edges. Cache one soft, band-limited
  // clip per gesture, with a fixed peak independent of the output sample rate.
  function makeClip(ctx: AudioContext, kind: Cue) {
    const rate = 24000;
    const [ms, brightness, peak] =
      kind === 'slide' ? [112, 0.36, 0.008] : kind === 'drop' ? [84, 0.19, 0.014] : [128, 0.44, 0.016];
    const buffer = ctx.createBuffer(1, (rate * ms) / 1000, rate);
    const data = buffer.getChannelData(0);
    const stroke = (t: number) => (t <= 0 || t >= 1 ? 0 : Math.sin(Math.PI * t) ** 2);
    // A fixed texture keeps the balance repeatable. Vary only the playback speed.
    let seed = ms;
    let edge = 0,
      paper = 0,
      low = 0,
      max = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      edge += brightness * (seed / 0x80000000 - edge);
      paper += brightness * (edge - paper);
      low += 0.09 * (paper - low);
      const rub = stroke(t / 0.64) + 0.44 * stroke((t - 0.35) / 0.65);
      const touch = stroke((t - (kind === 'turn' ? 0.58 : 0.035)) / 0.22);
      data[i] = (paper - low) * (rub + 0.72 * touch) + low * touch * (kind === 'drop' ? 2 : 0.6);
      max = Math.max(max, Math.abs(data[i]));
    }
    for (let i = 0; i < data.length; i++) data[i] *= peak / max;
    clips.set(kind, buffer);
    return buffer;
  }
  signal.addEventListener(
    'abort',
    () => {
      clips.clear();
      void ac?.close().catch(() => {});
    },
    { once: true },
  );
  return (kind: Cue) => {
    if (signal.aborted || !enabled()) return;
    const now = performance.now();
    if (kind === 'slide') {
      // Extend the quiet period on *every* movement. Holding a stroke for
      // several seconds should still produce only one short rustle.
      const pause = now - lastMotion;
      lastMotion = now;
      if (pause < 300) return;
    }
    if (now - lastCue < 135) return;
    lastCue = now;
    try {
      ac ??= new AudioContext();
      const play = () => {
        if (!ac || signal.aborted || now !== lastCue || !enabled() || performance.now() - now > 120) return;
        const source = ac.createBufferSource();
        source.buffer = clips.get(kind) ?? makeClip(ac, kind);
        source.playbackRate.value = 0.93 + Math.random() * 0.14;
        source.connect(ac.destination);
        source.start();
      };
      if (ac.state !== 'running')
        void ac
          .resume()
          .then(play)
          .catch(() => {});
      else play();
    } catch {
      /* Silent on platforms that disallow audio. */
    }
  };
}
