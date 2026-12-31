// Phase 5B.4 short lawn grass core: deterministic, area-weighted distribution on the original lawn mesh,
// boundary index and candidate spatial grid. No three.js or DOM imports so it can be unit-tested in Node.

export const GRASS_SEED = 133703;
// Original Geometry Nodes distribution: plan centre (6, -25), full density to 40 m, linear fade to 78 m.
// three.js world: x = plan x, z = -plan y.
export const CENTRE = {x: 6.0, z: 25.0};
export const R0 = 40.0, R1 = 78.0;

export function rng32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// Radial density falloff of the original GN group: 1 inside R0, linear to 0 at R1, 0 outside.
export function fadeAt(r, r0 = R0, r1 = R1) { return r <= r0 ? 1 : r >= r1 ? 0 : (r1 - r) / (r1 - r0); }

export const BANDS = [[0, 40], [40, 50], [50, 60], [60, 70], [70, 78], [78, 1e9]];

// ---------------------------------------------------------------- boundary segments (uniform grid)
// segs: Float32Array of 4 values per segment [x1, z1, x2, z2] (world xz). Returns a CSR grid over cells.
export function buildBoundaryGrid(segs, cell = 1.0) {
  const nseg = (segs.length / 4) | 0;
  if (!nseg) return {cell, x0: 0, z0: 0, nx: 0, nz: 0, start: new Int32Array(1), items: new Uint32Array(0), nseg: 0};
  let minx = 1e30, maxx = -1e30, minz = 1e30, maxz = -1e30;
  for (let s = 0; s < nseg; s++) {
    const o = s * 4, ax = segs[o], az = segs[o + 1], bx = segs[o + 2], bz = segs[o + 3];
    if (ax < minx) minx = ax; if (ax > maxx) maxx = ax; if (bx < minx) minx = bx; if (bx > maxx) maxx = bx;
    if (az < minz) minz = az; if (az > maxz) maxz = az; if (bz < minz) minz = bz; if (bz > maxz) maxz = bz;
  }
  const pad = 0.05; // segment AABB padding so cells touching a segment's corner are always found
  minx -= pad; maxx += pad; minz -= pad; maxz += pad;
  const nx = Math.max(1, Math.ceil((maxx - minx) / cell)), nz = Math.max(1, Math.ceil((maxz - minz) / cell));
  const count = new Int32Array(nx * nz + 1);
  const range = (s) => {
    const o = s * 4, ax = segs[o], az = segs[o + 1], bx = segs[o + 2], bz = segs[o + 3];
    const x0 = Math.max(0, Math.floor((Math.min(ax, bx) - pad - minx) / cell)), x1 = Math.min(nx - 1, Math.floor((Math.max(ax, bx) + pad - minx) / cell));
    const z0 = Math.max(0, Math.floor((Math.min(az, bz) - pad - minz) / cell)), z1 = Math.min(nz - 1, Math.floor((Math.max(az, bz) + pad - minz) / cell));
    return [x0, x1, z0, z1];
  };
  for (let s = 0; s < nseg; s++) {
    const [x0, x1, z0, z1] = range(s);
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) count[z * nx + x + 1]++;
  }
  for (let i = 0; i < nx * nz; i++) count[i + 1] += count[i];
  const start = count; // start[cell] .. start[cell+1]
  const items = new Uint32Array(start[nx * nz]);
  const fill = new Int32Array(nx * nz);
  for (let s = 0; s < nseg; s++) {
    const [x0, x1, z0, z1] = range(s);
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { const c = z * nx + x; items[start[c] + fill[c]++] = s; }
  }
  return {cell, x0: minx, z0: minz, nx, nz, start, items, nseg};
}

