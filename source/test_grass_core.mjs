// node test_grass_core.mjs — Phase 5B.4 grass distribution and spatial grid regression tests (pure Node, no build).
import assert from 'node:assert/strict';
import {CENTRE, R0, R1, GRASS_SEED, rng32, fadeAt, sampleLawnCore, bandIntegral, buildCandidateGrid, buildBoundaryGrid, edgeDistAt} from './grass_core.js';

// ---------------------------------------------------------------- synthetic lawn patches
function rect(x0, z0, x1, z1, y = 0, sub = 4, slope = 0) {
  const tris = [], n = sub;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const ax = x0 + (x1 - x0) * i / n, bx = x0 + (x1 - x0) * (i + 1) / n, az = z0 + (z1 - z0) * j / n, bz = z0 + (z1 - z0) * (j + 1) / n;
    const h = (x, z) => y + slope * (x - x0);
    tris.push(ax, h(ax, az), az, bx, h(bx, az), az, bx, h(bx, bz), bz);
    tris.push(ax, h(ax, az), az, bx, h(bx, bz), bz, ax, h(ax, bz), bz);
  }
  return {tris: Float32Array.from(tris), segs: Float32Array.from([x0, z0, x1, z0, x1, z0, x1, z1, x1, z1, x0, z1, x0, z1, x0, z0])};
}
const around = (dx, dz, half = 5) => rect(CENTRE.x + dx - half, CENTRE.z + dz - half, CENTRE.x + dx + half, CENTRE.z + dz + half);
const D = 70;
const near = (a, b, tol) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));

// 1) Central density: 100 m2 patch at the centre, density 70/m2 -> ~7000 candidates (minus the tiny edge-reject band).
{
  const p = around(0, 0);
  const s = sampleLawnCore({tris: p.tris, segs: p.segs, density: D, bandStats: true});
  const loss = 1 - s.n / (D * 100);
  console.log(`central 100 m2: n=${s.n} proposals=${s.proposals} expected=${s.expected.toFixed(0)} (edge reject ${(loss * 100).toFixed(2)}%)`);
  assert.ok(near(s.n, 7000, 0.025), `central density ${s.n} should be ~7000`);
  assert.ok(loss > 0 && loss < 0.02, 'only the narrow boundary reject band is missing');
  assert.ok(s.proposals === Math.round(D * 100), 'proposals = density * area (no compensation)');
}

// 2) Intermediate density: patch centred at 45 m (fade 0.868): expected ~6077, never 7000.
{
  const p = around(45, 0);
  const s = sampleLawnCore({tris: p.tris, segs: p.segs, density: D});
  const mean = 1 - s.n / (D * 100) - 0.011;
  console.log(`intermediate r=45: n=${s.n} expected=${s.expected.toFixed(0)} (measured/expected ${(s.n / s.expected).toFixed(3)})`);
  assert.ok(near(s.n, s.expected, 0.05), `intermediate ${s.n} vs expected ${s.expected.toFixed(0)}`);
  assert.ok(near(s.n, 6077, 0.06), `intermediate ${s.n} should be ~6077 (fade 0.868), not 7000`);
  assert.ok(s.n < 6500, 'intermediate patch must not be inflated to the full central count');
  void mean;
}

// 3) Outer density: patch centred at 59 m (fade 0.5): expected ~3496, not 7000.
{
  const p = around(59, 0);
  const s = sampleLawnCore({tris: p.tris, segs: p.segs, density: D});
  console.log(`outer r=59: n=${s.n} expected=${s.expected.toFixed(0)} (measured/expected ${(s.n / s.expected).toFixed(3)})`);
  assert.ok(near(s.n, s.expected, 0.05), `outer ${s.n} vs expected ${s.expected.toFixed(0)}`);
  assert.ok(near(s.n, 3496, 0.07), `outer ${s.n} should be ~3496 (fade 0.5), not 7000`);
}

// 4) Zero density outside R1, and a patch straddling R1 keeps only its inside part.
{
  const far = around(90, 0);
  const s0 = sampleLawnCore({tris: far.tris, segs: far.segs, density: D});
  assert.equal(s0.n, 0, 'no candidates outside 78 m');
  assert.equal(s0.proposals, 0, 'triangles fully outside R1 are not proposed at all');
  const straddle = rect(CENTRE.x + R1 - 5, CENTRE.z - 5, CENTRE.x + R1 + 5, CENTRE.z + 5);
  const s1 = sampleLawnCore({tris: straddle.tris, segs: straddle.segs, density: D});
  for (let i = 0; i < s1.n; i++) { const dx = s1.X[i] - CENTRE.x, dz = s1.Z[i] - CENTRE.z; assert.ok(Math.sqrt(dx * dx + dz * dz) < R1, 'candidate inside R1'); }
  const exp = s1.expected; // density * bandIntegral: 7-point Gauss quadrature of the linear fade over the triangles (fade is 0 beyond R1)
  console.log(`straddle R1: n=${s1.n} expected=${exp.toFixed(0)} (measured/expected ${(s1.n / exp).toFixed(3)})`);
  assert.ok(near(s1.n, exp, 0.08));
  assert.ok(s1.n > 0 && s1.n < 900);
  // a triangle that spans R1 with its centroid outside must still contribute inside (no centroid-only rejection)
  const big = rect(CENTRE.x + 70, CENTRE.z - 10, CENTRE.x + 86, CENTRE.z + 10, 0, 1); // 2 triangles, centroids at r~74.7 and ~81.3
  const s2 = sampleLawnCore({tris: big.tris, segs: new Float32Array(0), density: D});
  let outside2 = 0; for (let i = 0; i < s2.n; i++) { const dx = s2.X[i] - CENTRE.x, dz = s2.Z[i] - CENTRE.z; if (Math.sqrt(dx * dx + dz * dz) >= R1) outside2++; }
  console.log(`big straddle R1: keptTris=${s2.keptTris} n=${s2.n} expected=${s2.expected.toFixed(0)} outside=${outside2}`);
  assert.equal(s2.keptTris, 2, 'both straddling triangles are kept (bbox test, not centroid)');
  assert.ok(near(s2.n, s2.expected, 0.06), 'only the inside part contributes');
  assert.equal(outside2, 0, 'no candidate beyond R1');
}

