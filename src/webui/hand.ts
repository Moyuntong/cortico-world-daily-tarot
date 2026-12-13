import { ribbon, ribbonHit, underCard, type Pose, type FanCard } from '../fan.ts';
import { collect, cut, riffle } from '../mixing.ts';
import { scaleCanvas } from './art.ts';

type Mode = 'rest' | 'mix' | 'cut' | 'weave' | 'spread';
interface Particle extends Pose {
  id: number;
  dx: number;
  dy: number;
  da: number;
}
export interface Source {
  left: number;
  top: number;
  width: number;
  height: number;
  angle: number;
}
interface Callbacks {
  change: () => void;
  highlight: () => void;
  choose: (index: number, source: Source) => void;
  sound: (action: 'slide' | 'drop' | 'turn') => void;
  reduced: () => boolean;
}
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const keys = ['x', 'y', 'a', 'w'] as const;
const rad = Math.PI / 180;

export class Hand {
  mode: Mode = 'rest';
  order: number[] = [];
  cutAt = 1;
  mixes = 0;
  disabled = false;
  private field: Particle[] = [];
  private hidden = new Set<number>();
  private g!: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private frame = 0;
  private last = 0;
  private mixPressure = 0;
  private reducedRaster = false;
  private resolution = 1;
  private hover = -1;
  private drag?: HTMLCanvasElement;
  private dragOrigin = { left: 0, top: 0 };
  private ghostIds: number[] = [];
  private settling = 0;
  private textureSmall!: HTMLCanvasElement;
  private fan: FanCard[] = [];
  private opening?: number;
  private pointer?: {
    id: number;
    x: number;
    y: number;
    originX: number;
    originY: number;
    index: number;
    moved: boolean;
  };
  private goals = new Map<number, Pose>();
  private layers: number[] = [];
  private texture!: HTMLCanvasElement;
  private right = false;
  private weave = 0;
  private readonly canvas: HTMLCanvasElement;
  private readonly cb: Callbacks;
  private readonly signal: AbortSignal;