// Distance from (x, z) to the nearest boundary segment. Segments are bucketed per cell; the 3x3 neighbourhood
// covers at least one cell width, so when no segment is found there the distance is at least `cell` (>= 1 m).
export function edgeDistAt(idx, segs, x, z) {
  const {cell, x0, z0, nx, nz, start, items} = idx;
  if (!idx.nseg) return cell;
  const gx = Math.floor((x - x0) / cell), gz = Math.floor((z - z0) / cell);
  let best = cell * cell;
  const lx = gx - 1 < 0 ? 0 : gx - 1, hx = gx + 1 >= nx ? nx - 1 : gx + 1;
  const lz = gz - 1 < 0 ? 0 : gz - 1, hz = gz + 1 >= nz ? nz - 1 : gz + 1;
  for (let cz = lz; cz <= hz; cz++) for (let cx = lx; cx <= hx; cx++) {
    const c = cz * nx + cx; if (c < 0) continue;
    for (let k = start[c], e = start[c + 1]; k < e; k++) {
      const o = items[k] * 4, ax = segs[o], az = segs[o + 1], dx = segs[o + 2] - ax, dz = segs[o + 3] - az;
      const l2 = dx * dx + dz * dz || 1e-12; let t = ((x - ax) * dx + (z - az) * dz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const qx = ax + dx * t - x, qz = az + dz * t - z, d2 = qx * qx + qz * qz; if (d2 < best) best = d2;
    }
  }
  return Math.sqrt(best);
}

// ---------------------------------------------------------------- unbiased sampling
// tris: flat array of 9 values per triangle [ax,ay,az, bx,by,bz, cx,cy,cz] in three.js world space.
// Each proposal is drawn area-weighted from every triangle that overlaps the density region (bounding-box test,
// never centroid-only) and accepted once with probability fade(r); there is no top-up, so the expected local
// density is density * fade(r) everywhere and 0 outside R1.
export function sampleLawnCore({tris, segs = new Float32Array(0), density, cx = CENTRE.x, cz = CENTRE.z, r0 = R0, r1 = R1,
  seed = GRASS_SEED, edgeReject = 0.015, edgeBand = 0.16, edgeMin = 0.08, bandStats = false}) {
  const ntri = (tris.length / 9) | 0;
  const keep = [], areas = []; let areaSum = 0;
  for (let t = 0; t < ntri; t++) {
    const o = t * 9;
    const ax = tris[o], az = tris[o + 2], bx = tris[o + 3], bz = tris[o + 5], qx = tris[o + 6], qz = tris[o + 8];
    const ar = Math.abs((bx - ax) * (qz - az) - (bz - az) * (qx - ax)) * 0.5;
    if (ar < 1e-6) continue; // degenerate / vertical strip: no walkable lawn area
    // smallest distance from the density centre to the triangle's xz bounding box
    const minx = Math.min(ax, bx, qx), maxx = Math.max(ax, bx, qx), minz = Math.min(az, bz, qz), maxz = Math.max(az, bz, qz);
    const dx = cx < minx ? minx - cx : cx > maxx ? cx - maxx : 0, dz = cz < minz ? minz - cz : cz > maxz ? cz - maxz : 0;
    if (dx * dx + dz * dz >= r1 * r1) continue; // whole triangle outside the density radius
    keep.push(t); areas.push(ar); areaSum += ar;
  }
  const nk = keep.length;
  const cum = new Float64Array(nk);
  for (let i = 0, s = 0; i < nk; i++) { s += areas[i]; cum[i] = s; }

  const proposals = Math.round(density * areaSum); // one proposal per unit of density*area: NO compensation
  const bgrid = buildBoundaryGrid(segs, 1.0);
  const rnd = rng32(seed);
  let cap = Math.max(16, proposals);
  let X = new Float32Array(cap), Y = new Float32Array(cap), Z = new Float32Array(cap), ROT = new Float32Array(cap), SH = new Float32Array(cap), SW = new Float32Array(cap);
  let TINT = new Float32Array(cap), HUE = new Float32Array(cap), RANK = new Uint8Array(cap);
  let n = 0, rejFade = 0, rejEdge = 0;
  const TAU = Math.PI * 2;
  for (let p = 0; p < proposals; p++) {
    const u = rnd() * areaSum;
    let lo = 0, hi = nk - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (cum[mid] < u) lo = mid + 1; else hi = mid; }
    const o = keep[lo] * 9;
    let a = rnd(), b = rnd(); if (a + b > 1) { a = 1 - a; b = 1 - b; }
    const c = 1 - a - b;
    const x = tris[o] * c + tris[o + 3] * a + tris[o + 6] * b;
    const y = tris[o + 1] * c + tris[o + 4] * a + tris[o + 7] * b;
    const z = tris[o + 2] * c + tris[o + 5] * a + tris[o + 8] * b;
    const ddx = x - cx, ddz = z - cz, r = Math.sqrt(ddx * ddx + ddz * ddz);
    const f = fadeAt(r, r0, r1);
    if (rnd() > f) { rejFade++; continue; } // single acceptance test: no retry, no top-up
    const ed = edgeDistAt(bgrid, segs, x, z);
    let es = (ed - edgeReject) / edgeBand; es = es < 0 ? 0 : es > 1 ? 1 : es;
    if (es < edgeMin) { rejEdge++; continue; }
    if (n >= cap) { // grow (only possible when proposals is very small)
      cap *= 2;
      const g = (A, Ctor) => { const B = new Ctor(cap); B.set(A); return B; };
      X = g(X, Float32Array); Y = g(Y, Float32Array); Z = g(Z, Float32Array); ROT = g(ROT, Float32Array); SH = g(SH, Float32Array); SW = g(SW, Float32Array);
      TINT = g(TINT, Float32Array); HUE = g(HUE, Float32Array); RANK = g(RANK, Uint8Array);
    }
    const edgeScale = 0.25 + 0.75 * es;
    X[n] = x; Y[n] = y; Z[n] = z;
    ROT[n] = rnd() * TAU;
    SH[n] = (0.74 + rnd() * 0.52) * edgeScale;
    SW[n] = (0.86 + rnd() * 0.30) * edgeScale;
    RANK[n] = rnd() < 0.34 ? 0 : 1;
    TINT[n] = 0.82 + rnd() * 0.30;
    HUE[n] = rnd();
    n++;
  }
  const out = {n, proposals, areaSum, ntri, keptTris: nk, boundary: bgrid.nseg, rejected: {fade: rejFade, edge: rejEdge},
    X: X.subarray(0, n), Y: Y.subarray(0, n), Z: Z.subarray(0, n), ROT: ROT.subarray(0, n), SH: SH.subarray(0, n), SW: SW.subarray(0, n),
    RANK: RANK.subarray(0, n), TINT: TINT.subarray(0, n), HUE: HUE.subarray(0, n)};
  const bi = bandIntegral(tris, cx, cz, r0, r1);
  out.integral = bi.integral; // expected count = density * integral (for reporting/tests)
  out.expected = density * out.integral;
  if (bandStats) out.bands = bandReport(out, density, cx, cz, r0, r1, bi);
  return out;
}

