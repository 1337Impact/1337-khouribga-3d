// A small flock of city pigeons on the courtyard gravel. Each bird walks a short way, pecks the ground, looks around and
// every so often flies a low arc to another spot near the terrace tables. All of it is deterministic from the clock of
// each page (no network, no server), so every visitor sees its own birds in the same places.
// app2.js calls init(scene) once and tick(dt, camX, camZ, camY) before every picture.
//
// Phase 4 (independent audit): the flight is timed by its real duration (ft counts up to fd, the height is sin^2(pi s)
// and the horizontal progress smoothstep(s), so take-off and landing are smooth - no per-frame jump), the head, the face
// and both wings are separate articulated InstancedMesh parts (5 draw calls, one vertex-coloured material), pecking and
// walking move the head and the body naturally, targets avoid the terrace tables and sunshade bases, and the animation
// is distance-gated: the flock is hidden beyond VIEW_R, far birds only write their matrices every other tick, the tiny
// face part is only drawn and uploaded while a bird is within DETAIL_DIST. Nothing is uploaded while the visitor is far
// from the courtyard or below it, and nothing is uploaded while the game is paused (dt = 0) either.
//
// Navigation (Phase 4 correction): every target and every straight walk / flight segment is checked against the real
// solid obstacles of the courtyard gravel, measured from out/full.json + out/full.glb and verified on the generated
// geometry by birds_way.py: the terrace tables with their chairs, the sunshade bases (each rotated with its own table),
// the tree trunks with their branches, and the root sculpture. Radii already include the bird's half size (0.12 m).
import * as THREE from 'three';

const N = 10;                       // birds
// plan metres (x, y). The Phase 4 positions are the same flock around the same six terrace tables; seven spots that sat
// inside the table/chair or tree ring of the previous list (HOME[8] even overlapped a chair by 1 cm) were moved
// 0.08-0.91 m to the nearest free gravel spot (birds_way.py checks the clearance of every one).
const HOME = [[6.4, -7.6], [7.0, -8.28], [15.74, -8.24], [16.5, -7.7], [26.52, -7.34], [28.26, -7.46], [36.62, -8.36], [38.42, -7.16], [37.06, -9.64], [15.04, -8.76]];
const RANGE = 3.6, WALK = 0.55, PECK = 1.15, LOOK = 0.8, GY = .105, FLY_SPEED = 3.0, FLY_MIN = 1.6;
const VIEW_R = 36, DETAIL_DIST = 18, FAR_DIST = 24;   // camera distance to the courtyard centre / to a bird
const CY = [21.5, -8.5];            // centre of the courtyard in plan metres
// solid obstacles on the gravel strip in front of the arcade (plan metres):
//   o_table (r 0.45) with its four o_seat chairs (chair corners reach 1.162 m from the table centre): circle 1.35 m
//   o_sun / o_sunc ground base (0.60 x 0.64 m, half diagonal 0.44 m) centred 1.72 m from the table centre along the
//     sunshade's own heading, with the post above it: circle 0.62 m
//   tree: trunk up to 0.28 m, branches from 1.2 m up to 1.55 m around the trunk (instances are scaled 0.90-1.15):
//     circle 1.73 m (covers the branches up to a flight apex of 1.5 m plus the bird's height)
//   o_root sculpture at (19.4, -10.0), scale 1.2: box x 18.25..20.44, y -10.80..-9.13 (scaled footprint 1.82 x 1.31 m, 2.6 m tall)
const TABLES = [[5.7, -9.5], [11.1, -8.6], [16.5, -9.5], [27.3, -8.6], [32.7, -9.5], [38.1, -8.6]];
const SHADES = [[3.99, -9.685], [12.818, -8.678], [14.784, -9.61], [29.02, -8.579], [30.982, -9.422], [39.819, -8.649]];
const TREES = [[2.86, -7.03], [3.05, -11.36], [8.34, -7.0], [8.48, -11.44], [13.87, -6.93], [13.83, -11.45], [19.24, -6.83], [24.69, -6.83], [24.67, -11.18], [30.05, -6.93], [30.01, -11.24], [35.37, -6.98], [35.52, -11.23], [40.77, -6.95], [40.77, -11.3]];
const ROOT = [18.25, 20.44, -10.8, -9.13];
const R_TABLE = 1.35, R_TREE = 1.73, R_SHADE = 0.62, PATH_STEP = 0.08;
const BOUNDS = [2.8, -12.2, 41.6, -5.0];   // x min, y min, x max, y max of the gravel strip in front of the arcade
const HEAD_X = .046, HEAD_Y = .150;        // neck pivot in bird space
const SH_X = -.006, SH_Y = .135, SH_Z = .030;   // wing shoulders (+z left, -z right)
const GREY = 0x9aa0a6, DARK = 0x565d66;

