import type { Appearance } from '../appearance.ts';
import type { Preferences } from '../table.ts';

export interface Palette {
  sky: string;
  glow: string;
  shadow: string;
  leaf: string;
  accent: string;
  ink: string;
  muted: string;
  surface: string;
  back: string;
  foil: string;
  light: boolean;
}
const worlds: Record<Appearance['theme'], string[]> = {
  'star-velvet': ['#161531', '#49396b', '#0f1026', '#393157', '#e8c785', '#211e3d', '#28204b'],
  'forest-ink': ['#092420', '#20554b', '#051916', '#184237', '#ebcd8e', '#102e28', '#153d35'],
  'indigo-tide': ['#0a1c38', '#305783', '#091429', '#203c68', '#9edcf5', '#142845', '#163762'],
  'ruby-night': ['#300f22', '#75304a', '#210c1e', '#501c35', '#ffcb94', '#43162c', '#581d34'],
  parchment: ['#eee1c4', '#fff5d9', '#c3ac7b', '#d3bc8c', '#8a5119', '#fbf0d6', '#632a1a'],
  aurora: ['#061931', '#20445a', '#07172c', '#266485', '#99edd8', '#0e2b42', '#112b4c'],
  celadon: ['#d5e6df', '#f7fbec', '#85a69e', '#a1beb1', '#17635b', '#edf7ee', '#205450'],
  blush: ['#f1dbe0', '#fff3eb', '#d399ac', '#dbb4c1', '#96355d', '#fff0ee', '#7b314e'],
};
const highlights = {
  honey: ['#ffcf7e', '#935414'],
  jade: ['#90e3c9', '#106654'],
  rose: ['#ffafbd', '#a33453'],
  mist: ['#accfff', '#2a5588'],
  lilac: ['#d5bafa', '#704597'],
};

export function palette(theme: Appearance['theme'], accent: Preferences['accent']): Palette {
  const [sky, glow, shadow, leaf, primary, surface, back] = worlds[theme] ?? worlds['star-velvet'];
  const light = theme === 'parchment' || theme === 'blush' || theme === 'celadon';
  const custom = accent === 'auto' ? null : highlights[accent];
  return {
    sky,
    glow,
    shadow,
    leaf,
    surface,
    back,
    light,
    accent: custom?.[Number(light)] ?? primary,
    foil: custom?.[0] ?? (light ? '#ffdc9c' : primary),
    ink: theme === 'celadon' ? '#122f35' : light ? '#352128' : '#fff6e4',
    muted: theme === 'celadon' ? '#3f605b' : light ? '#73585b' : '#d7d6c9',
  };
}

