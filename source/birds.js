// A small flock of city pigeons on the courtyard gravel. Each bird walks a short way, pecks the ground, looks
// around, and every so often flies a low arc to another spot near the terrace tables. All of it is deterministic
// from the clock of each page (no network, no server), so every visitor sees its own birds in the same places.
// app2.js calls init(scene) once and tick(dt, camX, camZ, camY) before every picture.
// Two InstancedMesh (grey parts, dark parts) = 2 draw calls and at most 2 matrix uploads per frame, and nothing
// is uploaded while the visitor is far from the courtyard or below it.
import * as THREE from 'three';

const N = 10;                       // birds
const HOME = [[6.4, -7.6], [7.0, -8.2], [15.9, -8.4], [16.5, -7.7], [26.6, -7.9], [27.9, -8.3], [36.9, -8.2], [38.3, -7.6], [37.7, -9.0], [15.2, -9.4]];   // plan metres (x, y)
const RANGE = 3.6, WALK = 0.55, PECK = 1.15, LOOK = 0.8, FLY = 2.6, RANGE_VIEW = 38, GY = .105;

const bx = new Float32Array(N), bz = new Float32Array(N), tx = new Float32Array(N), tz = new Float32Array(N);
const yaw = new Float32Array(N), mode = new Float32Array(N), tm = new Float32Array(N), phase = new Float32Array(N), sy = new Float32Array(N);
const bob = new Float32Array(N), tilt = new Float32Array(N), peck = new Float32Array(N), flap = new Float32Array(N);
let sc = null, herd = null, greyI = null, darkI = null, inited = false, clock = 0;
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler();

function seed(i) { let s = (i * 2654435761 + 0x9e3779b9) >>> 0; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function pick(i, first) {
  const r = seed(i * 131 + (first ? 7 : Math.floor(tm[i] * 100) + 3));
  let x, y, tries = 0;
  do { const a = r() * Math.PI * 2, d = .5 + r() * RANGE; x = HOME[i][0] + Math.cos(a) * d; y = HOME[i][1] + Math.sin(a) * d; tries++; } while (tries < 8 && ((x - 21.5) * (x - 21.5) + (y + 31) * (y + 31) < .2));
  tx[i] = x; tz[i] = y;
}
function rndWalk(i) { const r = seed(i * 37 + Math.floor((clock + i) * 0.13 * 100)); return .25 + r() * .5; }
function place(i) { bx[i] = HOME[i][0]; bz[i] = HOME[i][1]; yaw[i] = (i * 2.39996) % 6.283; mode[i] = i % 3; tm[i] = i * .7; phase[i] = i * 1.3; sy[i] = 0; bob[i] = 0; tilt[i] = 0; peck[i] = 0; flap[i] = 0; pick(i, true); tx[i] = bx[i]; tz[i] = bz[i]; }

// merge a list of [geometry, matrix] into one BufferGeometry (positions + normals + indices)
function merge(list) {
  let nv = 0, ni = 0;
  for (const [g] of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), idx = new Uint16Array(ni); const v = new THREE.Vector3(), nm = new THREE.Matrix3();
  let vo = 0, io = 0;
  for (const [g, m] of list) {
    const p = g.attributes.position, n = g.attributes.normal, gi = g.index; nm.getNormalMatrix(m);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m); pos[(vo + i) * 3] = v.x; pos[(vo + i) * 3 + 1] = v.y; pos[(vo + i) * 3 + 2] = v.z; v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); nor[(vo + i) * 3] = v.x; nor[(vo + i) * 3 + 1] = v.y; nor[(vo + i) * 3 + 2] = v.z; }
    if (gi) for (let i = 0; i < gi.count; i++) idx[io + i] = gi.getX(i) + vo; else for (let i = 0; i < p.count; i++) idx[io + i] = vo + i;
    vo += p.count; io += gi ? gi.count : p.count;
  }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}
const T = (x, y, z, sx = 1, sy_ = 1, sz = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(sx, sy_, sz));

// one bird, origin at its feet, facing +x: grey = body + head; dark = tail, beak, wings, legs, eyes
function build() {
  const sp = new THREE.SphereGeometry(1, 8, 6), bxg = new THREE.BoxGeometry(1, 1, 1), cone = new THREE.ConeGeometry(1, 1, 6), cyl = new THREE.CylinderGeometry(1, 1, 1, 4);
  const grey = merge([[sp, T(0, .105, 0, .08, .055, .052)], [sp, T(.062, .17, 0, .028, .028, .028)]]);
  const dark = merge([
    [bxg, new THREE.Matrix4().compose(new THREE.Vector3(-.085, .125, 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, .35)), new THREE.Vector3(.07, .012, .035))],
    [cone, new THREE.Matrix4().compose(new THREE.Vector3(.092, .166, 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -Math.PI / 2)), new THREE.Vector3(.008, .02, .008))],
    [bxg, T(-.01, .13, .046, .075, .008, .036)], [bxg, T(-.01, .13, -.046, .075, .008, .036)],
    [cyl, T(.01, .035, .018, .003, .07, .003)], [cyl, T(.01, .035, -.018, .003, .07, .003)],
    [sp, T(.088, .166, .007, .004, .004, .004)], [sp, T(.088, .166, -.007, .004, .004, .004)]]);
  greyI = new THREE.InstancedMesh(grey, new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: .92, metalness: 0 }), N);
  darkI = new THREE.InstancedMesh(dark, new THREE.MeshStandardMaterial({ color: 0x565d66, roughness: .92, metalness: 0 }), N);
  darkI.instanceMatrix.setUsage(THREE.DynamicDrawUsage); greyI.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  greyI.frustumCulled = false; darkI.frustumCulled = false;
  const g = new THREE.Group(); g.name = 'birds'; g.add(greyI, darkI); return g;
}