const bx = new Float32Array(N), bz = new Float32Array(N), tx = new Float32Array(N), tz = new Float32Array(N);
const fx0 = new Float32Array(N), fz0 = new Float32Array(N);
const yaw = new Float32Array(N), mode = new Float32Array(N), tm = new Float32Array(N), phase = new Float32Array(N);
const sy = new Float32Array(N), fh = new Float32Array(N), ft = new Float32Array(N), fd = new Float32Array(N);
const bob = new Float32Array(N), tilt = new Float32Array(N), roll = new Float32Array(N), fphase = new Float32Array(N);
const headPitch = new Float32Array(N), headYaw = new Float32Array(N), wingL = new Float32Array(N), wingR = new Float32Array(N);
const trips = new Float32Array(N);
let sc = null, herd = null, inited = false, clock = 0, frame = 0, shown = false, faceDetail = 0, writes = 0, faceUploads = 0;
const bodyI = [null], headI = [null], faceI = [null], wingLI = [null], wingRI = [null];   // boxes so the arrays stay const
const M = new THREE.Matrix4(), Mp = new THREE.Matrix4(), Mh = new THREE.Matrix4(), Ml = new THREE.Matrix4(), Mr = new THREE.Matrix4();
const Q = new THREE.Quaternion(), Qp = new THREE.Quaternion(), P = new THREE.Vector3(), Pp = new THREE.Vector3(), S = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1), E = new THREE.Euler(), Ep = new THREE.Euler();
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

