// node test_planner.mjs — the build planner (test.mjs) and the model stamp (build_stamp.mjs) with a populated build cache.
// Regression for the Phase-4 audit: a change to source/lib/lib.blend (the Blender library export.py instances) or to
// another generator input must select a full `bash pack2.sh` build, never `pack2.sh --page`; a stale, missing or
// incomplete model stamp must force a full build; `pack2.sh --page` must refuse to reuse an outdated cached model;
// the stamp is only written when every required model output exists; added / deleted / renamed generator inputs are
// tracked by the input discovery.
import {execFileSync, spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, writeFileSync, readFileSync, unlinkSync, rmSync, mkdtempSync, statSync, renameSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {REQUIRED_OUTPUTS, modelInputList, modelFingerprint} from './build_stamp.mjs';
let bad = 0; const say = (ok, s) => { if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + s); };
const SRC = path.dirname(fileURLToPath(import.meta.url)), NODE = process.execPath;
const BASH = process.env.BASH || (existsSync('C:/Program Files/Git/bin/bash.exe') ? 'C:/Program Files/Git/bin/bash.exe' : 'bash');
// a populated build cache: out/ is git-ignored, so in a fresh tree create placeholder model files + a matching stamp
// (in a temp file through MODEL_STAMP, the real out/.model_stamp is never touched)
const made = [], tmp = mkdtempSync(path.join(tmpdir(), 'planner-'));
for (const f of REQUIRED_OUTPUTS) { const p = path.join(SRC, 'out', f); if (!existsSync(p)) { mkdirSync(path.dirname(p), {recursive: true}); writeFileSync(p, f.endsWith('.json') ? '{}' : 'cache placeholder'); made.push(p); } }
const stamp = path.join(tmp, 'stamp.json'), env = {...process.env, MODEL_STAMP: stamp};
const cleanup = () => { for (const p of made) try { unlinkSync(p); } catch {} try { rmSync(tmp, {recursive: true, force: true}); } catch {} };
process.on('exit', cleanup);
const stampWrite = execFileSync(NODE, ['build_stamp.mjs', 'write'], {cwd: SRC, env, encoding: 'utf8'});
say(/model stamp written/.test(stampWrite), 'build_stamp.mjs write creates the stamp with a populated cache (' + stampWrite.trim().split('\n').pop() + ')');
const dry = (...files) => execFileSync(NODE, ['test.mjs', '--dry-run', '--changed=' + files.join(',')], {cwd: SRC, env, encoding: 'utf8'});
const buildLine = out => (out.match(/^  build:\s+(.*)$/m) || [])[1] || '';
const full = out => /pack2\.sh/.test(buildLine(out)) && !/--page/.test(buildLine(out));
const page = out => /--page/.test(buildLine(out));
// 1. populated cache + a normal JS change -> page build (the fast path still works)
{ const o = dry('source/app2.js'); say(page(o), 'populated cache + source/app2.js -> page build (' + buildLine(o).trim() + ')'); }
// 2. the audit finding: source/lib/lib.blend is a generator input (export.py instances its meshes) -> full build
{ const o = dry('source/lib/lib.blend'); say(full(o), 'source/lib/lib.blend changed -> FULL build (' + buildLine(o).trim() + ')');
  say(/walk:0/.test(o) && /drive:routes/.test(o) && /mac:pc/.test(o), 'lib.blend also selects the geometry, vehicle and iMac tests'); }
