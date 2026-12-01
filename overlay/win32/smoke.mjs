import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:http';

const executable = process.argv[2];
const invalid = spawn(executable, ['http://example.com'], { windowsHide: true });
assert.deepEqual(await once(invalid, 'close'), [1, null]);

const server = createServer((_request, response) => {
  response.setHeader('Content-Type', 'text/html; charset=utf-8');
  response.end(`<!doctype html><script>
    window.chrome.webview.postMessage('ready');
    setTimeout(() => window.chrome.webview.postMessage('close'), 500);
  </script>`);
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const child = spawn(executable, [`http://127.0.0.1:${server.address().port}/`]);
let output = '';
child.stdout.setEncoding('utf8').on('data', (chunk) => { output += chunk; });
child.stderr.pipe(process.stderr);
const timeout = setTimeout(() => child.kill(), 30_000);
try {
  assert.deepEqual(await once(child, 'close'), [0, null]);
  assert.match(output, /^READY\r?\n$/);
} finally {
  clearTimeout(timeout);
  server.close();
}
