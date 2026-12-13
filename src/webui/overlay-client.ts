import { cardAssetPath, type Appearance } from '../appearance.ts';
import { mountTable } from './client.ts';
import type { SpreadId } from '../spread-catalog.ts';

const root = document.querySelector<HTMLElement>('#tarot-root')!;
const token = location.hash.slice(1);
const controller = new AbortController();
type NativeBridge = { postMessage(message: 'ready' | 'close'): void };
const nativeWindow = window as Window & {
  webkit?: {
    messageHandlers?: { tarot?: NativeBridge; saveTarotPNG?: { postMessage(data: string): Promise<boolean> } };
  };
  chrome?: { webview?: NativeBridge };
};
const native = nativeWindow.webkit?.messageHandlers?.tarot ?? nativeWindow.chrome?.webview;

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
  setTimeout(
    () => {
      if (native) native.postMessage('close');
      else {
        root.replaceChildren(document.createTextNode(message));
        root.classList.remove('tarot-closing');
        root.classList.add('tarot-closed');
      }
    },
    matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 280,
  );
}

async function start(): Promise<void> {
  const settings = await api<{ spread: SpreadId; study?: boolean; question?: string } & Appearance>('settings');
  const saver = nativeWindow.webkit?.messageHandlers?.saveTarotPNG;
  mountTable(
    {
      saveImage: saver ? (canvas) => saver.postMessage(canvas.toDataURL('image/png').split(',')[1]) : undefined,
      root,
      signal: controller.signal,
      invoke(method, args = []) {
        if (method === 'narrate' || method === 'study' || method === 'coach' || method === 'coached')
          return api(method, { request: args[0] });
        if (method === 'desk') return api('desk');
        if (method === 'preferences') return api('preferences', { key: args[0], value: args[1] });
        if (method === 'together' || method === 'observed' || method === 'observe')
          return api(method, { date: args[0], choice: args[1] });
        if (method === 'arrange') return api('arrange', { token: args[0], plan: args[1] });
        if (method === 'note') return api('note', { date: args[0], patch: args[1] });
        if (method === 'history') return api('history', { month: args[0] });
        if (method === 'appearance') return api('appearance', { key: args[0], value: args[1] });
        if (method === 'shuffle') return api('shuffle', { spread: args[0], question: args[1] });
        if (method === 'reveal') return api('reveal', { token: args[0], index: args[1] });
        if (method === 'transcript') return api('transcript', { token: args[0] });
        if (method === 'publish') return api('draw-complete', { token: args[0] });
        return Promise.reject(new Error('未知操作'));
      },
      async cardImage(id, face) {
        return '/assets/cards/' + cardAssetPath(encodeURIComponent(id), face);
      },
      every(callback, ms) {
        const timer = setInterval(callback, ms);
        const stop = () => {
          clearInterval(timer);
          controller.signal.removeEventListener('abort', stop);
        };
        controller.signal.addEventListener('abort', stop, { once: true });
        return stop;
      },
      watchAppearance(callback) {
        callback(settings);
        const ws = new WebSocket(`ws://${location.host}/ws?session=${encodeURIComponent(token)}`);
        ws.addEventListener('message', ({ data }) => callback(JSON.parse(String(data))));
        controller.signal.addEventListener('abort', () => ws.close(), { once: true });
      },
    },
    {
      study: settings.study,
      spread: settings.spread,
      question: settings.question,
      close: () => close('牌桌已关闭，可关闭此页。'),
    },
  );
  window.addEventListener('pagehide', () => controller.abort(), { once: true });
  window.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape') close('牌桌已关闭，可关闭此页。');
    },
    { signal: controller.signal },
  );
  native?.postMessage('ready');
}

void start().catch((error: Error) => {
  root.textContent = error.message || '无法打开塔罗箱庭，请从聊天重新打开。';
});
