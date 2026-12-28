// node test_sim_walk.mjs   pure-Node headless simulation of ALL indoor walking routes, doors, roof walls, elevator rides (from test2.js)
// and ALL outdoor walking routes, water wading/splashes, jumps, and blocked boundaries (from test_out.js).
import {loadWorld} from './test_world.mjs';
import {createWalker} from './walk.js';

const INDOOR = {
  'main door to hall': [[22.35,-3],[22.35,5.9],[21.65,6.4],[21.6,8.6],[22.3,10],0],
  'hall to core door': [[22.35,9.4],[22.35,12.8],0],
  'stairs ground to floor 1': [[22.35,12.8],[20.2,13.4],[20.2,18.6],[24.5,18.6],[24.5,13.6],[20.2,13.4],[20.2,18.6],[24.5,18.6],[24.5,13.6],[22.4,13.4],5.3],
  'stairs floor 1 to 2': [['z',5.3],[22.4,13.4],[20.2,13.4],[20.2,18.6],[24.5,18.6],[24.5,13.6],[22.4,13.4],8.55],
  'stairs floor 2 to 3': [['z',8.55],[22.4,13.4],[20.2,13.4],[20.2,18.6],[24.5,18.6],[24.5,13.6],[22.4,13.4],11.8],
  'back down 1 to ground': [['z',5.3],[22.4,13.4],[24.5,13.4],[24.5,18.6],[20.2,18.6],[20.2,13.4],[24.5,13.4],[24.5,18.6],[20.2,18.6],[20.2,13.4],[22.35,12.8],0],
  'floor 1 landing to both sides': [['z',5.3],[22.4,13.4],[22.35,8],[18.2,7.7],[22.3,7.7],[28,7.7],[32,9.3],[36,9.3],5.3],
  'floor 1 server room, opened by hand': [['z',5.3],[18.5,11.9],[2.2,12.4],[-.05,12.4],'door',[-.05,10.4],5.3],
  'floor 2 server room, opened by hand': [['z',8.55],[18.5,11.9],[2.2,12.4],[-.05,12.4],'door',[-.05,10.4],8.55],
  'wheelchair gate': [[22.35,3.2],[22.35,5.4],[20.9,5.67],[18.7,5.67],0],
  'straight cantine stairs up, then the second room': [[6.2,10.4],[6.2,12.1],[11.75,12.1],[11.75,13.3],[11.9,15.4],2.75],
  'straight cantine stairs down': [['z',2.75],[11.9,15.4],[11.75,13.3],[11.75,12.1],[6.2,12.1],0],
  'along the whole deck': [['z',2.75],[2.05,13.4],[13.8,13.4],[11.9,15.4],2.75],
  'floor 2 both sides': [['z',8.55],[22.4,13.4],[22.35,8],[18.2,7.7],[22.3,7.7],[28,7.7],[32,9.3],[36,9.3],8.55],
  'floor 2 blue window box': [['z',8.55],[11.4,5.3],[11.05,4.6],[11.05,-1],[11.4,-2.4],8.55],
  'floor 3 both sides': [['z',11.8],[22.4,13.4],[22.35,8],[28,7.7],[32,9.3],[36,9.3],11.8],
  'floor 3 into the open office': [['z',11.8],[22.35,8],[18,7.7],[16.7,11],[16.7,12.9],11.8],
  'floor 3 bocal': [['z',11.8],[18.5,7.7],[16.7,8.9],[12.2,8.9],[12.2,6.8],[10,7],11.8],
  'floor 3 front corridor': [['z',11.8],[18.5,7.7],[18.3,3.6],[13.2,2.75],[10,2.75],[1.9,2.75],[1.9,8],11.8],
  'hall to cantine sliding door': [[18.8,6],[12,6],0],
  'outside to cantine': [[7.1,1.5],[7.1,7],0],
  'under the deck': [[3.3,9],[3.3,12.6],[2.05,13.6],[2.05,17],0],
  'spiral stairs up': [[2.9,10.4],[-1.2,10.9],[-1.9,11.0],[-2.25,10.85],[-2.7,10.75],[-3.15,11.0],[-3.33,11.5],[-3.15,12.0],[-2.7,12.25],[-2.6,13.5],[2.05,13.7],[2.05,16.6],2.75],
  'spiral stairs down': [['z',2.75],[2.05,16.6],[2.05,13.7],[-2.6,13.5],[-2.7,12.25],[-3.15,12.0],[-3.33,11.5],[-3.15,11.0],[-2.7,10.75],[-2.25,10.85],[-1.9,11.0],[-1.2,10.9],[2.9,10.4],0],
  'ground toilets': [[18.6,7],[18.1,10.4],[17.6,13],0],
  'kitchen': [[13.2,12],[13.2,15.4],0],
  'floor 1 toilet': [['z',5.3],[22.35,6],[20.35,4.2],[20.35,1],5.3],
  'floor 1 meeting room': [['z',5.3],[31.3,7.7],[31.3,2.85],[29.4,2.85],5.3],
  'floor 2 rear meeting room': [['z',8.55],[31.4,8],[31.4,14.05],[29.4,14.05],8.55],
  'floor 1 last meeting room': [['z',5.3],[31.4,8],[31.4,16.55],[29.4,16.55],5.3],
  'floor 2 last meeting room': [['z',8.55],[31.4,8],[31.4,16.55],[29.4,16.55],8.55],
  'behind the reception desk': [[22.3,9.9],[26.8,9.3],[26.8,6],0],
  'floor 3 events area is open, no glass rooms': [['z',11.8],[27,7.7],[27,2],[29,3],[29,12],[27,14],11.8],
  'floor 1 toilets, into a cubicle': [['z',5.3],[20.35,7],[20.35,3.7],[20.48,1.66],'door',[21.35,1.66],5.3],
  'floor 2 toilets, other side': [['z',8.55],[24.35,7],[24.35,3.7],[24.22,-.2],'door',[23.35,-.2],8.55],
  'floor 3 showers': [['z',11.8],[20.35,7],[20.35,3.7],[20.48,.74],'door',[21.6,.74],11.8],
  'stairs from floor 3 to the roof and out of the door': [['z',11.8],[22.4,13.4],[20.2,13.4],[20.2,18.6],[24.5,18.6],[24.5,13.6],[22.4,13.4],[22.35,12.6],[22.35,8],[3,8],[3,17],15.05],
  'from the roof back down to floor 3': [['z',15.05],[22.35,10],[22.35,13.2],[24.5,13.4],[24.5,18.6],[20.2,18.6],[20.2,13.4],[22.4,13.4],11.8],
  'over the roof into the glass room, round its sofa and to the edge': [['z',15.05],[22.35,11],[22.35,8.6],[31.8,9.4],[31.8,13],[33.2,13.8],[33.2,17.4],[31,18.1],[30.2,17.4],[33.2,17.4],[33.2,13.8],[31.8,13],[31.8,9.4],[33,8.6],[33,1.6],[31.2,-1.2],15.05],
  'stairs down to the parking': [[22.35,12.8],[24.4,13.6],[24.4,18.7],[20.3,18.7],[20.3,13.7],[20.3,11.5],-3.5],
  'stairs from the parking up to the hall': [['z',-3.5],[20.3,11.5],[20.3,18.7],[24.4,18.7],[24.4,13.4],[22.35,12.8],0],
  'passage front to back': [[32.4,1],[32.4,19],[32.4,24],0],
  'nurse room': [[38.85,1.5],[38.85,7],[38.6,12],[37.5,15],0],
  'prayer room stairs': [[46.5,6.5],[42.5,6.6],[42.6,7.7],[43.35,13.3],[40,16],2.75],
};

