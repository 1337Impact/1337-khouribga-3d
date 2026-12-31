// node birds_traj.mjs [out.json]   dumps the pigeon trajectories of birds.js for birds_way.py.
// Runs the real birds.js at 60 fps for 300 s, at 30 and 120 fps for 120 s, and a run with occasional long frames
// (0.12-0.30 s stalls, clamped to 0.1 s inside birds.js like a real browser tab). Each frame stores [x, y, alt, mode]
// per bird (plan metres, mode: 0 peck, 1 look, 2 walk, 3 flight). BIRDS_MODULE overrides the module (used to compare
// with the Phase 3 birds.js).
import {writeFileSync, mkdirSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const OUT = process.argv[2] || 'out/birds_traj.json';
const CAM = {x: 6.5, cz: 4.2, cy: 1.6};   // in front of the courtyard, the whole flock is visible and simulated
const RUNS = [
  {name: '60fps 300s', fps: 60, seconds: 300},
  {name: '30fps 120s', fps: 30, seconds: 120},
  {name: '120fps 120s', fps: 120, seconds: 120},
  {name: 'long-frames 120s', fps: 60, seconds: 120, long: true},
];
const runs = [];
for (const [ri, R] of RUNS.entries()) {
  const spec = process.env.BIRDS_MODULE ? pathToFileURL(path.resolve(process.env.BIRDS_MODULE)).href + '?traj=' + ri : new URL('./birds.js?traj=' + ri, import.meta.url).href;
  const B = await import(spec);
  B.init({add() {}});
  const frames = [], n = R.seconds * R.fps;
  let seed = 12345; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let f = 0; f < n; f++) {
    let dt = 1 / R.fps;
    if (R.long) { if (f % 47 === 46) dt = 0.30; else if (f % 13 === 12) dt = 0.12; else if (rnd() < 0.08) dt = 0.05 + rnd() * 0.25; }
    B.tick(dt, CAM.x, CAM.cz, CAM.cy);
    const pos = B.debug.pos, mode = B.debug.mode, row = new Array(pos.length * 4);
    for (let i = 0; i < pos.length; i++) { row[i * 4] = +pos[i][0].toFixed(3); row[i * 4 + 1] = +pos[i][1].toFixed(3); row[i * 4 + 2] = +pos[i][2].toFixed(3); row[i * 4 + 3] = mode[i]; }
    frames.push(row);
  }
  runs.push({name: R.name, fps: R.fps, seconds: R.seconds, birds: B.debug.n, frames});
  console.log(R.name + ': ' + n + ' frames, ' + B.debug.n + ' birds');
}
mkdirSync(path.dirname(path.resolve(OUT)), {recursive: true});
writeFileSync(OUT, JSON.stringify({runs}));
console.log('wrote ' + OUT);
