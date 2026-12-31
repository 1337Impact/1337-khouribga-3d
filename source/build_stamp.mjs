// node build_stamp.mjs [check|write|clear|fingerprint]
// Fingerprint of every input of the cached Blender model (out/full.glb, out/furn.glb, out/shell.glb, out/pics.json, ...)
// and guard for the cached outputs:
//   inputs  = the generator scripts, source/lib/lib.blend (the library meshes export.py instances), source/tex/,
//             source/light/ and source/site_plan/, plus any local file those generator scripts reference (a helper
//             module, a data file, a new asset directory), found by scanning their open()/import/readFileSync calls.
//   outputs = REQUIRED_OUTPUTS below, source/ground.json, and every generated picture file referenced by out/pics.json
//             and out/halves.json (out/pics/...); write refuses to stamp unless every one exists and is not empty, check
//             reports missing or empty outputs.
// pack2.sh clears the stamp at the start of a full build and writes the new one only after full.py, pics.py, squeeze.mjs
// and ground.mjs all succeeded, so a failed or interrupted build can never leave a valid-looking cache behind.
// pack2.sh --page checks the stamp before touching anything; test.mjs reads the same check to pick a full build.
// MODEL_STAMP overrides the stamp path and MODEL_OUT the output directory (used by test_planner.mjs).
import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync, rmSync, renameSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
// generator inputs read by mk.py -> full.py (export.py reads lib/lib.blend), pics.py (tex/, light/), squeeze.mjs, ground.mjs
export const MODEL_INPUT_FILES = [
  'mk.py', 'build.py', 'furn.py', 'roof.py', 'parking.py', 'outside.py', 'residence.py', 'lamps.py', 'mats.py', 'export.py',
  'assets.py', 'pics.py', 'o_tex.py', 'tex.py', 'tex2.py', 'tex3.py', 'tex4.py', 'tex5.py', 'tex6.py', 'squeeze.mjs', 'ground.mjs',
  'items.json', 'lib/lib.blend', 'lib/artofbreak.jpg',
];
export const MODEL_INPUT_DIRS = ['tex', 'light', 'site_plan'];
// files every full build produces before the stamp may be written (all of them are read by `pack2.sh --page` / page.py):
// REQUIRED_OUTPUTS live in out/, REQUIRED_ROOT_OUTPUTS in the source directory (ground.mjs writes source/ground.json).
// pics.json (every entry's `full` and `small` picture) and halves.json (every value) also reference generated picture
// files under out/pics/ - page.py reads all of them, so a cache is only complete when every referenced file exists and
// is not empty.
export const REQUIRED_OUTPUTS = ['full.glb', 'full_layout.json', 'full.json', 'shell.glb', 'furn.glb', 'park.glb', 'order.json', 'pics.json', 'halves.json'];
export const REQUIRED_ROOT_OUTPUTS = ['ground.json'];
const SKIP_DIRS = new Set(['out', 'node_modules', 'v', 'vf', '.git', '__pycache__']);

