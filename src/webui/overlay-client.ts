import { mountTable } from './client.ts';
import type { SpreadId } from '../spread-catalog.ts';

const root = document.querySelector<HTMLElement>('#tarot-root')!;
const token = location.hash.slice(1);
const controller = new AbortController();
const native = (window as Window & {
  webkit?: { messageHandlers?: { tarot?: { postMessage(message: string): void } } };
}).webkit?.messageHandlers?.tarot;

async function api<T>(path: string, body: object = {}): Promise<T> {
  const response = await fetch('/api/' + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify(body),
    signal: controller.signal,
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

function close(message: string): void {
  if (controller.signal.aborted) return;
  root.classList.add('tarot-closing');
  controller.abort();
  setTimeout(() => {
    if (native) native.postMessage('close');
    else {
      root.replaceChildren(document.createTextNode(message));
      root.classList.remove('tarot-closing');
      root.classList.add('tarot-closed');
    }
  }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 280);
}

async function start(): Promise<void> {
  const settings = await api<{ spread: SpreadId; question?: string; theme: string }>('settings');
  mountTable({
    root,
    signal: controller.signal,
    invoke(method, args = []) {
      if (method === 'shuffle') return api('shuffle', { spread: args[0] });
      if (method === 'reveal') return api('reveal', { token: args[0], index: args[1] });
      if (method === 'publish') return api('draw-complete', { token: args[0] });
      return Promise.reject(new Error('未知操作'));
    },
    async cardImage(id) { return '/assets/cards/' + encodeURIComponent(id) + '.jpg'; },
    watchTheme(callback) {
      callback(settings.theme);
      const ws = new WebSocket(`ws://${location.host}/ws?session=${encodeURIComponent(token)}`);
      ws.addEventListener('message', ({ data }) => callback(JSON.parse(String(data)).theme));
      controller.signal.addEventListener('abort', () => ws.close(), { once: true });
    },
  }, {
    spread: settings.spread,
    question: settings.question,
    close: () => close('牌桌已关闭，可关闭此页。'),
    onComplete: () => {
      // Leave time to see the final face before fading the native window.
      setTimeout(() => close('已发送解牌请求。可关闭此页，回主聊天查看。'), 1400);
    },
  });
  window.addEventListener('pagehide', () => controller.abort(), { once: true });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close('牌桌已关闭，可关闭此页。');
  }, { signal: controller.signal });
  native?.postMessage('ready');
}

void start().catch((error: Error) => {
  root.textContent = error.message || '无法打开塔罗箱庭，请从聊天重新打开。';
});
