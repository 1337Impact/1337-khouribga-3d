// node test_sim_cats.mjs   pure-Node headless simulation of ALL cat rounds, avoidance, head look-at, clock sync, disco dance, petting kinematics, culling, and show.js.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import * as THREE from 'three';
import {loadWorld} from './test_world.mjs';
import {mix, news} from './show.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const esbuild = createRequire(import.meta.url)('esbuild');
fs.mkdirSync(path.join(HERE, 'out'), {recursive: true});
const built = await esbuild.build({
  entryPoints: [path.join(HERE, 'cats.js')],
  bundle: true,
  write: false,
  format: 'esm',
});
const tmpMod = path.join(HERE, 'out/t_cats_mod.mjs');
fs.writeFileSync(tmpMod, built.outputFiles[0].text);
const catsMod = await import(pathToFileURL(tmpMod).href);

const world = await loadWorld();
const cam = new THREE.PerspectiveCamera(72, 1, .09, 720);
let mePos = [60, -90, 0];
const put = ([x, y, z]) => { mePos = [x, y, z]; };

const C = await catsMod.open({
  X: {
    Bone: THREE.Bone, BufferAttribute: THREE.BufferAttribute, BufferGeometry: THREE.BufferGeometry,
    CanvasTexture: THREE.CanvasTexture, Group: THREE.Group, Matrix4: THREE.Matrix4, Mesh: THREE.Mesh,
    MeshBasicMaterial: THREE.MeshBasicMaterial, MeshStandardMaterial: THREE.MeshStandardMaterial,
    PlaneGeometry: THREE.PlaneGeometry, Quaternion: THREE.Quaternion, Skeleton: THREE.Skeleton,
    SkinnedMesh: THREE.SkinnedMesh, Sphere: THREE.Sphere, Texture: THREE.Texture, Vector3: THREE.Vector3,
    SRGBColorSpace: THREE.SRGBColorSpace,
  },
  R: null,
  files: {
    get: async k => world.readAsset(k),
    unzip: async b => world.readUnzipped ? new Uint8Array(b[0] === 0x1f && b[1] === 0x8b ? (await import('node:zlib')).gunzipSync(b) : b) : b,
  },
  cam,
  solid: world.tree,
  near: () => [[mePos[0], mePos[1], mePos[2], .62, 1.3, 1.55]],
  breathe: async () => {},
});

let bad = 0;
const say = (ok, s) => { if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + s); };

const rest0 = k => {
  const a = k.m.geometry.attributes, o = k.k.h.at.map(() => 0);
  for (let i = 0; i < a.skinIndex.array.length; i++) o[a.skinIndex.array[i]] += a.skinWeight.array[i] / 255;
  return o;
};
const n = C.cats.length;
const eye = k => cam.position.set(k.at[0] + 1, k.at[2] + 1.2, -k.at[1]);
const wide = a => Math.abs(Math.atan2(Math.sin(a), Math.cos(a)));

for (const k of C.cats) k.start = 0;
put([60, -90, 0]);

// 1. Bocal cat stays inside the bocal
{
  const home = C.cats.filter(k => Math.abs(k.c.z - 11.8) < .1);
  const out = home.flatMap(k => { const L = []; for (let s = 0; s < k.round.L; s += .1) L.push(k.round.at(s)); return L; })
    .filter(p => p[0] < 3.9 || p[0] > 12.7 || p[1] < 5.4 || p[1] > 12.3 || Math.abs(p[2] - 11.8) > .05);
  say(home.length === 1 && !out.length, `one cat of ${n} is in the bocal`);
}