const S = (x, y) => [(x - 12.24) * .1187 + (y + 23.54) * .9929, (x - 12.24) * -.9929 + (y + 23.54) * .1187];
const OUTDOOR = {
  'main door to the far end of the pools': [[22.3,-3],[21.9,-14.7],[5,-14.9],[3.4,-19],[16.6,-60],[30,-61.5]],
  'between the two pools': [[29,-14.8],[29,-20],[26.2,-52]],
  'garden, from the pools to the avenue': [[2,-20],[-21,-26.6],[-44,-25],[-80,-22],[-112,-19],[-128,-20]],
  'down the two steps into the garden': [[2,-20],[-9,-26.5],[-16,-28],-.34],
  'up the steps on the west side': [['z',-.34],[-36.4,-26.5],[-37,-10.8],-.02],
  'over the water on the zigzag path and back': [['z',-.34],[-40.7,-35],[-47.6,-23.5],[-40.7,-35],-.34],
  'along the gravel beside the west building': [[-19.5,-7.5],[-60,-7.5],[-126,-7.8]],
  'along the gravel beside the east building': [[1.5,-62.5],[-50,-53.2],[-112,-42]],
  'across the gravel, between the round tables': [[8.4,-14.6],[8.4,-3.2],[1.2,-3.2],-.02],
  'round the back of the west building': [[-17,-8],[-14,8],[-20,22.5],[-60,24],[-120,24]],
  'behind the east building': [[20,-72],[17,-99],[-20,-103],[-60,-90]],
  'under the arcade of the west building': [[-20,-6],[-24,-4.2],[-35.5,-3.9]],
  'from the pools over the roundabout to the gate of the residence': [[21.5,-59],S(150,-2),S(174,-8),S(200,-6),S(228,40),S(247,49),S(253,57)],
  'residence, from the gate past the restaurant to the middle': [S(253,57),S(262,66),S(275,76),S(284,86),S(300,88),S(335,82),S(352,104),S(380,102),S(405,95)],
  'residence, from the middle to the containers and the courts': [S(405,95),S(440,93),S(476,78),S(492,72),S(510,48),S(540,8)],
  'residence, onto the football pitch': [S(530,64.6),S(553.6,58.7),S(556,66),S(562,76)],
  'residence, the road along the fence and in by the east gate': [S(247,46),S(300,52),S(400,30),S(470,13),S(541,-12),S(545.6,-7.6),S(549,2)],
  'residence, round the north west building': [S(262,75),S(281,100),S(285,150),S(268,172)],
};