// 7-point degree-5 Gauss rule on a triangle (weights sum to 1): accurate for the piecewise-linear radial fade.
const Q7 = [
  [1 / 3, 1 / 3, 1 / 3, 0.225],
  [0.059715871789770, 0.470142064105115, 0.470142064105115, 0.132394152788506],
  [0.470142064105115, 0.059715871789770, 0.470142064105115, 0.132394152788506],
  [0.470142064105115, 0.470142064105115, 0.059715871789770, 0.132394152788506],
  [0.797426985353087, 0.101286507323456, 0.101286507323456, 0.125939180544827],
  [0.101286507323456, 0.797426985353087, 0.101286507323456, 0.125939180544827],
  [0.101286507323456, 0.101286507323456, 0.797426985353087, 0.125939180544827],
];
// Expected accepted count by distance band, integrated over every lawn triangle with the 7-point Gauss rule.
// Big lawn triangles are split into 4 until their longest xz edge is <= `refine` metres so band attribution is accurate.
export function bandIntegral(tris, cx = CENTRE.x, cz = CENTRE.z, r0 = R0, r1 = R1, refine = 2.0) {
  const ntri = (tris.length / 9) | 0, out = BANDS.map(() => ({area: 0, integral: 0}));
  let integral = 0, area = 0;
  function quad(ax, az, bx, bz, qx, qz, ar, depth) {
    const e0 = (bx - ax) * (bx - ax) + (bz - az) * (bz - az), e1 = (qx - bx) * (qx - bx) + (qz - bz) * (qz - bz), e2 = (ax - qx) * (ax - qx) + (az - qz) * (az - qz);
    const mx = Math.max(e0, e1, e2);
    if (mx > refine * refine && depth < 7) {
      const abx = (ax + bx) * 0.5, abz = (az + bz) * 0.5, bqx = (bx + qx) * 0.5, bqz = (bz + qz) * 0.5, qax = (qx + ax) * 0.5, qaz = (qz + az) * 0.5;
      quad(ax, az, abx, abz, qax, qaz, ar * 0.25, depth + 1); quad(abx, abz, bx, bz, bqx, bqz, ar * 0.25, depth + 1);
      quad(qax, qaz, bqx, bqz, qx, qz, ar * 0.25, depth + 1); quad(abx, abz, bqx, bqz, qax, qaz, ar * 0.25, depth + 1);
      return;
    }
    for (let q = 0; q < Q7.length; q++) {
      const [u, v, c, wq] = Q7[q], w = ar * wq;
      const x = ax * c + bx * u + qx * v, z = az * c + bz * u + qz * v;
      const r = Math.sqrt((x - cx) * (x - cx) + (z - cz) * (z - cz));
      const f = fadeAt(r, r0, r1);
      integral += w * f; area += w;
      for (let bi = 0; bi < BANDS.length; bi++) if (r >= BANDS[bi][0] && r < BANDS[bi][1]) { out[bi].area += w; out[bi].integral += w * f; break; }
    }
  }
  for (let t = 0; t < ntri; t++) {
    const o = t * 9;
    const ax = tris[o], az = tris[o + 2], bx = tris[o + 3], bz = tris[o + 5], qx = tris[o + 6], qz = tris[o + 8];
    const ar = Math.abs((bx - ax) * (qz - az) - (bz - az) * (qx - ax)) * 0.5;
    if (ar < 1e-6) continue;
    const minx = Math.min(ax, bx, qx), maxx = Math.max(ax, bx, qx), minz = Math.min(az, bz, qz), maxz = Math.max(az, bz, qz);
    const dx = cx < minx ? minx - cx : cx > maxx ? cx - maxx : 0, dz = cz < minz ? minz - cz : cz > maxz ? cz - maxz : 0;
    if (dx * dx + dz * dz >= r1 * r1) continue;
    quad(ax, az, bx, bz, qx, qz, ar, 0);
  }
  return {area, integral, bands: out};
}

