// node check_props.mjs â€” verifies every cup, mug, notebook and pen in the built scene (out/full.json) rests on a real
// surface (cluster table5, bocal desk, deck table4, terrace o_table) without intersecting the iMac foot/chin, the
// mouse pad, the keyboard, the mouse, the workstation cables, a chess board or another prop, and that no prop sits
// underneath its desk. Phase-4 regression for the audit finding: 65 cluster decorations floated on guessed table
// indices outside the real table placement ranges. Phase 5A: footprints measured on the updated lib/lib.blend
// (kb at (.32, 0, 0): local x .2565...3835, y -.1398...1398; mouse at (.33, .24, .003): local x .2738...3862,
// y .2108...2692), plus the mouse pad (x .24...42, y .14...34) and the cable corridors of the imac template in furn.py.
import {readFileSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
// optional argument: another full.json to check (default: out/full.json of this tree)
const FILE = process.argv[2] || fileURLToPath(new URL('out/full.json', import.meta.url));
if (!existsSync(FILE)) { console.error('out/full.json missing: run `bash pack2.sh` first'); process.exit(2); }
const d = JSON.parse(readFileSync(FILE, 'utf8')), inst = d.inst;
let bad = 0; const fail = s => { if (bad < 400) console.log('FAIL ' + s); bad++; };
// item footprints (local half extents in metres, height) and colours of the templates in furn.py
const ITEMS = { cup: {hx: .043, hy: .043, h: .088}, mug: {hx: .036, hy: .036, h: .092}, notebook: {hx: .074, hy: .105, h: .012}, pen: {hx: .080, hy: .004, h: .017} };
const rot2 = (x, y, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; };
const toLocal = (px, py, ox, oy, deg) => { const [x, y] = rot2(px - ox, py - oy, -deg); return [x, y]; };
// SAT for two OBBs: [cx, cy, hx, hy, deg]
function obbHits(A, B) {
  const axes = [A[4], A[4] + 90, B[4], B[4] + 90].map(a => { const r = a * Math.PI / 180; return [Math.cos(r), Math.sin(r)]; });
  for (const [ax, ay] of axes) {
    const ra = A[2] * Math.abs(ax * Math.cos(A[4] * Math.PI / 180) + ay * Math.sin(A[4] * Math.PI / 180)) + A[3] * Math.abs(-ax * Math.sin(A[4] * Math.PI / 180) + ay * Math.cos(A[4] * Math.PI / 180));
    const rb = B[2] * Math.abs(ax * Math.cos(B[4] * Math.PI / 180) + ay * Math.sin(B[4] * Math.PI / 180)) + B[3] * Math.abs(-ax * Math.sin(B[4] * Math.PI / 180) + ay * Math.cos(B[4] * Math.PI / 180));
    const dist = Math.abs((B[0] - A[0]) * ax + (B[1] - A[1]) * ay);
    if (dist >= ra + rb - 1e-9) return false;
  }
  return true;
}
const obbIn = (it, ox, oy, deg) => { const [x, y] = toLocal(it[0], it[1], ox, oy, deg); return [x, y, it[2], it[3], it[4] - deg]; };
const rect = (x0, x1, y0, y1) => [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, 0];
// supporting surfaces placed by the generators: [name, test(x, y, z) -> top z or null, rect | circle]
const tables5 = inst.filter(i => i[0] === 'table5'), desks = inst.filter(i => i[0] === 'desk'), tables4 = inst.filter(i => i[0] === 'table4'), ots = inst.filter(i => i[0] === 'o_table');
const imacs = inst.filter(i => i[0] === 'imac'), chess = inst.filter(i => i[0] === 'chess');
// table5 top outline (furn.py): straight sides |x| <= .30 for |y| <= 1.65, rounded ends of radius .10 to (|x| <= .30, |y| = 1.75)
const in5 = (dx, dy) => { const ay = Math.abs(dy); if (ay <= 1.65) return Math.abs(dx) <= .30; if (ay > 1.75) return false; return Math.abs(dx) <= .30 + Math.sqrt(Math.max(0, .01 - (ay - 1.65) * (ay - 1.65))); };
function surface(it) {
  const [, , x, y, z] = it;
  for (const t of tables5) if (Math.abs(t[4] + .75 - z) < .013 && in5(x - t[2], y - t[3])) return {kind: 'table5', t, z: t[4] + .75};
  for (const t of desks) if (Math.abs(t[4] + .75 - z) < .013 && Math.abs(x - t[2]) <= .40 && Math.abs(y - t[3]) <= .80) return {kind: 'desk', t, z: t[4] + .75, rect: [-.40, .40, -.80, .80]};
  for (const t of tables4) if (Math.abs(t[4] + .74 - z) < .013 && Math.abs(x - t[2]) <= .375 && Math.abs(y - t[3]) <= .55) return {kind: 'table4', t, z: t[4] + .74, rect: [-.375, .375, -.55, .55]};
  for (const t of ots) if (Math.abs(t[4] + .757 - z) < .013 && Math.hypot(x - t[2], y - t[3]) <= .45) return {kind: 'o_table', t, z: t[4] + .757, circle: .45};
  return null;
}
// Phase 5A workstation obstacles in the iMac's local frame (metres): the new keyboard and mouse footprints, the mouse
// pad (furn.py b(.24,.14,.42,.34,0,.003,'plastic') = box x .24...42, y .14...34) and the three cable corridors that lie
// on the desk (power, network through the stand hole, keyboard cable sweeping around the -y side of the stand foot).
const KB_RECT = [-.2565, -.3835, -.1398, .1398], MOUSE_RECT = [-.2738, -.3862, -.2108, -.2692], PAD_RECT = [-.24, -.42, -.14, -.34];
const CABLE_RECTS = [
  ['keyboard cable', -.120, .238, -.142, -.098],    // sweep from the keyboard's back edge around the -y side of the foot
  ['cables behind the foot', -.178, -.118, -.165, .185],   // network, keyboard and power runs along the back of the table
];
const items = [];
let nCup = 0, nMug = 0, nNote = 0, nPen = 0, cluster = 0, clusterOn = 0;
for (const it of inst) {
  const def = ITEMS[it[0]]; if (!def) continue;
  const [, lv, x, y, z, rot] = it;
  if (it[0] === 'cup') nCup++; else if (it[0] === 'mug') nMug++; else if (it[0] === 'notebook') nNote++; else nPen++;
  const obb = [x, y, def.hx, def.hy, rot || 0];
  const s = surface(it);
  const inCluster = (lv === 1 || lv === 2);
  if (inCluster) cluster++;
  if (!s) {
    // distinguish a prop underneath a desk/table from one floating in the air
    const under = [...tables5.map(t => [t, t[4] + .75]), ...desks.map(t => [t, t[4] + .75]), ...tables4.map(t => [t, t[4] + .74]), ...ots.map(t => [t, t[4] + .757])].find(([t, top]) => Math.abs(x - t[2]) <= .6 && Math.abs(y - t[3]) <= 1.2 && z < top - .02);
    fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}, ${z}) on level ${lv} ` + (under ? `is underneath its desk/table (top ${under[1].toFixed(2)})` : 'has no supporting surface (floating)')); continue;
  }
  if (inCluster) { if (s.kind !== 'table5') fail(`cluster ${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) is on ${s.kind}, expected table5`); else clusterOn++; }
  // the whole footprint must rest on the surface (small 3 mm margin)
  const [lx, ly] = toLocal(x, y, s.t[2], s.t[3], 0);
  if (s.kind === 'table5') {
    const a = (rot || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const px = lx + sx * def.hx * ca - sy * def.hy * sa, py = ly + sx * def.hx * sa + sy * def.hy * ca; if (!in5(px / .997, py / .997)) fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) overhangs its table5 at (${s.t[2]}, ${s.t[3]})`); }
  } else if (s.rect) {
    const [ax, ay] = [Math.abs(Math.cos((rot || 0) * Math.PI / 180)) * def.hx + Math.abs(Math.sin((rot || 0) * Math.PI / 180)) * def.hy, Math.abs(Math.sin((rot || 0) * Math.PI / 180)) * def.hx + Math.abs(Math.cos((rot || 0) * Math.PI / 180)) * def.hy];
    if (lx - ax < s.rect[0] + .003 || lx + ax > s.rect[1] - .003 || ly - ay < s.rect[2] + .003 || ly + ay > s.rect[3] - .003) fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) overhangs its ${s.kind} at (${s.t[2]}, ${s.t[3]})`);
  } else {
    const rr = Math.hypot(def.hx, def.hy);
    if (Math.hypot(x - s.t[2], y - s.t[3]) + rr > s.circle - .003) fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) overhangs the round table at (${s.t[2]}, ${s.t[3]})`);
  }
  // obstacles on the same surface: iMac foot (all heights) and chin/body (items taller than 5.5 cm: cup, mug)
  for (const im of imacs) {
    if (Math.abs(im[4] - z) > .013) continue;
    const L = obbIn(obb, im[2], im[3], im[5] || 0);
    if (obbHits(L, rect(-.107, .092, -.108, .108))) fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) intersects the iMac foot at (${im[2]}, ${im[3]})`);
    // the iMac body above 5.5 cm: the middle block (|y| <= .16: x -0.109..0.05) and the thin chin front strip on the
    // sides (|y| .16...325: x 0.037..0.05, measured on the mesh of lib.blend)
    if (def.h > .055) { const body = [L[0], L[1], .034, .034, 0]; if (obbHits(body, rect(-.109, .05, -.16, .16)) || obbHits(body, rect(.037, .05, .16, .325)) || obbHits(body, rect(.037, .05, -.325, -.16))) fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) intersects the iMac chin/body at (${im[2]}, ${im[3]})`); }
    if (obbHits(L, rect(...PAD_RECT))) fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) overlaps the mouse pad at (${im[2]}, ${im[3]})`);
    if (obbHits(L, rect(...KB_RECT))) fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) intersects the keyboard at (${im[2]}, ${im[3]})`);
    if (obbHits(L, rect(...MOUSE_RECT))) fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) intersects the mouse at (${im[2]}, ${im[3]})`);
    for (const [name, x0, x1, y0, y1] of CABLE_RECTS) if (obbHits(L, rect(x0, x1, y0, y1))) fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) intersects the ${name} at (${im[2]}, ${im[3]})`);
  }
  for (const c of chess) {
    if (Math.abs(c[4] - z) > .02) continue;
    const L = obbIn(obb, c[2], c[3], c[5] || 0);
    if (obbHits(L, rect(-.20, .20, -.20, .20))) fail(`${it[0]} at (${x.toFixed(2)}, ${y.toFixed(2)}) intersects the chess board at (${c[2]}, ${c[3]})`);
  }
  items.push({it, s, obb});
}
// no two props intersect each other on the same surface
for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++) {
  if (items[a].s.t !== items[b].s.t) continue;
  if (obbHits(items[a].obb, items[b].obb)) fail(`${items[a].it[0]} at (${items[a].it[2].toFixed(2)}, ${items[a].it[3].toFixed(2)}) intersects ${items[b].it[0]} at (${items[b].it[2].toFixed(2)}, ${items[b].it[3].toFixed(2)})`);
}
console.log(`props: ${nCup} cups, ${nMug} mugs, ${nNote} notebooks, ${nPen} pens | cluster decorations on real table5: ${clusterOn}/${cluster} | placed on a valid surface: ${items.length}/${nCup + nMug + nNote + nPen}`);
console.log(bad ? `props: ${bad} problem(s)` : 'props: all fine');
process.exit(bad ? 1 : 0);