// 2. Full round kinematics for every cat
for (const k of C.cats) {
  const dt = 1 / 30, size = k.c.size, seen = new Set();
  let speed = 0, spin = 0, low = 9, sunk = 0, slip = 0, was = null, yaw = null, feet = null, odd = 0, jump = 0, pose = null;
  const p = new THREE.Vector3(), w = k.round, end = w.T + 1;
  C.clock = 0; C.tick(0); eye(k); C.tick(0);
  const skin = rest0(k), rest = k.k.h.at;
  const toes = rest.map((a, i) => [a[1], i]).filter(([y, i]) => y < .05 && Math.abs(rest[i][0]) > .012 && !k.k.h.up.includes(i)).map(a => a[1]);
  for (let t = 0; t < end; t += dt) {
    C.clock = t - dt; eye(k); C.tick(dt); seen.add(k.doing);
    const g = k.g.position, q = [g.x, g.y, g.z];
    if (!q.every(Number.isFinite) || !k.g.visible) odd++;
    k.g.updateMatrixWorld(true);
    const now = k.bones.map(b => { p.setFromMatrixPosition(b.matrixWorld).multiplyScalar(size).applyMatrix4(k.g.matrixWorld); return [p.x, p.y, p.z]; });
    if (now.some(a => !a.every(Number.isFinite))) odd++;
    if (was) {
      speed = Math.max(speed, Math.hypot(q[0] - was[0], q[2] - was[2]) / dt);
      spin = Math.max(spin, wide(k.yaw - yaw) / dt);
      now.forEach((a, i) => { jump = Math.max(jump, Math.hypot(a[0] - pose[i][0], a[1] - pose[i][1], a[2] - pose[i][2]) / dt); });
    }
    const ground = Math.min(...now.filter((a, i) => skin[i] > 25).map(a => a[1])) - g.y;
    low = Math.min(low, ground); sunk = Math.max(sunk, ground);
    const v = w.plan.find((x, j) => x.t <= t && (w.plan[j + 1]?.t ?? 1e9) > t);
    if (pose && v?.gait === 'walk' && t - v.t > 1 && v.t + v.T - t > 1 && wide(k.yaw - yaw) / dt < .3) {
      slip += Math.min(9, ...toes.filter(i => now[i][1] - g.y < .03).map(i => Math.hypot(now[i][0] - pose[i][0], now[i][2] - pose[i][2]))) / dt / v.v;
      feet = (feet ?? 0) + 1;
    }
    was = q; yaw = k.yaw; pose = now;
  }
  slip /= feet || 1;
  say(!odd && speed < 1.9 && spin < 6 && jump < 6 && slip < .12 && sunk < .06 && low > -.012,
    `${k.c.name.padEnd(8)} ${k.c.coat} ${k.c.kind}: ${w.L.toFixed(0)} m in ${w.T.toFixed(0)} s, ${[...seen].join(' ')}. fastest ${speed.toFixed(2)} m/s, turns ${spin.toFixed(1)}/s, fastest bone ${jump.toFixed(1)} m/s, paws slip ${(slip * 100).toFixed(0)}%, lowest bone ${(low * 1000).toFixed(0)} to ${(sunk * 1000).toFixed(0)} mm` + (odd ? `, ${odd} broken pictures` : ''));
}

// 3. Stepping aside around a standing visitor
for (const name of ['bocal', 'plaza', 'start']) {
  const k = C.cats.find(k => k.c.name === name), go = k.round.plan.find(p => p.gait === 'walk');
  const t0 = go.t + go.T * .45, p = k.round.at(C.when(k.round, t0 + 2).s);
  put([p[0], p[1], p[2] - .02]);
  let close = 9, off = 0; C.clock = t0;
  for (let i = 0; i < 150; i++) { eye(k); C.tick(1 / 30); const g = k.g.position; close = Math.min(close, Math.hypot(g.x - p[0], -g.z - p[1])); off = Math.max(off, Math.hypot(...k.off)); }
  put([60, -90, 0]);
  for (let i = 0; i < 240; i++) { eye(k); C.tick(1 / 30); }
  say(close > .3 && off > .2 && Math.hypot(...k.off) < .01, `${name}: the cat walks around you, ${close.toFixed(2)} m away, and comes back to its round`);
}

// 4. Head look-at
{
  const k = C.cats.find(k => k.c.name === 'bocal');
  const side = a => {
    C.clock = 4; k.see = [0, 0, 0]; eye(k); C.tick(0);
    const x = k.at[0] + Math.sin(k.yaw + a) * 1.6, y = k.at[1] - Math.cos(k.yaw + a) * 1.6;
    put([x, y, 11.8]);
    for (let i = 0; i < 60; i++) { eye(k); C.tick(1 / 30); }
    return [...k.see];
  };
  const l = side(.8), r = side(-.8), b = side(Math.PI);
  say(l[2] > .8 && r[2] > .8 && l[0] > .5 && r[0] < -.5 && b[2] < .1, `the cat in the bocal looks at you: ${l[0].toFixed(2)} to one side, ${r[0].toFixed(2)} to the other, and not behind itself`);
}

// 5. Shared clock determinism
{
  put([60, -90, 0]);
  const at = () => C.cats.map(k => [k.at.map(v => v.toFixed(3)), k.doing].join()).join();
  C.tick(.016, 98765.4); const a = at();
  C.tick(.016, 1234.5); const b = at();
  C.tick(.016, 98765.4);
  say(a === at() && a !== b, 'the same clock puts every cat at the same place');
}

