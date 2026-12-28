// node test_sim_drive.mjs   pure-Node headless simulation of ALL 7 deterministic vehicle suites from test_drive.js
// (foot, road, home, drift, bump, view, two).
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import * as THREE from 'three';
import {Capsule} from 'three/examples/jsm/math/Capsule.js';
import {loadWorld} from './test_world.mjs';
import {createWalker, H, R_BODY as r, CELLAR, D2R} from './walk.js';
import {CX} from './lift.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
globalThis.innerWidth = 1280;
globalThis.innerHeight = 720;
const esbuild = createRequire(import.meta.url)('esbuild');
fs.mkdirSync(path.join(HERE, 'out'), {recursive: true});
const built = await esbuild.build({
  entryPoints: [path.join(HERE, 'drive.js')],
  bundle: true,
  write: false,
  format: 'esm',
  loader: {'.css': 'text'},
});
const tmpMod = path.join(HERE, 'out/t_drive_mod.mjs');
fs.writeFileSync(tmpMod, built.outputFiles[0].text);
const driveMod = await import(pathToFileURL(tmpMod).href);

const world = await loadWorld({soft: true});
const T = createWalker(world);
const cam = new THREE.PerspectiveCamera(72, 1, .09, 720);
cam.rotation.order = 'YXZ';
const sc = new THREE.Scene();

const shut = (x, z) => [
  ...world.dyn.filter(d => d.t < .6 && Math.abs(d.c[0] - x) < 6 && Math.abs(d.c[1] + z) < 6).map(d => [d.b[0], -d.b[4], d.b[2], d.b[3], -d.b[1], d.b[5]]),
  ...(Math.abs(x - CX) < 6 && z < -9 && z > -20 ? [[CX - 1.2, -14.8, -4, CX + 1.2, -14.45, 16]] : []),
];
const free = (x, y, z, ox, oy, oz) => {
  const c = new Capsule(new THREE.Vector3(x, y + r + .06, z), new THREE.Vector3(x, y + H - r, z), r);
  const h = world.tree.capsuleIntersect(c);
  return (!h || h.depth < .03 || h.normal.y > .7) && !world.tree.blocked(new THREE.Vector3(ox, oy + 1, oz), new THREE.Vector3(x, y + 1, z));
};

const D = await driveMod.open({
  X: {
    BufferAttribute: THREE.BufferAttribute, BufferGeometry: THREE.BufferGeometry, CanvasTexture: THREE.CanvasTexture,
    Color: THREE.Color, Group: THREE.Group, Matrix4: THREE.Matrix4, Mesh: THREE.Mesh,
    MeshBasicMaterial: THREE.MeshBasicMaterial, MeshStandardMaterial: THREE.MeshStandardMaterial,
    PlaneGeometry: THREE.PlaneGeometry, Points: THREE.Points, Quaternion: THREE.Quaternion,
    ShaderMaterial: THREE.ShaderMaterial, Vector2: THREE.Vector2, Vector3: THREE.Vector3,
    SRGBColorSpace: THREE.SRGBColorSpace, AdditiveBlending: THREE.AdditiveBlending,
  },
  bytes: world.readUnzipped('rides'),
  clip: () => null,
  sound: {kit: () => null},
  sc,
  cam,
  R: {domElement: {height: 600}},
  solid: world.tree,
  soft: world.soft,
  keys: {},
  mv: {x: 0, y: 0},
  free,
  out: ([x, y, z], a) => T.put([x, -z, y, a / D2R, -6]),
  floor: CELLAR,
  water: world.waterAt,
  boxes: shut,
  zone: () => 'out',
  dark: () => false,
  darkForAll: () => false,
  air: () => 1,
  deep: () => true,
  calm_: false,
  told: () => {},
  splash: () => {},
});
T.setBlockers([D]);