const WET = {
  'south pool': [[17,-14.8,0],[17,-22],[17,-12],-.5,-.02],
  'north pool': [[34,-14.6,0],[33,-22],[42,-24],-.5,-.02],
  'water channel': [[-30,-26,-.34],[-30,-30],[-30,-34.5],-.76,-.34],
};

const NO = {
  'west building': [[-60,-8],[-60,10],(x,y)=>y>2.4],
  'east building': [[-40,-50],[-43,-80],(x,y)=>y<-68.9],
  'off the site to the north': [[60,-30],[110,-30],(x,y)=>x>80],
  'off the site to the south': [[-120,-30],[-170,-30],(x,y)=>x<-146],
  'residence, the bar by the road': [S(440,85),S(430,40),(x,y)=>Math.abs((x-S(430,62)[0]))<4],
  'residence, the restaurant': [S(335,82),S(306,109),(x,y)=>Math.hypot(x-S(306,109)[0],y-S(306,109)[1])<9],
  'residence, over the north wall': [S(500,115),S(505,160),(x,y)=>x>S(500,128)[0]],
  'residence, off the end of the avenue': [S(546,-14),S(640,-60),(x,y)=>y<-575],
  'residence, across the avenue': [S(400,26),S(390,-60),(x,y)=>x<S(400,12)[0]],
};

const world = await loadWorld();
const T = createWalker(world);
let bad = 0;
const say = (ok, msg) => { if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + msg); };
const f = c => c.map(x => x.toFixed(1)).join(', ');

// 1. Indoor routes (from test2.js)
for (const [n, r] of Object.entries(INDOOR)) {
  const q = r.slice();
  let z = 0;
  const want = q.pop();
  if (q[0][0] === 'z') z = q.shift()[1];
  const s = q.shift();
  T.put([s[0], s[1], z, 0]);
  let fail = '';
  for (const t of q) {
    if (t === 'door') {
      T.act();
      for (let i = 0; i < 120; i++) T.step(.01, 0, 0, false);
      continue;
    }
    let i = 0, ok = false;
    for (; i < 4000; i++) {
      const c = T.pos();
      if (Math.hypot(c[0] - t[0], c[1] - t[1]) < .14) { ok = true; break; }
      T.aim(t[0], t[1]);
      T.step(.01, 0, .7, false);
    }
    if (!ok) { fail = `stuck going to ${t} at ${T.pos().map(x => x.toFixed(2))}`; break; }
  }
  for (let i = 0; i < 60 && !fail; i++) T.step(.01, 0, 0, false);
  const c = T.pos();
  if (!fail && Math.abs(c[2] - want) > .12) fail = `height ${c[2].toFixed(2)} wanted ${want}`;
  say(!fail, n + (fail ? ' ' + fail : ''));
}

