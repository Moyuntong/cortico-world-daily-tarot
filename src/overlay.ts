import { cardAssetPath, DEFAULT_APPEARANCE, type Appearance } from './appearance.ts';
import { spawn, type ChildProcess } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { constants } from 'node:fs';
import { access, readFile, mkdtemp, rm } from 'node:fs/promises';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { isSpreadId, type SpreadId } from './spread-catalog.ts';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const LIFETIME = 30 * 60_000;
const MAX_BODY = 8192;

export function isCardId(value: unknown): value is string {
  return typeof value === 'string' && /^(major-(0[0-9]|1[0-9]|2[01])|(wands|cups|swords|pentacles)-(0[1-9]|1[0-4]))$/.test(value);
}

export function loadCardImage(id: string, face = DEFAULT_APPEARANCE.cardFace): Promise<Buffer> {
  return readFile(join(ROOT, 'assets', 'cards', cardAssetPath(id, face)));
}

interface Session {
  spread: SpreadId;
  question?: string;
  study?: boolean;
  expires: number;
  draft?: string;
}

class RequestError extends Error {
  constructor(readonly status: number, message: string) { super(message); }
}

function sendJson(response: ServerResponse, status: number, body: unknown): void {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

async function readBody(request: IncomingMessage): Promise<Record<string, unknown>> {
  if (!/^application\/json(?:;|$)/i.test(request.headers['content-type'] ?? '')) {
    throw new RequestError(415, '需要 JSON 请求');
  }
  if (Number(request.headers['content-length']) > MAX_BODY) throw new RequestError(413, '请求过长');
  const chunks: Buffer[] = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > MAX_BODY) throw new RequestError(413, '请求过长');
    chunks.push(chunk);
  }
  try {
    const body: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (body && typeof body === 'object' && !Array.isArray(body)) return body as Record<string, unknown>;
  } catch {
    // Return the same response for malformed JSON and the wrong payload shape.
  }
  throw new RequestError(400, '无效请求');
}

const STATIC: Record<string, [string, string]> = {
  '/': ['overlay/index.html', 'text/html; charset=utf-8'],
  '/overlay.js': ['dist/v5/overlay.js', 'text/javascript; charset=utf-8'],
  '/overlay.css': ['dist/v5/overlay.css', 'text/css; charset=utf-8'],
};

export class TarotOverlay {
  private readonly sessions = new Map<string, Session>();
  private readonly sockets = new WebSocketServer({ noServer: true, maxPayload: 1024 });
  private readonly server = createServer((request, response) => { void this.handle(request, response); });
  private readonly children = new Set<ChildProcess>();
  private ready?: Promise<string>;
  private native?: Promise<string | undefined>;
  private nativeDir?: string;
  private stopped = false;

  constructor(
    private readonly invoke: (method: string, args: unknown[]) => Promise<unknown>,
    private readonly appearance: () => Appearance,
  ) {
    this.server.on('upgrade', (request, socket, head) => {
      if (!this.matchesHost(request) || request.headers.origin !== this.origin()) {
        socket.destroy();
        return;
      }
      const url = new URL(request.url ?? '/', this.origin());
      const token = url.searchParams.get('session');
      if (url.pathname !== '/ws' || !this.session(token)) {
        socket.destroy();
        return;
      }
      this.sockets.handleUpgrade(request, socket, head, (ws) => {
        ws.on('error', () => ws.terminate());
        let last = JSON.stringify(this.appearance());
        ws.send(last);
        const timer = setInterval(() => {
          if (!this.session(token)) return ws.close(1008);
          const next = JSON.stringify(this.appearance());
          if (next !== last && ws.readyState === ws.OPEN) {
            last = next;
            ws.send(next);
          }
        }, 500);
        ws.once('close', () => clearInterval(timer));
      });
    });
  }

  async createLink(spread: SpreadId, question?: string, study=false): Promise<string> {
    const origin = await this.listen();
    if (this.stopped) throw new Error('牌桌服务已经关闭');
    const token = randomBytes(24).toString('base64url');
    for (const [id, session] of this.sessions) {
      if (session.expires <= Date.now()) this.sessions.delete(id);
    }
    if (this.sessions.size >= 32) this.sessions.delete(this.sessions.keys().next().value!);
    this.sessions.set(token, { spread, question, study: study || undefined, expires: Date.now() + LIFETIME });
    return origin + '/#' + token;
  }