  constructor(canvas: HTMLCanvasElement, signal: AbortSignal, cb: Callbacks) {
    this.canvas = canvas;
    this.cb = cb;
    this.signal = signal;
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'group');
    const resize = new ResizeObserver(() => this.resize());
    resize.observe(canvas);
    signal.addEventListener(
      'abort',
      () => {
        resize.disconnect();
        cancelAnimationFrame(this.frame);
      },
      { once: true },
    );
    canvas.addEventListener('pointerdown', (event) => this.down(event), { signal });
    canvas.addEventListener('pointermove', (event) => this.move(event), { signal });
    canvas.addEventListener('pointerup', (event) => this.up(event), { signal });
    canvas.addEventListener('pointercancel', () => this.release(), { signal });
    canvas.addEventListener(
      'lostpointercapture',
      () => {
        if (this.pointer) this.release();
      },
      { signal },
    );
    canvas.addEventListener(
      'pointerleave',
      () => {
        if (!this.pointer && this.hover !== -1) this.focus(-1);
      },
      { signal },
    );
    canvas.addEventListener('keydown', (event) => this.key(event), { signal });
  }

  get available() {
    return this.order.filter((i) => !this.hidden.has(i));
  }
  get selected() {
    return this.hover;
  }
  skin(back: HTMLCanvasElement) {
    const tex = document.createElement('canvas');
    tex.width = back.width + 100;
    tex.height = back.height + 100;
    const g = tex.getContext('2d')!;
    g.shadowColor = '#02030a99';
    g.shadowBlur = 29;
    g.shadowOffsetY = 12;
    g.drawImage(back, 50, 50);
    this.texture = tex;
    const small = document.createElement('canvas');
    small.width = 232;
    small.height = 366;
    const sg = small.getContext('2d')!;
    sg.imageSmoothingQuality = 'high';
    sg.drawImage(tex, 0, 0, 232, 366);
    this.textureSmall = small;
    this.draw();
  }

  reset(n: number) {
    this.drag?.remove();
    this.drag = undefined;
    this.settling = 0;
    this.ghostIds = [];
    this.pointer = undefined;
    this.mode = 'rest';
    this.mixes = 0;
    this.fan = [];
    this.opening = undefined;
    this.hover = -1;
    this.goals.clear();
    this.layers = [];
    this.width = 0;
    this.height = 0;
    this.hidden.clear();
    this.order = Array.from({ length: n }, (_, i) => i);
    this.field = this.order.map((id) => ({
      id,
      x: this.width * 0.5,
      y: this.height * 0.52,
      a: 0,
      w: 90,
      dx: 0,
      dy: 0,
      da: 0,
    }));
    this.resize(true);
    this.snap();
  }

  resize(force = false) {
    const w = this.canvas.clientWidth,
      h = this.canvas.clientHeight;
    if (w < 2 || h < 2 || (!force && w === this.width && h === this.height)) return;
    if (this.width && this.height && this.mode === 'mix') {
      for (const c of this.field) {
        c.x *= w / this.width;
        c.y *= h / this.height;
        c.w = Math.min(w * 0.155, h * 0.245, 93);
      }
    }
    this.width = w;
    this.height = h;
    this.setRaster(this.mode === 'mix' && this.reducedRaster);
    this.layout();
    this.cb.change();
  }

  private setRaster(lean: boolean) {
    // Keep all card motion, hit testing and ordering in CSS pixels. Only the
    // transient moving backs get a smaller buffer when the display falls behind.
    this.reducedRaster = lean;
    this.resolution = Math.min(window.devicePixelRatio || 1, lean ? 1.15 : 1.8);
    this.g = scaleCanvas(this.canvas, this.width, this.height, this.resolution);
    this.g.imageSmoothingQuality = lean ? 'low' : 'medium';
  }

  private layout(refocus = false) {
    if (this.reducedRaster && this.mode !== 'mix') this.setRaster(false);
    this.goals.clear();
    const w = this.width,
      h = this.height,
      cx = w * 0.5,
      cy = h * 0.49;
    if (!w || !h || !this.order.length) return;
    if (this.mode === 'rest') {
      const width = Math.min(w * 0.285, h * 0.439, 179);
      const step = Math.min(width * 0.285, (w - width * 1.72) / 12);
      // The near edge is always on top. The centre card stays unobscured.
      const top = this.order.slice(0, 13);
      this.layers = [];
      for (let j = 6; j >= 0; j--) {
        for (const sign of j ? [1, -1] : [1]) {
          const idx = top[!j ? 0 : 2 * j - (sign < 0 ? 1 : 0)];
          this.layers.push(idx);
          this.goals.set(idx, {
            x: cx + j * step * sign,
            y: cy + width * (0.0064 * j * j - 0.064),
            a: j * sign * 5.8,
            w: width * (1 - j * 0.023),
          });
        }
      }
    } else if (this.mode === 'cut' || this.mode === 'weave') {
      this.layers = [...this.order].reverse();
      const width = Math.min(w * 0.265, h * 0.46, 151);
      const d = Math.min(width * 0.96, w * 0.235);
      this.order.forEach((id, i) => {
        const left = i < this.cutAt;
        const offset = (left ? i : i - this.cutAt) * Math.min(0.7, (h * 0.056) / this.order.length);
        const side = left ? -1 : 1;
        this.goals.set(id, {
          x: cx + side * d + offset * 0.42,
          y: cy + offset + (this.weave ? side * 10 : 0),
          a: side * (this.weave ? 9 : 3),
          w: width,
        });
      });
    } else if (this.mode === 'spread') {
      if (!refocus) this.fan = ribbon(this.available, w, h);
      this.layers = [];
      const selected = this.fan.findIndex((c) => c.id === this.hover);
      this.fan.forEach((c, i) => {
        const distance = i - selected;
        const lifted = distance === 0;
        // Let the edges around the fingertip rise slightly. The strip underneath stays in place.
        const lift = selected < 0 ? 0 : lifted ? 0.43 : Math.max(0, 0.145 - Math.abs(distance) * 0.042);
        if (!lifted) this.layers.push(c.id);
        this.goals.set(c.id, {
          x: c.x,
          y: c.y - c.w * lift,
          a: c.a,
          w: c.w,
        });
      });
      if (selected >= 0) this.layers.push(this.hover);
    }
    if (this.mode === 'rest' && this.settling > 0) {
      for (const i of this.ghostIds)
        this.goals.set(i, { x: cx, y: cy, a: 0, w: Math.min(w * 0.18, h * 0.35, 134) });
    }
    if (this.cb.reduced()) this.snap();
    this.animate();
  }
  private snap() {
    for (const [id, goal] of this.goals) Object.assign(this.field[id], goal);
    this.draw();
  }

  private animate() {
    if (!this.frame && !this.signal.aborted && this.width)
      this.frame = requestAnimationFrame((t) => this.update(t));
  }
  private update(t: number) {
    this.frame = 0;
    const gap = t - this.last;
    if (this.mode === 'mix' && this.last && this.pointer && !this.reducedRaster && this.resolution > 1.2) {
      // Ignore idle periods and a single missed callback. Switch once per
      // continuous wash to avoid reallocating the canvas as the load varies.
      this.mixPressure = gap > 300 ? 0 : Math.max(0, this.mixPressure + (gap > 29 ? 3 : -0.25));
      if (this.mixPressure >= 5) this.setRaster(true);
    }
    const dt = clamp(gap / 16.6667, 0.35, 2.4);
    this.last = t;
    let moving = false;
    if (this.settling > 0) {
      this.settling = Math.max(0, this.settling - dt);
      if (!this.settling) this.ghostIds = [];
      moving = true;
    }
    if (this.mode === 'spread' && this.opening !== undefined) {
      // Deal a single ribbon from the left. All cards are available in under half a second.
      const progress = this.cb.reduced() ? 1 : clamp((t - this.opening) / 410, 0, 1);
      const start = this.fan[0];
      this.fan.forEach(({ id }, i) => {
        const goal = this.goals.get(id)!;
        const u = clamp((progress - (i / this.fan.length) * 0.31) / 0.69, 0, 1);
        const ease = 1 - (1 - u) ** 3;
        for (const key of keys) this.field[id][key] = start[key] + (goal[key] - start[key]) * ease;
      });
      if (progress === 1) this.opening = undefined;
      else moving = true;
    } else if (this.mode === 'mix') {
      for (const card of this.field) {
        if (Math.abs(card.dx) + Math.abs(card.dy) + Math.abs(card.da) < 0.12) continue;
        card.x += card.dx * dt;
        card.y += card.dy * dt;
        card.a += card.da * dt;
        const edge = card.w * 0.94,
          ey = card.w * 0.98;
        if (card.x < edge || card.x > this.width - edge) card.dx *= -0.38;
        if (card.y < ey || card.y > this.height - ey) card.dy *= -0.38;
        card.x = clamp(card.x, edge, this.width - edge);
        card.y = clamp(card.y, ey, this.height - ey);
        const drag = Math.pow(0.866, dt);
        card.dx *= drag;
        card.dy *= drag;
        card.da *= drag;
        moving = true;
      }
    } else {
      const k = this.cb.reduced() ? 1 : 1 - Math.pow(this.mode === 'spread' ? 0.73 : 0.795, dt);
      for (const [i, goal] of this.goals) {
        const c = this.field[i];
        for (const key of keys) {
          let delta = goal[key] - c[key];
          if (key === 'a') delta -= Math.round(delta / 360) * 360;
          if (Math.abs(delta) > 0.15 && k < 1) {
            c[key] += delta * k;
            moving = true;
          } else c[key] = goal[key];
        }
      }
    }
    this.draw();
    if (moving) this.animate();
  }

  private draw() {
    if (!this.texture || !this.g || !this.width) return;
    const g = this.g;
    g.clearRect(0, 0, this.width, this.height);
    if (this.mode === 'mix') {
      const ratio = this.resolution;
      g.save();
      g.imageSmoothingQuality = 'low';
      for (const id of this.layers) {
        const c = this.field[id];
        const theta = c.a * rad;
        const scale = (c.w / 480) * ratio;
        const a = Math.cos(theta) * scale,
          b = Math.sin(theta) * scale;
        g.setTransform(a, b, -b, a, c.x * ratio, c.y * ratio);
        g.drawImage(this.textureSmall, -290, -458, 580, 916);
      }
      g.restore();
      return;
    }
    if (this.ghostIds.length && this.mode === 'rest') {
      g.globalAlpha = Math.min(1, this.settling / 9);
      for (const id of this.ghostIds) {
        const c = this.field[id],
          d = c.w / 480;
        g.save();
        g.translate(c.x, c.y);
        g.rotate(c.a * rad);
        g.drawImage(this.textureSmall, -290 * d, -458 * d, 580 * d, 916 * d);
        g.restore();
      }
      g.globalAlpha = 1;
    }
    for (const i of this.layers) {
      const c = this.field[i];
      if (!c || (this.drag && i === (this.pointer?.index ?? this.hover))) continue;
      const d = c.w / 480;
      g.save();
      g.translate(c.x, c.y);
      g.rotate(c.a * rad);
      g.drawImage(c.w < 122 ? this.textureSmall : this.texture, -290 * d, -458 * d, 580 * d, 916 * d);
      if (this.mode === 'spread' && this.hover === i) {
        g.lineWidth = 2;
        g.strokeStyle = '#fff3be';
        g.shadowColor = '#ffda87';
        g.shadowBlur = 11;
        g.strokeRect(-238 * d, -405 * d, 476 * d, 810 * d);
      }
      g.restore();
    }
  }

  private scatter(x: number, y: number) {
    this.mode = 'mix';
    this.mixPressure = 0;
    this.last = 0;
    this.goals.clear();
    this.layers = [...this.order].reverse();
    const width = Math.min(this.width * 0.155, this.height * 0.245, 93);
    const small = this.cb.reduced();
    this.order.forEach((id, i) => {
      const c = this.field[id];
      c.w = width;
      // Spiral the pile outwards; later sweeps displace only nearby physical cards.
      const angle = i * 2.399963 + Math.atan2(y - this.height * 0.5, x - this.width * 0.5);
      const r = Math.sqrt((i + 0.5) / this.order.length);
      const tx = this.width * 0.5 + (this.width * 0.48 - width * 0.61) * Math.cos(angle) * r;
      const ty = this.height * 0.5 + (this.height * 0.47 - width * 0.65) * Math.sin(angle) * r;
      if (i >= 13) {
        c.x = this.width * 0.5;
        c.y = this.height * 0.5;
      }
      c.dx = small ? 0 : (tx - c.x) * 0.145;
      c.dy = small ? 0 : (ty - c.y) * 0.145;
      c.da = small ? 0 : Math.sin(angle) * 13;
      if (small) {
        c.x = tx;
        c.y = ty;
        c.a = Math.sin(angle) * 72;
      }
    });
    this.animate();
    this.cb.change();
  }

  private sweep(x: number, y: number, dx: number, dy: number) {
    const length = Math.hypot(dx, dy);
    if (length < 0.2) return;
    const steps = Math.min(12, Math.ceil(length / 26));
    const reduced = this.cb.reduced();
    const lifted: number[] = [];
    let contact = false;
    for (let step = 1; step <= steps; step++) {
      const px = x - dx * (1 - step / steps),
        py = y - dy * (1 - step / steps);
      for (const c of this.field) {
        const rx = c.x - px,
          ry = c.y - py;
        const distance = Math.hypot(rx, ry);
        const strength = 1 - distance / (c.w * 1.49);
        if (strength <= 0) continue;
        contact = true;
        const force = (0.65 + 0.46 * Math.sin(c.id * 37)) * strength;
        const tx = clamp(dx / steps, -32, 32),
          ty = clamp(dy / steps, -32, 32);
        const spin = clamp((rx * ty - ry * tx) / (c.w * 5), -6, 6);
        c.x = clamp(c.x + tx * force, c.w * 0.94, this.width - c.w * 0.94);
        c.y = clamp(c.y + ty * force, c.w * 0.98, this.height - c.w * 0.98);
        c.a += spin * strength;
        if (!reduced) {
          c.dx = clamp(c.dx * 0.66 + tx * force * 0.36 + rx * strength * 0.17, -28, 28);
          c.dy = clamp(c.dy * 0.66 + ty * force * 0.36 + ry * strength * 0.17, -25, 25);
          c.da = clamp(c.da * 0.85 + spin * force, -12, 12);
        }
        if (distance < c.w * 0.51) lifted.push(c.id);
      }
    }
    if (lifted.length) {
      const pick = new Set(lifted);
      this.layers = [...this.layers.filter((i) => !pick.has(i)), ...pick];
    }
    this.right = dx < 0;
    if (contact) this.cb.sound('slide');
    this.animate();
  }

  gather() {
    if (this.mode === 'mix') this.order = collect(this.field, this.right);
    if (!this.cb.reduced() && this.mode !== 'rest') {
      this.ghostIds = this.order.slice(13);
      this.settling = 17;
    }
    this.mode = 'rest';
    this.weave = 0;
    this.hover = -1;
    this.layout();
    this.cb.change();
  }
  cutStart() {
    if (this.mode === 'mix') this.gather();
    this.mode = 'cut';
    this.cutAt = Math.floor(this.order.length / 2);
    this.layout();
    this.cb.change();
  }
  setCut(point: number) {
    this.cutAt = clamp(Math.round(point), 1, this.order.length - 1);
    this.layout();
    this.cb.change();
  }
  cutFinish() {
    this.order = cut(this.order, this.cutAt);
    this.mixes++;
    this.cb.sound('drop');
    this.gather();
  }
  async auto() {
    if (this.mode === 'mix') this.gather();
    this.mode = 'weave';
    this.weave = 1;
    this.cutAt = this.order.length >> 1;
    this.layout();
    this.cb.change();
    this.cb.sound('slide');
    if (!this.cb.reduced()) await new Promise((resolve) => setTimeout(resolve, 270));
    if (this.signal.aborted) return;
    for (let i = 0; i < 5; i++) this.order = riffle(this.order);
    this.mixes++;
    this.cb.sound('drop');
    this.gather();
    if (!this.cb.reduced()) await new Promise((resolve) => setTimeout(resolve, 225));
  }

  spread() {
    // After arrange(), the World addresses cards by their new, opaque positions.
    const poses = this.order.map((old, id) => ({ ...this.field[old], id }));
    this.field = poses;
    this.order = poses.map((c) => c.id);
    this.ghostIds = [];
    this.settling = 0;
    this.mode = 'spread';
    this.hover = -1;
    this.opening = this.cb.reduced() ? undefined : performance.now();
    this.layout();
    this.cb.change();
  }
  stopLift() {
    this.drag?.remove();
    this.drag = undefined;
    if (this.mode === 'spread') this.layout();
  }
  remove(id: number) {
    this.drag?.remove();
    this.drag = undefined;
    this.hidden.add(id);
    this.hover = -1;
    this.layout();
    this.cb.change();
  }
  private hit(x: number, y: number): number {
    if (this.mode === 'spread') {
      const hit = ribbonHit(this.fan, x, y);
      // A raised edge above the ribbon is also a valid place to grab the highlighted card.
      const raised = this.field[this.hover];
      return hit < 0 && raised && underCard(raised, x, y) ? raised.id : hit;
    }
    for (let j = this.layers.length - 1; j >= 0; j--) {
      const c = this.field[this.layers[j]];
      if (underCard(c, x, y)) return c.id;
    }
    return -1;
  }
  private focus(id: number) {
    if (this.hover === id) return;
    this.hover = id;
    this.layout(true);
    this.cb.highlight();
  }
  private down(event: PointerEvent) {
    if (this.disabled || this.pointer || !event.isPrimary || event.button !== 0) return;
    const b = this.canvas.getBoundingClientRect();
    const x = event.clientX - b.left,
      y = event.clientY - b.top;
    if (this.opening !== undefined) {
      this.opening = undefined;
      this.snap();
    }
    const index = this.hit(x, y);
    this.canvas.setPointerCapture(event.pointerId);
    this.pointer = { id: event.pointerId, x, y, originX: x, originY: y, index, moved: false };

    if (this.mode === 'spread') this.focus(index);
  }

  private move(event: PointerEvent) {
    if (this.disabled || !event.isPrimary) return;
    const b = this.canvas.getBoundingClientRect(),
      x = event.clientX - b.left,
      y = event.clientY - b.top;
    const hand = this.pointer;
    if (!hand) {
      if (this.mode === 'spread' && this.opening === undefined && event.pointerType !== 'touch')
        this.focus(this.hit(x, y));
      return;
    }
    if (hand.id !== event.pointerId) return;
    const dx = x - hand.x,
      dy = y - hand.y;
    if (!hand.moved && Math.hypot(x - hand.originX, y - hand.originY) > 5) {
      hand.moved = true;
      if (this.mode === 'rest') this.scatter(hand.originX, hand.originY);
    }
    if (!hand.moved) return;
    if (this.mode === 'mix') this.sweep(x, y, dx, dy);
    if (this.mode === 'cut') this.setCut((x / this.width) * this.order.length);
    if (this.mode === 'spread') {
      // Scrub sideways to audition any edge. Latch the current position only on a deliberate upward pull.
      if (!this.drag && (hand.index < 0 || y >= hand.originY - 9 || Math.abs(dy) < Math.abs(dx))) {
        if (hand.index < 0 || Math.abs(dx) > Math.abs(dy)) {
          const hit = this.hit(x, y);
          if (hit >= 0) {
            hand.index = hit;
            hand.originY = y;
            this.focus(hit);
          }
        }
        hand.x = x;
        hand.y = y;
        return;
      }
      const c = this.field[hand.index];
      this.goals.delete(hand.index);
      if (!this.drag) {
        const shell = this.canvas.closest<HTMLElement>('.daily-tarot')!;
        const bounds = shell.getBoundingClientRect();
        this.dragOrigin = { left: b.left - bounds.left, top: b.top - bounds.top };
        const lifted = (this.drag = document.createElement('canvas'));
        lifted.className = 'dt-lifted';
        lifted.width = this.texture.width;
        lifted.height = this.texture.height;
        lifted.getContext('2d')!.drawImage(this.texture, 0, 0);
        Object.assign(lifted.style, { width: (c.w * 580) / 480 + 'px', height: (c.w * 916) / 480 + 'px' });
        shell.append(lifted);
      }
      c.x = clamp(c.x + dx, c.w / 2, this.width - c.w / 2);
      c.y = clamp(c.y + dy, -this.dragOrigin.top + c.w * 0.92, this.height - c.w * 0.85);
      c.a = clamp(c.a * 0.72 + dx * 0.28, -14, 14);
      this.drag.style.transform =
        'translate3d(' +
        (this.dragOrigin.left + c.x) +
        'px,' +
        (this.dragOrigin.top + c.y) +
        'px,0) translate(-50%,-50%) rotate(' +
        c.a +
        'deg)';
      this.animate();
    }
    hand.x = x;
    hand.y = y;
  }
  private release() {
    this.drag?.remove();
    this.drag = undefined;
    this.pointer = undefined;
    if (this.mode === 'spread') {
      this.hover = -1;
      this.layout(true);
    }
    this.cb.change();
  }
  private up(event: PointerEvent) {
    const hand = this.pointer;
    if (!hand || hand.id !== event.pointerId) return;
    this.pointer = undefined;
    const lifted = this.drag;
    this.drag = undefined;
    if (this.disabled) {
      lifted?.remove();
      return;
    }
    if (this.mode === 'rest' && !hand.moved && hand.index >= 0) {
      this.scatter(hand.x, hand.y);
      this.mixes++;
      this.cb.sound('slide');
    } else if (this.mode === 'mix') {
      if (!hand.moved) this.sweep(hand.x, hand.y, 12, -7);
      this.mixes++;
    } else if (this.mode === 'spread') {
      const endY = event.clientY - this.canvas.getBoundingClientRect().top;
      const pulled = lifted && hand.originY - endY >= 22;
      if (hand.index >= 0 && (!hand.moved || pulled)) {
        this.drag = lifted;
        this.pick(hand.index);
      } else {
        if (event.pointerType !== 'mouse') this.hover = -1;
        this.layout(true);
      }
    }
    if (!this.drag) lifted?.remove();
    this.cb.change();
  }

  private pick(index: number) {
    if (this.disabled || !this.available.includes(index)) return;
    const b = this.canvas.getBoundingClientRect(),
      c = this.field[index];
    this.cb.sound('turn');
    this.cb.choose(index, {
      left: b.left + c.x - c.w * 0.5,
      top: b.top + c.y - c.w * 0.85,
      width: c.w,
      height: c.w * 1.7,
      angle: c.a,
    });
  }

  private key(e: KeyboardEvent) {
    if (
      this.disabled ||
      this.pointer ||
      !['ArrowLeft', 'ArrowRight', 'Enter', ' ', 'Home', 'End'].includes(e.key)
    )
      return;
    e.preventDefault();
    if (e.repeat && (e.key === 'Enter' || e.key === ' ')) return;
    const dir = e.key === 'ArrowLeft' ? -1 : 1;
    if (this.mode === 'spread') {
      const group = this.available;
      if (this.opening !== undefined) {
        this.opening = undefined;
        this.snap();
      }
      if (e.key === ' ' || e.key === 'Enter') {
        this.pick(this.hover < 0 ? group[0] : this.hover);
        return;
      }
      const index = this.hover < 0 ? (dir < 0 ? group.length - 1 : 0) : group.indexOf(this.hover) + dir;
      this.focus(
        e.key === 'Home'
          ? group[0]
          : e.key === 'End'
            ? group.at(-1)!
            : group[(index + group.length) % group.length],
      );
    } else if (this.mode === 'cut') {
      if (e.key === 'Enter' || e.key === ' ') this.cutFinish();
      else this.setCut(this.cutAt + dir);
    } else if (this.mode === 'rest' || this.mode === 'mix') {
      if (this.mode === 'rest') this.scatter(this.width * 0.5, this.height * 0.5);
      const y = this.height * (0.32 + Math.random() * 0.36);
      this.sweep(this.width * (dir === 1 ? 0.73 : 0.27), y, dir * this.width * 0.46, -18);
      this.mixes++;
      this.cb.change();
    }
  }
}