// 2. Blocked indoor doors, reception, locked rooms, roof walls, elevator, dark room
const blocked = (n, s, to, isBad) => {
  T.put([...s, 0]);
  T.aim(...to);
  for (let i = 0; i < 700; i++) T.step(.01, 0, 1, false);
  const c = T.pos();
  say(!isBad(c), n + ' ' + c.map(x => x.toFixed(2)));
};
for (const d of T.dyn) if (d.man) { d.on = false; d.t = 0; }
blocked('server room door stays shut until opened', [-.05, 12.6, 5.3], [-.05, 9], c => c[1] < 11.7);
blocked('dark room door on the deck stays shut', [5.6, 13.3, 2.75], [5.6, 17], c => c[1] > 14);
for (const y of [4.8, 5.6, 6.3]) blocked('no way through the reception desk at ' + y, [24.1, y, 0], [29, y], c => c[0] > 24.75);
for (const [fl, z] of [[1, 5.3], [2, 8.55]]) {
  T.put([42.3, 13.6, z, 0]);
  T.aim(42.3, 10);
  T.act();
  blocked(`locked room on floor ${fl} stays shut, even after pressing E`, [42.3, 13.6, z], [42.3, 10], c => c[1] < 12.5);
  blocked(`locked room on floor ${fl}, no way in from the front`, [41.5, 4.6, z], [41.5, 9], c => c[1] > 5.2);
}
for (const [x, y, a, b] of [[16,0,16,-9],[8,18,8,28],[-2,8,-12,8],[42.5,12,54,12]]) {
  T.put([x, y, 15.05, 0]);
  T.aim(a, b);
  for (let i = 0; i < 500; i++) { if (i % 60 === 0) T.jump(); T.step(.01, 0, 1, true); }
  const c = T.pos();
  say(c[2] > 14.9 && c[2] < 16.1, `the edge of the roof holds towards ${a},${b}: ${c.map(q => q.toFixed(2))}`);
}
{
  const run = (n, fn = () => {}) => { for (let i = 0; i < n; i++) { fn(); T.step(.01, 0, 0, false); } };
  const to = (x, y, n = 900) => {
    for (let i = 0; i < n; i++) {
      const c = T.pos();
      if (Math.hypot(c[0] - x, c[1] - y) < .12) return true;
      T.aim(x, y);
      T.step(.01, 0, .7, false);
    }
    return false;
  };
  T.put([22.35, 13.6, 0, 0]); run(60);
  let err = '';
  T.aim(22.35, 16);
  for (let i = 0; i < 150; i++) T.step(.01, 0, 1, false);
  if (T.pos()[1] > 14.5) err += 'walked through closed doors;';
  to(22.35, 13.6);
  let cur = 0; T.call(0); run(130);
  const H = [0, 5.3, 8.55, 11.8];
  for (const fl of [2, 1, 3, 0]) {
    if (!to(22.35, 15.9)) err += `cannot enter at ${cur};`;
    T.call(fl);
    let n = 0;
    while ((Math.abs(T.L.z - H[fl]) > .001 || T.L.door < 1) && n++ < 3000) T.step(.01, 0, 0, false);
    if (Math.abs(T.pos()[2] - H[fl]) > .08) err += `floor ${fl} height ${T.pos()[2].toFixed(2)};`;
    if (!to(22.35, 13.4)) err += `cannot leave at ${fl};`;
    run(520); cur = fl; T.call(fl); run(130);
  }
  say(!err, 'elevator to floors 2, 1, 3 and ground ' + err);
  T.put([22.35, 13.4, 11.8, 0]); run(30); T.call(3);
  let n = 0;
  while (T.L.z < 11.79 && n++ < 3000) T.step(.01, 0, 0, false);
  say(n < 3000, `call from floor 3 arrives after ${(n / 100).toFixed(1)} s`);
  T.put([32.4, 18, 0, 0]); T.aim(28, 18);
  for (let i = 0; i < 400; i++) T.step(.01, 0, 1, false);
  say(T.pos()[0] > 30, 'dark room door stays closed');
}

