// Development static server for app/ (Node 22, standard library only).
// Usage: node serve.ts [--port 8080]
// Serves only files inside app/, with the MIME types a browser needs and no caching.

import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = resolve(fileURLToPath(new URL('./app', import.meta.url)));

const TYPES = {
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
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function parsePort() {
  const args = process.argv.slice(2);
  const flag = args.indexOf('--port');
  if (flag === -1) return 8080;
  const candidate = Number(args[flag + 1]);
  return Number.isInteger(candidate) && candidate > 0 && candidate < 65536 ? candidate : 8080;
}

function safeFileFor(pathname) {
  const relative = pathname === '/' ? '/index.html' : pathname.endsWith('/') ? `${pathname}index.html` : pathname;
  const candidate = resolve(join(appRoot, normalize(relative)));
  if (candidate !== appRoot && !candidate.startsWith(appRoot + sep)) return null;
  return candidate;
}

// Directory requests without a trailing slash still resolve to their index.html.
function resolveFile(pathname) {
  const direct = safeFileFor(pathname);
  if (direct) {
    try {
      if (statSync(direct).isFile()) return direct;
    } catch {
      /* fall through to the directory index */
    }
  }
  if (!pathname.endsWith('/')) {
    const withIndex = safeFileFor(`${pathname}/`);
    if (withIndex) {
      try {
        if (statSync(withIndex).isFile()) return withIndex;
      } catch {
        return null;
      }
    }
  }
  return null;
}

createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  } catch {
    res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' }).end('Permintaan tidak valid');
    return;
  }

  const file = resolveFile(pathname);
  if (!file) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Tidak ditemukan');
    return;
  }

  let info;
  try {
    info = statSync(file);
    if (!info.isFile()) throw new Error('not a file');
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Tidak ditemukan');
    return;
  }

  res.writeHead(200, {
    'content-type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'content-length': info.size,
    'cache-control': 'no-store',
  });
  createReadStream(file).pipe(res);
}).listen(parsePort(), '127.0.0.1', function onReady() {
  console.log(`NusaStat tersaji di http://localhost:${this.address().port}`);
});
