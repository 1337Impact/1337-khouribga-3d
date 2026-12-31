// node test_birds.mjs — the courtyard pigeons of birds.js without a browser: real flight durations, smooth take-off and
// landing, articulated head and wings (5 instanced parts), natural pecking and walking, obstacle-aware targets and
// paths (tables/chairs, rotated sunshade bases, trees, root sculpture), 30/60/120 fps and long frames, distance-gated
// visibility / detail / uploads, paused ticks, determinism. Regression for the Phase-4 audit (abrupt take-offs, up to
// 47 cm vertical jump in one frame, birds walking through furniture).
import * as B from './birds.js';
let bad = 0; const say = (ok, s) => { if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + s); };
const scene = { o: null, add(o) { this.o = o; } };
B.init(scene); B.init(scene);   // init is idempotent
const D = B.debug, N = D.n, OB = D.obstacles, HOME = D.home, BOUNDS = D.bounds;
say(N === 10 && D.parts === 5 && scene.o.children.length === 5 && scene.o.children.every(c => c.isInstancedMesh && c.count === N), '10 birds in 5 instanced parts (body, head, face, left wing, right wing) = 5 draw calls');
// the same obstacle footprints as birds.js (radii include the bird's half size and a margin)
function free(x, y) {
  if (x < BOUNDS[0] || x > BOUNDS[2] || y < BOUNDS[1] || y > BOUNDS[3]) return false;
  for (const [tx, ty] of OB.tables) if ((x - tx) ** 2 + (y - ty) ** 2 < OB.rTable ** 2) return false;
  for (const [tx, ty] of OB.trees) if ((x - tx) ** 2 + (y - ty) ** 2 < OB.rTree ** 2) return false;
  for (const [tx, ty] of OB.shades) if ((x - tx) ** 2 + (y - ty) ** 2 < OB.rShade ** 2) return false;
  return !(x > OB.root[0] && x < OB.root[1] && y > OB.root[2] && y < OB.root[3]);
}
say(HOME.every(([x, y]) => free(x, y)), 'all 10 HOME spots are on free gravel (outside tables/chairs, sunshades, trees and the root sculpture)');
// camera in front of the courtyard at plan (6.5, -4.2): tick takes cam.position.x, cam.position.z (=-planY), height
const CAM = { x: 6.5, cz: 4.2, cy: 1.6 };
const dt = 1 / 60;
let takeoffs = 0, landings = 0, maxJump = 0, maxStep = 0, maxAlt = 0, minAlt = 0, maxH = 0, minFd = 1e9, maxFd = 0;
let minPeck = 0, maxLookYaw = 0, maxWalkRoll = 0, maxWalkBob = 0, wingMin = 0, wingMax = 0, asym = 0, foldErr = 0, badTargets = 0, badFt = 0, badLand = 0, badObs = 0;
const fds = new Set(), fhs = new Set(), targets = new Set();
let prevMode = D.mode.slice(), prevAlt = D.alt.slice(), prevPos = D.pos.map(p => p.slice());
for (let f = 0; f < 60 * 60; f++) {
  B.tick(dt, CAM.x, CAM.cz, CAM.cy);
  const mode = D.mode, alt = D.alt, pos = D.pos, ft = D.ft, fd = D.fd, hp = D.headPitch, hy = D.headYaw, wl = D.wingL, wr = D.wingR, tg = D.target, hh = D.height;
  for (let i = 0; i < N; i++) {
    const j = Math.abs(alt[i] - prevAlt[i]); if (j > maxJump) maxJump = j;
    const step = Math.hypot(pos[i][0] - prevPos[i][0], pos[i][1] - prevPos[i][1]); if (step > maxStep) maxStep = step;
    if (!free(pos[i][0], pos[i][1])) badObs++;
    if (alt[i] > maxAlt) maxAlt = alt[i]; if (alt[i] < minAlt) minAlt = alt[i];
    if (prevMode[i] !== 3 && mode[i] === 3) { takeoffs++; fds.add(fd[i].toFixed(2)); fhs.add(hh[i].toFixed(2)); if (fd[i] < minFd) minFd = fd[i]; if (fd[i] > maxFd) maxFd = fd[i]; if (fd[i] < 1.6) badFt++; }
    if (prevMode[i] === 3 && mode[i] !== 3) { landings++; if (alt[i] !== 0) badLand++; }
    if (mode[i] === 3) {
      if (!(ft[i] >= 0 && ft[i] <= fd[i] + 1e-6)) badFt++;
      if (hh[i] > maxH) maxH = hh[i];
      if (wl[i] < wingMin) wingMin = wl[i]; if (wl[i] > wingMax) wingMax = wl[i];
      const a = Math.abs(wl[i] + wr[i]); if (a > asym) asym = a;
      if (alt[i] > hh[i] + 1e-6) badFt++;
    } else {
      const fe = Math.abs(Math.abs(wl[i]) - 1.12); if (fe > foldErr) foldErr = fe;
      if (mode[i] === 0) { if (hp[i] < minPeck) minPeck = hp[i]; }
      if (mode[i] === 1) { const a = Math.abs(hy[i]); if (a > maxLookYaw) maxLookYaw = a; }
    }
    if (mode[i] === 0 && Math.abs(alt[i]) > 1e-9) badLand++;
    const [x, y] = tg[i]; targets.add(x.toFixed(1) + ',' + y.toFixed(1));
    if (!free(x, y)) badTargets++;
  }
  prevMode = mode.slice(); prevAlt = alt.slice(); prevPos = pos.map(p => p.slice());
}
say(takeoffs >= 6 && landings >= takeoffs - 3, 'flights happen: ' + takeoffs + ' take-offs and ' + landings + ' landings in 60 s');
say(maxJump < 0.06, 'smooth vertical motion: the largest height change in one 60 Hz frame is ' + (maxJump * 100).toFixed(2) + ' cm (audit: 47 cm), over ' + takeoffs + ' take-offs');
say(maxStep < 0.12, 'smooth horizontal motion: the largest step in one frame is ' + (maxStep * 100).toFixed(2) + ' cm');
say(badFt === 0 && badLand === 0 && minAlt >= 0, 'real flight duration tracked: 0 < ft <= fd while flying, fd >= 1.6 s (min ' + minFd.toFixed(2) + ' s, max ' + maxFd.toFixed(2) + ' s), height stays in [0, hop height], alt is 0 after landing');
say(fds.size >= 5 && fhs.size >= 5 && Math.abs(maxH - 0) > .9, 'varied hops: ' + fds.size + ' different durations, ' + fhs.size + ' different hop heights (max ' + maxAlt.toFixed(2) + ' m)');
say(minPeck < -0.75 && maxLookYaw > 0.45, 'the head moves on its own: pecking nod down to ' + minPeck.toFixed(2) + ' rad, looking around up to ' + maxLookYaw.toFixed(2) + ' rad');
say(wingMax > 0.5 && wingMin < -0.4 && asym > 0.05 && foldErr < 0.05, 'wings beat in flight (' + wingMin.toFixed(2) + ' .. ' + wingMax.toFixed(2) + ' rad, left/right phase difference ' + asym.toFixed(2) + ') and fold on the ground (error ' + foldErr.toFixed(3) + ')');
say(badTargets === 0 && badObs === 0 && targets.size >= 12, 'targets and every walked/flown position stay clear of tables/chairs (r 1.35), sunshades (r 0.62), trees (r 1.73) and the root box: ' + targets.size + ' targets, ' + badTargets + ' bad targets, ' + badObs + ' bad positions');
// distance-based gate: hidden far away or underground, visible near; detail parts only for near birds
B.tick(dt, 200, 200, 1.6); say(!D.visible, 'far from the courtyard (distance > VIEW_R) the flock is hidden and nothing is simulated');
B.tick(dt, 21.5, 8.5, -3); say(!D.visible, 'below the ground the flock is hidden');
B.tick(dt, 21.5, 8.5, 1.6); say(D.visible && D.detail >= 6 && D.faceVisible, 'near the courtyard the flock is visible; ' + D.detail + '/' + N + ' birds within DETAIL_DIST draw their face part');
B.tick(dt, 21.5, 30, 1.6);
{ const fu = D.faceUploads; for (let k = 0; k < 6; k++) B.tick(dt, 21.5, 30, 1.6);
  say(D.visible && D.detail === 0 && !D.faceVisible && D.faceUploads === fu, 'from the far side of the pool the flock is visible but no bird is within DETAIL_DIST: the face part is hidden and never uploaded (' + D.detail + '/' + N + ' detail, ' + (D.faceUploads - fu) + ' face uploads in 6 ticks)'); }
