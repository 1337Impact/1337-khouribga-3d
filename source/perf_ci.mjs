#!/usr/bin/env node
// CI performance benchmark & regression gate for 1337 Khouribga 3D.
//
// Measure mode:
//   node source/perf_ci.mjs <siteDir> <sourceDir> <outJson>
//
// Compare mode (writes Markdown report to stdout or --out <file>, exits 1 on hard regressions):
//   node source/perf_ci.mjs --compare <baseJson> <prJson> [--out <mdFile>]
//
// Runs deterministically on CPU-only GitHub Actions runners (SwiftShader) as well as local GPUs (set GPU=1).

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import cp from 'node:child_process';
import { performance } from 'node:perf_hooks';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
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

const VIEWS = [
  ['start',    [21.5, -59, 0.0,   0,  -2]],
  ['pools',    [17.0, -28, 0.0, -20, -10]],
  ['hall',     [18.0,   7, 0.0, -45,  -4]],
  ['cluster1', [12.0,   9, 5.3, 100, -10]],
  ['parking',  [21.0, 8.6,-3.5,   0,  -5]],
  ['dorms',    [164, -321, 0.0,  40,  -5]],
  ['above_hall',    [21.0, -5.0, 55,  0, -55]],   // from above: the main building and the campus around it
  ['above_parking', [21.0,  8.6, 75,  0, -75]],   // straight down over the building and the parking under it
];

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  for (const bin of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    const r = cp.spawnSync('which', [bin], { encoding: 'utf8' });
    if (r.status === 0 && r.stdout.trim()) return r.stdout.trim();
  }
  throw new Error('No Chrome/Chromium binary found (set CHROME env var)');
}