export function stampPath() { return process.env.MODEL_STAMP ? path.resolve(HERE, process.env.MODEL_STAMP) : path.join(HERE, 'out', '.model_stamp'); }
export function outDir() { return process.env.MODEL_OUT ? path.resolve(HERE, process.env.MODEL_OUT) : path.join(HERE, 'out'); }
function walk(dir, out, rel) {
  for (const name of readdirSync(dir).sort()) {
    const p = path.join(dir, name), r = rel ? rel + '/' + name : name, st = statSync(p);
    if (st.isDirectory()) { if (!SKIP_DIRS.has(name)) walk(p, out, r); } else if (st.isFile()) out.add(r);
  }
}
// local files a generator script reads (open()/import/exec(compile(open())) in Python, import/readFileSync/new URL in JS)
function referencedInputs(rel, text) {
  const refs = new Set();
  if (rel.endsWith('.py')) {
    for (const m of text.matchAll(/\b(?:open|load)\(\s*['"]([^'"]+\.(?:py|json|blend|glb|jpg|png|txt))['"]/g)) refs.add(m[1]);
    for (const m of text.matchAll(/^\s*(?:from|import)\s+([A-Za-z_]\w*)/gm)) refs.add(m[1] + '.py');
    for (const m of text.matchAll(/['"]([A-Za-z_]\w*)\.py['"]/g)) refs.add(m[1] + '.py');
  } else {
    for (const m of text.matchAll(/(?:from|import)\s*\(?\s*['"](\.\/[^'"]+)['"]/g)) refs.add(m[1]);
    for (const m of text.matchAll(/(?:readFileSync|new URL)\(\s*['"]([^'"]+)['"]/g)) refs.add(m[1]);
  }
  return refs;
}
export function modelInputList(root = HERE) {
  const out = new Set(MODEL_INPUT_FILES.filter(f => existsSync(path.join(root, f)) && statSync(path.join(root, f)).isFile()));
  for (const d of MODEL_INPUT_DIRS) { const p = path.join(root, d); if (existsSync(p) && statSync(p).isDirectory()) walk(p, out, d); }
  // follow references from the generator scripts to any other local input (new helper module, data file, asset folder)
  for (let pass = 0; pass < 4; pass++) {
    const before = out.size;
    for (const rel of [...out]) {
      if (!/\.(py|mjs)$/.test(rel)) continue;
      let text; try { text = readFileSync(path.join(root, rel), 'utf8'); } catch { continue; }
      for (let ref of referencedInputs(rel, text)) {
        ref = ref.replace(/^\.\//, '');
        if (ref === 'full.py' || ref.startsWith('out/') || ref.startsWith('/') || ref.startsWith('..') || ref.includes('://')) continue;
        const p = path.join(root, ref);
        if (!existsSync(p)) continue;
        const st = statSync(p);
        if (st.isFile()) out.add(ref.replace(/\\/g, '/'));
        else if (st.isDirectory()) { const top = ref.split('/')[0]; if (!SKIP_DIRS.has(top)) walk(p, out, ref.replace(/\\/g, '/')); }
      }
    }
    if (out.size === before) break;
  }
  return [...out].sort();
}
export function modelFingerprint(root = HERE) {
  const h = createHash('sha256');
  for (const rel of modelInputList(root)) { h.update(rel); h.update('\0'); h.update(readFileSync(path.join(root, rel))); h.update('\0'); }
  return h.digest('hex');
}
export function readModelStamp() { try { return JSON.parse(readFileSync(stampPath(), 'utf8')); } catch { return null; } }
// every generated picture file referenced by pics.json (`full` and `small` of each entry) and halves.json (each value).
// Paths in the manifests are written relative to the source directory as `out/pics/...`; with MODEL_OUT they resolve
// inside that output directory instead. Returns {refs, errors} where refs are the unique referenced paths.
export function pictureRefs(dir = outDir()) {
  const refs = new Map(), errors = [];
  const resolve = ref => ref.startsWith('out/') ? path.join(dir, ref.slice(4)) : (path.isAbsolute(ref) ? ref : path.join(HERE, ref));
  const add = (manifest, ref) => { if (typeof ref !== 'string' || !ref) return; refs.set(resolve(ref), {manifest, ref}); };
  for (const manifest of ['pics.json', 'halves.json']) {
    let data;
    try { data = JSON.parse(readFileSync(path.join(dir, manifest), 'utf8')); }
    catch (e) { errors.push(`${manifest} cannot be read (${e.code || e.message})`); continue; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) { errors.push(`${manifest} is not a JSON object`); continue; }
    for (const v of Object.values(data)) {
      if (typeof v === 'string') add(manifest, v);
      else if (v && typeof v === 'object') for (const k of ['full', 'small']) add(manifest, v[k]);
    }
  }
  return {refs, errors};
}
export function missingOutputs(dir = outDir(), root = HERE) {
  const miss = REQUIRED_OUTPUTS.filter(f => { try { const st = statSync(path.join(dir, f)); return !st.isFile() || st.size === 0; } catch { return true; } });
  for (const f of REQUIRED_ROOT_OUTPUTS) { try { const st = statSync(path.join(root, f)); if (!st.isFile() || st.size === 0) miss.push(f); } catch { miss.push(f); } }
  // every generated picture referenced by pics.json / halves.json must exist and be non-empty (page.py reads them all)
  const {refs, errors} = pictureRefs(dir);
  for (const e of errors) miss.push(e);
  const badPics = [];
  for (const [p, info] of refs) { try { const st = statSync(p); if (!st.isFile() || st.size === 0) badPics.push(info.ref + (st.isFile() ? ' (empty)' : '')); } catch { badPics.push(info.ref); } }
  if (badPics.length) miss.push(`${badPics.length} generated picture file${badPics.length === 1 ? '' : 's'} referenced by pics.json/halves.json ${badPics.length === 1 ? 'is' : 'are'} missing or empty (first: ${badPics[0]})`);
  return miss;
}
// {ok, fp, reason}: ok only when the stamp exists, matches the current fingerprint of the model inputs and every
// required model output exists (a deleted or partial output is reported as an incomplete cache, never as valid)
export function checkModelStamp() {
  const fp = modelFingerprint(), st = readModelStamp(), where = path.relative(HERE, stampPath()).replace(/\\/g, '/');
  if (!st || typeof st.fingerprint !== 'string') return {ok: false, fp, reason: `no model stamp (${where} missing) - the cached model has not been built here; run: bash pack2.sh`};
  if (st.fingerprint !== fp) return {ok: false, fp, was: st.fingerprint, reason: `model inputs changed since the last full build (${where} is stale) - run: bash pack2.sh`};
  const miss = missingOutputs();
  if (miss.length) return {ok: false, fp, was: st.fingerprint, reason: `cached model outputs are incomplete (missing: ${miss.join(', ')}) - run: bash pack2.sh`};
  return {ok: true, fp};
}
// write the stamp atomically, only when every required model output exists (throws otherwise; pack2.sh aborts on it)
export function writeModelStamp() {
  const miss = missingOutputs();
  if (miss.length) throw new Error('cannot write the model stamp: missing model outputs: ' + miss.join(', '));
  const fp = modelFingerprint(), p = stampPath(), tmp = p + '.tmp';
  mkdirSync(path.dirname(p), {recursive: true});
  writeFileSync(tmp, JSON.stringify({fingerprint: fp, inputs: modelInputList().length, written: new Date().toISOString()}) + '\n');
  renameSync(tmp, p);
  return fp;
}
export function clearModelStamp() { try { rmSync(stampPath(), {force: true}); return true; } catch { return false; } }

// CLI
const self = path.resolve(fileURLToPath(import.meta.url)).toLowerCase();
if (process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === self) {
  const cmd = process.argv[2] || 'check';
  if (cmd === 'write') {
    try { const fp = writeModelStamp(); console.log('model stamp written: ' + fp.slice(0, 16) + ' (' + modelInputList().length + ' inputs)'); }
    catch (e) { console.error('STALE MODEL: ' + e.message); process.exit(1); }
  } else if (cmd === 'clear') { clearModelStamp(); console.log('model stamp cleared'); }
  else if (cmd === 'fingerprint') { console.log(modelFingerprint()); }
  else if (cmd === 'check') {
    const r = checkModelStamp();
    if (r.ok) console.log('model stamp ok: ' + r.fp.slice(0, 16) + ' (' + modelInputList().length + ' inputs)');
    else { console.error('STALE MODEL: ' + r.reason); process.exit(1); }
  } else { console.error('Usage: node build_stamp.mjs [check|write|clear|fingerprint]'); process.exit(2); }
}