const ROAD = [[16,36.5],[15.95,40.4],[15.8,45.4],[15.1,51.4],[13.4,57.2],[11,63.2],[7.3,70.4],[3.2,77]];
const PLAZA = [-17.5, 17.5, 0];
const pilot = {
  home() {},
  run(v, sec, input, each) {
    for (let t = 0; t < sec; t += 1 / 60) {
      D.move(1 / 60, {go: 0, stop: 0, turn: 0, hand: false, full: false, ...(typeof input === 'function' ? input(t) : input)});
      each?.(t);
    }
  },
  stop(v) {
    v.r.v = [0, 0, 0]; v.r.w = [0, 0, 0]; D.leave();
    const [x, y, z, a] = v.home; v.r.place(x, y, z, a); v.r.awake = false;
  },
  overlap(a, b) {
    const A = a.r.point(0, 0, 0), B = b.r.point(0, 0, 0);
    return Math.hypot(A[0] - B[0], A[2] - B[2]) < 1.6;
  },
  go(v, pathPts, speed) {
    const rr = v.r; let k = 0, t = 0, up = 1, stuck = 0; D.hard = 0; const trail = [];
    while (t < 90) {
      const p = rr.point(0, 0, 0), x = p[0], y = -p[2];
      while (k < pathPts.length && Math.hypot(pathPts[k][0] - x, pathPts[k][1] - y) < (k === pathPts.length - 1 ? 1.6 : 3)) k++;
      if (k === pathPts.length) return {ok: true, t, hard: D.hard, up};
      const a = Math.atan2(-(pathPts[k][0] - x), pathPts[k][1] - y);
      let d = a - rr.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
      const sp = rr.speed, want = speed * (Math.abs(d) > .6 ? .55 : 1);
      D.move(1 / 60, {go: sp < want ? Math.min(1, (want - sp) * .7 + .15) : 0, stop: sp > want + 1 ? .4 : 0, turn: Math.max(-1, Math.min(1, d * 2.2)), hand: false, full: false});
      t += 1 / 60; up = Math.min(up, rr.M[4]);
      if (Math.round(t * 60) % 120 === 0) trail.push([x, y, p[1]].map(q => +q.toFixed(1)));
      stuck = Math.abs(sp) < .2 ? stuck + 1 / 60 : 0;
      if (stuck > 5) break;
    }
    console.log('stuck ' + v.kind + ' at ' + JSON.stringify(trail.slice(-3)) + ' wants ' + JSON.stringify(pathPts[k]));
    return {ok: false, t, hard: D.hard, up};
  },
};

let bad = 0;
const say = (ok, s) => { if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + s); };

// 1. foot
{
  const run = (n, fn = () => {}) => { for (let i = 0; i < n; i++) { fn(); T.step(.01, 0, 0, false); } };
  const to = (x, y, n = 1500) => { for (let i = 0; i < n; i++) { const c = T.pos(); if (Math.hypot(c[0] - x, c[1] - y) < .15) return true; T.aim(x, y); T.step(.01, 0, .8, false); } return false; };
  const at = () => T.pos().map(v => v.toFixed(2)).join(' ');
  T.put([22.35, 13.6, 0, 0]); T.call(0); run(140);
  let ok = to(22.35, 15.9); T.call(4);
  for (let n = 0; (Math.abs(T.L.z + 3.5) > .001 || T.L.door < 1) && n < 3000; n++) T.step(.01, 0, 0, false);
  ok = ok && Math.abs(T.pos()[2] + 3.5) < .08;
  ok = to(21.65, 13.6) && to(21.65, 11.5) && ok && T.level() === 'Parking';
  say(ok, 'elevator down to the parking ' + at());
  run(400); ok = to(21.65, 13.6) && to(22.35, 13.7); T.call(4); run(300); ok = to(22.35, 15.9) && ok; T.call(0);
  for (let n = 0; (Math.abs(T.L.z) > .001 || T.L.door < 1) && n < 3000; n++) T.step(.01, 0, 0, false);
  ok = to(22.35, 12.8) && ok && Math.abs(T.pos()[2]) < .08;
  say(ok, 'elevator back up to the hall ' + at());
  T.put([16, 40, -3.4, 0]); T.put([16, 30, -3.5, 180]); run(30); ok = to(16, 15);
  say(ok && Math.abs(T.pos()[2] + 3.5) < .1, 'through the tunnel into the parking ' + at());
  const P = [[16, 24], [16, 33], ...ROAD]; T.put([16, 22, -3.5, 0]); ok = true;
  for (const q of P) ok = to(q[0], q[1], 3000) && ok;
  say(ok && Math.abs(T.pos()[2]) < .25, 'up the ramp on foot to the road ' + at());
  T.put([24.05, 6, -3.5, 180]); run(20); T.aim(24.05, 0);
  for (let i = 0; i < 400; i++) T.step(.01, 0, 1, false);
  say(T.pos()[1] > 4 && T.pos()[1] < 4.6, 'a parked car stops you ' + at());
  const c = D.near(T.pos()[0], T.pos()[2], -T.pos()[1]);
  say(!!c && c.kind === 'm4', 'the car beside you is ' + c?.name);
  D.enter(c);
  say(D.busy(), 'E lets you in');
  D.leave();
  const w = T.pos();
  say(!D.busy() && Math.abs(w[0] - 24.05) > 1.1 && Math.abs(w[0] - 24.05) < 2.4, 'you get out beside it ' + at());
}

