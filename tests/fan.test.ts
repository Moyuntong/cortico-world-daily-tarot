import { describe, it, expect } from 'vitest';
import { ribbon, ribbonHit } from '../src/fan.ts';

describe('整副摊开的牌', () => {
  for (const n of [78, 22]) {
    const ids = Array.from({ length: n }, (_, i) => i);
    for (const [w, h] of [
      [320, 122],
      [370, 206],
      [680, 142],
      [946, 201],
      [1420, 290],
    ]) {
      it(n + ' 张 · ' + w + ' 宽，从左到右每张都有可点的牌边，抬起后不裁切', () => {
        const cards = ribbon(ids, w, h);
        const sweep = new Set<number>();
        for (let x = 0; x < w; x++) {
          const id = ribbonHit(cards, x, h * 0.64);
          if (id >= 0) sweep.add(id);
        }
        expect([...sweep]).toEqual(ids);
        expect(ribbonHit(cards, w / 2, 0)).toBe(-1);
        for (const card of cards) {
          const a = (Math.abs(card.a) * Math.PI) / 180;
          const dx = (Math.cos(a) * 0.5 + Math.sin(a) * 0.85) * card.w;
          const dy = (Math.sin(a) * 0.5 + Math.cos(a) * 0.85) * card.w;
          expect(card.x - dx).toBeGreaterThanOrEqual(0);
          expect(card.x + dx).toBeLessThanOrEqual(w);
          expect(card.y - dy - card.w * 0.43).toBeGreaterThanOrEqual(0);
          expect(card.y + dy).toBeLessThanOrEqual(h);
        }
      });
    }
    it(n + ' 张 · 抽走首、中、尾的牌后，重新铺开保持原始牌位', () => {
      const remaining = ids.filter((id) => ![0, 1, Math.floor(n / 2), n - 1].includes(id));
      const cards = ribbon(remaining, 946, 206);
      expect(cards.map((c) => c.id)).toEqual(remaining);
      const hits = new Set(Array.from({ length: 946 }, (_, x) => ribbonHit(cards, x, 120)));
      hits.delete(-1);
      expect([...hits]).toEqual(remaining);
    });
  }
});