export function init(scene) { if (inited) return; inited = true; sc = scene; for (let i = 0; i < N; i++) place(i); herd = build(); sc.add(herd); }

export function tick(dt, cx, cz, cy = 1.6) {
  if (!inited) return;
  // only animate near the courtyard and above the parking: far away or underground nothing is uploaded
  const near = Math.abs(cx - 21.5) < RANGE_VIEW + 12 && cz < 24 && cz > -44 && cy > -.5;
  if (!near) { if (herd.visible) herd.visible = false; return; }
  herd.visible = true;
  const d = Math.min(.1, dt > 0 ? dt : 0); clock += d;
  // far enough (>= RANGE_VIEW) -> hide the flock but keep simulating cheaply; below RANGE_VIEW -> draw
  for (let i = 0; i < N; i++) {
    const dx = tx[i] - bx[i], dz = tz[i] - bz[i], len = Math.hypot(dx, dz), m = mode[i];
    if (m === 0) {
      tm[i] -= d; const pe = Math.max(0, Math.sin(phase[i] += d * 6.5)); peck[i] = pe; tilt[i] = 0; bob[i] = 0;
      if (tm[i] <= 0) { mode[i] = 1; tm[i] = LOOK + rndWalk(i); yaw[i] = Math.atan2(-(tz[i] - bz[i]), tx[i] - bx[i]); }
    } else if (m === 1) {
      tm[i] -= d; peck[i] = 0; tilt[i] = 0; yaw[i] += Math.sin(phase[i] += d * 1.7) * d * 1.2;
      if (tm[i] <= 0) { pick(i); mode[i] = 2; tm[i] = WALK + Math.hypot(tx[i] - bx[i], tz[i] - bz[i]) / WALK; }
    } else if (m === 2) {
      const sp = WALK * d; if (len > 1e-3) { const k = Math.min(1, sp / len); bx[i] += dx * k; bz[i] += dz * k; const yy = Math.atan2(-dz, dx); yaw[i] += Math.atan2(Math.sin(yy - yaw[i]), Math.cos(yy - yaw[i])) * Math.min(1, d * 5); }
      peck[i] = 0; tilt[i] = 0; bob[i] = Math.abs(Math.sin(phase[i] += d * 11)) * .004;
      tm[i] -= d; if (tm[i] <= 0 || len < .05) { mode[i] = (i % 4 === 0) ? 3 : 0; tm[i] = (i % 4 === 0) ? FLY + rndWalk(i) * .5 : PECK + rndWalk(i); if (mode[i] === 3) { pick(i); sy[i] = 0; } }
    } else {
      tm[i] -= d; if (len > 1e-3) { const k = Math.min(1, 3.4 * d / len); bx[i] += dx * k; bz[i] += dz * k; yaw[i] = Math.atan2(-dz, dx); }
      const s = 1 - Math.max(0, tm[i]) / (FLY + .5); sy[i] = Math.sin(Math.PI * Math.min(1, Math.max(0, s))) * 1.35;
      peck[i] = 0; tilt[i] = -.22; bob[i] = 0; flap[i] = Math.sin(phase[i] += d * 24) * .12;
      if (tm[i] <= 0) { sy[i] = 0; tilt[i] = 0; flap[i] = 0; mode[i] = 0; tm[i] = PECK + rndWalk(i); }
    }
    // the whole bird: position, yaw, flight tilt, pecking nod (pitch) and wing beat (small z stretch)
    E.set(flap[i], yaw[i], tilt[i] - peck[i] * .3, 'YXZ'); Q.setFromEuler(E);
    P.set(bx[i], sy[i] + bob[i], bz[i]); S.set(1, 1, 1 + Math.abs(flap[i]) * .9); M.compose(P, Q, S);
    greyI.setMatrixAt(i, M); darkI.setMatrixAt(i, M);
  }
  greyI.instanceMatrix.needsUpdate = true; darkI.instanceMatrix.needsUpdate = true;
}

export const debug = { get n() { return N; }, get mode() { return Array.from(mode); }, get pos() { return Array.from(bx).map((v, i) => [v, bz[i], sy[i]]); } };
