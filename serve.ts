// NusaStat local server: serves app/ as a plain static site so the pages can
// be opened in a browser while building. Usage:
//   node serve.ts            serves on http://localhost:8080
//   node serve.ts --port 8081
// Nothing is fetched from a network; every file comes from app/ on disk.

import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const args = process.argv.slice(2);
let port = 8080;
const flagAt = args.indexOf('--port');
if (flagAt !== -1 && args[flagAt + 1]) {
  const parsed = Number.parseInt(args[flagAt + 1], 10);
  if (Number.isInteger(parsed) && parsed > 0 && parsed < 65536) port = parsed;
}

const appDir = resolve(join(fileURLToPath(new URL('.', import.meta.url)), 'app'));

const server = createServer((req, res) => {
  const rawPath = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  if (rawPath === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }
  const relPath = normalize(rawPath === '/' ? 'index.html' : rawPath.replace(/^\/+/, ''));
  const filePath = join(appDir, relPath);
  if (!filePath.startsWith(appDir + '/') && filePath !== appDir) {
    res.writeHead(403, { 'content-type': 'text/plain' });
    res.end('forbidden');
    return;
  }
  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('not found: ' + rawPath);
    console.error(`404 ${req.method} ${rawPath}`);
    return;
  }
  res.writeHead(200, { 'content-type': MIME[extname(filePath)] ?? 'application/octet-stream' });
  createReadStream(filePath).pipe(res);
});

server.listen(port, () => {
  console.log(`NusaStat serving app/ at http://localhost:${port}/`);
});