// 3. other generator inputs -> full build
for (const f of ['source/ground.mjs', 'source/items.json', 'source/lib/artofbreak.jpg', 'source/tex/o_turf.png', 'source/light/light_0.png', 'source/furn.py', 'source/site_plan/geo.py']) {
  const o = dry(f); say(full(o), f + ' changed -> full build');
}
// 4. source/lib/rides.bin is packed by page.py (not read by the Blender generators) -> page build is enough
{ const o = dry('source/lib/rides.bin'); say(page(o), 'source/lib/rides.bin changed -> page build (' + buildLine(o).trim() + ')'); }
// 5. stale or missing stamp forces a full build even for a JS-only change
{ const good = readFileSync(stamp, 'utf8');
  writeFileSync(stamp, JSON.stringify({fingerprint: 'deadbeef'.repeat(8)}));
  const o = dry('source/app2.js'); say(full(o) && /stale/.test(o), 'stale model stamp + source/app2.js -> full build (' + ((o.match(/^  model:\s+(.*)$/m) || [])[1] || '').slice(0, 70) + ')');
  unlinkSync(stamp);
  const o2 = dry('source/app2.js'); say(full(o2) && /no model stamp/.test(o2), 'missing model stamp -> full build');
  const clr = spawnSync(NODE, ['build_stamp.mjs', 'clear'], {cwd: SRC, env, encoding: 'utf8'});
  say(clr.status === 0 && !existsSync(stamp), 'build_stamp.mjs clear removes the stamp');
  writeFileSync(stamp, good); }
// 6. the stamp CLI and the pack2.sh --page guard
{ const chk = () => spawnSync(NODE, ['build_stamp.mjs', 'check'], {cwd: SRC, env, encoding: 'utf8'});
  say(chk().status === 0, 'build_stamp.mjs check passes with a fresh stamp');
  const good = readFileSync(stamp, 'utf8'); writeFileSync(stamp, JSON.stringify({fingerprint: 'stale'.repeat(8)}));
  const c = chk(); say(c.status !== 0 && /STALE MODEL/.test((c.stderr || '') + (c.stdout || '')), 'build_stamp.mjs check fails with a stale stamp');
  const outFile = path.join(SRC, 'out', 'app2.min.js'), before = existsSync(outFile) ? statSync(outFile).mtimeMs : 0;
  const r = spawnSync(BASH, ['pack2.sh', '--page'], {cwd: SRC, env, encoding: 'utf8', timeout: 120000});
  const msg = ((r.stdout || '') + (r.stderr || '')).trim();
  say(r.status !== 0 && /STALE MODEL|out of date/.test(msg), 'pack2.sh --page refuses a stale cached model (exit ' + r.status + ')');
  const after = existsSync(outFile) ? statSync(outFile).mtimeMs : 0;
  say(before === after, 'pack2.sh --page rebuilt nothing with the stale stamp');
  writeFileSync(stamp, good); }
