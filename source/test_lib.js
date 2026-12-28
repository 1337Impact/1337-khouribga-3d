// Shared browser & local static server helper for Playwright tests.
// Serves out/site (or ../site) over fast local HTTP instead of parsing ~30 MiB base64 walk2.html,
// auto-detects Playwright or system Chrome, and enables ?fast=1 non-visual boot mode when SHOTS!=1.
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.avif': 'image/avif',
  '.bin': 'application/octet-stream',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
};

function loadPlaywright() {
  try { return require('playwright'); } catch {}
  const extra = (process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean);
  for (const dir of [...extra, '/tmp/test_tools/node_modules', '/usr/local/lib/node_modules']) {
    try { return require(path.join(dir, 'playwright')); } catch {}
  }
  throw new Error('Playwright not found. Install playwright or set NODE_PATH.');
}

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  for (const bin of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    const r = cp.spawnSync('which', [bin], { encoding: 'utf8' });
    if (r.status === 0 && r.stdout.trim()) return r.stdout.trim();
  }
  return undefined;
}

function resolveSiteDir(dir) {
  if (dir && fs.existsSync(path.join(dir, 'index.html'))) return dir;
  const out = path.join(__dirname, 'out/site');
  if (fs.existsSync(path.join(out, 'index.html'))) return out;
  const prod = path.join(__dirname, '../site');
  if (fs.existsSync(path.join(prod, 'index.html'))) return prod;
  throw new Error('No built site found in source/out/site or site/. Run bash pack2.sh --page first.');
}

function startSiteServer(opts = {}) {
  const root = resolveSiteDir(opts.dir);
  const routes = opts.routes || {};
  return new Promise((ok, fail) => {
    const srv = http.createServer((req, res) => {
      const urlObj = new URL(req.url, 'http://127.0.0.1');
      let p = urlObj.pathname;
      if (routes[p]) return routes[p](req, res, urlObj);
      if (p === '/') p = '/index.html';
      else if (p === '/dormitory' || p === '/dormitory/') p = '/dormitory.html';
      else if (p === '/lang') { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end('{"lang":"en"}'); return; }
      else if (p === '/stars') { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end('{"stars":1234}'); return; }
      else if (p === '/favicon.ico') { res.writeHead(204); res.end(); return; }
      const fp = path.join(root, p);
      if (!fp.startsWith(root) || !fs.existsSync(fp)) { res.writeHead(404); res.end(); return; }
      const headers = { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' };
      if (p.startsWith('/a/')) headers['Cache-Control'] = 'public, max-age=3600, immutable';
      res.writeHead(200, headers);
      fs.createReadStream(fp).pipe(res);
    });
    srv.on('error', fail);
    srv.listen(0, '127.0.0.1', () => {
      const port = srv.address().port;
      ok({
        srv,
        port,
        root,
        url: `http://127.0.0.1:${port}`,
        close: () => new Promise(r => srv.close(r)),
      });
    });
  });
}

async function launchBrowser(extraArgs = [], opts = {}) {
  const { chromium } = loadPlaywright();
  const baseArgs = opts.gl === false ? [
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows',
  ] : [
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows',
  ];
  const args = [...new Set([...baseArgs, ...extraArgs])];
  let executablePath;
  try {
    const p = chromium.executablePath();
    if (!p || !fs.existsSync(p)) executablePath = findChrome();
  } catch {
    executablePath = findChrome();
  }
  return chromium.launch({ args, ...(executablePath ? { executablePath } : {}) });
}

// Build a test URL for the campus page. Uses ?fast=1 automatically unless SHOTS=1 or opts.fast===false.
function campusUrl(baseUrl, opts = {}) {
  if (process.env.PAGE) {
    const p = process.env.PAGE;
    return p.startsWith('http') || p.startsWith('file://') ? p : 'file://' + p;
  }
  const params = new URLSearchParams();
  const shots = process.env.SHOTS === '1';
  const fast = opts.fast ?? (shots ? false : '1');
  if (fast) params.set('fast', String(fast));
  if (opts.time) params.set('time', String(opts.time));
  if (opts.room) params.set('room', String(opts.room));
  else if (opts.offline !== false) params.set('offline', '1');
  const qs = params.toString();
  const pathname = opts.path || '/';
  const hash = opts.hash ? '#' + opts.hash.replace(/^#/, '') : '';
  return `${baseUrl}${pathname}${qs ? '?' + qs : ''}${hash}`;
}

module.exports = {
  loadPlaywright,
  findChrome,
  resolveSiteDir,
  startSiteServer,
  launchBrowser,
  campusUrl,
};