function measureAssets(siteDir) {
  const indexPath = path.join(siteDir, 'index.html');
  const html = fs.readFileSync(indexPath);
  const htmlStr = html.toString('utf8');

  const appRel = htmlStr.match(/a\/app\.[^"' )]+\.js/)?.[0];
  const coreRel = htmlStr.match(/a\/core\.[^"' )]+\.bin/)?.[0];
  const fontRel = htmlStr.match(/a\/font\.[^"' )]+\.woff2/)?.[0];
  if (!appRel || !coreRel || !fontRel) {
    throw new Error(`Could not parse preload assets from ${indexPath}`);
  }

  const appBuf = fs.readFileSync(path.join(siteDir, appRel));
  const coreBuf = fs.readFileSync(path.join(siteDir, coreRel));
  const fontBuf = fs.readFileSync(path.join(siteDir, fontRel));
  const gz = b => zlib.gzipSync(b, { level: 6 }).length;

  const firstWalkBytes = gz(html) + gz(appBuf) + coreBuf.length + fontBuf.length;

  let totalBytes = 0, largestBytes = 0, largestName = '', fileCount = 0;
  const walk = dir => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const fp = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(fp);
      else {
        const sz = fs.statSync(fp).size;
        totalBytes += sz;
        fileCount++;
        if (sz > largestBytes) {
          largestBytes = sz;
          largestName = path.relative(siteDir, fp);
        }
      }
    }
  };
  walk(siteDir);

  const MiB = 2 ** 20;
  return {
    firstWalkBytes,
    firstWalkMiB: +(firstWalkBytes / MiB).toFixed(3),
    largestFileBytes: largestBytes,
    largestFileMiB: +(largestBytes / MiB).toFixed(3),
    largestFileName: largestName,
    totalSiteBytes: totalBytes,
    totalSiteMiB: +(totalBytes / MiB).toFixed(2),
    fileCount,
    coreRel,
  };
}

async function measureSolidBuild(siteDir, sourceDir, coreRel) {
  const solidPath = path.resolve(sourceDir, 'solid.js');
  if (!fs.existsSync(solidPath)) return { solidBuildMs: null, colliderTris: null };

  const { MeshoptDecoder } = await import('three/examples/jsm/libs/meshopt_decoder.module.js');
  const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
  await MeshoptDecoder.ready;

  // Copy solid.js beside perf_ci.mjs temporarily so ESM resolves `three` from pr/source/node_modules
  const tmpSolid = path.join(HERE, `.perf_ci_solid_${process.pid}_${Date.now()}.mjs`);
  fs.copyFileSync(solidPath, tmpSolid);
  try {
    const { Solid } = await import(pathToFileURL(tmpSolid).href);
    const raw = zlib.gunzipSync(fs.readFileSync(path.join(siteDir, coreRel)));
    const hl = raw.readUInt32LE(0);
    const head = JSON.parse(raw.subarray(4, 4 + hl).toString('utf8'));
    const [off, len] = head.shell;
    const glbBytes = raw.subarray(4 + hl + off, 4 + hl + off + len);

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const glb = await loader.parseAsync(
      glbBytes.buffer.slice(glbBytes.byteOffset, glbBytes.byteOffset + glbBytes.byteLength),
      '',
    );
    let colObj = null;
    glb.scene.traverse(o => { if (o.name === 'COLLIDER') colObj = o; });
    if (!colObj) return { solidBuildMs: null, colliderTris: null };

    const times = [];
    let tris = 0;
    for (let i = 0; i < 3; i++) {
      const s = new Solid();
      const t0 = performance.now();
      s.fromGraphNode(colObj);
      times.push(performance.now() - t0);
      tris = s.triangles?.length ?? s.n ?? (s.t ? s.t.length / 9 : 0);
    }
    times.sort((a, b) => a - b);
    return { solidBuildMs: +times[1].toFixed(2), colliderTris: Math.round(tris) };
  } finally {
    try { fs.unlinkSync(tmpSolid); } catch {}
  }
}

function startServer(root) {
  return new Promise(ok => {
    const srv = http.createServer((req, res) => {
      let u = req.url.split('?')[0];
      if (u === '/') u = '/index.html';
      if (u === '/dormitory') u = '/dormitory.html';
      const fp = path.join(root, u);
      if (!fs.existsSync(fp)) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => ok({ srv, port: srv.address().port }));
  });
}

async function measureWebGL(siteDir) {
  const { srv, port } = await startServer(siteDir);
  const chromeBin = findChrome();
  const useGpu = process.env.GPU === '1';
  const glFlags = useGpu
    ? ['--use-gl=angle', '--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist']
    : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
  // Smaller viewport on CPU SwiftShader keeps CI under ~1-2 min while preserving exact WebGL counter determinism
  const winSize = useGpu ? '1280,720' : '640,360';

  const chrome = cp.spawn(chromeBin, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu-sandbox',
    '--disable-dev-shm-usage',
    '--remote-debugging-port=0',
    `--window-size=${winSize}`,
    ...glFlags,
    'about:blank',
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  let stderrBuf = '';
  let dbgPort = 0;
  try {
    await new Promise((ok, fail) => {
      chrome.stderr.on('data', d => {
        stderrBuf += d.toString();
        const m = /DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//.exec(stderrBuf);
        if (m) { dbgPort = +m[1]; ok(); }
      });
      chrome.on('exit', c => fail(new Error(`Chrome exited early (${c}): ${stderrBuf.slice(-400)}`)));
      setTimeout(() => fail(new Error(`Chrome startup timeout: ${stderrBuf.slice(-400)}`)), 20000);
    });

    const targets = await (await fetch(`http://127.0.0.1:${dbgPort}/json/list`)).json();
    const page = targets.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise(ok => ws.addEventListener('open', ok));

    let seq = 0;
    const pending = new Map();
    const errors = [];
    ws.addEventListener('message', ev => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const [ok, fail] = pending.get(m.id);
        pending.delete(m.id);
        m.error ? fail(new Error(m.error.message)) : ok(m.result);
      }
      if (m.method === 'Runtime.exceptionThrown') {
        const d = m.params.exceptionDetails;
        errors.push(`exception: ${d?.exception?.description || d?.text || 'unknown'}`);
      }
      if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
        const msg = m.params.args.map(a => a.value ?? a.description ?? '').join(' ');
        // Ignore network errors for optional multiplayer WebSocket / analytics in offline CI
        if (!/WebSocket|posthog|\/stars|ERR_CONNECTION|Failed to load resource/i.test(msg)) {
          errors.push(`console.error: ${msg}`);
        }
      }
    });
    const send = (method, params = {}) => new Promise((ok, fail) => {
      const id = ++seq;
      pending.set(id, [ok, fail]);
      ws.send(JSON.stringify({ id, method, params }));
    });
    const evalJs = async expr => {
      const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) {
        throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      }
      return r.result?.value;
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/?time=12:00` });

    // Wait for page ready (#go enabled), then enter walk mode and wait for furniture + reflections (U.on > 0.5)
    await evalJs(`new Promise((ok, fail) => {
      const t0 = performance.now();
      const f = () => {
        if (window.T && !document.querySelector('#go')?.disabled) return ok(true);
        if (performance.now() - t0 > 60000) return fail(new Error('ready timeout'));
        setTimeout(f, 150);
      };
      f();
    })`);

    await evalJs(`(async () => {
      window.T.go();
      window.T.Q.refl = true;
      window.T.pause = true;
      window.T.put([17, -28, 0]);
      await new Promise((ok, fail) => {
        const t0 = performance.now();
        const f = () => {
          window.T.Q.refl = true;
          window.T.view(17, -28, 1.6, -20, -10);
          if (window.T.U.on.value > 0.5) return ok(true);
          if (performance.now() - t0 > 90000) return fail(new Error('reflections/furniture timeout (U.on=' + window.T.U.on.value + ')'));
          setTimeout(f, 500);
        };
        f();
      });
    })()`);

    const viewsJson = JSON.stringify(VIEWS);
    const webgl = await evalJs(`(() => {
      const gl = window.T.R.getContext();
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const renderer = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);

      const origSub = gl.bufferSubData.bind(gl);
      let subCalls = 0, subBytes = 0;
      gl.bufferSubData = function(...args) {
        subCalls++;
        if (args[2] && args[2].byteLength) subBytes += args[2].byteLength;
        return origSub(...args);
      };

      const views = {};
      const FRAMES = 2;
      for (const [name, [x, y, fz, yaw, pitch]] of ${viewsJson}) {
        window.T.Q.refl = true;
        window.T.put([x, y, fz]);
        window.T.view(x, y, fz + 1.6, yaw, pitch);
        // 1 extra warmup frame so zone capture & LOD settle
        window.T.render();

        // Measure 2 stationary synchronous frames (zero rAF interleaving)
        subCalls = 0; subBytes = 0;
        const t0 = performance.now();
        for (let i = 0; i < FRAMES; i++) window.T.render();
        const frameMs = (performance.now() - t0) / FRAMES;

        views[name] = {
          bufSubCalls: +(subCalls / FRAMES).toFixed(1),
          bufSubKB: +(subBytes / FRAMES / 1024).toFixed(1),
          draws: window.T.R.info.render.calls,
          tris: window.T.R.info.render.triangles,
          reflOn: window.T.U.on.value,
          frameMs: +frameMs.toFixed(1),
        };
      }

      return {
        renderer,
        views,
        memory: {
          textures: window.T.R.info.memory.textures,
          geometries: window.T.R.info.memory.geometries,
        },
      };
    })()`);

    // Smoke-check /dormitory boot (no errors)
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/dormitory?time=12:00` });
    const dormReady = await evalJs(`new Promise((ok, fail) => {
      const t0 = performance.now();
      const f = () => {
        if (window.T && !document.querySelector('#go')?.disabled) {
          window.T.go();
          window.T.render();
          return ok(true);
        }
        if (performance.now() - t0 > 45000) return fail(new Error('/dormitory ready timeout'));
        setTimeout(f, 150);
      };
      f();
    })`);

    ws.close();
    return { ...webgl, dormReady, errors };
  } finally {
    chrome.kill();
    srv.close();
  }
}