// 7. output completeness: write refuses to stamp when a required model output is missing, check reports it incomplete,
//    and every generated picture referenced by pics.json / halves.json must exist and be non-empty (Phase 4 review fix)
{ const out2 = path.join(tmp, 'out2'), stamp2 = path.join(tmp, 'stamp2.json'), env2 = {...process.env, MODEL_STAMP: stamp2, MODEL_OUT: out2};
  mkdirSync(path.join(out2, 'pics'), {recursive: true});
  for (const f of REQUIRED_OUTPUTS.slice(1)) writeFileSync(path.join(out2, f), f.endsWith('.json') ? '{}' : 'output placeholder');
  let w = spawnSync(NODE, ['build_stamp.mjs', 'write'], {cwd: SRC, env: env2, encoding: 'utf8'});
  say(w.status !== 0 && /missing model outputs/.test((w.stderr || '') + (w.stdout || '')) && !existsSync(stamp2), 'build_stamp.mjs write refuses to stamp incomplete outputs (missing ' + REQUIRED_OUTPUTS[0] + ')');
  writeFileSync(path.join(out2, REQUIRED_OUTPUTS[0]), 'output placeholder');
  // generated pictures referenced by the two manifests: one full picture (pics.json) and one half picture (halves.json)
  const picFull = path.join(out2, 'pics', 't_alpha.aaaa1111.avif'), picHalf = path.join(out2, 'pics', 't_alpha.aaaa1111.half.avif');
  writeFileSync(picFull, 'full picture'); writeFileSync(picHalf, 'half picture');
  writeFileSync(path.join(out2, 'pics.json'), JSON.stringify({t_alpha: {full: 'out/pics/t_alpha.aaaa1111.avif', mean: [0.5, 0.5, 0.5]}}));
  writeFileSync(path.join(out2, 'halves.json'), JSON.stringify({'t_alpha:pic': 'out/pics/t_alpha.aaaa1111.half.avif'}));
  w = spawnSync(NODE, ['build_stamp.mjs', 'write'], {cwd: SRC, env: env2, encoding: 'utf8'});
  say(w.status === 0 && existsSync(stamp2), 'write succeeds once every required output and referenced picture exists');
  let c = spawnSync(NODE, ['build_stamp.mjs', 'check'], {cwd: SRC, env: env2, encoding: 'utf8'});
  say(c.status === 0, 'check passes with complete outputs and pictures');
  const dry2 = (...files) => execFileSync(NODE, ['test.mjs', '--dry-run', '--changed=' + files.join(',')], {cwd: SRC, env: env2, encoding: 'utf8'});
  // a) deleted required manifest output
  const order2 = path.join(out2, 'order.json'), orderTxt = readFileSync(order2, 'utf8'); unlinkSync(order2);
  c = spawnSync(NODE, ['build_stamp.mjs', 'check'], {cwd: SRC, env: env2, encoding: 'utf8'});
  say(c.status !== 0 && /incomplete/.test((c.stderr || '') + (c.stdout || '')) && /order\.json/.test((c.stderr || '') + (c.stdout || '')), 'deleting a generated output (order.json) makes the cache incomplete');
  let r = spawnSync(BASH, ['pack2.sh', '--page'], {cwd: SRC, env: env2, encoding: 'utf8', timeout: 120000});
  say(r.status !== 0 && /STALE MODEL/.test((r.stdout || '') + (r.stderr || '')), 'pack2.sh --page refuses an incomplete cached model (exit ' + r.status + ')');
  let o = dry2('source/app2.js'); say(full(o) && /incomplete/.test(o), 'test.mjs picks a full build when a required output is missing');
  writeFileSync(order2, orderTxt);
  // b) missing generated picture (half picture referenced by halves.json deleted)
  unlinkSync(picHalf);
  c = spawnSync(NODE, ['build_stamp.mjs', 'check'], {cwd: SRC, env: env2, encoding: 'utf8'});
  const cTxt = (c.stderr || '') + (c.stdout || '');
  say(c.status !== 0 && /incomplete/.test(cTxt) && /generated picture/.test(cTxt) && /t_alpha\.aaaa1111\.half\.avif/.test(cTxt), 'missing generated picture (halves.json): check rejects the cache', cTxt.trim().slice(0, 120));
  w = spawnSync(NODE, ['build_stamp.mjs', 'write'], {cwd: SRC, env: env2, encoding: 'utf8'});
  say(w.status !== 0 && /generated picture/.test((w.stderr || '') + (w.stdout || '')), 'missing generated picture: write refuses to stamp');
  r = spawnSync(BASH, ['pack2.sh', '--page'], {cwd: SRC, env: env2, encoding: 'utf8', timeout: 120000});
  say(r.status !== 0 && /STALE MODEL/.test((r.stdout || '') + (r.stderr || '')), 'missing generated picture: pack2.sh --page refuses before the page build (exit ' + r.status + ')');
  o = dry2('source/app2.js'); say(full(o) && /incomplete/.test(o), 'missing generated picture: test.mjs picks a full build');
  writeFileSync(picHalf, 'half picture');
  // c) empty generated picture (full picture referenced by pics.json truncated to 0 bytes)
  writeFileSync(picFull, '');
  c = spawnSync(NODE, ['build_stamp.mjs', 'check'], {cwd: SRC, env: env2, encoding: 'utf8'});
  const eTxt = (c.stderr || '') + (c.stdout || '');
  say(c.status !== 0 && /incomplete/.test(eTxt) && /t_alpha\.aaaa1111\.avif \(empty\)/.test(eTxt), 'empty generated picture (pics.json): check rejects the cache', eTxt.trim().slice(0, 120));
  w = spawnSync(NODE, ['build_stamp.mjs', 'write'], {cwd: SRC, env: env2, encoding: 'utf8'});
  say(w.status !== 0 && /empty/.test((w.stderr || '') + (w.stdout || '')), 'empty generated picture: write refuses to stamp');
  r = spawnSync(BASH, ['pack2.sh', '--page'], {cwd: SRC, env: env2, encoding: 'utf8', timeout: 120000});
  say(r.status !== 0 && /STALE MODEL/.test((r.stdout || '') + (r.stderr || '')), 'empty generated picture: pack2.sh --page refuses before the page build (exit ' + r.status + ')');
  o = dry2('source/app2.js'); say(full(o) && /incomplete/.test(o), 'empty generated picture: test.mjs picks a full build');
  writeFileSync(picFull, 'full picture');
  c = spawnSync(NODE, ['build_stamp.mjs', 'check'], {cwd: SRC, env: env2, encoding: 'utf8'});
  say(c.status === 0, 'restored pictures: cache valid again'); }