// 2. road
for (const [i, name] of [[0,'M4'],[1,'Golf'],[2,'Getz'],[9,'motorbike'],[10,'bicycle']]) {
  const v = D.all[i];
  D.enter(v);
  const out = [...(i > 8 ? [[27,12.4],[24,9.5],[19,10.5],[16.2,16]] : i === 2 ? [[v.home[0],-1],[v.home[0]-.2,3]] : [[v.home[0],7.2],[v.home[0]-3,10.6],[18.2,12],[16.1,17]]),[16,24],[16,33],...ROAD];
  const skip = i === 2 ? [] : out;
  if (i === 2) { v.r.place(24, -3.5, -9, Math.PI / 2); skip.push([19,9.6],[16.4,14],[16,24],[16,33],...ROAD); }
  const a = pilot.go(v, skip, i > 8 ? 4.2 : 5.5), z = v.r.point(0, 0, 0)[1];
  say(a.ok && Math.abs(z) < .35 && a.up > .9, `${name} up the ramp to the road in ${a.t.toFixed(0)} s, hardest bump ${a.hard.toFixed(1)}`);
  const back = [...skip].reverse(), rr = v.r, p = rr.point(0, 0, 0);
  rr.place(p[0], p[1] + .05, p[2], rr.yaw + Math.PI);
  const b = pilot.go(v, back.slice(1, -1), i > 8 ? 4.2 : 5.5);
  say(b.ok && Math.abs(rr.point(0, 0, 0)[1] + 3.5) < .1 && b.up > .9, `${name} back down into the parking in ${b.t.toFixed(0)} s, hardest bump ${b.hard.toFixed(1)}`);
  D.reset(); D.reset(); pilot.stop(v);
}

// 3. home
{
  const S = (x, y) => [(x - 12.24) * .1187 + (y + 23.54) * .9929, (x - 12.24) * -.9929 + (y + 23.54) * .1187];
  const put = (v, a, b) => { v.r.place(a[0], .05, -a[1], Math.atan2(-(b[0] - a[0]), b[1] - a[1])); pilot.run(v, .5, {}); };
  const at = v => { const [x, y, z] = v.r.point(0, 0, 0); return [x, -z, y].map(q => q.toFixed(1)).join(' '); };
  const lane = [[256,43.5],[269,48],[300,52.8],[325,52],[341,49.8],[356,44],[370,39.5],[391,34.3],[430,24.5],[451,19.3],[470,14.5]].map(p => S(...p));
  const pathPts = [[30.7,-152],[41.8,-157.7],[41.8,-168.9],[47,-176],[57.7,-183],[70,-184.5],[86,-186.3],[95,-194],[97.9,-205],[96,-216],...lane];
  const gate = [[97.6,-229.4],[103.5,-228.5],[109,-227],[115.4,-226]];
  for (const [i, name] of [[0,'M4'],[9,'motorbike']]) {
    const v = D.all[i]; D.enter(v);
    put(v, [19.5, -148], pathPts[0]);
    let a = pilot.go(v, pathPts, 7);
    say(a.ok && a.up > .85 && Math.abs(v.r.point(0, 0, 0)[1]) < .4 && a.hard < 3, `${name} from the school to the residence in ${a.t.toFixed(0)} s, hardest bump ${a.hard.toFixed(1)}`);
    put(v, [91, -228.5], gate[0]);
    a = pilot.go(v, gate, 3.5);
    say(a.ok && a.hard < 1, `${name} in through the open gate to ${at(v)}`);
    pilot.stop(v);
  }
  const v = D.all[0];
  const soft = (x, y) => { v.r.place(x, .05, -y, 0); pilot.run(v, .5, {}); return v.r.wheels.every(w => w.soft > 0); };
  D.enter(v);
  say(soft(...S(300, 20)) && soft(...S(225, 29)) && lane.every(p => !soft(...p)), 'earth is soft there and the road is not');
  put(v, S(500, 4), S(541, -12));
  pilot.run(v, 14, {go: 1});
  const p = v.r.point(0, 0, 0);
  say(p[1] > -.5 && -p[2] > -575, `the end of the avenue stops the car at ${at(v)}`);
  pilot.stop(v);
}