B.tick(dt, 21.5, 8.5, 1.6);
say(D.detail >= 6 && D.faceVisible, 'coming back near the courtyard shows and uploads the face part again');
// distant birds: farther than FAR_DIST from every bird (and still inside VIEW_R) -> matrices only on even ticks
{ B.tick(dt, 21.5, 34, 1.6);
  const w0 = D.writes, fu0 = D.faceUploads; for (let k = 0; k < 20; k++) B.tick(dt, 21.5, 34, 1.6);
  say(D.visible && D.writes - w0 === 10 && D.faceUploads === fu0, 'all birds farther than FAR_DIST: uploads happen every other tick only (' + (D.writes - w0) + ' in 20 ticks) and the hidden face is not uploaded'); }
// paused (dt = 0, app2.js passes 0 while the pause menu is open): no simulation step and no instance buffer write, so a
// stationary paused frame uploads nothing (perf budget: stationary gl.bufferSubData <= 2 calls/frame)
{ const w0 = D.writes, f0 = D.frame, p0 = JSON.stringify(D.pos);
  B.tick(0, 21.5, 8.5, 1.6); B.tick(0, 21.5, 8.5, 1.6);
  say(D.writes === w0 && D.frame === f0 && JSON.stringify(D.pos) === p0, 'paused (dt = 0): the pose is kept and no instance buffer is written');
  B.tick(dt, 200, 200, 1.6);   // hidden
  B.tick(0, 21.5, 8.5, 1.6);
  say(D.visible && D.writes === w0 + 1, 'the first paused tick after the flock comes into view still writes it once');
  B.tick(0, 21.5, 8.5, 1.6);
  say(D.writes === w0 + 1, 'and the following paused ticks write nothing'); }
