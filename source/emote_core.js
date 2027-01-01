// Shared rules for the emote wheel and social interactions. Pure JavaScript: no three.js, no DOM.
// Runs in the page (emote.js, emote_wheel.js) and on the server (server.js), like shake.js and fight.js.
import {sees} from './shake.js';

// individual emotes: label, duration in milliseconds, loop for the original dance
export const EMOTES = {
  wave:     {label: 'Wave', dur: 2200},
  salute:   {label: 'Salute', dur: 1800},
  applause: {label: 'Applause', dur: 2400},
  laugh:    {label: 'Laugh', dur: 2400},
  shrug:    {label: 'Shrug', dur: 2000},
  thumbsup: {label: 'Thumbs up', dur: 1800},
  point:    {label: 'Point', dur: 1800},
  celebrate:{label: 'Celebration', dur: 2600},
  facepalm: {label: 'Facepalm', dur: 2400},
  dance:    {label: 'Dance', dur: 8000, loop: true},
};
// paired social actions. contact: milliseconds from the start when hands meet (or the cheer peaks)
// gap: resting distance between the two root positions in metres at 1.75 m height; height: contact height as a fraction of body height
// reach: how far apart two people may be when asking or accepting
export const SOCIAL = {
  highfive: {label: 'High-five', dur: 2200, contact: 720, gap: 1.04, height: .92, reach: 2.0},
  fistbump: {label: 'Fist bump', dur: 1900, contact: 620, gap: .96, height: .80, reach: 1.9},
  hug:      {label: 'Hug', dur: 2900, contact: 950, gap: .50, height: .62, reach: 1.8},
  cheer:    {label: 'Celebrate together', dur: 2600, contact: 520, gap: 1.28, height: .74, reach: 2.4},
};
export const ASK = 9000, REST = 15000, WAIT = 1100;   // ms: request lifetime, how long a decline is respected, minimum between two requests from one visitor
const SLACK = .7, WET = 2, SIT = 16, LOOK = .77, LOOSE = .5;
export const isEmote = k => typeof k === 'string' && Object.hasOwn(EMOTES, k);
export const isSocial = k => typeof k === 'string' && Object.hasOwn(SOCIAL, k);
export const stands = a => !!a && !(a.f & (4 | SIT | WET));   // 4: in a vehicle cab, 16: sitting, 2: in water
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
// resting distance for two bodies of these heights (short arms need a little less room)
export const gapFor = (k, a = 1.75, b = 1.75) => { const R = SOCIAL[k]; return R ? +(R.gap * clamp((a + b) / 3.5, .8, 1.2)).toFixed(3) : 1; };
export const near = (a, b, reach, late = false) => {
  if (!stands(a) || !stands(b)) return false;
  if (Math.abs(a.z - b.z) > .6) return false;
  const d = Math.hypot(a.x - b.x, a.y - b.y);
  return d > .15 && d <= reach + (late ? SLACK : 0);
};
// both stand on the same floor, close enough for this action and look at each other
export const facingFor = (a, b, k, late = false) => {
  const R = SOCIAL[k]; if (!R || !near(a, b, R.reach, late)) return false;
  const d = Math.hypot(a.x - b.x, a.y - b.y), cos = late ? LOOSE : LOOK;
  return sees(a, b, d, cos) && sees(b, a, d, cos);
};
const off = o => ({t: 'social', s: 'off', a: o.a, b: o.b, k: o.k});