// 4. drift
for (const [i, name] of [[0,'M4'],[1,'Golf'],[2,'Getz']]) {
  const v = D.all[i], rr = v.r; D.enter(v);
  const [x, y, h] = PLAZA; rr.place(x, .05, -y, h); pilot.run(v, .6, {});
  const n0 = D.marks.used;
  let turn = 0, sm = 0, k = 0, X = [1e9, -1e9, 1e9, -1e9];
  pilot.run(v, 9, {go: 1, turn: 1, full: true}, t => {
    if (t > 3) {
      const [a, , b] = rr.at;
      X = [Math.min(X[0], a), Math.max(X[1], a), Math.min(X[2], b), Math.max(X[3], b)];
      turn += Math.abs(rr.w[1]) / 60; k++; sm += rr.wheels.some(w => w.rear && w.skid > .2);
    }
  });
  const far = Math.max(X[1] - X[0], X[3] - X[2]);
  say(turn / 6.28 > 1.4 && sm / k > .8 && far < 9, `${name} donut: ${(turn / 6.28).toFixed(1)} turns in 6 s on a spot of ${far.toFixed(1)} m, tyres slide ${(sm / k * 100).toFixed(0)}% of the time`);
  const n1 = D.marks.used;
  say(n1 - n0 > 60, `${name} leaves ${n1 - n0} pieces of black mark`);
  pilot.run(v, 20, {stop: 1, hand: true});
  say(D.marks.used >= n1, 'the marks are still there 20 s later');
  D.log.crash = 0; pilot.stop(v);
}

// 5. bump
{
  const v = D.all[1], rr = v.r; D.enter(v);
  rr.place(12, -3.5, -9, Math.PI / 2); for (const q of rr.wheels) q.spin = 0;
  pilot.run(v, 5, {go: 1});
  const s = () => rr.point(0, 0, 0);
  let p = s();
  say(p[0] > -.5 + 2 && Math.abs(p[2] + 9) < 1.5 && D.hard > 4, `into the wall at ${(D.hard * 3.6).toFixed(0)} km/h, the car stands ${(p[0] + .5).toFixed(2)} m from it`);
  D.hard = 0; rr.place(9.05, -3.5, -8.6, 0); rr.q = [0, 0, 0, 1];
  const c = D.all[4]; rr.place(c.home[0], -3.5, -9.6, Math.PI);
  const was = [...c.r.at];
  pilot.run(v, 1.6, {go: 1}); pilot.run(v, 2, {stop: 1});
  const m = Math.hypot(c.r.at[0] - was[0], c.r.at[2] - was[2]);
  say(D.hard > 1.5 && m > .05 && m < 4 && !pilot.overlap(v, c), `into a parked car at ${(D.hard * 3.6).toFixed(0)} km/h, it moves ${m.toFixed(2)} m`);
  rr.place(12, -3.5, -9, 0); rr.v = [0, 0, 0]; rr.place(7.8, -3.5, -9.2, Math.PI); rr.v = [0, 0, 7];
  for (const q of rr.wheels) q.spin = 7 / .317;
  D.hard = 0; pilot.run(v, 2, {}); p = s();
  say(D.hard > 3 && p[2] < -2.6 - 2.0, `against a pillar at ${(D.hard * 3.6).toFixed(0)} km/h, the nose stops ${(-p[2] - 2.95 - 2.07).toFixed(2)} m from it`);
  rr.place(30, -3.5, -9, Math.PI / 2); rr.v = [-14, 0, 0];
  for (const q of rr.wheels) q.spin = 14 / .317;
  const x0 = 30;
  for (let i = 0; i < 40 && rr.speed > .3; i++) pilot.run(v, .1, {stop: 1});
  p = s();
  say(x0 - p[0] > 8 && x0 - p[0] < 18 && rr.speed < .4, `stops from 50 km/h within ${(x0 - p[0]).toFixed(1)} m`);
  pilot.stop(v);
}