// 8. input discovery: added, deleted and renamed generator inputs change the fingerprint (temp source tree)
{ const root = path.join(tmp, 'src'); mkdirSync(path.join(root, 'tex'), {recursive: true}); mkdirSync(path.join(root, 'site_plan'), {recursive: true}); mkdirSync(path.join(root, 'light'), {recursive: true});
  const w = (rel, s) => writeFileSync(path.join(root, rel), s);
  w('mk.py', "t=open('helper.py').read()\nd=open('data.json').read()\nopen('furn.py').read()\nopen('out/full.glb','wb')\n");
  w('helper.py', 'X=1\n'); w('data.json', '{"a":1}'); w('furn.py', '# furniture\n'); w('tex/a.png', 'tex-a'); w('site_plan/geo.py', 'G=1\n'); w('light/l.txt', 'light');
  const f0 = modelFingerprint(root), l0 = modelInputList(root);
  say(l0.includes('mk.py') && l0.includes('helper.py') && l0.includes('data.json') && l0.includes('tex/a.png') && l0.includes('site_plan/geo.py') && l0.includes('light/l.txt') && !l0.some(f => f.startsWith('out/')), 'discovery lists the generator, referenced files, and tex/light/site_plan inputs (' + l0.length + ' files, out/ excluded)');
  w('tex/b.png', 'tex-b'); const fAdd = modelFingerprint(root); say(fAdd !== f0, 'added generator input (tex/b.png) changes the fingerprint'); unlinkSync(path.join(root, 'tex/b.png'));
  w('helper2.py', 'Y=2\n'); w('mk.py', "t=open('helper.py').read()\nopen('helper2.py').read()\nd=open('data.json').read()\nopen('furn.py').read()\n");
  say(modelInputList(root).includes('helper2.py') && modelFingerprint(root) !== f0, 'new helper referenced by mk.py is discovered and changes the fingerprint');
  w('tex/a.png', 'tex-a2'); const fMod = modelFingerprint(root); say(fMod !== f0, 'modified texture changes the fingerprint'); w('tex/a.png', 'tex-a');
  renameSync(path.join(root, 'helper.py'), path.join(root, 'helper_renamed.py')); w('mk.py', "t=open('helper_renamed.py').read()\nopen('helper2.py').read()\nd=open('data.json').read()\nopen('furn.py').read()\n");
  const lr = modelInputList(root); say(lr.includes('helper_renamed.py') && !lr.includes('helper.py') && modelFingerprint(root) !== f0, 'renamed generator input (helper.py -> helper_renamed.py) is tracked by its new name');
  const fBeforeDel = modelFingerprint(root); unlinkSync(path.join(root, 'data.json'));
  say(!modelInputList(root).includes('data.json') && modelFingerprint(root) !== fBeforeDel, 'deleted generator input (data.json) changes the fingerprint'); }
// 9. the unit list includes the planner test and the staging unit tests
{ const o = execFileSync(NODE, ['test.mjs', '--dry-run', '--unit'], {cwd: SRC, env, encoding: 'utf8'});
  say(/unit:planner/.test(o) && /unit:fair/.test(o) && /unit:fleet/.test(o), 'unit plan lists unit:planner with the existing unit tests'); }
console.log(bad ? bad + ' FAILED' : 'planner: all fine'); process.exit(bad ? 1 : 0);