  async open(spread: SpreadId, question?: string, study=false): Promise<{ url: string; mode: 'overlay' | 'browser' | 'link' }> {
    const url = await this.createLink(spread, question,study);

    if (process.platform === 'darwin' || process.platform === 'win32') {
      const binary = process.platform === 'win32'
        ? await this.windowsHelper()
        : await (this.native ??= this.prepareNative());
      if (binary && !this.stopped) {
        const helper = this.launch(binary, [url]);
        if (await this.waitFor(helper, 7000, true)) {
          return { url, mode: 'overlay' };
        }
      }
    }
    if (this.stopped) throw new Error('牌桌服务已经关闭');
    if (process.platform === 'win32' && await this.openEdge(url)) return { url, mode: 'browser' };
    if (this.stopped) throw new Error('牌桌服务已经关闭');
    const opener = process.platform === 'darwin' ? ['/usr/bin/open']
      : process.platform === 'win32' ? ['rundll32.exe', 'url.dll,FileProtocolHandler']
        : ['xdg-open'];
    const [command, ...args] = opener;
    const opened = await this.waitFor(this.launch(command, [...args, url]), 4000);
    return { url, mode: opened ? 'browser' : 'link' };
  }

  async close(): Promise<void> {
    this.stopped = true;
    this.sessions.clear();
    for (const child of this.children) child.kill();
    for (const socket of this.sockets.clients) socket.terminate();
    this.sockets.close();
    if (this.ready) await this.ready.catch(() => undefined);
    await new Promise<void>((resolve) => {
      this.server.close(() => resolve());
      this.server.closeAllConnections();
    });
    await this.native?.catch(() => undefined);
    if (this.nativeDir) await rm(this.nativeDir, { recursive: true, force: true });
  }

  private origin(): string {
    const address = this.server.address();
    return typeof address === 'object' && address ? `http://127.0.0.1:${address.port}` : '';
  }

  private listen(): Promise<string> {
    this.ready ??= new Promise((resolve, reject) => {
      const failed = (error: Error) => { this.ready = undefined; reject(error); };
      this.server.once('error', failed);
      this.server.listen(0, '127.0.0.1', () => {
        this.server.off('error', failed);
        resolve(this.origin());
      });
    });
    return this.ready;
  }

  private matchesHost(request: IncomingMessage): boolean {
    return request.headers.host === this.origin().slice('http://'.length);
  }

  private session(token: string | null | undefined): Session | undefined {
    const entry = token ? this.sessions.get(token) : undefined;
    return entry && entry.expires > Date.now() ? entry : undefined;
  }

  private async handle(request: IncomingMessage, response: ServerResponse): Promise<void> {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Referrer-Policy', 'no-referrer');
    response.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self' ws://" + this.origin().slice(7) + "; frame-ancestors 'none'; base-uri 'none'");
    try {
      if (!this.matchesHost(request)) throw new RequestError(403, '无效主机');
      const path = new URL(request.url ?? '/', this.origin()).pathname;
      if (request.method === 'GET' && path === '/favicon.ico') {
        response.writeHead(204); response.end(); return;
      }
      const file = Object.hasOwn(STATIC, path) ? STATIC[path] : undefined;
      const asset = path.match(/^\/assets\/cards\/(roses-lilies\/)?([^/]+)\.jpg$/);
      const card = asset?.[2];

      if (request.method === 'GET' && (file || isCardId(card))) {
        const data = file ? await readFile(join(ROOT, file[0])) : await loadCardImage(card!, asset?.[1] ? 'roses-lilies' : 'pamela-a');
        response.writeHead(200, { 'Content-Type': file?.[1] ?? 'image/jpeg' });
        response.end(data);
        return;
      }
      if (request.method !== 'POST' || request.headers.origin !== this.origin()) {
        throw new RequestError(403, '无效来源');
      }
      const session = this.session(request.headers.authorization?.match(/^Bearer ([\w-]+)$/)?.[1]);
      if (!session) throw new RequestError(401, '牌桌链接已失效，请重新打开');
      const body = await readBody(request);
      const result = await this.action(path, session, body);
      sendJson(response, 200, result);
    } catch (error) {
      if (!response.destroyed) {
        const message = error instanceof RequestError ? error.message : '牌桌操作失败，请重试';
        sendJson(response, error instanceof RequestError ? error.status : 500, { error: message });
      }
    }
  }

