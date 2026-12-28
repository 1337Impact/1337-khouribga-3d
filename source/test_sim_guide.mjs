// node test_sim_guide.mjs   pure-Node headless simulation of ALL 20 A* pathfinding routes from test_guide.js.
import {performance} from 'node:perf_hooks';
import {loadWorld} from './test_world.mjs';
import {createWalker} from './walk.js';
import * as guide from './guide.js';

const W = {
  'start to the hall': [[21.5,-59,0],[21.6,8.6,0]],
  'start to floor 1': [[21.5,-59,0],[36,9.3,5.3]],
  'start to the bocal on floor 3': [[21.5,-59,0],[10,7,11.8]],
  'start to the roof': [[21.5,-59,0],[3,17,15.05]],
  'floor 3 to the parking': [[1.9,8,11.8],[20.3,11.5,-3.5]],
  'start to the back of the parking': [[21.5,-59,0],[10,9,-3.5]],
  'parking to floor 2': [[10,9,-3.5],[36,9.3,8.55]],
  'start to the student residence': [[21.5,-59,0],[169.9,-321.9,0]],
  'student residence to floor 1': [[169.9,-321.9,0],[36,9.3,5.3]],
  'hall to the deck': [[21.6,8.6,0],[11.9,15.4,2.75]],
  'hall to the prayer room': [[21.6,8.6,0],[40,16,2.75]],
  'a server room with a shut door': [[18.5,11.9,5.3],[-.05,9.4,5.3]],
  'a cubicle': [[22.35,8,5.3],[21.35,1.66,5.3]],
  'into the pool': [[21.5,-59,0],[17,-20,-.5]],
  'out of the pool': [[17,-20,-.5],[21.6,8.6,0]],
  'in the elevator on floor 2': [[21.6,8.6,0],[22.35,15.9,8.55]],
  'somebody who walks away': [[21.5,-59,0],[21.5,-40,0],'walks'],
  'somebody in a locked room': [[36,9.3,5.3],[42.3,10,5.3],'locked'],
  'somebody who leaves': [[21.5,-59,0],[21.6,8.6,0],'leaves'],
  'next to you': [[27,-13,0],[27,-11.9,0]],
};

const world = await loadWorld();
const T = createWalker(world);
let him = null, said = '';
guide.init({
  solid: world.tree,
  dyn: world.dyn,
  water: world.waterAt,
  block: null,
  me: () => T.pos(),
  yaw: () => T.yaw,
  pitch: () => T.pitch,
  turn: (a, b) => { T.yaw += a; T.pitch += b; },
  who: () => him,
  open: d => { d.on = true; },
  say: s => { said = s; },
  touch: false,
});

let bad = 0;
for (const [n, [from, to, how]] of Object.entries(W)) {
  him = {x: to[0], y: to[1], z: to[2], car: false};
  said = '';
  let met = false, t = 0, work = 0, slow = 0;
  for (const d of world.dyn) if (d.man) { d.on = false; d.t = 0; }
  T.put([...from, 0]);
  for (let i = 0; i < 100; i++) T.step(.01, 0, 0, false);
  guide.go(1, 'Amina');
  const D = 1 / 30;
  for (; t < 240 && guide.on(); t += D) {
    const a = performance.now();
    guide.update(D);
    const c = performance.now() - a;
    work += c;
    slow = Math.max(slow, c);
    if (guide.now().state === 'greet') met = true;
    for (let i = 0; i < 3; i++) {
      const s = guide.steer(D / 3);
      T.step(D / 3, ...(s ?? [0, 0, false]));
    }
    if (how === 'walks' && t < 25) him.y += 1.4 * D;
    if (how === 'leaves' && t > 3) him = undefined;
  }
  const m = T.pos(), q = him ?? {x: to[0], y: to[1], z: to[2]};
  const d = Math.hypot(q.x - m[0], q.y - m[1]), dz = Math.abs(q.z - m[2]);
  const ok = !guide.on() && (how === 'locked' ? !met && /close as you can|no way/.test(said) : how === 'leaves' ? !met && t < 4 : met && d < 2.8 && dz < 1.2);
  if (!ok) bad++;
  console.log((ok ? 'ok   ' : 'FAIL ') + n, `${t.toFixed(0)} s, ends ${d.toFixed(1)} m away at ${m.map(v => v.toFixed(1))}, search ${work.toFixed(0)} ms, at most ${slow.toFixed(0)} in a frame`, said);
}

console.log(bad ? `${bad} failed` : 'guide sim: all ok');
process.exit(bad ? 1 : 0);