function fmtDelta(a, b, unit = '', lowerIsBetter = true) {
  if (a == null || b == null) return '-';
  const d = b - a;
  const sign = d > 0 ? '+' : '';
  const pct = a !== 0 ? ` (${sign}${((d / a) * 100).toFixed(1)}%)` : '';
  const val = `${sign}${Number.isInteger(d) ? d : d.toFixed(2)}${unit}`;
  if (Math.abs(d) < 1e-6) return '0';
  const good = lowerIsBetter ? d < 0 : d > 0;
  return `${good ? '🟢' : '🟠'} ${val}${pct}`;
}

function compareReports(baseFile, prFile) {
  const base = JSON.parse(fs.readFileSync(baseFile, 'utf8'));
  const pr = JSON.parse(fs.readFileSync(prFile, 'utf8'));
  const failures = [];

  // Hard deterministic gates
  if (pr.webgl.errors.length > 0) {
    failures.push(`Browser console/runtime errors detected (${pr.webgl.errors.length}): ${pr.webgl.errors[0]}`);
  }
  if (!pr.webgl.dormReady) {
    failures.push('`/dormitory` failed to boot cleanly');
  }
  if (pr.assets.largestFileMiB > 24.0) {
    failures.push(`Largest file \`${pr.assets.largestFileName}\` is ${pr.assets.largestFileMiB} MiB (budget <= 24.0 MiB for Cloudflare 25 MiB cap)`);
  }
  const firstBudget = Math.max(1.85, +(base.assets.firstWalkMiB + 0.15).toFixed(3));
  if (pr.assets.firstWalkMiB > firstBudget) {
    failures.push(`First-walk download grew to ${pr.assets.firstWalkMiB} MiB (budget <= ${firstBudget} MiB, base ${base.assets.firstWalkMiB} MiB)`);
  }

  for (const [name, pv] of Object.entries(pr.webgl.views)) {
    const bv = base.webgl.views[name];
    if (!bv) continue;
    const subBudget = Math.max(2, bv.bufSubCalls);
    if (pv.bufSubCalls > subBudget) {
      failures.push(`\`${name}\` stationary \`gl.bufferSubData\` regressed to ${pv.bufSubCalls} calls/frame (${pv.bufSubKB} KB) vs budget <= ${subBudget}`);
    }
    const drawBudget = Math.max(Math.round(bv.draws * 1.2 + 20), bv.draws + 50);
    if (pv.draws > drawBudget) {
      failures.push(`\`${name}\` draw calls jumped to ${pv.draws} (base ${bv.draws}, budget <= ${drawBudget})`);
    }
    const triBudget = Math.max(Math.round(bv.tris * 1.25 + 25000), bv.tris + 50000);
    if (pv.tris > triBudget) {
      failures.push(`\`${name}\` triangles jumped to ${pv.tris.toLocaleString()} (base ${bv.tris.toLocaleString()}, budget <= ${triBudget.toLocaleString()})`);
    }
  }

  const lines = [
    '<!-- perf-ci-report -->',
    `## ${failures.length ? '❌' : '✅'} Performance Check`,
    '',
    `> Runner WebGL: \`${pr.webgl.renderer}\` · Deterministic counters & asset budgets (base vs PR)`,
    '',
    '### Asset & Startup Budgets',
    '| Metric | Base | PR | Delta | Status |',
    '|---|---:|---:|---:|:---:|',
    `| First-walk download | ${base.assets.firstWalkMiB} MiB | ${pr.assets.firstWalkMiB} MiB | ${fmtDelta(base.assets.firstWalkMiB, pr.assets.firstWalkMiB, ' MiB')} | ${pr.assets.firstWalkMiB <= firstBudget ? '✅' : '❌'} |`,
    `| Largest file (\`${pr.assets.largestFileName}\`) | ${base.assets.largestFileMiB} MiB | ${pr.assets.largestFileMiB} MiB | ${fmtDelta(base.assets.largestFileMiB, pr.assets.largestFileMiB, ' MiB')} | ${pr.assets.largestFileMiB <= 24.0 ? '✅' : '❌'} |`,
    `| Total \`site/\` size (${pr.assets.fileCount} files) | ${base.assets.totalSiteMiB} MiB | ${pr.assets.totalSiteMiB} MiB | ${fmtDelta(base.assets.totalSiteMiB, pr.assets.totalSiteMiB, ' MiB')} | ℹ️ |`,
    `| \`Solid.build()\` (${pr.solid.colliderTris ?? '-'} tris) | ${base.solid.solidBuildMs ?? '-'} ms | ${pr.solid.solidBuildMs ?? '-'} ms | ${fmtDelta(base.solid.solidBuildMs, pr.solid.solidBuildMs, ' ms')} | ℹ️ |`,
    `| GPU resources (textures / geometries) | ${base.webgl.memory.textures} / ${base.webgl.memory.geometries} | ${pr.webgl.memory.textures} / ${pr.webgl.memory.geometries} | ${fmtDelta(base.webgl.memory.textures, pr.webgl.memory.textures)} tex | ℹ️ |`,
    `| Runtime errors (\`/\` & \`/dormitory\`) | ${base.webgl.errors.length} | ${pr.webgl.errors.length} | - | ${pr.webgl.errors.length === 0 ? '✅' : '❌'} |`,
    '',
    '### Stationary WebGL Counters (per view)',
    '| View | `bufferSubData` calls (KB/f) | Draw calls | Triangles | Frame ms |',
    '|---|---:|---:|---:|---:|',
  ];

  for (const [name, pv] of Object.entries(pr.webgl.views)) {
    const bv = base.webgl.views[name] || pv;
    const subCol = `${bv.bufSubCalls} (${bv.bufSubKB} KB) → **${pv.bufSubCalls} (${pv.bufSubKB} KB)**`;
    const drawCol = `${bv.draws} → **${pv.draws}** (${fmtDelta(bv.draws, pv.draws)})`;
    const triCol = `${(bv.tris / 1e3).toFixed(0)}k → **${(pv.tris / 1e3).toFixed(0)}k** (${fmtDelta(bv.tris, pv.tris)})`;
    const frameCol = `${bv.frameMs == null ? '-' : bv.frameMs + ' ms'} → **${pv.frameMs} ms** (${fmtDelta(bv.frameMs, pv.frameMs, ' ms')})`;
    lines.push(`| \`${name}\` | ${subCol} | ${drawCol} | ${triCol} | ${frameCol} |`);
  }

  if (failures.length) {
    lines.push('', '### Failed Checks');
    for (const f of failures) lines.push(`- ❌ ${f}`);
  } else {
    lines.push('', 'All hard performance budgets passed.');
  }

  return { markdown: lines.join('\n') + '\n', failures };
}