// 6. Disco dance and resync
{
  put([60, -90, 0]);
  const dt = 1 / 30, p = new THREE.Vector3(), t0 = 400, party = u => ({on: Math.min(1, u / 2.2), beat: u * 118 / 60, for: u}), spot = k => k.at.map(v => v.toFixed(3)).join();
  for (const k of C.cats) {
    let pose = null, stay = 0, jump = 0, slip = 0, low = 9, tall = 0, stood = null, broken = 0;
    const B = k.bones, size = k.c.size, rest = k.k.h.at;
    const paws = rest.map((a, i) => [a, i]).filter(([a, i]) => a[1] < .05 && a[2] < -.02 && a[2] > -.18 && Math.abs(a[0]) > .012 && !k.k.h.up.includes(i)).map(a => a[1]);
    k.late = k.base = k.pull = 0;
    const step = (u, q) => {
      eye(k); C.tick(dt, t0 + u, q); k.g.updateMatrixWorld(true);
      const now = B.map(b => { p.setFromMatrixPosition(b.matrixWorld).multiplyScalar(size).applyMatrix4(k.g.matrixWorld); return [p.x, p.y, p.z]; });
      if (pose) now.forEach((a, i) => { jump = Math.max(jump, Math.hypot(a[0] - pose[i][0], a[1] - pose[i][1], a[2] - pose[i][2]) / dt); if (!a.every(Number.isFinite)) broken++; });
      return now;
    };
    let u = 0; pose = step(-dt, null);
    for (; u < 14; u += dt) {
      const now = step(u, party(u));
      if (u > 3) {
        if (!stood) stood = [spot(k), now];
        if (spot(k) !== stood[0]) stay++;
        for (const i of paws) slip = Math.max(slip, Math.hypot(now[i][0] - stood[1][i][0], now[i][2] - stood[1][i][2]));
        low = Math.min(low, ...paws.map(i => now[i][1] - k.g.position.y));
        tall = Math.max(tall, now[k.k.h.head][1] - k.g.position.y);
      }
      pose = now;
    }
    const here = spot(k); k.late = k.base = k.pull = 0; eye(k); C.tick(0, t0 + u, party(u));
    const same = here === spot(k);
    let back = 0, v = 0;
    for (; back < 400 && (k.late || !back); back += dt) {
      const a = [...k.at];
      pose = step(u + back, {on: Math.max(0, 1 - back / 1.8), beat: (u + back) * 118 / 60, for: null});
      v = Math.max(v, Math.hypot(k.at[0] - a[0], k.at[1] - a[1]) / dt);
    }
    C.tick(0, t0 + u + back, null);
    const at = k.round.at(C.when(k.round, t0 + u + back + k.start).s);
    const home = Math.hypot(at[0] - k.at[0], at[1] - k.at[1]) < .05;
    say(!broken && !stay && same && home && slip < .012 && low > -.004 && tall > rest[k.k.h.head][1] * size * 1.25 && jump < 7 && v < 2.6 && back < 200,
      `${k.c.name.padEnd(8)} dances: head up at ${tall.toFixed(2)} m, paws move ${(slip * 1000).toFixed(0)} mm, lowest ${(low * 1000).toFixed(0)} mm, fastest bone ${jump.toFixed(1)} m/s. back on time after ${back.toFixed(0)} s, never faster than ${v.toFixed(2)} m/s`);
  }
}

// 7. Leaving disco and returning
{
  put([60, -90, 0]);
  const t0 = 900, party = u => ({on: 1, beat: u * 118 / 60, for: u}), spots = () => C.cats.map(k => k.at.map(v => v.toFixed(2)).join()).join();
  const clean = () => { for (const k of C.cats) k.late = k.base = k.pull = 0; };
  C.tick(0, t0, null); clean(); cam.position.copy(C.cats[0].g.position);
  C.tick(0, t0 + 30, party(30));
  for (let u = 30; u < 36; u += .1) C.tick(.1, t0 + u, null);
  C.tick(0, t0 + 40, party(40)); const back = spots();
  C.tick(0, t0 + 40, null); clean(); C.tick(0, t0 + 40, party(40));
  say(back === spots(), 'whoever leaves the disco and comes back sees the cats where the others see them');
  C.tick(0, t0 + 41, null); clean();
}