function seed(i) { let s = (i * 2654435761 + 0x9e3779b9) >>> 0; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function wrap(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }
// is (x, y) free gravel, outside every solid obstacle footprint (radii already include the bird's half size)?
function freeSpot(x, y) {
  if (x < BOUNDS[0] || x > BOUNDS[2] || y < BOUNDS[1] || y > BOUNDS[3]) return false;
  for (let k = 0; k < TABLES.length; k++) { const dx = x - TABLES[k][0], dy = y - TABLES[k][1]; if (dx * dx + dy * dy < R_TABLE * R_TABLE) return false; }
  for (let k = 0; k < TREES.length; k++) { const dx = x - TREES[k][0], dy = y - TREES[k][1]; if (dx * dx + dy * dy < R_TREE * R_TREE) return false; }
  for (let k = 0; k < SHADES.length; k++) { const dx = x - SHADES[k][0], dy = y - SHADES[k][1]; if (dx * dx + dy * dy < R_SHADE * R_SHADE) return false; }
  return !(x > ROOT[0] && x < ROOT[1] && y > ROOT[2] && y < ROOT[3]);
}
// the whole straight segment stays on free gravel (step 8 cm: no obstacle is narrower than 1.2 m, so nothing can be jumped)
function clearPath(x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0, n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / PATH_STEP));
  for (let k = 0; k <= n; k++) { const t = k / n; if (!freeSpot(x0 + dx * t, y0 + dy * t)) return false; }
  return true;
}
// an obstacle-free spot for bird i with a clear straight path from where the bird is now: inside the gravel strip, clear
// of the tables/chairs, sunshades, trees and root sculpture, and clear of the other birds' targets. fly: a longer hop
// (1.2..RANGE) for a flight, otherwise a short walk.
function pick(i, first, fly) {
  const r = seed(i * 131 + (first ? 7 : Math.floor(trips[i]) * 977 + 3));
  const min = fly ? 1.2 : .5, span = fly ? RANGE - min : RANGE * .75, ox = bx[i], oy = bz[i];
  let x = ox, y = oy, tries = 0;
  for (; tries < 80; tries++) {
    const a = r() * Math.PI * 2, d = min + r() * span; x = HOME[i][0] + Math.cos(a) * d; y = HOME[i][1] + Math.sin(a) * d;
    if (!freeSpot(x, y) || !clearPath(ox, oy, x, y)) continue;
    let ok = true;
    for (let j = 0; j < N && ok; j++) if (j !== i && Math.hypot(x - tx[j], y - tz[j]) < .45) ok = false;
    if (ok) break;
  }
  if (tries >= 80) { x = ox; y = oy; }   // no clear spot found: stay where the bird is (always free gravel)
  tx[i] = x; tz[i] = y;
}
function rndWalk(i) { const r = seed(i * 37 + Math.floor((clock + i) * 0.13 * 100)); return .25 + r() * .5; }
function tripRnd(i) { return seed(i * 53 + trips[i] * 211 + 11)(); }
// start a flight from the current spot to the target: the duration comes from the distance (FLY_SPEED, at least FLY_MIN
// seconds), the height varies per hop, the heading is the direction of the target.
function takeOff(i) {
  const dx = tx[i] - bx[i], dz = tz[i] - bz[i], d = Math.hypot(dx, dz);
  fx0[i] = bx[i]; fz0[i] = bz[i]; ft[i] = 0; fd[i] = Math.max(FLY_MIN, d / FLY_SPEED + .7);
  const r = seed(i * 71 + Math.floor(trips[i]) * 389 + 5); fh[i] = .95 + r() * .55;
  mode[i] = 3; tm[i] = 0; tilt[i] = 0; roll[i] = 0; bob[i] = 0; headPitch[i] = 0; headYaw[i] = 0; phase[i] = 0; fphase[i] = i * 1.7;
}
function place(i) {
  bx[i] = HOME[i][0]; bz[i] = HOME[i][1]; yaw[i] = (i * 2.39996) % 6.283; mode[i] = i % 3; tm[i] = i * .7; phase[i] = i * 1.3;
  sy[i] = 0; ft[i] = 0; fd[i] = 0; fh[i] = 1.2; bob[i] = 0; tilt[i] = 0; roll[i] = 0; fphase[i] = 0; headPitch[i] = 0; headYaw[i] = 0;
  wingL[i] = 1.12; wingR[i] = -1.12; trips[i] = 0; tx[i] = 0; tz[i] = 0; pick(i, true, false);   // first target: a valid spot near home
}

// merge [geometry, matrix, colour] into one BufferGeometry with positions, normals, vertex colours and indices
function merge(list) {
  let nv = 0, ni = 0;
  for (const [g] of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Float32Array(nv * 3), idx = new Uint16Array(ni);
  const v = new THREE.Vector3(), nm = new THREE.Matrix3(), c = new THREE.Color();
  let vo = 0, io = 0;
  for (const [g, m, hex] of list) {
    const p = g.attributes.position, n = g.attributes.normal, gi = g.index; nm.getNormalMatrix(m); c.setHex(hex);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m); pos[(vo + i) * 3] = v.x; pos[(vo + i) * 3 + 1] = v.y; pos[(vo + i) * 3 + 2] = v.z;
      v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); nor[(vo + i) * 3] = v.x; nor[(vo + i) * 3 + 1] = v.y; nor[(vo + i) * 3 + 2] = v.z;
      col[(vo + i) * 3] = c.r; col[(vo + i) * 3 + 1] = c.g; col[(vo + i) * 3 + 2] = c.b;
    }
    if (gi) for (let i = 0; i < gi.count; i++) idx[io + i] = gi.getX(i) + vo; else for (let i = 0; i < p.count; i++) idx[io + i] = vo + i;
    vo += p.count; io += gi ? gi.count : p.count;
  }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3)); out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}
const T = (x, y, z, sx = 1, sy_ = 1, sz = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(sx, sy_, sz));
const RZ = (x, y, z, a, sx = 1, sy_ = 1, sz = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, a)), new THREE.Vector3(sx, sy_, sz));