// 5) Boundary falloff: no candidate within the reject distance, sizes shrink toward the edge, hole (paving) stays clean.
{
  // a 30x30 m lawn ring with a real 6x4 m paving cut-out (the hole is absent from the triangles, like the lawn mesh)
  const x0 = CENTRE.x - 15, x1 = CENTRE.x + 15, z0 = CENTRE.z - 15, z1 = CENTRE.z + 15;
  const parts = [rect(x0, CENTRE.z + 2, x1, z1, 0, 5), rect(x0, z0, x1, CENTRE.z - 2, 0, 5), rect(x0, CENTRE.z - 2, CENTRE.x - 3, CENTRE.z + 2, 0, 2), rect(CENTRE.x + 3, CENTRE.z - 2, x1, CENTRE.z + 2, 0, 2)];
  const tris = Float32Array.from(parts.flatMap(p => [...p.tris])), segs = Float32Array.from(parts.flatMap(p => [...p.segs]));
  const s = sampleLawnCore({tris, segs, density: D});
  const idx = buildBoundaryGrid(segs, 1.0);
  let minEdge = 1e9, edgeSh = 0, edgeN = 0, inSh = 0, inN = 0, inHole = 0;
  for (let i = 0; i < s.n; i++) {
    const x = s.X[i], z = s.Z[i], ed = edgeDistAt(idx, segs, x, z);
    if (ed < minEdge) minEdge = ed;
    if (ed < 0.18) { edgeSh += s.SH[i]; edgeN++; } else { inSh += s.SH[i]; inN++; }
    if (x > CENTRE.x - 3 && x < CENTRE.x + 3 && z > CENTRE.z - 2 && z < CENTRE.z + 2) inHole++;
  }
  console.log(`boundary: n=${s.n} minEdge=${minEdge.toFixed(4)} m edgeMeanSH=${(edgeSh / edgeN).toFixed(3)} interiorMeanSH=${(inSh / inN).toFixed(3)} inHole=${inHole}`);
  assert.ok(minEdge >= 0.015 + 0.08 * 0.16 - 1e-6, 'reject band keeps grass off the boundary');
  assert.equal(inHole, 0, 'no grass on the paving cut-out');
  assert.ok(edgeN > 50 && inN > 100);
  assert.ok(edgeSh / edgeN < 0.8 * (inSh / inN), 'tufts shrink toward the boundary');
  // expected count over the ring (area 900 - 24), minus the narrow reject band along the 140 m of edges
  assert.ok(near(s.n, D * (900 - 24) * (1 - 140 * 0.0278 / 876), 0.03), `ring count ${s.n}`);
  void inHole;
}

// 6) Deterministic regeneration: identical inputs -> byte-identical pools; a different seed differs.
{
  const p = around(0, 0);
  const a = sampleLawnCore({tris: p.tris, segs: p.segs, density: D});
  const b = sampleLawnCore({tris: p.tris, segs: p.segs, density: D});
  assert.equal(a.n, b.n);
  for (const k of ['X', 'Y', 'Z', 'ROT', 'SH', 'SW', 'RANK', 'TINT', 'HUE']) {
    assert.equal(Buffer.compare(Buffer.from(a[k].buffer), Buffer.from(b[k].buffer)), 0, 'deterministic ' + k);
  }
  const c = sampleLawnCore({tris: p.tris, segs: p.segs, density: D, seed: GRASS_SEED + 1});
  assert.ok(Buffer.compare(Buffer.from(a.X.buffer), Buffer.from(c.X.buffer)) !== 0, 'different seed differs');
}

