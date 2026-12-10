import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as mepsCreate from './api/meps-create.mjs';
import * as mepsReturn from './api/meps-return.mjs';
import * as mepsVerify from './api/meps-verify.mjs';
import * as mepsCallback from './api/meps-callback.mjs';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const API_ROUTES = {
  '/api/meps-create': mepsCreate,
  '/api/meps-return': mepsReturn,
  '/api/meps-verify': mepsVerify,
  '/api/meps-callback': mepsCallback
};

const BLOCKED_PREFIXES = ['/api/', '/lib/', '/tests/', '/.git/', '/.github/'];

function loadLocalEnv() {
  const envPath = path.join(ROOT_DIR, '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

async function readRequestBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

async function handleApi(req, res, pathname, mod) {
  const method = (req.method || 'GET').toUpperCase();
  const fn = mod[method];
  if (typeof fn !== 'function') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const host = req.headers.host || `localhost:${PORT}`;
  const fullUrl = `http://${host}${req.url || pathname}`;
  const hasBody = method !== 'GET' && method !== 'HEAD';
  const rawBody = hasBody ? await readRequestBody(req) : undefined;

  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (Array.isArray(v)) {
      v.forEach(item => headers.append(k, item));
    } else if (v !== undefined) {
      headers.set(k, v);
    }
  }

  const webReq = new Request(fullUrl, {
    method,
    headers,
    body: hasBody ? rawBody : undefined
  });

  const webRes = await fn(webReq);
  const outHeaders = {};
  webRes.headers.forEach((val, key) => {
    outHeaders[key] = val;
  });

  const buf = Buffer.from(await webRes.arrayBuffer());
  res.writeHead(webRes.status, outHeaders);
  res.end(buf);
}

function serveStatic(res, pathname) {
  const rel = pathname === '/' ? '/index.html' : pathname;
  if (rel.startsWith('/.env') || BLOCKED_PREFIXES.some(p => rel.startsWith(p))) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const safePath = path.resolve(ROOT_DIR, '.' + rel);
  if (!safePath.startsWith(ROOT_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(safePath) || fs.statSync(safePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(safePath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl = (ext === '.html' || ext === '.css' || ext === '.js' || ext === '.mjs')
    ? 'no-store'
    : 'public, max-age=3600';
  res.writeHead(200, {
    'Content-Type': mime,
    'Cache-Control': cacheControl
  });
  fs.createReadStream(safePath).pipe(res);
}

loadLocalEnv();

const server = http.createServer(async (req, res) => {
  try {
    const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
    const pathname = decodeURIComponent(parsedUrl.pathname);

    if (pathname in API_ROUTES) {
      await handleApi(req, res, pathname, API_ROUTES[pathname]);
      return;
    }

    serveStatic(res, pathname);
  } catch (err) {
    console.error('Dev server error:', err);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('Internal Server Error');
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Shi Healthy local server running at http://localhost:${PORT}`);
});