// one bird, origin at its feet, facing +x. Parts (each its own InstancedMesh, same vertex-coloured material):
//   body  = body ellipsoid (grey) + tail (dark) + legs (dark)
//   head  = head + neck (grey), pivot at the neck (HEAD_X, HEAD_Y, 0): pecking nod and looking around
//   face  = beak + eyes (dark), follows the head (hidden for far birds)
//   wings = left and right wing (dark), each on its shoulder pivot: folded on the ground, beating in flight
function build() {
  const sp = new THREE.SphereGeometry(1, 8, 6), bxg = new THREE.BoxGeometry(1, 1, 1), cone = new THREE.ConeGeometry(1, 1, 6), cyl = new THREE.CylinderGeometry(1, 1, 1, 4);
  const body = merge([
    [sp, T(0, .105, 0, .08, .055, .052), GREY],
    [bxg, RZ(-.085, .125, 0, .35, .07, .012, .035), DARK],
    [cyl, T(.01, .035, .018, .003, .07, .003), DARK], [cyl, T(.01, .035, -.018, .003, .07, .003), DARK]]);
  const head = merge([
    [sp, T(.020, .018, 0, .028, .026, .026), GREY],
    [sp, T(.004, .006, 0, .022, .023, .022), GREY]]);
  const face = merge([
    [cone, RZ(.052, .016, 0, -Math.PI / 2, .008, .020, .008), DARK],
    [sp, T(.044, .023, .0145, .0045, .0045, .0045), DARK], [sp, T(.044, .023, -.0145, .0045, .0045, .0045), DARK]]);
  const wingLg = merge([[bxg, T(-.012, 0, .058, .075, .010, .105), DARK]]);
  const wingRg = merge([[bxg, T(-.012, 0, -.058, .075, .010, .105), DARK]]);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .92, metalness: 0 });
  const mk = g => { const m = new THREE.InstancedMesh(g, mat, N); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; return m; };
  bodyI[0] = mk(body); headI[0] = mk(head); faceI[0] = mk(face); wingLI[0] = mk(wingLg); wingRI[0] = mk(wingRg);
  const g = new THREE.Group(); g.name = 'birds'; g.add(bodyI[0], headI[0], faceI[0], wingLI[0], wingRI[0]); return g;
}

export function init(scene) { if (inited) return; inited = true; sc = scene; for (let i = 0; i < N; i++) place(i); herd = build(); sc.add(herd); }