// 7) No grass on a road gap between two lawns, and none outside the lawn surfaces.
{
  const left = rect(CENTRE.x - 20, CENTRE.z - 8, CENTRE.x - 3, CENTRE.z + 8, 0, 4);
  const right = rect(CENTRE.x + 3, CENTRE.z - 8, CENTRE.x + 20, CENTRE.z + 8, 0, 4);
  const tris = Float32Array.from([...left.tris, ...right.tris]), segs = Float32Array.from([...left.segs, ...right.segs]);
  const s = sampleLawnCore({tris, segs, density: D});
  let gap = 0, outside = 0;
  for (let i = 0; i < s.n; i++) {
    const x = s.X[i], z = s.Z[i];
    if (x > CENTRE.x - 3 && x < CENTRE.x + 3) gap++;
    const inL = x >= CENTRE.x - 20 && x <= CENTRE.x - 3 && z >= CENTRE.z - 8 && z <= CENTRE.z + 8;
    const inR = x >= CENTRE.x + 3 && x <= CENTRE.x + 20 && z >= CENTRE.z - 8 && z <= CENTRE.z + 8;
    if (!inL && !inR) outside++;
  }
  console.log(`road gap: n=${s.n} inGap=${gap} outside=${outside}`);
  assert.equal(gap, 0, 'no grass on the 6 m road gap');
  assert.equal(outside, 0, 'no grass outside the lawn surfaces');
  assert.ok(near(s.n, D * (2 * 17 * 16) * 0.985, 0.035));
}

// 8) No floating or disconnected blades: Y is the sampled surface height (sloped patch, two disjoint terraces).
{
  const slope = rect(CENTRE.x - 10, CENTRE.z - 5, CENTRE.x + 10, CENTRE.z + 5, 0.3, 4, 0.05);
  const s = sampleLawnCore({tris: slope.tris, segs: slope.segs, density: D});
  let maxErr = 0;
  for (let i = 0; i < s.n; i++) { const want = 0.3 + 0.05 * (s.X[i] - (CENTRE.x - 10)); maxErr = Math.max(maxErr, Math.abs(s.Y[i] - want)); }
  assert.ok(maxErr < 1e-4, 'Y follows the surface on a slope: ' + maxErr);
  const a = rect(CENTRE.x - 15, CENTRE.z - 5, CENTRE.x - 5, CENTRE.z + 5, 0.0, 2), b = rect(CENTRE.x + 5, CENTRE.z - 5, CENTRE.x + 15, CENTRE.z + 5, 2.5, 2);
  const s2 = sampleLawnCore({tris: Float32Array.from([...a.tris, ...b.tris]), segs: Float32Array.from([...a.segs, ...b.segs]), density: D});
  let mixed = 0;
  for (let i = 0; i < s2.n; i++) { const want = s2.X[i] < CENTRE.x ? 0.0 : 2.5; if (Math.abs(s2.Y[i] - want) > 1e-5) mixed++; }
  console.log(`slope maxErr=${maxErr.toExponential(2)} two terraces n=${s2.n} mixed=${mixed}`);
  assert.equal(mixed, 0, 'candidates take the height of the surface they were sampled on');
}

// 9) Fade function and band integral sanity.
{
  assert.equal(fadeAt(0), 1); assert.equal(fadeAt(R0), 1); assert.equal(fadeAt((R0 + R1) / 2), 0.5); assert.equal(fadeAt(R1), 0); assert.equal(fadeAt(200), 0);
  const sq = rect(CENTRE.x - 50, CENTRE.z - 50, CENTRE.x + 50, CENTRE.z + 50, 0, 8);
  const bi = bandIntegral(sq.tris);
  assert.ok(Math.abs(bi.area - 10000) < 1, 'area');
  const expected = 100 * (R0 + (R1 - R0) / 2) * 0; // not used: check band sums instead
  const sumInt = bi.bands.reduce((s, b) => s + b.integral, 0);
  assert.ok(Math.abs(sumInt - bi.integral) < 1e-6, 'band integrals sum to the total');
  void expected;
}

// 10) Candidate grid: every candidate once, cells consistent, deterministic.
{
  const p = around(0, 0, 12);
  const s = sampleLawnCore({tris: p.tris, segs: p.segs, density: 30});
  const g = buildCandidateGrid(s.X, s.Z, s.n, 2.0);
  const seen = new Uint8Array(s.n); let total = 0;
  for (let c = 0; c < g.nx * g.nz; c++) {
    const cx = c % g.nx, cz = (c / g.nx) | 0;
    for (let k = g.start[c]; k < g.start[c + 1]; k++) {
      const i = g.items[k]; assert.equal(seen[i], 0, 'candidate once'); seen[i] = 1; total++;
      assert.equal(Math.min(g.nx - 1, Math.floor((s.X[i] - g.x0) / g.cell)), cx, 'cell x');
      assert.equal(Math.min(g.nz - 1, Math.floor((s.Z[i] - g.z0) / g.cell)), cz, 'cell z');
    }
  }
  assert.equal(total, s.n, 'grid holds every candidate');
  const g2 = buildCandidateGrid(s.X, s.Z, s.n, 2.0);
  assert.equal(Buffer.compare(Buffer.from(g.items.buffer), Buffer.from(g2.items.buffer)), 0, 'grid deterministic');
}

// 11) PRNG determinism.
{
  const a = rng32(7), b = rng32(7); for (let i = 0; i < 5; i++) assert.equal(a(), b());
}

console.log('grass core: all fine');
