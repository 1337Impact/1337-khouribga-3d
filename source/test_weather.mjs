// Deterministic unit checks for the shared weather rules (no browser, no build).
import {KINDS, PRESETS, FIELDS, isKind, isChoice, preset, transitionTime, stepWet, cleanKind, nextShared, news, blend} from './weather_core.js';
let bad = 0;
const ok = (v, what, more = '') => { if (!v) { bad++; console.log('FAIL', what, more); } else console.log('ok  ', what, more); };
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;

ok(KINDS.join() === 'clear,partly,overcast,light,heavy', 'five conditions in order');
ok(isKind('clear') && isKind('heavy') && !isKind('auto') && !isKind('storm') && !isKind('__proto__'), 'kind validation rejects unknown and prototype names');
ok(isChoice('auto') && isChoice('light') && !isChoice('snow'), 'choice validation');
ok(PRESETS.clear.rain === 0 && PRESETS.clear.cloud === 0 && PRESETS.clear.wind === 1 && PRESETS.clear.haze === 0 && PRESETS.clear.sun === 1, 'clear is the neutral default');
ok(PRESETS.light.rain > 0 && PRESETS.light.rain < PRESETS.heavy.rain && PRESETS.heavy.rain === 1, 'light and heavy rain intensities');
ok(PRESETS.overcast.cloud > PRESETS.partly.cloud && PRESETS.heavy.cloud >= PRESETS.light.cloud, 'cloud coverage ordering');
ok(PRESETS.heavy.wind > PRESETS.light.wind && PRESETS.light.wind > PRESETS.clear.wind, 'wind ordering');
ok(preset('nope') === PRESETS.clear, 'invalid preset falls back to clear');

// transition timing
const tHeavy = transitionTime('clear', 'heavy'), tClear = transitionTime('heavy', 'clear');
ok(tHeavy >= 4 && tHeavy <= 13 && near(tHeavy, tClear, 1e-9), 'transition time bounded and symmetric', `clear->heavy ${tHeavy.toFixed(2)}s`);
ok(transitionTime('clear', 'partly') < transitionTime('clear', 'heavy'), 'smaller changes are quicker');

// blend is exact at both ends and smooth in between
const out = {}, a = blend(PRESETS.clear, 'heavy', 0, out);
ok(FIELDS.every(f => near(a[f], PRESETS.clear[f])), 'blend k=0 is exactly clear');
blend(PRESETS.clear, 'heavy', 1, out);
ok(FIELDS.every(f => near(out[f], PRESETS.heavy[f])), 'blend k=1 is exactly target');
blend(PRESETS.clear, 'heavy', 0.5, out);
ok(near(out.rain, 0.5) && near(out.cloud, 0.5) && near(out.wind, 1.25) && near(out.haze, 0.42), 'blend k=0.5 midpoint');

// wetness accumulation and drying
let w = 0, p = 0;
for (let i = 0; i < 600; i++) [w, p] = stepWet(w, p, 1, 0.1, 1.5, 0);
ok(w > 0.75 && w <= 1, 'heavy rain accumulates wetness', `wet=${w.toFixed(3)} after 60s`);
ok(p > 0.8, 'sustained rain makes puddles', `puddle=${p.toFixed(3)}`);
let w2 = 0, p2 = 0;
for (let i = 0; i < 600; i++) [w2, p2] = stepWet(w2, p2, 0.42, 0.1, 1.28, 0);
ok(w2 > 0.35 && w2 < w, 'light rain accumulates slower than heavy', `wet=${w2.toFixed(3)}`);
let w3 = 0, p3 = 0;
for (let i = 0; i < 200; i++) [w3, p3] = stepWet(w3, p3, 0.42, 0.1, 1.28, 0.5);
ok(w3 > 0.25 && w3 < 0.62, 'light rain first 20s gives partial wetness', `wet=${w3.toFixed(3)}`);
// drying: starts from wet heavy state and no rain
let wd = w, pd = p; const trace = [];
for (let i = 0; i < 600; i++) { [wd, pd] = stepWet(wd, pd, 0, 0.1, 1.0, 0.8); if (i % 100 === 99) trace.push(+wd.toFixed(3)); }
ok(wd < 0.03 && pd < 0.02, 'surfaces dry out after rain', `wet=${wd.toFixed(4)} puddle=${pd.toFixed(4)} trace=${trace.join(',')}`);
ok(trace.every((v, i) => i === 0 || v < trace[i - 1]), 'drying is monotonic');
let wf = w, pf = p;
for (let i = 0; i < 600; i++) [wf, pf] = stepWet(wf, pf, 0, 0.1, 1.0, 0);
ok(wf > wd, 'sun dries faster than night', `day=${wd.toFixed(3)} night=${wf.toFixed(3)}`);
let ww = w, pw = p;
for (let i = 0; i < 600; i++) [ww, pw] = stepWet(ww, pw, 0, 0.1, 1.5, 0);
ok(ww < wf, 'wind dries faster too', `wind=${ww.toFixed(3)} calm=${wf.toFixed(3)}`);
let wp = 0, pp = 0;
[wp, pp] = stepWet(wp, pp, 0, 0.1, 1, 1);
ok(wp === 0 && pp === 0, 'dry clear state stays exactly zero');
[wp, pp] = stepWet(0, 0, 0, 0, 1, 1);
ok(wp === 0 && pp === 0, 'dt=0 is a no-op');

// shared state and validation
ok(cleanKind('heavy') === 'heavy' && cleanKind('storm') === null && cleanKind({}) === null && cleanKind(7) === null, 'server kind validation');
const s0 = nextShared(null, 'light', 1000);
ok(s0.k === 'light' && s0.prev === 'clear' && s0.at === 1000, 'first shared change comes from clear');
const s1 = nextShared(s0, 'heavy', 2000);
ok(s1.k === 'heavy' && s1.prev === 'light' && s1.at === 2000, 'next shared change keeps previous kind');
ok(nextShared(s1, 'tornado', 3000) === null && nextShared(s1, 'auto', 3000) === null, 'invalid shared changes are rejected');
const n0 = news(null, 5000);
ok(n0.k === 'clear' && n0.at === 0, 'missing shared state defaults to clear');
const n1 = news(s1, 5000);
ok(n1.k === 'heavy' && n1.prev === 'light' && n1.at === 2000 && n1.n === 5000, 'news carries target, previous and timing');
const n2 = news({k: 'heavy', prev: 'bogus'}, 7);
ok(n2.prev === 'clear' && n2.at === 7 && n2.n === 7, 'news sanitises previous kind and missing at');
console.log(bad ? `weather core: ${bad} failed` : 'weather core: all fine');
process.exit(bad ? 1 : 0);