// ---------------------------------------------------------------- CLI
const args = process.argv.slice(2);
if (args[0] === '--compare') {
  const [, baseFile, prFile] = args;
  const outIdx = args.indexOf('--out');
  const outFile = outIdx >= 0 ? args[outIdx + 1] : null;
  const { markdown, failures } = compareReports(baseFile, prFile);
  if (outFile) fs.writeFileSync(outFile, markdown);
  else process.stdout.write(markdown);
  if (failures.length) process.exit(1);
} else if (args.length >= 3) {
  const [siteDir, sourceDir, outJson] = args;
  const t0 = performance.now();
  const assets = measureAssets(siteDir);
  const solid = await measureSolidBuild(siteDir, sourceDir, assets.coreRel);
  const webgl = await measureWebGL(siteDir);
  const report = {
    elapsedS: +((performance.now() - t0) / 1000).toFixed(1),
    assets,
    solid,
    webgl,
  };
  fs.writeFileSync(outJson, JSON.stringify(report, null, 2));
  console.error(`perf_ci measured ${siteDir} in ${report.elapsedS}s (firstWalk=${assets.firstWalkMiB} MiB, solid=${solid.solidBuildMs} ms, errors=${webgl.errors.length})`);
} else {
  console.error('Usage:\n  node source/perf_ci.mjs <siteDir> <sourceDir> <outJson>\n  node source/perf_ci.mjs --compare <baseJson> <prJson> [--out <mdFile>]');
  process.exit(2);
}