export function tick(dt, cx, cz, cy = 1.6) {
  if (!inited) return;
  // distance-based gate: the courtyard centre is at plan (21.5, -8.5), the camera's cz is -planY. Far away or below the
  // ground nothing is simulated or uploaded.
  const ddx = cx - CY[0], ddz = cz + CY[1];
  const near = ddx * ddx + ddz * ddz < VIEW_R * VIEW_R && cy > -.5;
  if (!near) { if (herd.visible) herd.visible = false; shown = false; return; }
  herd.visible = true;
  const d = Math.min(.1, dt > 0 ? dt : 0);
  // paused (dt = 0, app2.js passes 0 while the pause menu is open): the pose written last stays, nothing is uploaded.
  // The first tick after the flock comes into view still writes it once (shown is false).
  if (d <= 0 && shown) return;
  clock += d; frame++;
  const force = !shown; shown = true;
  let wrote = false, wroteFace = false; faceDetail = 0;
  for (let i = 0; i < N; i++) {
    const dx = tx[i] - bx[i], dz = tz[i] - bz[i], len = Math.hypot(dx, dz), m = mode[i];
    // per-bird distance from the camera (plan metres: camera planY = -cz)
    const cdx = bx[i] - cx, cdy = bz[i] + cz, dist2 = cdx * cdx + cdy * cdy;
    if (m === 0) {
      // peck: quick dips of the head (smoothstep), the body tips forward a little, tail up; small head turns between pecks
      tm[i] -= d; phase[i] += d * 7.5; const p = Math.max(0, Math.sin(phase[i])), dip = p * p * (3 - 2 * p);
      headPitch[i] = -.98 * dip; headYaw[i] = .16 * Math.sin(phase[i] * .37); tilt[i] = .05 * dip; roll[i] = 0; bob[i] = 0;
      if (tm[i] <= 0) { mode[i] = 1; tm[i] = LOOK + rndWalk(i); yaw[i] = Math.atan2(-(tz[i] - bz[i]), tx[i] - bx[i]); }
    } else if (m === 1) {
      // look around: the head turns and tilts while the body slowly shifts its heading
      tm[i] -= d; phase[i] += d * 1.7; headYaw[i] = .55 * Math.sin(phase[i]) + .14 * Math.sin(phase[i] * 2.3); headPitch[i] = .04 + .10 * Math.sin(phase[i] * 1.7);
      tilt[i] = 0; roll[i] = 0; yaw[i] += Math.sin(phase[i] * .9) * d * .55;
      if (tm[i] <= 0) {
        trips[i]++; pick(i, false, false);
        if (tripRnd(i) < .22) takeOff(i);
        else { mode[i] = 2; tm[i] = WALK + Math.hypot(tx[i] - bx[i], tz[i] - bz[i]) / WALK; }
      }
    } else if (m === 2) {
      // walk: stride bob and a side-to-side waddle, the head bobs forward with every step
      const sp = WALK * d; if (len > 1e-3) { const k = Math.min(1, sp / len); bx[i] += dx * k; bz[i] += dz * k; const yy = Math.atan2(-dz, dx); yaw[i] += wrap(yy - yaw[i]) * Math.min(1, d * 5); }
      phase[i] += d * 13; bob[i] = Math.abs(Math.sin(phase[i])) * .005; roll[i] = Math.sin(phase[i]) * .07; tilt[i] = 0;
      headPitch[i] = -.10 + .12 * Math.sin(phase[i] * 2); headYaw[i] = 0;
      tm[i] -= d;
      if (tm[i] <= 0 || len < .05) {
        trips[i]++;
        if (tripRnd(i) < .30) { pick(i, false, true); takeOff(i); }
        else { mode[i] = 0; tm[i] = PECK + rndWalk(i); }
      }
    } else {
      // flight: ft counts the real elapsed time up to fd (duration from the distance). Height sin^2(pi s): zero vertical
      // speed at take-off and at landing. Horizontal progress smoothstep(s). The wings spread with min(s, 1-s) and beat.
      ft[i] += d; const s = Math.min(1, ft[i] / fd[i]), u = s * s * (3 - 2 * s), sn = Math.sin(Math.PI * s);
      bx[i] = fx0[i] + (tx[i] - fx0[i]) * u; bz[i] = fz0[i] + (tz[i] - fz0[i]) * u;
      sy[i] = fh[i] * sn * sn;
      const ty = Math.atan2(-(tz[i] - fz0[i]), tx[i] - fx0[i]); yaw[i] += wrap(ty - yaw[i]) * Math.min(1, d * 9);
      tilt[i] = .20 * Math.sin(2 * Math.PI * s); roll[i] = 0; bob[i] = 0;
      headPitch[i] = -.06 * Math.cos(Math.PI * s); headYaw[i] = 0;
      fphase[i] += d * 25; const spread = Math.min(1, Math.min(s, 1 - s) * 7), beat = Math.sin(fphase[i]);
      wingL[i] = 1.12 * (1 - spread) + spread * (.10 - beat * .85);
      wingR[i] = -(1.12 * (1 - spread) + spread * (.10 - Math.sin(fphase[i] + .22) * .85));
      if (s >= 1) { sy[i] = 0; tilt[i] = 0; mode[i] = 0; tm[i] = PECK + rndWalk(i); wingL[i] = 1.12; wingR[i] = -1.12; headPitch[i] = 0; }
    }
    // folded wings on the ground breathe a little (and the peck/walk wing angles stay folded)
    if (m !== 3) { const br = .02 * Math.sin(clock * 2.1 + i * 1.7); wingL[i] = 1.12 + br; wingR[i] = -1.12 - br; }
    // distance-based updates: birds farther than FAR_DIST only write their matrices on even ticks (state still advances
    // every tick); when the whole flock is far, a buffer upload happens every other tick instead of every tick
    if (!force && (frame & 1) && dist2 > FAR_DIST * FAR_DIST) continue;
    // whole bird: position, yaw, flight tilt / peck counter-tilt, waddle roll
    E.set(roll[i], yaw[i], tilt[i], 'YXZ'); Q.setFromEuler(E); P.set(bx[i], sy[i] + bob[i], bz[i]); M.compose(P, Q, ONE);
    bodyI[0].setMatrixAt(i, M);
    // head on its neck pivot: yaw (look around) then nod (peck / flight)
    Ep.set(0, headYaw[i], headPitch[i], 'YZX'); Qp.setFromEuler(Ep); Pp.set(HEAD_X, HEAD_Y, 0); Mp.compose(Pp, Qp, ONE); Mh.multiplyMatrices(M, Mp);
    headI[0].setMatrixAt(i, Mh); wrote = true;
    if (dist2 <= DETAIL_DIST * DETAIL_DIST) { faceI[0].setMatrixAt(i, Mh); wroteFace = true; faceDetail++; } else faceI[0].setMatrixAt(i, ZERO);
    // left wing (+z) and right wing (-z) on their shoulders, each beating about the bird's x axis
    Ep.set(wingL[i], 0, 0, 'XYZ'); Qp.setFromEuler(Ep); Pp.set(SH_X, SH_Y, SH_Z); Mp.compose(Pp, Qp, ONE); Ml.multiplyMatrices(M, Mp); wingLI[0].setMatrixAt(i, Ml);
    Ep.set(wingR[i], 0, 0, 'XYZ'); Qp.setFromEuler(Ep); Pp.set(SH_X, SH_Y, -SH_Z); Mp.compose(Pp, Qp, ONE); Mr.multiplyMatrices(M, Mp); wingRI[0].setMatrixAt(i, Mr);
  }
  if (wrote) { bodyI[0].instanceMatrix.needsUpdate = true; headI[0].instanceMatrix.needsUpdate = true; wingLI[0].instanceMatrix.needsUpdate = true; wingRI[0].instanceMatrix.needsUpdate = true; }
  // the tiny face part (beak + eyes) is only drawn and uploaded while a bird is within DETAIL_DIST: no draw call, no
  // upload and 36% fewer bird triangles when the flock is seen from farther away (the other parts keep the silhouette)
  const showFace = faceDetail > 0;
  if (faceI[0].visible !== showFace) faceI[0].visible = showFace;
  if (wroteFace) { faceI[0].instanceMatrix.needsUpdate = true; faceUploads++; }
  if (wrote || wroteFace) writes++;
}

