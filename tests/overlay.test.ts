import { DEFAULT_APPEARANCE, type Appearance } from '../src/appearance.ts';
import { once } from 'node:events';
import { describe, expect, it, vi } from 'vitest';
import { WebSocket } from 'ws';
import { TarotOverlay } from '../src/overlay.ts';

describe('standalone overlay', () => {
  it('serves local assets, scopes draw actions, streams themes, and closes its server', async () => {
    const invoke = vi.fn(async (method: string, _args: unknown[]) =>
      method === 'shuffle' ? { token: 'draft' } : { completed: true });
    let theme: Appearance['theme'] = 'star-velvet';
    const overlay = new TarotOverlay(invoke, () => ({ ...DEFAULT_APPEARANCE, theme }));
    const link = new URL(await overlay.createLink('career', '工作方向'));
    const origin = link.origin;
    const token = link.hash.slice(1);
    const post = (path: string, body: unknown, from = origin, capability = token) =>
      fetch(origin + '/api/' + path, {
        method: 'POST',
        headers: { Origin: from, Authorization: 'Bearer ' + capability, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    try {
      const page = await fetch(origin);
      expect(page.status).toBe(200);
      expect(page.headers.get('content-security-policy')).toContain("frame-ancestors 'none'");
      const image = await fetch(origin + '/assets/cards/major-00.jpg');
      expect(image.headers.get('content-type')).toBe('image/jpeg');
      await image.arrayBuffer();

      expect((await post('shuffle', {}, 'https://example.org')).status).toBe(403);
      expect((await post('settings', {}, origin, 'invalid')).status).toBe(401);
      expect(await (await post('settings', {})).json()).toEqual({ spread: 'career', question: '工作方向', ...DEFAULT_APPEARANCE, theme });
      expect((await post('draw-complete', { token: 'draft' })).status).toBe(409);
      expect((await post('shuffle', {})).status).toBe(200);
      expect(invoke).toHaveBeenCalledWith('shuffle', ['career', '工作方向']);
      expect((await post('shuffle', { question: '我在意什么' })).status).toBe(200);
      expect(invoke).toHaveBeenLastCalledWith('shuffle', ['career', '我在意什么']);
      expect((await post('shuffle', { question: '' })).status).toBe(200);
      expect(invoke).toHaveBeenLastCalledWith('shuffle', ['career', '']);
      expect((await post('shuffle', { question: 42 })).status).toBe(400);
      expect((await post('reveal', { token: 'draft', index: 6 })).status).toBe(200);
      expect(invoke).toHaveBeenCalledWith('reveal', ['draft', 6]);
      expect((await post('draw-complete', { token: 'draft', cards: [{ cardId: 'forged' }] })).status).toBe(200);
      expect(invoke).toHaveBeenCalledWith('publish', ['draft']);

      const socket = new WebSocket(origin.replace('http:', 'ws:') + '/ws?session=' + token, { origin });
      const [initial] = await once(socket, 'message');
      expect(JSON.parse(String(initial))).toEqual({ ...DEFAULT_APPEARANCE, theme });
      theme = 'parchment';
      const [updated] = await once(socket, 'message');
      expect(JSON.parse(String(updated))).toEqual({ ...DEFAULT_APPEARANCE, theme: 'parchment' });
    } finally {
      await overlay.close();
    }
    await expect(fetch(origin)).rejects.toThrow();
  });
});
