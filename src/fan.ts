/** A physical ribbon. IDs use the World's original (opaque) deal positions, even after removals. */
export interface Pose {
  x: number;
  y: number;
  a: number;
  w: number;
}
export interface FanCard extends Pose {
  id: number;
}

export function ribbon(ids: readonly number[], width: number, height: number): FanCard[] {
  if (!ids.length || width <= 0 || height <= 0) return [];
  const w = Math.min(height * 0.374, width * 0.166, 126);
  const span = Math.min(width * 0.935 - w * 1.33, w * 0.69 * (ids.length - 1));
  const rise = Math.min(height * 0.127, span * 0.049);
  const bottom = height - w * 0.985;
  return ids.map((id, i) => {
    const t = ids.length === 1 ? 0 : (i * 2) / (ids.length - 1) - 1;
    return {
      id,
      x: width / 2 + (span / 2) * t,
      y: bottom - rise * (1 - t * t),
      a: (Math.atan((4 * rise * t) / Math.max(1, span)) * 180) / Math.PI,
      w,
    };
  });
}

export function underCard(c: Pose, x: number, y: number) {
  const u = x - c.x,
    v = y - c.y,
    a = (c.a * Math.PI) / 180;
  const cos = Math.cos(a),
    sin = Math.sin(a);
  return Math.abs(u * cos + v * sin) <= c.w * 0.5 && Math.abs(v * cos - u * sin) <= c.w * 0.85;
}

/** Test the resting edges, never the moving/lifted ones. A raised card must not capture its neighbours. */
export function ribbonHit(cards: readonly FanCard[], x: number, y: number) {
  for (let i = cards.length - 1; i >= 0; i--) {
    if (underCard(cards[i], x, y)) return cards[i].id;
  }
  return -1;
}