type Pen = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
function line(g: Pen, x: number, y: number, u: number, v: number): void {
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(u, v);
  g.stroke();
}
function circle(g: Pen, x: number, y: number, r: number, fill = false): void {
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  if (fill) g.fill();
  else g.stroke();
}
function diamond(g: Pen, x: number, y: number, w: number, h: number, fill = true): void {
  g.beginPath();
  g.moveTo(x, y - h);
  g.lineTo(x + w, y);
  g.lineTo(x, y + h);
  g.lineTo(x - w, y);
  g.closePath();
  if (fill) g.fill();
  else g.stroke();
}
function star(g: Pen, x: number, y: number, r: number): void {
  g.save();
  g.translate(x, y);
  g.beginPath();
  g.moveTo(0, -r);
  for (let i = 0; i < 4; i++) {
    g.quadraticCurveTo(0, 0, r, 0);
    g.rotate(TAU / 4);
  }
  g.fill();
  g.restore();
}
function moon(g: Pen, x: number, y: number, r: number): void {
  g.beginPath();
  g.arc(x, y, r, -1.12, 1.12, true);
  g.arc(x + r * 0.69, y, r * 0.936, 1.847, -1.847);
  g.fill();
}
function random(seed: number): () => number {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function frame(g: Pen, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function sprig(g: Pen, scale: number) {
  g.save();
  g.scale(scale, scale);
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(19, -26, 14, -67);
  g.stroke();
  for (let i = 0; i < 7; i++) {
    g.save();
    const t = i / 8;
    g.translate(38 * t - 24 * t * t, -52 * t - 15 * t * t);
    g.rotate((i % 2 ? -0.85 : 1.24) - t * 0.36);
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(-7, -6, 0, -17);
    g.quadraticCurveTo(5, -8, 0, 0);
    if (i % 3) g.stroke();
    else g.fill();
    g.restore();
  }
  circle(g, 14, -68, 2.1, true);
  g.restore();
}

/** Printed once per style at high resolution. Animation reuses the texture. */
export function makeBack(p: Palette, design: Appearance['cardBack']): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 816;
  const g = canvas.getContext('2d')!;
  g.scale(2, 2);
  g.translate(120, 204);
  g.fillStyle = p.back;
  g.strokeStyle = p.foil;
  g.lineJoin = 'round';
  frame(g, -119, -203, 238, 406, 14);
  g.fill();
  g.clip();
  const shade = g.createLinearGradient(-120, -200, 90, 200);
  shade.addColorStop(0, '#ffffff14');
  shade.addColorStop(0.4, '#00000013');
  shade.addColorStop(1, '#00000040');
  g.fillStyle = shade;
  g.fill();
  const gold = g.createLinearGradient(-120, -182, 115, 192);
  gold.addColorStop(0, p.foil);
  gold.addColorStop(0.22, '#fff4d0');
  gold.addColorStop(0.45, p.foil);
  gold.addColorStop(0.8, p.foil);
  gold.addColorStop(1, '#fff3cd');
  g.fillStyle = g.strokeStyle = gold;
  const rng = random(34);
  g.save();
  g.lineWidth = 0.65;
  g.globalAlpha = 0.22;
  if (design === 'gold-lattice' || design === 'star-stripe') {
    for (let i = -550; i < 550; i += design === 'gold-lattice' ? 32 : 13) {
      line(g, i - 137, -205, i + 136, 205);
      if (design === 'gold-lattice') line(g, i + 137, -205, i - 136, 205);
    }
    if (design === 'gold-lattice')
      for (let j = -8; j <= 8; j++)
        for (let i = -4; i <= 4; i++) diamond(g, i * 32 + (j % 2) * 16, j * 24, 1.5, 2.5);
  }
  for (let i = 0; i < 145; i++) {
    const x = rng() * 208 - 104,
      y = rng() * 372 - 186;
    g.globalAlpha = 0.15 + rng() * 0.65;
    circle(g, x, y, 0.48 + rng() * 0.8, true);
  }
  g.restore();
  g.lineWidth = 3.4;
  frame(g, -118, -202, 236, 404, 13);
  g.stroke();
  g.lineWidth = 1.55;
  frame(g, -110, -194, 220, 388, 9);
  g.stroke();
  g.lineWidth = 0.85;
  frame(g, -105, -189, 210, 378, 7);
  g.stroke();
  for (const dir of [1, -1]) {
    g.save();
    g.rotate(dir === 1 ? 0 : Math.PI);
    for (const x of [-1, 1]) {
      g.save();
      g.scale(x, 1);
      g.beginPath();
      g.moveTo(105, -113);
      g.bezierCurveTo(102, -146, 74, -157, 49, -161);
      g.bezierCurveTo(26, -166, 24, -184, 0, -189);
      g.stroke();
      g.beginPath();
      g.arc(105, -189, 45, Math.PI / 2, Math.PI);
      g.stroke();
      g.beginPath();
      g.arc(105, -189, 36, Math.PI / 2, Math.PI);
      g.stroke();
      star(g, 90, -174, 9);
      circle(g, 88, -122, 3);
      diamond(g, 89, -103, 3, 10);
      if (design === 'botanical' || design === 'gold-lattice') {
        g.save();
        g.translate(18, -83);
        g.rotate(0.53);
        sprig(g, 1.12);
        g.restore();
      } else {
        line(g, 0, -86, 59, -140);
        line(g, 0, -104, 88, -65);
        star(g, 53, -116, 7);
        circle(g, 53, -116, 12);
        circle(g, 78, -88, 2, true);
      }
      g.restore();
    }
    g.lineWidth = 1.2;
    if (design === 'moon-orbit') {
      circle(g, 0, -141, 19);
      moon(g, 0, -141, 14);
      star(g, 5, -138, 3);
    } else {
      diamond(g, 0, -144, 13, 27, false);
      diamond(g, 0, -144, 5, 14);
    }
    star(g, 0, -110, 6);
    line(g, 0, -105, 0, -81);
    for (const sign of [-1, 1]) {
      g.save();
      g.scale(sign, 1);
      if (design === 'botanical') {
        g.translate(83, -20);
        g.rotate(-0.2);
        sprig(g, 1.3);
      } else {
        star(g, 93, 0, 8);
        circle(g, 93, 0, 10);
        diamond(g, 96, -54, 2, 12);
      }
      g.restore();
    }
    g.restore();
  }
  g.fillStyle = p.back;
  circle(g, 0, 0, 78, true);
  g.fillStyle = gold;
  g.lineWidth = 1.5;
  circle(g, 0, 0, 78);
  circle(g, 0, 0, 74);
  g.lineWidth = 0.9;
  for (let i = 0; i < 72; i++) {
    g.rotate(TAU / 72);
    if (i % 6 === 0) {
      diamond(g, 0, -65, 2.2, 6);
      circle(g, 0, -53, 1.65, true);
    } else if (i % 2 === 0) line(g, 0, -70, 0, -56);
    else line(g, 0, -68, 0, -62);
  }
  circle(g, 0, 0, 48);
  if (design === 'silk-moth') {
    // Engraved wings, a horned crescent and a set of mirrored eye spots.
    g.save();
    for (const direction of [1, -1]) {
      g.save();
      g.scale(direction, 1);
      g.lineWidth = 1.45;
      g.beginPath();
      g.moveTo(1, -3);
      g.bezierCurveTo(12, -24, 25, -28, 40, -27);
      g.bezierCurveTo(38, -8, 31, 4, 18, 4);
      g.bezierCurveTo(35, 5, 31, 16, 20, 31);
      g.quadraticCurveTo(13, 38, 3, 9);
      g.closePath();
      g.stroke();
      for (let y = 0; y < 5; y++) {
        g.beginPath();
        g.lineWidth = 0.85;
        g.moveTo(3, 0);
        g.quadraticCurveTo(9 + y * 2, -12 + y * 2.4, 36 - y * 3, -23 + y * 5.8);
        g.stroke();
        g.beginPath();
        g.moveTo(3, 1);
        g.quadraticCurveTo(12, 2, 14 + y * 2.1, 27 - y * 3.8);
        g.stroke();
      }
      g.fillStyle = p.back;
      circle(g, 24, -12, 6, true);
      g.fillStyle = gold;
      circle(g, 24, -12, 6);
      star(g, 24, -12, 5);
      g.fillStyle = p.back;
      circle(g, 18, 16, 4, true);
      g.fillStyle = gold;
      circle(g, 18, 16, 4);
      circle(g, 18, 16, 2, true);
      g.beginPath();
      g.moveTo(0, -8);
      g.quadraticCurveTo(2, -17, 8, -20);
      g.stroke();
      circle(g, 8, -20, 1.45, true);
      g.restore();
    }
    diamond(g, 0, 1, 3, 18);
    star(g, 0, -30, 9);
    star(g, 0, 29, 5);
    g.restore();
  } else if (design === 'sun-dawn') {
    circle(g, 0, 0, 23);
    circle(g, 0, 0, 19, true);
    for (let i = 0; i < 24; i++) {
      g.rotate(TAU / 24);
      diamond(g, 0, 33, 1.7, i % 2 ? 6 : 11);
    }
  } else if (design === 'star-stripe') {
    star(g, 0, 0, 44);
    g.save();
    g.rotate(Math.PI / 4);
    star(g, 0, 0, 28);
    g.restore();
    g.fillStyle = p.back;
    diamond(g, 0, 0, 8, 13);
    g.fillStyle = gold;
    star(g, 0, 0, 7);
  } else if (design === 'botanical') {
    for (let i = 0; i < 6; i++) {
      g.rotate(TAU / 6);
      g.beginPath();
      g.ellipse(0, -24, 8, 17, 0, 0, TAU);
      g.stroke();
      diamond(g, 0, -26, 4, 10);
    }
    circle(g, 0, 0, 10, true);
  } else if (design === 'gold-lattice') {
    for (let i = 0; i < 8; i++) {
      g.rotate(TAU / 8);
      diamond(g, 0, 22, 6, i % 2 ? 20 : 14, i % 2 === 0);
    }
    g.fillStyle = p.back;
    circle(g, 0, 0, 13, true);
    g.fillStyle = gold;
    circle(g, 0, 0, 13);
    star(g, 0, 0, 10);
  } else {
    g.save();
    g.rotate(-0.32);
    moon(g, -2, 0, 33);
    star(g, 9, -4, 14);
    star(g, 21, 10, 5);
    g.restore();
  }
  return canvas;
}

export function scaleCanvas(canvas: HTMLCanvasElement, width: number, height: number, maxRatio = 2) {
  const dpr = Math.min(maxRatio, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const g = canvas.getContext('2d')!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return g;
}

/** A stationary, seeded pen-and-ink landscape. Never redrawn on an animation frame. */
export function paintSky(canvas: HTMLCanvasElement, p: Palette, theme: Appearance['theme']) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const g = scaleCanvas(canvas, w, h, 1.6),
    rng = random(312);
  const grad = g.createRadialGradient(w * 0.5, h * 0.47, 10, w * 0.5, h * 0.45, Math.max(w * 0.64, h * 0.63));
  grad.addColorStop(0, p.glow);
  grad.addColorStop(0.74, p.sky);
  grad.addColorStop(1, p.shadow);
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  g.fillStyle = g.strokeStyle = p.accent;
  for (let i = 0; i < (w * h) / 2800; i++) {
    const x = rng() * w,
      y = rng() * h;
    g.globalAlpha = (0.15 + rng() * 0.56) * (p.light ? 0.66 : 1);
    if (i % 14 === 0) star(g, x, y, 2 + rng() * 4);
    else circle(g, x, y, 0.35 + rng() * 0.85, true);
  }
  if (theme === 'aurora') northernLights(g, w, h);
  if (theme === 'celadon') mistHills(g, w, h);
  const r = Math.min(w * 0.345, h * 0.39);
  g.save();
  g.translate(w * 0.5, h * 0.482);
  g.lineWidth = 0.8;
  g.globalAlpha = 0.22;
  for (const size of [0.81, 0.95, 1, 1.025]) circle(g, 0, 0, r * size);
  for (let i = 0; i < 144; i++) {
    g.rotate(TAU / 144);
    line(g, 0, r * 0.95, 0, r * (i % 6 ? 0.968 : 1));
    if (i % 12 === 0) {
      diamond(g, 0, r * 0.81, 3, 6);
      star(g, 0, r * 1.025, 6);
    }
  }
  g.globalAlpha = 0.12;
  for (let i = 0; i < 6; i++) {
    g.rotate(TAU / 6);
    g.beginPath();
    g.ellipse(0, 0, r * 0.44, r * 0.95, 0, 0, TAU);
    g.stroke();
  }
  g.restore();
  if (
    theme !== 'celadon' &&
    theme !== 'aurora' &&
    theme !== 'blush' &&
    theme !== 'parchment' &&
    theme !== 'ruby-night'
  )
    for (const side of [1, -1]) {
      g.save();
      g.translate(side === 1 ? 0 : w, 0);
      g.scale(side, 1);
      g.lineWidth = 0.8;
      const points =
        side === 1
          ? [
              [0.045, 0.41],
              [0.09, 0.36],
              [0.105, 0.26],
              [0.15, 0.3],
              [0.2, 0.235],
              [0.216, 0.29],
            ]
          : [
              [0.055, 0.25],
              [0.105, 0.32],
              [0.138, 0.31],
              [0.165, 0.395],
              [0.21, 0.37],
            ];
      for (let i = 0; i < points.length; i++) {
        const [x, y] = points[i];
        g.globalAlpha = 0.38;
        if (i) line(g, points[i - 1][0] * w, points[i - 1][1] * h, x * w, y * h);
        g.globalAlpha = 0.72;
        star(g, w * x, h * y, i % 2 ? 4 : 7);
        if (i % 2 === 0) circle(g, w * x, h * y, 8);
      }
      g.restore();
    }
  const tide = theme === 'indigo-tide',
    pink = theme === 'blush',
    ruby = theme === 'ruby-night';
  const bottom = Math.max(0, h - 67);
  if (!ruby && theme !== 'celadon')
    for (let layer = 0; layer < 4; layer++) {
      const top: number[] = [];
      const f1 = rng() * 10,
        f2 = rng() * 10;
      for (let x = 0; x <= w + 4; x += 3) {
        const edge = Math.pow(Math.abs((x * 2) / w - 1), 1.35);
        let height = h * (0.035 + 0.017 * (4 - layer) + edge * (0.12 + 0.07 * (3 - layer)));
        if (tide) height += (10 * Math.sin(x / 87 + f1) + 4 * Math.cos(x / 24 + f2)) * (0.25 + edge);
        else
          height +=
            (19 * Math.sin(x / 95 + f1) + 9 * Math.cos(x / 32 + f2) + 3 * Math.sin(x / 10) + rng() * 4) *
            (0.28 + edge);
        top.push(h - height);
      }
      g.globalAlpha = 0.32 + layer * 0.16;
      g.fillStyle = layer < 2 ? p.leaf : p.shadow;
      g.strokeStyle = p.accent;
      g.beginPath();
      g.moveTo(0, h);
      top.forEach((y, i) => g.lineTo(i * 3, y));
      g.lineTo(w + 4, h);
      g.fill();
      g.globalAlpha = p.light ? 0.21 : 0.18;
      g.lineWidth = 0.8;
      g.stroke();
      if (tide) {
        for (let i = 1; i < 7; i++) {
          g.beginPath();
          top.forEach((y, j) => g.lineTo(j * 3, y + i * 4));
          g.globalAlpha = 0.14 - i * 0.015;
          g.stroke();
        }
      }
      if (theme === 'forest-ink' || theme === 'parchment' || theme === 'aurora') {
        g.fillStyle = layer === 0 ? p.leaf : p.shadow;
        for (let k = 0; k < w / 7; k++) {
          const j = Math.floor(rng() * top.length),
            x = j * 3,
            y = top[j] + 3;
          const ht = (7 + rng() * 31) * (1 + layer * 0.5) * Math.pow(Math.abs((x * 2) / w - 1), 2);
          if (ht < 2) continue;
          g.globalAlpha = 0.38 + layer * 0.17;
          for (let part = 0; part < 4; part++) {
            const b = ht * (0.08 + part * 0.046);
            g.beginPath();
            g.moveTo(x, y - ht + ht * 0.175 * part);
            g.lineTo(x - b, y - ht * (0.56 - part * 0.2));
            g.lineTo(x + b, y - ht * (0.56 - part * 0.2));
            g.fill();
          }
        }
      }
    }
  for (const side of [1, -1]) {
    g.save();
    g.translate(side === 1 ? 0 : w, bottom);
    g.scale(side, 1);
    g.strokeStyle = g.fillStyle = p.accent;
    g.globalAlpha = 0.39;
    g.lineWidth = 0.95;
    for (let n = 0; n < 3; n++) {
      g.save();
      g.translate(n * 9, 17);
      g.rotate(0.06 + n * 0.45);
      sprig(g, Math.min(1.95, w / 545) * (1 - n * 0.13));
      g.restore();
    }
    if (pink) {
      g.globalAlpha = 0.6;
      for (let i = 0; i < 70; i++) {
        const x = rng() * w * 0.27,
          y = -rng() * h * 0.68;
        g.beginPath();
        g.ellipse(x, y, 2.2, 5, rng() * 4, 0, TAU);
        g.fill();
      }
    }
    g.restore();
    trim(g, p, theme, w, h, side === -1);
  }
}

function northernLights(g: Pen, w: number, h: number) {
  g.save();
  g.globalCompositeOperation = 'screen';
  for (let band = 0; band < 3; band++) {
    const c = ['#58f9bc', '#60bff8', '#bf88ec'][band];
    const phase = band * 0.75;
    for (let x = 0; x < w + 2; x += 2) {
      const u = x / w;
      const edge = Math.abs(u - 0.5) * 2;
      const level = 0.22 + Math.sin(u * 6 + phase) * 0.1 + Math.cos(u * 9.8 - phase) * 0.047 + 0.045 * band;
      const height = (level + 0.09) * h;
      const shimmer = 0.75 + 0.17 * Math.sin(93 * u + phase) + 0.08 * Math.sin(224 * u + phase);
      g.globalAlpha = (0.035 + 0.42 * edge ** 1.4) * shimmer;
      const grad = g.createLinearGradient(x, -h * 0.07, x, height);
      grad.addColorStop(0, c + '00');
      grad.addColorStop(0.54, c + '42');
      grad.addColorStop(0.88, c);
      grad.addColorStop(1, c + '00');
      g.fillStyle = grad;
      g.fillRect(x, -h * 0.07, 2.04, height + h * 0.07);
    }
  }
  g.restore();
}
function mistHills(g: Pen, w: number, h: number) {
  g.save();
  const rng = random(1910);
  // A red seal-coloured sun sets behind successive washes of ink.
  g.fillStyle = '#ce633e';
  g.globalAlpha = 0.78;
  circle(g, w * 0.154, h * 0.355, Math.min(w * 0.036, 42), true);
  for (let layer = 0; layer < 6; layer++) {
    g.beginPath();
    g.moveTo(-5, h);
    for (let x = -5; x <= w + 7; x += 3) {
      const u = x / w,
        z = layer * 0.866;
      const edge = Math.abs(2 * u - 1) ** 1.85;
      const ridge =
        0.73 +
        0.15 * Math.sin(12 * u + z) +
        0.07 * Math.sin(35 * u - 8 * z) +
        0.035 * Math.sin(67 * u + z) +
        rng() * 0.015;
      g.lineTo(x, h * (0.84 + 0.042 * layer - (0.19 + 0.56 * edge) * ridge * (1 - 0.087 * layer)));
    }
    g.lineTo(w + 5, h);
    const grad = g.createLinearGradient(0, h * (0.17 + layer * 0.114), 0, h * (0.74 + 0.06 * layer));
    grad.addColorStop(0, '#2f645d');
    grad.addColorStop(0.62, '#81b1a5');
    grad.addColorStop(1, '#ecf3e4');
    g.fillStyle = grad;
    g.globalAlpha = 0.39 + layer * 0.065;
    g.fill();
  }
  if (w > 505) {
    g.strokeStyle = '#193e3e';
    g.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      g.save();
      g.translate(w * (0.75 + i * 0.032), h * (0.32 + 0.055 * Math.sin(i * 1.3)));
      const s = 0.65 + rng() * 0.75;
      g.scale(s, s);
      g.rotate((rng() - 0.5) * 0.7);
      g.lineWidth = 1.5;
      g.globalAlpha = 0.72;
      g.beginPath();
      g.moveTo(-9, -4);
      g.quadraticCurveTo(-3, -4, 0, 1);
      g.quadraticCurveTo(3, -4, 9, -5);
      g.stroke();
      g.restore();
    }
  }
  g.restore();
}