export function bandReport(pool, density, cx = CENTRE.x, cz = CENTRE.z, r0 = R0, r1 = R1, bi = null) {
  const counts = BANDS.map(() => 0);
  for (let i = 0; i < pool.n; i++) {
    const dx = pool.X[i] - cx, dz = pool.Z[i] - cz, r = Math.sqrt(dx * dx + dz * dz);
    for (let b = 0; b < BANDS.length; b++) if (r >= BANDS[b][0] && r < BANDS[b][1]) { counts[b]++; break; }
  }
  return BANDS.map((band, i) => {
    const b = bi ? bi.bands[i] : {area: 0, integral: 0};
    const measured = counts[i], expected = density * b.integral;
    return {band, area: b.area, expected, measured, measuredDensity: b.area > 0 ? measured / b.area : 0, expectedDensity: b.area > 0 ? expected / b.area : 0};
  });
}

// ---------------------------------------------------------------- candidate spatial grid (uniform, CSR)
// Returns start (cell -> first item) and items (candidate indices sorted by cell) for O(visible cells) updates.
export function buildCandidateGrid(X, Z, n, cell = 2.0) {
  if (!n) return {cell, x0: 0, z0: 0, nx: 0, nz: 0, start: new Int32Array(1), items: new Uint32Array(0), n: 0};
  let minx = 1e30, maxx = -1e30, minz = 1e30, maxz = -1e30;
  for (let i = 0; i < n; i++) { const x = X[i], z = Z[i]; if (x < minx) minx = x; if (x > maxx) maxx = x; if (z < minz) minz = z; if (z > maxz) maxz = z; }
  const nx = Math.max(1, Math.ceil((maxx - minx) / cell) + 1), nz = Math.max(1, Math.ceil((maxz - minz) / cell) + 1);
  const start = new Int32Array(nx * nz + 1);
  for (let i = 0; i < n; i++) {
    const cx = Math.min(nx - 1, Math.max(0, Math.floor((X[i] - minx) / cell))), cz = Math.min(nz - 1, Math.max(0, Math.floor((Z[i] - minz) / cell)));
    start[cz * nx + cx + 1]++;
  }
  for (let i = 0; i < nx * nz; i++) start[i + 1] += start[i];
  const items = new Uint32Array(n), fill = new Int32Array(nx * nz);
  for (let i = 0; i < n; i++) {
    const cx = Math.min(nx - 1, Math.max(0, Math.floor((X[i] - minx) / cell))), cz = Math.min(nz - 1, Math.max(0, Math.floor((Z[i] - minz) / cell)));
    const c = cz * nx + cx; items[start[c] + fill[c]++] = i;
  }
  return {cell, x0: minx, z0: minz, nx, nz, start, items, n};
}
