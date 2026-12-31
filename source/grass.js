// Phase 5B.4 short lawn grass: unbiased deterministic distribution on the original 0 Around|o_turf lawn
// (see grass_core.js), near instanced 3D tufts (10 curved blades, 40 tris), medium 3-plane baked alpha-card clusters
// (6 tris) and far turf only. Candidate storage is typed arrays; updates walk only the visible cells of a uniform
// grid, rebuild only when the camera position, orientation, height or projection changed, and upload only the
// written part of each buffer.
import * as THREE from 'three';
import {time, WIND} from './nature.js';
import * as files from './files.js';
import {CENTRE, R0, R1, GRASS_SEED, rng32, sampleLawnCore, buildCandidateGrid} from './grass_core.js';

let sc = null, cam = null, R = null, ready = false;
let cfg = null, pool = null, grid = null, nearMesh = null, medMesh = null;
// Persistent instance slots: a candidate keeps its slot while it stays visible, so a camera step only uploads the
// instances that entered/left the visible set or changed fade scale instead of re-sending every visible instance.
let slots = null, markN = null, markM = null, gen = 0;
function makeSlots(cap, n) {
  return {cap, slotOf: new Int32Array(n).fill(-1), cand: new Int32Array(cap).fill(-1), fade: new Float32Array(cap),
    dirtyM: new Uint8Array(cap), dirtyC: new Uint8Array(cap), wantI: new Int32Array(cap), wantF: new Float32Array(cap), wantN: 0, count: 0};
}
function writeSlot(mesh, j, c, f, near, color) {
  const x = pool.X[c], y = pool.Y[c], z = pool.Z[c], t = pool.TINT[c], h = pool.HUE[c];
  if (near) {
    const s = f * pool.SH[c], sw = pool.SW[c] * (0.25 + 0.75 * f);
    _q.setFromAxisAngle(UP, pool.ROT[c]); _p.set(x, y + 0.001, z); _s.set(sw, s, sw);
    _m.compose(_p, _q, _s); _m.toArray(mesh.instanceMatrix.array, j * 16);
    if (color) { _col.setRGB(t * (0.93 + 0.12 * h), t * 1.01, t * (0.90 + 0.10 * (1 - h))); mesh.setColorAt(j, _col); }
  } else {
    const s = f * pool.SH[c] * 1.12, sw = pool.SW[c] * (pool.RANK[c] === 0 ? 1.12 : 1.0) * f;
    _q.setFromAxisAngle(UP, pool.ROT[c] + 0.35); _p.set(x, y + 0.002, z); _s.set(sw, s * 1.12, sw);
    _m.compose(_p, _q, _s); _m.toArray(mesh.instanceMatrix.array, j * 16);
    if (color) { _col.setRGB(t * (0.94 + 0.10 * h), t * 1.0, t * (0.88 + 0.10 * (1 - h))); mesh.setColorAt(j, _col); }
  }
}
// Coalesce dirty slots into a few contiguous upload ranges (small gaps are cheaper to resend than extra calls).
function uploadRanges(attr, flags, count, stride, gap = 48) {
  if (!count) return 0;
  let n = 0, i = 0;
  while (i < count) {
    while (i < count && !flags[i]) i++;
    if (i >= count) break;
    const start = i; let end = i; flags[i] = 0; i++;
    while (i < count) {
      if (flags[i]) { flags[i] = 0; end = i; i++; continue; }
      let k = i; while (k < count && !flags[k] && k - i < gap) k++;
      if (k < count && flags[k]) i = k; else break;
    }
    attr.addUpdateRange(start * stride, (end - start + 1) * stride); n++;
  }
  if (n) attr.needsUpdate = true;
  return n;
}
function syncMesh(mesh, st, genVal, near) {
  const cap = st.cap, cand = st.cand, slotOf = st.slotOf, fade = st.fade, dM = st.dirtyM, dC = st.dirtyC;
  const mark = near ? markN : markM;
  let count = st.count, slot = 0;
  // survivors keep their slots; each removed candidate is replaced by the last active slot (one copy per removal)
  while (slot < count) {
    const c = cand[slot];
    if (mark[c] === genVal) { slot++; continue; }
    slotOf[c] = -1;
    let last = count - 1;
    while (last > slot && mark[cand[last]] !== genVal) { slotOf[cand[last]] = -1; cand[last] = -1; count--; last--; }
    if (last === slot) { cand[slot] = -1; count--; break; }
    const c2 = cand[last];
    cand[slot] = c2; slotOf[c2] = slot; fade[slot] = fade[last];
    mesh.instanceMatrix.array.copyWithin(slot * 16, last * 16, last * 16 + 16);
    mesh.instanceColor.array.copyWithin(slot * 3, last * 3, last * 3 + 3);
    dM[slot] = 1; dC[slot] = 1; cand[last] = -1; count--; slot++;
  }
  const wn = st.wantN, WI = st.wantI, WF = st.wantF;
  for (let k = 0; k < wn; k++) {
    const c = WI[k], f = WF[k]; let j = slotOf[c];
    if (j < 0) {
      if (count >= cap) continue;
      j = count++; cand[j] = c; slotOf[c] = j; fade[j] = f;
      writeSlot(mesh, j, c, f, near, true); dM[j] = 1; dC[j] = 1;
    } else if (Math.abs(fade[j] - f) > 0.0008) {
      fade[j] = f; writeSlot(mesh, j, c, f, near, false); dM[j] = 1;
    }
  }
  st.count = count; mesh.count = count; mesh.visible = count > 0;
  return uploadRanges(mesh.instanceMatrix, dM, count, 16) + uploadRanges(mesh.instanceColor, dC, count, 3);
}
const last = {x: 1e9, y: 1e9, z: 1e9, yaw: 0, pitch: 0, p0: 0, p5: 0, pw: 0, ph: 0, init: false};
const stats = {updates: 0, uploads: 0, near: 0, med: 0, candidates: 0, proposals: 0, nearTris: 0, medTris: 0, draws: 0,
  cells: 0, cellsInFrustum: 0, visited: 0, initMs: 0, lastMs: 0, maxMs: 0, recent: [], radii: null};
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
const _sp = new THREE.Sphere(), _fr = new THREE.Frustum(), _pm = new THREE.Matrix4(), _col = new THREE.Color();
const _fw = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);
const TAU = Math.PI * 2;
const smooth01 = x => { const t = x < 0 ? 0 : x > 1 ? 1 : x; return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- geometry: near 3D tufts
// Original Tuft | fescue & thatch: ~0.232 x 0.219 x 0.067 m, 301 verts / 215 tris. The browser tuft keeps that
// scale and silhouette with 10 curved, tapered two-segment blades (8 green, one young short blade, 2 dry
// late-growth blades) radiating from a small clump with natural lean, twist and droop; vertex colours carry
// the root contact shade and per-blade variation, instance colour adds spatial variation.
function tuftGeometry() {
  const rnd = rng32(GRASS_SEED + 11);
  const nGreen = 8, nDry = 2, nBlades = nGreen + nDry, H = 0.090;
  const P = [], C = [], G = [], PH = [], I = [];
  const root = [0.024, 0.044, 0.014], mid = [0.090, 0.170, 0.045], tip = [0.270, 0.350, 0.110];
  const dryRoot = [0.085, 0.068, 0.026], dryMid = [0.240, 0.200, 0.075], dryTip = [0.490, 0.415, 0.190];
  const youngRoot = [0.040, 0.070, 0.020], youngMid = [0.130, 0.215, 0.055], youngTip = [0.330, 0.410, 0.130];
  function blade(k, dry, young) {
    const a = k * 2.39996 + 0.37 + (rnd() - 0.5) * 0.6;
    const r = 0.006 + 0.042 * Math.sqrt((k + 0.5) / nBlades) + rnd() * 0.006; // clump base radius
    const hs = dry ? 1.12 : young ? 0.66 : 1.0;
    const h = H * (0.66 + 0.62 * rnd()) * hs;
    const lean = (0.028 + 0.056 * rnd()) * (dry ? 1.22 : young ? 0.7 : 1.0);
    const w = (dry ? 0.0024 : 0.0032 + 0.0023 * rnd()) * (young ? 0.82 : 1.0);
    const c = Math.cos(a), s = Math.sin(a), side = [-s, c];
    const phase = rnd() * TAU, twist = (rnd() - 0.5) * 0.022, droop = dry ? 0.24 : young ? 0.10 : 0.15;
    const cr = dry ? dryRoot : young ? youngRoot : root, cm = dry ? dryMid : young ? youngMid : mid, ct = dry ? dryTip : young ? youngTip : tip;
    const base = P.length / 3;
    const rows = [[0.0, 0.0, 0.92, 0.60], [0.52, 0.46, 0.74, 0.88], [1.0, 1.0, 0.10, 1.0]];
    for (let j = 0; j < 3; j++) {
      const [u, bend, wf, shade] = rows[j];
      const reach = r + lean * bend + (j === 2 ? twist : 0);
      const lat = twist * u * u;
      const y = h * (u * 1.08 - droop * u * u);
      const ww = w * wf;
      for (let e = -1; e <= 1; e += 2) {
        P.push(reach * c - lat * s + e * ww * side[0], y, reach * s + lat * c + e * ww * side[1]);
        const col = j === 0 ? cr : j === 1 ? cm : ct, v = (0.88 + 0.24 * rnd()) * shade;
        C.push(col[0] * v, col[1] * v, col[2] * v);
        G.push(u); PH.push(phase);
      }
    }
    I.push(base, base + 1, base + 3, base, base + 3, base + 2);
    I.push(base + 2, base + 3, base + 5, base + 2, base + 5, base + 4);
  }
  for (let k = 0; k < nGreen; k++) blade(k, false, k === 0);
  for (let k = 0; k < nDry; k++) blade(nGreen + k, true, false);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  geo.setAttribute('aGrow', new THREE.Float32BufferAttribute(G, 1));
  geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(PH, 1));
  geo.setIndex(I);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

// ---------------------------------------------------------------- geometry: medium card cluster
// Atlas o_grasscard: 512x128 RGBA, left half = original tuft front view, right half = side view.
// Three crossed quads (0, 60, 120 degrees, 6 triangles) give the cluster volume from every direction.
function cardGeometry() {
  const W = 0.34, H = 0.17;
  const P = [], U = [], C = [], G = [], PH = [], I = [];
  function quad(ang, u0, u1, base) {
    const c = Math.cos(ang), s = Math.sin(ang), dx = c * W * 0.5, dz = s * W * 0.5;
    P.push(-dx, 0, -dz, dx, 0, dz, dx, H, dz, -dx, H, -dz);
    U.push(u0, 1, u1, 1, u1, 0, u0, 0);
    C.push(0.62, 0.62, 0.62, 0.62, 0.62, 0.62, 1, 1, 1, 1, 1, 1);
    G.push(0, 0, 1, 1); PH.push(0, 0, 0, 0);
    I.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  quad(0, 0.0, 0.5, 0);
  quad(Math.PI / 3, 0.5, 1.0, 4);
  quad(2 * Math.PI / 3, 0.0, 0.5, 8);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  geo.setAttribute('aGrow', new THREE.Float32BufferAttribute(G, 1));
  geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(PH, 1));
  geo.setIndex(I);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

// ---------------------------------------------------------------- wind shader (GPU vertex animation)
function windMaterial(base, card) {
  const m = base;
  const key = 'p5b4grass' + (card ? 'C' : 'N');
  m.onBeforeCompile = s => {
    s.uniforms.uT = time;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uT;\nattribute float aGrow;\nattribute float aPhase;\n' + WIND)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        {
          vec3 wp = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.)).xyz;
          mat3 im = mat3(instanceMatrix);
          vec2 lw = vec2(dot(im[0].xz, WD), dot(im[2].xz, WD));
          lw = normalize(lw + vec2(1e-5));
          float g = gustAt(wp.xz, uT);
          float ph = aPhase + fract(sin(dot(wp.xz, vec2(12.99, 78.23))) * 437.58) * 6.2832;
          float sw = sin(uT * 2.35 + ph) + .35 * sin(uT * 4.9 + ph * 1.7);
          float amp = aGrow * aGrow * (${card ? '0.014' : '0.010'} + ${card ? '0.026' : '0.022'} * g) * (.55 + .45 * sw);
          transformed.xz += lw * amp;
          transformed.y -= amp * amp * 2.2;
        }`);
  };
  m.customProgramCacheKey = () => key;
  return m;
}

function materialNear() {
  const m = new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.82, metalness: 0, side: THREE.DoubleSide, color: 0xffffff});
  m.name = 'p5b4grass-near';
  return windMaterial(m, false);
}
function materialCard() {
  const map = files.pic('o_grasscard');
  map.anisotropy = Math.min(4, R.capabilities.getMaxAnisotropy());
  const m = new THREE.MeshStandardMaterial({map, vertexColors: true, alphaTest: 0.42, transparent: false, side: THREE.DoubleSide, roughness: 0.86, metalness: 0, color: 0xffffff});
  m.name = 'p5b4grass-card';
  return windMaterial(m, true);
}

// ---------------------------------------------------------------- lawn mesh -> triangles + open boundary edges
function extractLawn(by) {
  const lawn = (by && (by['0 Around|o_turf'] || by['0_Around|o_turf'])) || (sc && (sc.getObjectByName('0_Around|o_turf') || sc.getObjectByName('0 Around|o_turf')));
  let mesh = null;
  if (lawn) { if (lawn.isMesh) mesh = lawn; else lawn.traverse(o => { if (o.isMesh && !mesh) mesh = o; }); }
  if (!mesh) return null;
  mesh.updateWorldMatrix(true, false);
  const g = mesh.geometry, pos = g.attributes.position, idx = g.index, mw = mesh.matrixWorld;
  const n = idx ? idx.count : pos.count;
  const tris = new Float32Array(n * 3); // 9 floats per triangle: world x, y, z
  const e = mw.elements, wv = new Map();
  const vert = i => {
    let v = wv.get(i);
    if (!v) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); v = [x * e[0] + y * e[4] + z * e[8] + e[12], x * e[1] + y * e[5] + z * e[9] + e[13], x * e[2] + y * e[6] + z * e[10] + e[14]]; wv.set(i, v); }
    return v;
  };
  const edges = new Map();
  const edge = (i, j) => { const k = i < j ? i + '_' + j : j + '_' + i; edges.set(k, (edges.get(k) || 0) + 1); };
  for (let t = 0; t < n; t += 3) {
    const ia = idx ? idx.getX(t) : t, ib = idx ? idx.getX(t + 1) : t + 1, ic = idx ? idx.getX(t + 2) : t + 2;
    const a = vert(ia), b = vert(ib), c = vert(ic), o = t * 3;
    tris[o] = a[0]; tris[o + 1] = a[1]; tris[o + 2] = a[2]; tris[o + 3] = b[0]; tris[o + 4] = b[1]; tris[o + 5] = b[2]; tris[o + 6] = c[0]; tris[o + 7] = c[1]; tris[o + 8] = c[2];
    edge(ia, ib); edge(ib, ic); edge(ic, ia);
  }
  const segs = [];
  for (const [k, c] of edges) if (c === 1) { const [i, j] = k.split('_'); const p = wv.get(+i), q = wv.get(+j); if (p && q) segs.push(p[0], p[2], q[0], q[2]); }
  return {tris, segs: Float32Array.from(segs)};
}

// ---------------------------------------------------------------- init / update
export function init({sc: scene, by, camera, R: renderer}) {
  sc = scene; cam = camera; R = renderer;
  const tInit = performance.now();
  const lean = files.card.lean || innerWidth < 800;
  cfg = lean
    ? {density: 38.0, rNear: 3.6, rFar: 10.5, fade: 0.5, outPad: 0.3, fadeOut: 0.8, shadows: false, nearCap: 1200, medCap: 5000, move: 0.40, moveY: 0.30, turn: 0.06, cell: 2.0}
    : {density: 76.0, rNear: 4.6, rFar: 18.0, fade: 0.7, outPad: 0.5, fadeOut: 1.2, shadows: true, nearCap: 2600, medCap: 10000, move: 0.35, moveY: 0.25, turn: 0.05, cell: 2.0};
  const lawn = extractLawn(by);
  if (!lawn) { console.warn('p5b4 grass: 0 Around|o_turf lawn mesh not found'); ready = false; return; }
  const t0 = performance.now();
  const p = sampleLawnCore({tris: lawn.tris, segs: lawn.segs, density: cfg.density, cx: CENTRE.x, cz: CENTRE.z, r0: R0, r1: R1, seed: GRASS_SEED, bandStats: true});
  const sampleMs = performance.now() - t0;
  pool = p;
  if (!p.n) { ready = false; return; }
  grid = buildCandidateGrid(p.X, p.Z, p.n, cfg.cell);
  let yMin = 1e9, yMax = -1e9; for (let i = 0; i < p.n; i++) { const y = p.Y[i]; if (y < yMin) yMin = y; if (y > yMax) yMax = y; }
  grid.yMin = yMin; grid.yMax = yMax;
  stats.candidates = p.n; stats.proposals = p.proposals; stats.radii = {near: cfg.rNear, far: cfg.rFar, density: cfg.density};
  stats.cells = grid.nx * grid.nz; stats.initMs = +(sampleMs + (performance.now() - t0)).toFixed(1);
  // FNV-1a over the candidate arrays (deterministic regeneration check)
  let hash = 0x811c9dc5;
  for (const A of [p.X, p.Y, p.Z, p.ROT, p.SH, p.SW, p.RANK, p.TINT, p.HUE]) {
    const u = new Uint8Array(A.buffer, A.byteOffset, A.byteLength);
    for (let i = 0; i < u.length; i++) { hash ^= u[i]; hash = Math.imul(hash, 0x01000193); }
  }
  stats.hash = (hash >>> 0).toString(16);
  // near: one tuft InstancedMesh (40 tris per instance)
  nearMesh = new THREE.InstancedMesh(tuftGeometry(), materialNear(), cfg.nearCap);
  nearMesh.name = 'p5b4grass-near'; nearMesh.count = 0; nearMesh.frustumCulled = false; nearMesh.matrixAutoUpdate = false;
  nearMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  nearMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cfg.nearCap * 3), 3);
  nearMesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
  nearMesh.castShadow = !!cfg.shadows; nearMesh.receiveShadow = true; nearMesh.visible = false;
  sc.add(nearMesh);
  // medium: one three-plane card InstancedMesh (6 tris per cluster)
  medMesh = new THREE.InstancedMesh(cardGeometry(), materialCard(), cfg.medCap);
  medMesh.name = 'p5b4grass-medium'; medMesh.count = 0; medMesh.frustumCulled = false; medMesh.matrixAutoUpdate = false;
  medMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  medMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cfg.medCap * 3), 3);
  medMesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
  medMesh.castShadow = false; medMesh.receiveShadow = true; medMesh.visible = false;
  sc.add(medMesh);
  stats.nearTris = 40; stats.medTris = 6;
  slots = {near: makeSlots(cfg.nearCap, p.n), med: makeSlots(cfg.medCap, p.n)};
  markN = new Int32Array(p.n); markM = new Int32Array(p.n); gen = 0;
  ready = true;
  update(camera, true);
  stats.initMs = +(sampleMs + (performance.now() - t0)).toFixed(1);
  void tInit;
}

export function update(camera, force = false) {
  if (!ready || !pool || !pool.n) return false;
  camera.updateMatrixWorld();
  const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
  const me = camera.matrixWorld.elements, fw = _fw.set(-me[8], -me[9], -me[10]);
  const yaw = Math.atan2(fw.x, fw.z), pitch = Math.asin(fw.y < -1 ? -1 : fw.y > 1 ? 1 : fw.y);
  const pm = camera.projectionMatrix.elements, p0 = pm[0], p5 = pm[5];
  const pw = R.domElement.width, ph = R.domElement.height;
  if (!force && last.init) {
    const dx = cx - last.x, dy = cy - last.y, dz = cz - last.z;
    if (dx * dx + dz * dz <= cfg.move * cfg.move && dy <= cfg.moveY && dy >= -cfg.moveY &&
        Math.abs(yaw - last.yaw) + Math.abs(pitch - last.pitch) <= cfg.turn &&
        p0 === last.p0 && p5 === last.p5 && pw === last.pw && ph === last.ph) return false;
  }
  last.x = cx; last.y = cy; last.z = cz; last.yaw = yaw; last.pitch = pitch; last.p0 = p0; last.p5 = p5; last.pw = pw; last.ph = ph; last.init = true;
  const t0 = performance.now();
  _pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  _fr.setFromProjectionMatrix(_pm);
  const rn = cfg.rNear, fade = cfg.fade, fadeOut = cfg.fadeOut, rfEnd = cfg.rFar + cfg.outPad;
  const rLim2 = rfEnd * rfEnd, fadeBandStart = rn - fade, rankNear = rn + 3.0;
  const g = grid, cell = g.cell, nx = g.nx, nz = g.nz, start = g.start, items = g.items;
  const half = cell * 0.5, yMid = (g.yMin + g.yMax) * 0.5, yHalf = (g.yMax - g.yMin) * 0.5;
  const cellR = Math.sqrt(2 * half * half + yHalf * yHalf) + 0.38;
  const gx0 = Math.max(0, Math.floor((cx - rfEnd - g.x0) / cell)), gx1 = Math.min(nx - 1, Math.floor((cx + rfEnd - g.x0) / cell));
  const gz0 = Math.max(0, Math.floor((cz - rfEnd - g.z0) / cell)), gz1 = Math.min(nz - 1, Math.floor((cz + rfEnd - g.z0) / cell));
  const X = pool.X, Y = pool.Y, Z = pool.Z, RANK = pool.RANK;
  gen += 2; const genN = gen, genM = gen + 1;
  const wN = slots.near, wM = slots.med; wN.wantN = 0; wM.wantN = 0;
  let cells = 0, cellsFr = 0, visited = 0;
  for (let gz = gz0; gz <= gz1; gz++) for (let gx = gx0; gx <= gx1; gx++) {
    const ccx = g.x0 + (gx + 0.5) * cell, ccz = g.z0 + (gz + 0.5) * cell;
    const ddx = ccx - cx, ddz = ccz - cz, adx = ddx < 0 ? -ddx : ddx, adz = ddz < 0 ? -ddz : ddz;
    const ex = adx - half, ez = adz - half, ex2 = ex > 0 ? ex : 0, ez2 = ez > 0 ? ez : 0;
    if (ex2 * ex2 + ez2 * ez2 > rLim2) continue;
    cells++;
    _sp.center.set(ccx, yMid, ccz); _sp.radius = cellR;
    if (!_fr.intersectsSphere(_sp)) continue;
    cellsFr++;
    const c = gz * nx + gx;
    for (let k = start[c], e = start[c + 1]; k < e; k++) {
      const i = items[k]; visited++;
      const x = X[i], y = Y[i], z = Z[i];
      const qx = x - cx, qz = z - cz, d2 = qx * qx + qz * qz;
      if (d2 > rLim2) continue;
      const qy = y + 0.05 - cy, d = Math.sqrt(d2 + qy * qy);
      // near tufts: full to rNear - fade, shrinking to zero at rNear
      if (d < rn) {
        const fadeN = smooth01((rn - d) / fade);
        if (fadeN > 0.02 && wN.wantN < cfg.nearCap) {
          _sp.center.set(x, y + 0.06, z); _sp.radius = 0.16;
          if (_fr.intersectsSphere(_sp)) { const q = wN.wantN++; wN.wantI[q] = i; wN.wantF[q] = fadeN; markN[i] = genN; }
        }
      }
      // medium cards: grow from rNear - fade, full to rFar, fade to zero at rFar + outPad
      if (d <= rfEnd && (RANK[i] === 0 || d <= rankNear)) {
        const inF = smooth01((d - fadeBandStart) / fade), outF = smooth01((rfEnd - d) / fadeOut), f = inF * outF;
        if (f > 0.02 && wM.wantN < cfg.medCap) {
          _sp.center.set(x, y + 0.085, z); _sp.radius = 0.24;
          if (_fr.intersectsSphere(_sp)) { const q = wM.wantN++; wM.wantI[q] = i; wM.wantF[q] = f; markM[i] = genM; }
        }
      }
    }
  }
  // update persistent slots and upload only the changed ranges
  let uploads = 0;
  uploads += syncMesh(nearMesh, wN, genN, true);
  uploads += syncMesh(medMesh, wM, genM, false);
  const nc = wN.count, mc = wM.count;
  stats.updates++; stats.uploads += uploads; stats.near = nc; stats.med = mc; stats.draws = (nc > 0 ? 1 : 0) + (mc > 0 ? 1 : 0);
  stats.cells = cells; stats.cellsInFrustum = cellsFr; stats.visited = visited;
  stats.lastMs = +(performance.now() - t0).toFixed(2);
  stats.recent.push(stats.lastMs); if (stats.recent.length > 32) stats.recent.shift();
  if (stats.lastMs > stats.maxMs) stats.maxMs = stats.lastMs;
  return true;
}

export function debug() {
  return {
    ready, candidates: pool ? pool.n : 0, proposals: pool ? pool.proposals : 0, expected: pool ? +pool.expected.toFixed(1) : 0,
    area: pool ? pool.areaSum : 0, integral: pool ? pool.integral : 0, boundary: pool ? pool.boundary : 0,
    rejected: pool ? pool.rejected : null, bands: pool && pool.bands ? pool.bands : null,
    near: stats.near, med: stats.med, draws: stats.draws, updates: stats.updates, uploads: stats.uploads,
    radii: stats.radii, poolTarget: pool ? pool.n : 0, poolTries: pool ? pool.proposals : 0,
    nearTris: stats.nearTris, medTris: stats.medTris, visibleTris: stats.near * 40 + stats.med * 6,
    cells: stats.cells, cellsInFrustum: stats.cellsInFrustum, visited: stats.visited, gridCells: grid ? grid.nx * grid.nz : 0,
    initMs: stats.initMs, lastMs: stats.lastMs, maxMs: stats.maxMs, recentMs: stats.recent.slice(), hash: stats.hash, cfg: cfg && {...cfg}
  };
}
export const state = {get ready() { return ready; }};
// read-only handles for the regression tests
export const data = {get pool() { return pool; }, get grid() { return grid; }, get cfg() { return cfg; }};