// 8. Petting kinematics
{
  put([60, -90, 0]);
  const dt = 1 / 30, p = new THREE.Vector3(), spot = k => k.at.map(v => v.toFixed(3)).join();
  C.cats.forEach((k, i) => {
    let pose = null, stay = 0, jump = 0, low = 9, broken = 0, spin = 0, yaw = null, slip = 0, stood = null, away = 0, below = 0, last = null, fast = 0;
    const t0 = (k.round.plan.find(p => p.gait)?.t ?? 0) + 2 + i * .4, B = k.bones, size = k.c.size;
    k.late = k.base = k.pull = 0; k.off = [0, 0]; k.vel = [0, 0];
    const q = {i, at: t0, out: null, late: 0, off: [.1, -.05], yaw: 0, phase: 0};
    const paws = k.k.h.at.map((a, j) => [a, j]).filter(([a, j]) => a[1] < .05 && a[2] > -.18 && Math.abs(a[0]) > .012 && !k.k.h.up.includes(j)).map(a => a[1]);
    const step = (t, held) => {
      eye(k); C.tick(dt, t, null, held); k.g.updateMatrixWorld(true);
      const now = B.map(b => { p.setFromMatrixPosition(b.matrixWorld).multiplyScalar(size).applyMatrix4(k.g.matrixWorld); return [p.x, p.y, p.z]; });
      if (pose) now.forEach((a, j) => { jump = Math.max(jump, Math.hypot(a[0] - pose[j][0], a[1] - pose[j][1], a[2] - pose[j][2]) / dt); if (!a.every(Number.isFinite)) broken++; });
      if (yaw !== null) spin = Math.max(spin, wide(k.yaw - yaw) / dt);
      yaw = k.yaw; return pose = now;
    };
    step(t0 - dt, []); q.yaw = k.yaw + 2;
    const goal = C.stop(i, 0, t0);
    let u = 0;
    for (; u < 9; u += dt) {
      q.phase = (u / 2.6) % 1;
      const now = step(t0 + u, [q]);
      if (u > 4) {
        stood ??= [spot(k), now];
        if (spot(k) !== stood[0]) stay++;
        for (const j of paws) slip = Math.max(slip, Math.hypot(now[j][0] - stood[1][j][0], now[j][2] - stood[1][j][2]));
        low = Math.min(low, ...paws.map(j => now[j][1] - k.g.position.y));
        if (!C.touch(i, (u * .3) % 1, p)) broken++;
        away = Math.max(away, Math.hypot(p.x - k.g.position.x, p.z - k.g.position.z));
        below = Math.max(below, Math.abs(p.y - k.g.position.y - .28));
        if (last) fast = Math.max(fast, Math.abs(p.y - last) / dt);
        last = (u * .3) % 1 > .93 ? null : p.y;
      }
    }
    const here = spot(k), right = Math.hypot(k.at[0] - goal[0], k.at[1] - goal[1]) < .01 && wide(k.yaw - q.yaw) < .02 && Math.hypot(k.g.position.x - k.at[0] - .1, -k.g.position.z - k.at[1] + .05) < .01;
    k.late = k.base = k.pull = 0; k.turn = null; k.off = [0, 0]; pose = null;
    step(t0 + u, [q]);
    const same = here === spot(k) && wide(k.yaw - q.yaw) < .02;
    q.out = t0 + u;
    let back = 0;
    for (; back < 200 && (k.late || !back); back += dt) step(t0 + u + back, back < 1 ? [q] : []);
    const at = k.round.at(C.when(k.round, t0 + u + back + k.start).s), home = Math.hypot(at[0] - k.at[0], at[1] - k.at[1]) < .05;
    say(!broken && !stay && right && same && home && slip < .014 && low > -.004 && spin < 4 && jump < 7 && away < .36 && below < .17 && fast < .6,
      `${k.c.name.padEnd(8)} likes a hand: paws move ${(slip * 1000).toFixed(0)} mm, lowest ${(low * 1000).toFixed(0)} mm, turns ${spin.toFixed(1)}/s, fastest bone ${jump.toFixed(1)} m/s, the hair is up to ${(away * 100).toFixed(0)} cm from its middle. back on time after ${back.toFixed(0)} s`);
  });
}

// 9. Out-of-sight culling & show.js integration
cam.position.set(60, 60, 400); C.tick(.016);
say(C.cats.every(k => !k.g.visible), 'cats out of sight cost nothing');

const one = mix(null, {on: true}, 1e6), two = mix(one, {song: 'abcdefghijk', from: 20}, 1.1e6), nm = news(two, 1.2e6);
say((nm.since + nm.early) === 1.2e6 - one.at && news(one, 1.2e6).early === 0 && news({...one, began: undefined}, 1.2e6).early === 0, 'a new song does not start the disco again for the cats');

console.log(bad ? `${bad} to fix` : 'cats sim: all fine');
process.exit(bad ? 1 : 0);