// 30, 60 and 120 fps and a run with long frames (0.12-0.30 s stalls): same speeds per second, smooth steps, no obstacle
// hit, landing at altitude 0; 30/60/120 agree early on and have the same number of flights
const URL0 = new URL('./birds.js', import.meta.url).href;
async function runFps(tag, fps, seconds, long = false) {
  const M = await import(URL0 + '?fps=' + tag); M.init({ add() {} });
  const Dm = M.debug, d = 1 / fps, snaps = {};
  let jump = 0, step = 0, to = 0, la = 0, obs = 0, out = 0, wrongAlt = 0;
  let pm = Dm.mode.slice(), pa = Dm.alt.slice(), pp = Dm.pos.map(p => p.slice());
  let seed = 12345; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const frames = Math.round(seconds * fps);
  for (let f = 0; f < frames; f++) {
    let df = d;
    if (long) { if (f % 47 === 46) df = 0.30; else if (f % 13 === 12) df = 0.12; else if (rnd() < 0.08) df = 0.05 + rnd() * 0.25; }
    M.tick(df, CAM.x, CAM.cz, CAM.cy);
    const alt = Dm.alt, pos = Dm.pos, mode = Dm.mode;
    for (let i = 0; i < N; i++) {
      jump = Math.max(jump, Math.abs(alt[i] - pa[i])); step = Math.max(step, Math.hypot(pos[i][0] - pp[i][0], pos[i][1] - pp[i][1]));
      if (pm[i] !== 3 && mode[i] === 3) to++; if (pm[i] === 3 && mode[i] !== 3) { la++; if (alt[i] !== 0) wrongAlt++; }
      if (!free(pos[i][0], pos[i][1])) obs++;
      if (mode[i] !== 3 && alt[i] > 1e-9) wrongAlt++;
    }
    pm = mode.slice(); pa = alt.slice(); pp = pos.map(p => p.slice());
    for (const ts of [5, 10]) if (f === Math.round(ts * fps) - 1) snaps[ts * 1000] = pos.map(p => p.slice());
  }
  return { snaps, jump, step, to, la, obs, out, wrongAlt, frames };
}
const R30 = await runFps('30', 30, 45), R60 = await runFps('60', 60, 45), R120 = await runFps('120', 120, 45), RL = await runFps('long', 60, 45, true);
say(R30.to >= 10 && R60.to >= 10 && R120.to >= 10 && RL.to >= 10 && R30.la >= R30.to - 2 && R60.la >= R60.to - 2 && R120.la >= R120.to - 2 && RL.la >= RL.to - 2, '30/60/120 fps and long frames all fly and land: ' + R30.to + '/' + R60.to + '/' + R120.to + '/' + RL.to + ' take-offs');
say(R30.jump <= 3.0 * (1 / 30) + 0.002 && R60.jump <= 3.0 * (1 / 60) + 0.002 && R120.jump <= 3.0 * (1 / 120) + 0.002 && RL.jump <= 3.0 * 0.1 + 0.002, 'vertical speed stays within the sin^2 arc at every frame rate (max jump 30 fps ' + (R30.jump * 100).toFixed(2) + ' cm, 60 fps ' + (R60.jump * 100).toFixed(2) + ' cm, 120 fps ' + (R120.jump * 100).toFixed(2) + ' cm, long frames ' + (RL.jump * 100).toFixed(2) + ' cm)');
say(R30.step <= 3.6 * (1 / 30) + 0.002 && R60.step <= 3.6 * (1 / 60) + 0.002 && R120.step <= 3.6 * (1 / 120) + 0.002 && RL.step <= 3.6 * 0.1 + 0.002, 'horizontal speed stays bounded at every frame rate (max step 30 fps ' + (R30.step * 100).toFixed(2) + ' cm, 60 fps ' + (R60.step * 100).toFixed(2) + ' cm, 120 fps ' + (R120.step * 100).toFixed(2) + ' cm, long frames ' + (RL.step * 100).toFixed(2) + ' cm)');
say(R30.obs + R60.obs + R120.obs + RL.obs === 0 && R30.wrongAlt + R60.wrongAlt + R120.wrongAlt + RL.wrongAlt === 0, 'no obstacle hit and grounded birds at altitude 0 in any frame-rate run');
{ const diff = (a, b, ti) => { let m = 0; for (let i = 0; i < N; i++) m = Math.max(m, Math.hypot(a.snaps[ti][i][0] - b.snaps[ti][i][0], a.snaps[ti][i][1] - b.snaps[ti][i][1])); return m; };
  say(R30.to === R60.to && R60.to === R120.to && diff(R30, R60, 5000) < 0.25 && diff(R60, R120, 5000) < 0.25 && diff(R30, R60, 10000) < 0.3 && diff(R60, R120, 10000) < 0.3, 'frame-rate independent: same flights (' + R30.to + ' in 45 s at 30/60/120 fps) and positions agree at 5 s / 10 s within ' + Math.max(diff(R30, R60, 5000), diff(R60, R120, 5000), diff(R30, R60, 10000), diff(R60, R120, 10000)).toFixed(3) + ' m'); }
// determinism: two fresh module instances, same clock, same camera -> identical state
const A = await import(URL0 + '?run=a'), C = await import(URL0 + '?run=b');
A.init({ add() {} }); C.init({ add() {} });
for (let f = 0; f < 30 * 60; f++) { A.tick(dt, CAM.x, CAM.cz, CAM.cy); C.tick(dt, CAM.x, CAM.cz, CAM.cy); }
say(JSON.stringify(A.debug.pos) === JSON.stringify(C.debug.pos) && JSON.stringify(A.debug.mode) === JSON.stringify(C.debug.mode), 'deterministic: two fresh runs give identical positions and modes after 30 s');
console.log(bad ? bad + ' FAILED' : 'birds: all fine'); process.exit(bad ? 1 : 0);
