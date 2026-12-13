// macOS developer preview. Keep this process completely separate from the user's Coo instance.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { DailyTarotWorld } from '../src/world.ts';
import { DAILY_TAROT_DEFAULTS } from '../src/config.ts';
import { TarotOverlay } from '../src/overlay.ts';

if (process.platform !== 'darwin') throw new Error('独立练习窗口需要 macOS。');
const cfg = {
  ...DAILY_TAROT_DEFAULTS,
  theme: 'forest-ink',
  cardBack: 'gold-lattice',
  cardFace: 'roses-lilies',
};
const world = new DailyTarotWorld({
  cfg,
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  persistAppearance: (patch) => Object.assign(cfg, patch),
});
const ui = world.webUi();
const invoke = async (method, args) => {
  if (!['narrate','study','desk', 'settings', 'preferences', 'appearance', 'shuffle', 'arrange', 'reveal'].includes(method))
    throw new Error('独立窗口仅供练习。');
  if (method === 'arrange') args = [args[0], { ...args[1], practice: true, question: '' }];
  const result = await ui.invoke('tarot-table', method, args);
  return method === 'desk' ? { ...result, preview: true } : result;
};
const overlay = new TarotOverlay(invoke, () => ({
  theme: cfg.theme,
  cardBack: cfg.cardBack,
  cardFace: cfg.cardFace,
}));
try {
  const url = await overlay.createLink('daily');
  const binary = fileURLToPath(new URL('../overlay/tarot-overlay-macos', import.meta.url));
  const child = spawn(binary, [url], { stdio: ['ignore', 'pipe', 'inherit'] });
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => child.kill());
  child.stdout.on('data', (b) => {
    if (String(b).includes('READY')) console.log('已打开塔罗练习窗口。退出牌桌后，本地预览将停止。');
  });
  const [code, signal] = await once(child, 'close');
  if (code !== 0 && !signal) throw new Error('无法启动原生练习窗口。');
} finally {
  await overlay.close();
}