// 3. Outdoor routes (from test_out.js)
for (const n in OUTDOOR) {
  const q = [...OUTDOOR[n]];
  let h = 0;
  const end = typeof q.at(-1) === 'number' ? q.pop() : 0;
  if (q[0][0] === 'z') h = q.shift()[1];
  const s = q.shift();
  T.put([...s, h, 0]);
  let fail = '';
  for (const t of q) {
    let i = 0, last = 1e9, side = 0;
    for (; i < 9000; i++) {
      const c = T.pos(), d = Math.hypot(c[0] - t[0], c[1] - t[1]);
      if (d < .4) break;
      T.aim(t[0], t[1]);
      if (i % 60 === 0) { side = last - d < .3 ? (side || 1) * -1.0 : 0; last = d; }
      T.step(.01, side * .8, 1, false);
    }
    if (i === 9000) { fail = 'stuck at ' + f(T.pos()) + ' on the way to ' + t; break; }
  }
  const z = T.pos()[2];
  if (!fail && Math.abs(z - end) > .12) fail = 'height ' + z;
  say(!fail, n + (fail ? ' ' + fail : ''));
}

// 4. Water entry/exit & jumps (from test_out.js)
const run = (n, fx, fy, r) => { for (let i = 0; i < n; i++) T.step(.01, fx, fy, r); };
for (const n in WET) {
  const [s, a, b, deep, dry] = WET[n];
  let fail = '';
  T.put([...s, 0]); run(30, 0, 0, false);
  const k = T.ev.splash, w = T.ev.steps;
  for (let i = 0; i < 900 && Math.hypot(T.pos()[0] - a[0], T.pos()[1] - a[1]) > .4; i++) { T.aim(...a); T.step(.01, 0, 1, false); }
  let c = T.pos();
  if (T.wet() === null || Math.abs(c[2] - deep) > .06) fail += 'not in the water at ' + f(c) + ';';
  if (T.ev.splash !== k + 1) fail += (T.ev.splash - k) + ' splashes instead of 1;';
  if (T.ev.steps <= w) fail += 'no wading;';
  for (let i = 0; i < 2500 && Math.hypot(T.pos()[0] - b[0], T.pos()[1] - b[1]) > .4; i++) { T.aim(...b); T.step(.01, 0, 1, false); }
  run(60, 0, 0, false);
  c = T.pos();
  if (T.wet() !== null || Math.abs(c[2] - dry) > .06) fail += 'did not climb out, at ' + f(c);
  say(!fail, 'into the ' + n + ' and out on foot ' + fail);
}
{
  T.put([21.5, -59, 0, 0]); run(60, 0, 0, false);
  const z = T.pos()[2];
  T.jump();
  let m = 0, n = 0;
  for (; n < 200; n++) { T.step(.01, 0, 0, false); m = Math.max(m, T.pos()[2] - z); if (n > 10 && Math.abs(T.pos()[2] - z) < .005) break; }
  say(m > .5 && m < .65 && n < 75, `a jump is ${m.toFixed(2)} m high and takes ${(n / 100).toFixed(2)} s`);
  T.jump(); run(12, 0, 0, false); T.jump();
  let q = 0;
  for (let i = 0; i < 40; i++) { T.step(.01, 0, 0, false); q = Math.max(q, T.pos()[2] - z); }
  say(q < .65, 'no second jump in the air');
  T.put([17, -16, 0, 180]); run(40, 0, 0, false);
  const sp = T.ev.splash;
  T.aim(17, -30); run(12, 0, 1, true); T.jump();
  let far = 0;
  for (let i = 0; i < 150; i++) { T.step(.01, 0, 1, true); if (T.wet() !== null) { far = -16 - T.pos()[1]; break; } }
  say(far > 1 && T.ev.splash === sp + 1, `a running jump lands in the pool after ${far.toFixed(1)} m`);
}

// 5. Blocked outdoor boundaries
for (const n in NO) {
  const [s, t, isBad] = NO[n];
  T.put([...s, 0, 0]);
  for (let i = 0; i < 2600; i++) { T.aim(t[0], t[1]); T.step(.01, 0, 1, true); }
  const c = T.pos();
  say(!isBad(c[0], c[1]) && c[2] >= -.4, 'cannot walk into: ' + n + ', stopped at ' + f(c));
}

console.log(bad ? `${bad} failed` : 'walk sim: all fine');
process.exit(bad ? 1 : 0);