// Motifs stay in the outer margins so the cards and the text retain contrast.
function trim(g: Pen, p: Palette, theme: Appearance['theme'], w: number, h: number, mirror: boolean) {
  if (theme === 'forest-ink') return;
  const rng = random(mirror ? 282 : 720);
  g.save();
  g.translate(mirror ? w : 0, 0);
  g.scale(mirror ? -1 : 1, 1);
  g.fillStyle = g.strokeStyle = p.accent;
  g.lineWidth = 1;
  if (theme === 'aurora') {
    // Six pointed ice crystals, fixed in the margin.
    for (let i = 0; i < 22; i++) {
      g.save();
      const x = w * (0.02 + rng() * 0.19),
        y = h * (0.16 + rng() * 0.68),
        size = 2 + rng() ** 5 * 14;
      g.translate(x, y);
      g.rotate(rng() * 2);
      g.lineWidth = 0.8;
      g.globalAlpha = 0.35 + rng() * 0.45;
      for (let k = 0; k < 6; k++) {
        g.rotate(TAU / 6);
        line(g, 0, 0, 0, size);
        if (size > 6) for (const sign of [1, -1]) line(g, 0, size * 0.55, size * 0.24 * sign, size * 0.82);
      }
      g.restore();
    }
  } else if (theme === 'parchment') {
    g.globalAlpha = 0.45;
    for (const off of [10, 15]) {
      line(g, off, 55, off, h - 55);
      g.beginPath();
      g.arc(off + 30, 55, 30, Math.PI, Math.PI * 1.5);
      g.stroke();
      g.beginPath();
      g.arc(off + 30, h - 55, 30, Math.PI * 0.5, Math.PI);
      g.stroke();
    }
    for (const y of [h * 0.24, h * 0.5, h * 0.76]) {
      g.fillStyle = p.sky;
      diamond(g, 12.5, y, 10, 24);
      g.fillStyle = p.accent;
      diamond(g, 12.5, y, 8, 20, false);
      diamond(g, 12.5, y, 4, 12);
    }
    if (w > 630) {
      g.translate(w * 0.115, h * 0.31);
      g.globalAlpha = 0.35;
      const r = Math.min(w * 0.07, 68);
      circle(g, 0, 0, r);
      circle(g, 0, 0, r * 0.94);
      circle(g, 0, 0, r * 0.72);
      for (let i = 0; i < 32; i++) {
        g.rotate(TAU / 32);
        if (i % 4 === 0) {
          diamond(g, 0, -r * 0.43, r * 0.077, r * (i % 8 ? 0.24 : 0.51), i % 8 === 0);
        } else line(g, 0, -r * 0.81, 0, -r * 0.93);
      }
    }
  } else if (theme === 'blush') {
    const reach = Math.min(w * 0.225, 300);
    g.translate(0, h * (mirror ? 0.32 : 0.24));
    g.rotate(mirror ? -0.24 : 0.24);
    g.lineCap = 'round';
    g.globalAlpha = 0.62;
    g.strokeStyle = p.back;
    for (let i = 0; i < 6; i++) {
      const x = (reach * i) / 7,
        y = 22 * Math.sin(i / 1.4);
      const dx = reach * (0.15 + rng() * 0.2),
        dy = (i % 2 ? -1 : 1) * (32 + rng() * 38);
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + dx * 0.32, y + dy * 0.1, x + dx, y + dy);
      g.stroke();
      for (let j = 1; j < 5; j++) {
        g.save();
        g.translate(x + (dx * j) / 4 + rng() * 7, y + dy * Math.pow(j / 4, 1.65));
        g.rotate(rng() * TAU);
        const radius = 4 + rng() * 6;
        g.fillStyle = j % 2 ? '#f4a1b9' : '#fff7f2';
        g.strokeStyle = '#a2416299';
        g.lineWidth = 0.7;
        g.globalAlpha = 0.87;
        for (let k = 0; k < 5; k++) {
          g.rotate(TAU / 5);
          g.beginPath();
          g.ellipse(0, -radius * 0.64, radius * 0.44, radius * 0.74, 0, 0, TAU);
          g.fill();
          g.stroke();
        }
        g.fillStyle = p.accent;
        circle(g, 0, 0, radius * 0.31, true);
        g.restore();
      }
    }
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(reach * 0.32, 32, reach * 0.48, 33, reach * 0.82, -16);
    g.stroke();
  } else if (theme === 'ruby-night') {
    const n = Math.min(w * 0.14, 195);
    for (let i = 0; i < 10; i++) {
      const fraction = 1 - i / 10,
        edge = n * fraction;
      const velvet = g.createLinearGradient(0, 0, edge, 0);
      velvet.addColorStop(0, p.sky);
      velvet.addColorStop(0.63, p.back);
      velvet.addColorStop(1, p.glow);
      g.globalAlpha = 0.63;
      g.fillStyle = velvet;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(edge * 1.36, 0);
      g.bezierCurveTo(edge * 1.19, h * 0.28, edge * 0.81, h * 0.44, edge * 0.3, h * 0.51);
      g.quadraticCurveTo(edge * 0.92, h * 0.73, edge * 1.12, h);
      g.lineTo(0, h);
      g.fill();
      g.globalAlpha = i === 0 ? 0.56 : 0.14;
      g.stroke();
    }
    g.fillStyle = p.accent;
    g.globalAlpha = 0.68;
    for (let i = 0; i < 3; i++) line(g, 0, h * 0.49 + i * 3, n * 0.36, h * 0.51 + i * 3);
    circle(g, n * 0.34, h * 0.514, 6);
    line(g, n * 0.34, h * 0.514, n * 0.34, h * 0.6);
    diamond(g, n * 0.34, h * 0.61, 4, 13);
  } else if (theme === 'indigo-tide') {
    g.globalAlpha = 0.38;
    const fade = g.createLinearGradient(0, 0, w * 0.38, 0);
    fade.addColorStop(0, p.accent);
    fade.addColorStop(0.55, p.accent);
    fade.addColorStop(1, p.accent + '00');
    g.strokeStyle = fade;
    const base = h * (mirror ? 0.69 : 0.76);
    for (let i = 0; i < 14; i++) {
      g.beginPath();
      for (let x = 0; x < w * 0.38; x += 3) {
        const a = x / w;
        g.lineTo(x, base + i * 6 + Math.sin(a * 27 + i * 0.18) * 14 + a * h * 0.62);
      }
      g.stroke();
    }
  } else if (theme === 'star-velvet') {
    for (let i = 0; i < 4; i++) {
      const x = w * (0.038 + i * 0.042),
        y = h * (0.145 + 0.1 * rng()) + i * 13;
      g.globalAlpha = 0.26;
      line(g, x, 0, x, y);
      g.globalAlpha = 0.62;
      diamond(g, x, y - 15, 2, 5);
      circle(g, x, y, 3);
      if (i === 2) {
        moon(g, x, y + 22, 14);
        star(g, x + 7, y + 20, 6);
      } else star(g, x, y + 11, 5 + i);
    }
  }
  g.restore();
}