export const debug = {
  get n() { return N; }, get mode() { return Array.from(mode); }, get pos() { return Array.from(bx).map((v, i) => [v, bz[i], sy[i]]); },
  get alt() { return Array.from(sy); }, get ft() { return Array.from(ft); }, get fd() { return Array.from(fd); }, get height() { return Array.from(fh); },
  get headPitch() { return Array.from(headPitch); }, get headYaw() { return Array.from(headYaw); }, get wingL() { return Array.from(wingL); }, get wingR() { return Array.from(wingR); },
  get target() { return Array.from(bx).map((v, i) => [tx[i], tz[i]]); }, get trips() { return Array.from(trips); },
  get visible() { return !!herd && herd.visible; }, get parts() { return herd ? herd.children.length : 0; }, get frame() { return frame; }, get detail() { return faceDetail; }, get writes() { return writes; },
  get faceVisible() { return !!faceI[0] && faceI[0].visible; }, get faceUploads() { return faceUploads; },
  get tables() { return TABLES; }, get bounds() { return BOUNDS; }, get viewR() { return VIEW_R; }, get detailDist() { return DETAIL_DIST; }, get farDist() { return FAR_DIST; },
  get home() { return HOME; }, get obstacles() { return {tables: TABLES, shades: SHADES, trees: TREES, root: ROOT, rTable: R_TABLE, rTree: R_TREE, rShade: R_SHADE}; },
};
