// Shared weather rules for the page and the room server. Pure JavaScript: no three.js, no DOM.
// Five conditions, their environmental targets, smooth transition timing, surface wetness and the compact shared state.
export const KINDS = ['clear', 'partly', 'overcast', 'light', 'heavy'];
export const LABELS = {auto: 'Auto', clear: 'Clear', partly: 'Partly cloudy', overcast: 'Overcast', light: 'Light rain', heavy: 'Heavy rain'};
// rain 0..1, cloud 0..1, wind 0.6..1.8 (multiplies the existing gust field), haze 0..1, sun 0..1 (direct sun factor), ambient 0..1 (diffuse fill)
export const PRESETS = {
  clear:    {rain: 0.00, cloud: 0.00, wind: 1.00, haze: 0.00, sun: 1.00, ambient: 0.00},
  partly:   {rain: 0.00, cloud: 0.34, wind: 1.08, haze: 0.10, sun: 0.82, ambient: 0.12},
  overcast: {rain: 0.00, cloud: 0.86, wind: 1.18, haze: 0.28, sun: 0.46, ambient: 0.34},
  light:    {rain: 0.42, cloud: 0.93, wind: 1.28, haze: 0.52, sun: 0.34, ambient: 0.44},
  heavy:    {rain: 1.00, cloud: 1.00, wind: 1.50, haze: 0.84, sun: 0.22, ambient: 0.54},
};
export const FIELDS = ['rain', 'cloud', 'wind', 'haze', 'sun', 'ambient'];
export const DEFAULT_KIND = 'clear';
export const isKind = k => typeof k === 'string' && Object.hasOwn(PRESETS, k);
export const isChoice = k => k === 'auto' || isKind(k);
export const preset = k => PRESETS[isKind(k) ? k : DEFAULT_KIND];
export const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
export const smooth = x => { const t = clamp01(x); return t * t * (3 - 2 * t); };

// how long a change between two conditions takes at least, in seconds. deterministic, so page and server agree
export function transitionTime(from, to) {
  const a = preset(from), b = preset(to);
  const d = Math.abs(b.cloud - a.cloud) * 3.5 + Math.abs(b.rain - a.rain) * 3.2 + Math.abs(b.wind - a.wind) * 1.5 + Math.abs(b.haze - a.haze) * 1.2;
  return Math.max(4, Math.min(13, 4.2 + d));
}
// one step of the wetness integrator. rain 0..1, wind 0.6..1.8, sun 0..1 (height of the sun, 0 at night). pure, deterministic
export function stepWet(wet, puddle, rain, dt, wind = 1, sun = 1) {
  if (!(dt > 0)) return [wet, puddle];
  dt = Math.min(dt, 5);
  let w = clamp01(wet), p = clamp01(puddle);
  if (rain > 0.004) {
    const rate = 0.018 + 0.050 * clamp01(rain);
    w += (1 - w) * (1 - Math.exp(-rate * dt));
  } else {
    const dry = 0.055 * (1 + 0.35 * (wind - 1) + 0.45 * clamp01(sun));
    w *= Math.exp(-dry * dt);
    if (w < 0.002) w = 0;
  }
  const target = w > 0.26 ? clamp01((w - 0.26) / 0.42) : 0;
  const tau = target > p ? 7 : 9;
  p += (target - p) * (1 - Math.exp(-dt / tau));
  if (p < 0.002) p = 0;
  return [clamp01(w), clamp01(p)];
}
// server-side validation of a shared weather wish. returns the clean kind or null
export function cleanKind(k) { return isKind(k) ? k : null; }
// compact shared state the server keeps: {k, prev, at}. at is the server Date.now() milliseconds of the change
export function nextShared(was, kind, now) {
  const k = cleanKind(kind);
  if (!k) return null;
  const prev = was && isKind(was.k) ? was.k : DEFAULT_KIND;
  return {k, prev, at: now};
}
// what a page receives. n is the short server clock like show.js news; at is the server time of the change (same modulo)
export function news(s, now) {
  if (!s || !isKind(s.k)) return {k: DEFAULT_KIND, prev: DEFAULT_KIND, at: 0, n: now % 2 ** 32};
  return {k: s.k, prev: isKind(s.prev) ? s.prev : DEFAULT_KIND, at: Number.isFinite(s.at) ? s.at % 2 ** 32 : now % 2 ** 32, n: now % 2 ** 32};
}
// transition progress from a snapshot of values toward a target preset, with smooth easing
export function blend(from, to, k, out = {}) {
  const a = preset(to);
  for (const f of FIELDS) out[f] = (from[f] ?? a[f]) + (a[f] - (from[f] ?? a[f])) * k;
  return out;
}