// 6. view
{
  const v = D.all[0], rr = v.r, near = a => Math.atan2(Math.sin(a), Math.cos(a)), [x, y, h] = PLAZA;
  for (const [name, turn, sec] of [['donuts to the left', () => 1, 14], ['donuts to the right', () => -1, 14], ['slides left and right', t => t % 3 < 1.5 ? 1 : -1, 12]]) {
    D.enter(v); rr.place(x, .05, -y, h); D.view = 0;
    const A = []; let most = 0, sum = 0, all = 0, last = rr.yaw;
    for (let t = 0, i = 0; t < sec; i++) {
      const dt = 1 / 75 + ((i * 7919 % 13) / 13 - .5) * .006; t += dt;
      D.move(dt, {go: 1, stop: 0, turn: turn(t), hand: false, full: true});
      D.camera(dt);
      all += near(rr.yaw - last); last = rr.yaw;
      const q = cam.quaternion, a = Math.atan2(2 * (q.w * q.y + q.x * q.z), 1 - 2 * (q.y * q.y + q.x * q.x));
      A.push([a, dt]);
      const n = A.length;
      if (t > 1 && n > 2) {
        const s = k => near(A[k][0] - A[k - 1][0]) / A[k][1] / 75;
        const d = Math.abs(s(n - 1) - s(n - 2)) * 57.3;
        most = Math.max(most, d); sum += d;
      }
    }
    say(most < 1.2 && sum / A.length < .2, `the camera stays calm in ${name}: ${(sum / A.length).toFixed(2)} degrees of jerk per frame, at most ${most.toFixed(2)}, after ${(Math.abs(all) / 6.283).toFixed(1)} turns`);
    pilot.stop(v);
  }
}

// 7. two
for (const [i, name, sp] of [[9,'motorbike',6],[10,'bicycle',5]]) {
  const v = D.all[i], rr = v.r; D.enter(v);
  const [x, y, h] = PLAZA; rr.place(x, .05, -y, h); pilot.run(v, .4, {});
  let lean = 0, up = 1;
  pilot.run(v, 7, () => ({go: rr.speed < sp ? 1 : 0, turn: rr.speed > sp * .8 ? .8 : 0}), () => { lean = Math.max(lean, Math.abs(rr.lean)); up = Math.min(up, rr.M[4]); });
  const s = rr.speed;
  say(s > sp * .7 && lean > .15 && up > .8, `${name} rides a circle at ${(s * 3.6).toFixed(0)} km/h and leans ${(lean * 57).toFixed(0)} degrees`);
  const a = rr.point(0, 0, 0);
  for (let j = 0; j < 40 && rr.speed > .3; j++) pilot.run(v, .1, {stop: 1});
  const b = rr.point(0, 0, 0);
  say(rr.speed < .4 && Math.hypot(a[0] - b[0], a[2] - b[2]) < 8, `${name} stops within ${Math.hypot(a[0] - b[0], a[2] - b[2]).toFixed(1)} m`);
  pilot.stop(v);
}

console.log(bad ? `${bad} FAILED` : 'drive sim: all fine');
process.exit(bad ? 1 : 0);