  private async action(path: string, session: Session, body: Record<string, unknown>): Promise<unknown> {
    if (path === '/api/settings') return { spread: session.spread, question: session.question, study:session.study, ...this.appearance() };
    if(path==='/api/narrate'||path==='/api/study'||path==='/api/coach'||path==='/api/coached')return this.invoke(path.slice(5),[body.request]);
    if (path === '/api/desk') return this.invoke('desk', []);
    if (path === '/api/preferences') return this.invoke('preferences', [body.key, body.value]);
    if (path === '/api/together' || path === '/api/observed' || path === '/api/observe') {
      return this.invoke(path.slice(5), [body.date, body.choice]);
    }
    if (path === '/api/note') return this.invoke('note', [body.date, body.patch]);
    if (path === '/api/history') return this.invoke('history', [body.month]);
    if (path === '/api/appearance') return this.invoke('appearance', [body.key, body.value]);
    if (path === '/api/shuffle') {
      const spread = body.spread ?? session.spread;
      if (!isSpreadId(spread)) throw new RequestError(400, '未知牌阵');
      const question = body.question ?? session.question;
      if (question !== undefined && (typeof question !== 'string' || question.length > 1000)) {
        throw new RequestError(400, '问题须为 1000 字以内的文字');
      }
      const table = await this.invoke('shuffle', [spread, question]) as { token: string };
      session.draft = table.token;
      return table;
    }
    if (!session.draft || body.token !== session.draft) throw new RequestError(409, '请先洗牌');
    if (path === '/api/arrange') return this.invoke('arrange', [session.draft, body.plan]);
    if (path === '/api/reveal') return this.invoke('reveal', [session.draft, body.index]);
    if (path === '/api/transcript') return this.invoke('transcript', [session.draft]);
    if (path === '/api/draw-complete') return this.invoke('publish', [session.draft]);
    throw new RequestError(404, '未知操作');
  }

  private launch(command: string, args: string[]): ChildProcess {
    const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'ignore'] });
    this.children.add(child);
    child.once('close', () => this.children.delete(child));
    return child;
  }

  private waitFor(child: ChildProcess, timeoutMs: number, requireReady = false): Promise<boolean> {
    return new Promise((resolve) => {
      const finish = (ok: boolean) => { clearTimeout(timer); resolve(ok); };
      const timer = setTimeout(() => { child.kill(); finish(false); }, timeoutMs);
      child.once('error', () => finish(false));
      child.once('close', (code) => finish(!requireReady && code === 0));
      if (requireReady) {
        let output = '';
        child.stdout?.on('data', (chunk) => {
          output = (output + String(chunk)).slice(-1024);
          if (/(?:^|\n)READY\r?\n/.test(output)) finish(true);
        });
      }
    });
  }

  private async windowsHelper(): Promise<string | undefined> {
    const binary = join(ROOT, 'overlay', 'tarot-overlay-win32.exe');
    return access(binary).then(() => binary, () => undefined);
  }

  private async openEdge(url: string): Promise<boolean> {
    const locations = [process.env['ProgramFiles(x86)'], process.env.ProgramFiles, process.env.LOCALAPPDATA];
    const candidates = locations.flatMap((base) => base ? [join(base, 'Microsoft', 'Edge', 'Application', 'msedge.exe')] : []);
    for (const command of [...new Set(candidates), 'msedge.exe']) {
      if (this.stopped) return false;
      const child = this.launch(command, ['--app=' + url]);
      const opened = await new Promise<boolean>((resolve) => {
        const timer = setTimeout(() => resolve(true), 1200);
        const finish = (ok: boolean) => { clearTimeout(timer); resolve(ok); };
        child.once('error', () => finish(false));
        child.once('close', (code) => finish(code === 0));
      });
      if (opened) {
        // Edge can be a shared browser process. Leave its lifetime to the user.
        this.children.delete(child);
        child.stdout?.destroy();
        child.unref();
        return true;
      }
    }
    return false;
  }

  private async prepareNative(): Promise<string | undefined> {
    const packaged = join(ROOT, 'overlay', 'tarot-overlay-macos');
    try {
      await access(packaged, constants.X_OK);
      return packaged;
    } catch {
      return this.compileNative();
    }
  }

  private async compileNative(): Promise<string | undefined> {
    try {
      this.nativeDir = await mkdtemp(join(tmpdir(), 'daily-tarot-overlay-'));
      if (this.stopped) return undefined;
      const binary = join(this.nativeDir, 'tarot-overlay');
      const compiler = this.launch('/usr/bin/swiftc', [
        '-module-cache-path', join(this.nativeDir, 'modules'),
        join(ROOT, 'overlay/main.swift'), '-o', binary,
      ]);
      return await this.waitFor(compiler, 30_000) ? binary : undefined;
    } catch {
      return undefined;
    }
  }
}