// What the server remembers. open: offers {a,b,k,t}. on: running paired actions {a,b,k,t}. no: pair -> when declined.
// rest: sender -> when they may ask again. Every method returns a list of compact messages for the room.
export class Social {
  constructor(){ this.open = []; this.on = []; this.no = new Map(); this.rest = new Map(); }
  tidy(now){
    this.open = this.open.filter(o => now - o.t < ASK);
    this.on = this.on.filter(o => now - o.t < SOCIAL[o.k].dur);
    for (const [k, t] of this.no) if (now - t > REST) this.no.delete(k);
    for (const [k, t] of this.rest) if (now - t > 60000) this.rest.delete(k);
  }
  busy(id, now){ return this.on.some(o => (o.a === id || o.b === id) && now - o.t < SOCIAL[o.k].dur); }
  active(id, now){ this.tidy(now); return this.on.find(o => o.a === id || o.b === id) ?? null; }
  pending(id, now){ this.tidy(now); return this.open.find(o => o.a === id || o.b === id) ?? null; }
  // remove offers/actions matching f; returns off messages for the removed offers/actions
  end(f, keep = null){ const gone = this.open.filter(o => o !== keep && f(o)); this.open = this.open.filter(o => o === keep || !f(o)); return gone.map(off); }
  // id asks to for a social action. at(id) gives {x,y,z,yaw,f} or null. busy(id) means the visitor is in another interaction
  want(id, to, k, at, busy, now){
    this.tidy(now);
    if (!isSocial(k) || id === to) return [];
    const A = at(id), B = at(to); if (!facingFor(A, B, k, true)) return [];
    if (busy(id) || busy(to) || this.busy(id, now) || this.busy(to, now)) return [];
    if ((this.rest.get(id) ?? 0) > now) return [];
    if ((this.no.get(to + '>' + id) ?? -1e9) > now - REST) return [];
    // both ask for the same thing at nearly the same moment: that is already explicit consent
    const rev = this.open.find(o => o.a === to && o.b === id && o.k === k);
    if (rev) return this.accept(id, to, k, at, busy, now);
    if (this.open.some(o => o.a === id && o.b === to)) return [];
    if (this.open.filter(o => o.b === to).length >= 2) return [];   // at most two waiting invitations for one visitor
    this.rest.set(id, now);
    const gone = this.end(o => o.a === id && o.b !== to);   // one outgoing invitation at a time
    const n = {a: id, b: to, k, t: now}; this.open.push(n);
    return [...gone, {t: 'social', s: 'ask', a: id, b: to, k}];
  }
  // id accepts the offer that to sent for action k (k null accepts any offer from to)
  accept(id, to, k, at, busy, now){
    this.tidy(now);
    const o = this.open.find(o => o.a === to && o.b === id && (!k || o.k === k)); if (!o) return [];
    if (busy(id) || busy(to) || this.busy(id, now) || this.busy(to, now)) return [];
    if (!facingFor(at(id), at(to), o.k, true)) return [];
    this.open = this.open.filter(q => q !== o && !(q.a === id && q.b === to));
    this.on = this.on.filter(q => !((q.a === id || q.b === id) && now - q.t < SOCIAL[q.k].dur));
    this.on.push({a: o.a, b: o.b, k: o.k, t: now});
    return [{t: 'social', s: 'yes', a: o.a, b: o.b, k: o.k, at: now % 2 ** 32, n: now % 2 ** 32}];
  }
  // id declines the offer from to; to may not ask id again for a while
  decline(id, to, now){
    this.tidy(now);
    const o = this.open.find(o => o.a === to && o.b === id); if (!o) return [];
    this.open = this.open.filter(q => q !== o);
    this.no.set(id + '>' + to, now);
    return [{t: 'social', s: 'no', a: o.a, b: o.b, k: o.k}];
  }
  // id takes back an offer or ends an action with to (to undefined ends everything involving id)
  stop(id, to, now){
    this.tidy(now);
    const match = o => (o.a === id || o.b === id) && (to === undefined || o.a === to || o.b === to);
    const gone = [...this.open.filter(match), ...this.on.filter(match)];
    this.open = this.open.filter(o => !match(o));
    this.on = this.on.filter(o => !match(o));
    return gone.map(off);
  }
  // somebody moved. offers end when they are no longer close enough; running actions end when invalid
  moved(at, now){
    if (!this.open.length && !this.on.length) return [];
    this.tidy(now);
    const out = [];
    const keepO = [];
    for (const o of this.open){
      const A = at(o.a), B = at(o.b);
      if (!A || !B || !near(A, B, SOCIAL[o.k].reach, true)) out.push(off(o)); else keepO.push(o);
    }
    this.open = keepO;
    const keepOn = [];
    for (const o of this.on){
      const A = at(o.a), B = at(o.b), d = A && B ? Math.hypot(A.x - B.x, A.y - B.y) : 0;
      if (!A || !B || !stands(A) || !stands(B) || Math.abs(A.z - B.z) > .6 || d > SOCIAL[o.k].reach + 1.1 || d < .18) out.push(off(o)); else keepOn.push(o);
    }
    this.on = keepOn;
    return out;
  }
  // a visitor left: drop their offers and actions, and forget their declines
  left(id, now){
    this.tidy(now);
    const match = o => o.a === id || o.b === id;
    const gone = [...this.open.filter(match), ...this.on.filter(match)];
    this.open = this.open.filter(o => !match(o));
    this.on = this.on.filter(o => !match(o));
    this.rest.delete(id);
    for (const k of [...this.no.keys()]) if (k.split('>').includes(String(id))) this.no.delete(k);
    return gone.map(off);
  }
}
