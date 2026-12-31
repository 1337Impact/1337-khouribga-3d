// node test_heli_sim.mjs   the Kestrel K2 (PR #103) flight model inside ride.js and the rules for it in fleet.js (Garage seats)
// and fair.js (the server's helicopter step: position, velocity, quaternion heading, altitude, seat ownership, reconnect).
import {createRequire} from 'module'; import {readFileSync,writeFileSync,copyFileSync,mkdirSync} from 'fs';
const need=createRequire(import.meta.url); const esbuild=need('esbuild');
mkdirSync(new URL('out/heli_test',import.meta.url),{recursive:true});
const out=n=>new URL('out/heli_test/'+n,import.meta.url);
const fairSrc = esbuild.transformSync(readFileSync(new URL('fair.js',import.meta.url),'utf8'),{format:'esm'}).code
  .replace(/import\s+(\w+)\s+from\s+['"]\.\/ground\.json['"];?/, "import {readFileSync as __rf} from 'fs'; const $1=JSON.parse(__rf(new URL('./ground.json',import.meta.url)));")
  .replace(/from ['"]\.\/lift\.js['"]/g,"from './lift.mjs'").replace(/from ['"]\.\/fleet\.js['"]/g,"from './fleet.mjs'").replace(/from ['"]\.\/goals\.js['"]/g,"from './goals.mjs'").replace(/from ['"]\.\/ride\.js['"]/g,"from './ride.mjs'");
writeFileSync(out('fair.mjs'), fairSrc); copyFileSync(new URL('ground.json',import.meta.url), out('ground.json')); copyFileSync(new URL('goals.js',import.meta.url), out('goals.mjs'));
writeFileSync(out('lift.mjs'), esbuild.transformSync(readFileSync(new URL('lift.js',import.meta.url),'utf8'),{format:'esm'}).code);
writeFileSync(out('ride.mjs'), esbuild.transformSync(readFileSync(new URL('ride.js',import.meta.url),'utf8'),{format:'esm'}).code);
writeFileSync(out('fleet.mjs'), esbuild.transformSync(readFileSync(new URL('fleet.js',import.meta.url),'utf8'),{format:'esm'}).code);
const {Ride,World,HELI_HOME,HELI_FLIGHT,SPEC}=await import(out('ride.mjs')), {Garage,PARKED,HELI,heli,HELI_PAD_Z,CRASH}=await import(out('fleet.mjs'));
const {Fair,heliStep,heliFloor,heliYaw,HELI:HL,HELI_INDEX,HELI_PAD,HELI_PAD_Y}=await import(out('fair.mjs'));
let bad=0; const say=(ok,s)=>{if(!ok)bad++; console.log((ok?'ok   ':'FAIL ')+s)};

// ---------- the flight model: flat world at y=0
const F=[[-1000,0,-1000],[-1000,0,1000],[1000,0,1000],[-1000,0,-1000],[1000,0,1000],[1000,0,-1000]].map(a=>({x:a[0],y:a[1],z:a[2]}));
const w=new World({solid:{getCapsuleTriangles:(c,T)=>{T.push({a:F[0],b:F[1],c:F[2]},{a:F[3],b:F[4],c:F[5]})}}});
const h=new Ride('heli',{front:1,rear:-1,track:.7,r:.3}); h.place(21.5,0,59,0); h.on=true;
const run=(input,sec)=>{const n=Math.round(sec*60); for(let i=0;i<n;i++){ if(i%4===0)w.gather(h,3.2); h.step(1/60,input,w); }};
const alt=()=>h.at[1]-h.s.cg;
say(h.rotor===0&&Math.abs(alt())<1e-9,'the Kestrel stands on its skids at the home point, rotor stopped');
run({hand:true},2.5); say(h.rotor>.45&&h.rotor<.55&&alt()<.01,'2.5 s of start: rotor at 50%, still on the ground');
run({hand:true},2.6); say(h.rotor>=.999&&h.v[1]>0,'5 s: rotor at full speed, it lifts');
run({hand:true},5); say(Math.abs(alt()-20)<1.5&&Math.abs(h.v[1]-4)<.05,`5 s of climb at 4 m/s: ${alt().toFixed(1)} m`);
run({},3); say(Math.abs(h.v[1])<.01&&Math.abs(alt()-20)<1.5,'released: it hovers at '+alt().toFixed(2)+' m');
run({go:1},5); say(Math.abs(Math.hypot(h.v[0],h.v[2])-21)<.1&&h.pitch>.15,'forward: '+Math.hypot(h.v[0],h.v[2]).toFixed(1)+' m/s, pitch '+h.pitch.toFixed(2));
run({},3); say(Math.hypot(h.v[0],h.v[2])<.3,'released: it slows to a hover');
h.sideIn=1; run({},5); say(Math.abs(Math.hypot(h.v[0],h.v[2])-11)<.1&&h.bank<-.15,'sideways: '+Math.hypot(h.v[0],h.v[2]).toFixed(1)+' m/s, bank '+h.bank.toFixed(2)); h.sideIn=0; run({},2);
const y0=h.yaw; run({turn:1},2); const dy=Math.abs(((h.yaw-y0)%6.283)); say(Math.abs(dy-2.44)<.05,'yaw: 1.22 rad/s (quaternion heading follows)');
say(Math.abs(h.q[0])<1e-9&&Math.abs(h.q[2])<1e-9,'the quaternion is a pure yaw (x = z = 0), the tilt is drawn only (pitch '+h.pitch.toFixed(2)+', bank '+h.bank.toFixed(2)+')');
run({hand:1},40); say(Math.abs(alt()-120)<.05&&h.v[1]===0,'ceiling: it stops at 120 m');
run({full:1},45); say(alt()<.01&&h.v[1]===0,'F descends and rests on the ground');
run({go:1},2); say(Math.hypot(h.v[0],h.v[2])<.05&&alt()<.01,'on the ground the cyclic does not move it');
const yb=h.yaw; run({turn:1},1); say(Math.abs(h.yaw-yb)<.001,'on the ground it does not turn');
h.on=false; run({},6); say(h.rotor<.001&&alt()<.01,'engine off on the ground: rotor spins down');
// engine off in the air: autorotation descent, never faster than 4 m/s down
h.place(21.5,0,59,0); h.on=true; run({hand:1},12); const a0=alt(); const on0=h.on;
h.on=false; let vmaxDown=0, rotorMid=0; for(let i=0;i<60*20;i++){w.gather(h,3.2); h.step(1/60,{},w); vmaxDown=Math.max(vmaxDown,-h.v[1]); if(i===60)rotorMid=h.rotor; if(alt()<=0.01)break}
say(on0&&a0>20&&alt()<.02&&vmaxDown<=4.001,'engine off in the air: it comes down at most 4 m/s ('+vmaxDown.toFixed(2)+' m/s) and lands from '+a0.toFixed(0)+' m');
say(rotorMid>0&&rotorMid<1,'the rotor spins down while it descends (rotor after 1 s: '+rotorMid.toFixed(2)+')');
h.place(330,0,59,-Math.PI/2); h.on=true; run({hand:1},6); run({go:1},20); say(Math.abs(h.at[0]-HELI_HOME[0]-320)<.01&&h.v[0]<=0,'the boundary square stops it at 320 m and clears the outward speed');
h.place(21.5,0,59,0); h.on=true; run({hand:1},10); run({park:true},20); say(alt()<.01&&h.rotor===0,'park in the air: rotor stops and it comes down');
say(PARKED[HELI]&&PARKED[HELI][0]==='heli'&&heli(HELI),'PARKED[11] is the Kestrel K2');

// ---------- the server rule: rows of the Kestrel (fleet.js ROW: 25 numbers)
const yawq=y=>[0,Math.sin(y/2),0,Math.cos(y/2)];
// row(x, planY, alt, opts): [i,flags,x,y,z, q4, vx,vy,vz, w1, lean, steer, fspin, bspin, engine, load, skid0..3, slide, gear]; y = skid base + .55
const row=(x,planY,alt0,{yaw=0,vx=0,vy=0,vz=0,w1=0,tilt=0,engine=480}={})=>{const q=yawq(yaw); if(tilt){q[2]=tilt; q[3]=Math.cos(yaw/2)*Math.cos(tilt)} return [HELI,0,x,alt0+.55,-planY,...q,vx,vy,vz,w1,0,0,0,0,engine,1,0,0,0,0,0,1]};
const padAt=(altAbovePad=0,opts={})=>row(HELI_PAD[0],HELI_PAD[1],HELI_PAD_Z+altAbovePad,{yaw:Math.PI,...opts});
say(Math.abs(heliYaw(row(50,45,0,{yaw:1}))-1)<.01,'heliYaw reads the heading out of the quaternion (1 rad)');
say(heliStep(row(50,45,10),row(50,45,11),1000),'a climb of 1 m in 1 s is allowed');
say(!heliStep(row(50,45,10),row(50,45,19),1000),'a jump of 9 m in 1 s is refused (limit 4 m/s)');
say(heliStep(row(50,45,10,{vx:20}),row(71,45,10),1000),'21 m forward in 1 s with vx 20 m/s is allowed');
say(!heliStep(row(50,45,10),row(75,45,10),1000),'25 m in 1 s is refused');
say(!heliStep(row(50,45,10),row(51,45,10,{vx:40}),1000),'a row that reports 40 m/s horizontal is refused');
say(!heliStep(row(50,45,10),row(50,45,10,{vy:9}),1000),'a row that reports 9 m/s vertical is refused');
say(heliStep(row(50,45,10,{yaw:0,w1:1}),row(50,45,10,{yaw:1,w1:1}),1000),'a yaw of 1 rad in 1 s is allowed (quaternion heading + w1 1)');
say(!heliStep(row(50,45,10,{yaw:0}),row(50,45,10,{yaw:3}),100),'a yaw of 3 rad in 0.1 s is refused');
say(!heliStep(row(50,45,10,{yaw:0}),row(50,45,10,{yaw:1,tilt:.5}),100),'a tilted quaternion (not a pure yaw) is refused: the tilt is not an orientation');
say(!heliStep(row(50,45,10,{yaw:0,w1:5}),row(50,45,10,{yaw:0,w1:5}),1000),'a spin slot above the 1.22 rad/s yaw rate is refused');
say(heliStep(row(50,45,119),row(50,45,120),1000)&&!heliStep(row(50,45,120),row(50,45,121),1000)&&!heliStep(row(50,45,124),row(50,45,124),1000),'the ceiling is 120 m above the floor (120 is allowed, 121 is refused)');
say(!heliStep(row(50,45,10),row(50+330,45,10),20000),'outside the 320 m square around home is refused');
say(heliFloor(HELI_PAD[0],HELI_PAD_Y,HELI_PAD[1])>14.9&&heliFloor(HELI_PAD[0],HELI_PAD_Y,HELI_PAD[1])<15.2,'the floor at the rooftop helipad is the main building roof (y~15.05)');
say(Math.abs(Fair.at(HELI_INDEX,null)[2]-HELI_PAD_Y)<1e-6,'Fair.at returns the rooftop helipad elevation before the first flight');
say(!heliStep(row(50,45,-3),row(50,45,-3),100),'below the ground is refused');
say(heliStep(row(50,45,10),row(50,45,6),1000)&&!heliStep(row(50,45,10),row(50,45,3),1000),'descent at 4 m/s allowed, 7 m/s refused');
say(!heliStep(row(50,45,10),row(50,45,10,{vx:30}),1000),'a row that reports 30 m/s horizontal (above 21*1.1) is refused');
say(heliStep(row(50,45,10),row(50,45,10,{engine:0}),100),'the engine slot does not change the move rule (engine off is the autorotation descent, same 4 m/s)');

// ---------- Fair.fly: trusted state at the rooftop helipad, first row validated, reconnect rows validated
{const f=new Fair(); const t0=1e6;
  say(!f.fly(row(100,100,30,{yaw:Math.PI}),null,t0),'first row without state: not at the rooftop pad -> refused');
  say(!f.fly(padAt(5),null,t0),'first row on the pad but 5 m up in 0 s -> refused');
  say(f.fly(Object.assign(padAt(0),{1:1}),null,t0),'first row on the rooftop pad (at rest, flags REST) -> accepted');
  say(f.fly(padAt(1,{vy:1}),null,t0+1000),'next row 1 m up after 1 s -> accepted');
  say(!f.fly(padAt(9,{vy:4}),null,t0+2000),'next row 8 m up in 1 s -> refused');
  say(!f.fly(padAt(60),null,t0+5000),'reconnect row 50 m higher after 5 s (cap 3 s, 4 m/s -> 12 m) -> refused');
  say(f.fly(padAt(5),null,t0+5000),'reconnect row 4 m higher after 5 s -> accepted');
  say(!f.fly(row(HELI_PAD[0]+400,HELI_PAD[1],HELI_PAD_Z+5,{yaw:Math.PI}),null,t0+6000),'reconnect row 400 m away -> refused');
  say(f.fly(row(HELI_PAD[0]+12,HELI_PAD[1],HELI_PAD_Z+5,{yaw:Math.PI,vx:12}),null,t0+6000),'reconnect row 12 m away after 1 s -> accepted');
}
// ---------- rooftop pad vs boundary centre, and the pad return authorized by trusted server state
{const RESTROW=r=>Object.assign(r,{1:1}), padRow=RESTROW(padAt(0));
  say(HELI_PAD[0]===7.8&&HELI_PAD[1]===13&&HELI_PAD_Z===15.05&&HL.home[0]===21.5&&HL.home[1]===-59,'the rooftop helipad (7.8, 13, z=15.05) is separate from the 320 m boundary centre (21.5, -59)');
  const P=PARKED[HELI]; say(P[2]===HELI_PAD[0]&&P[3]===HELI_PAD[1]&&HELI_PAD[0]!==HL.home[0]&&HELI_PAD[1]!==-HL.home[1],'PARKED[HELI] is the rooftop helipad, not the boundary centre');
  // the pad is not a free shortcut: a page whose trusted state is in the air cannot claim the pad
  const f=new Fair(), t0=2e6;
  say(f.fly(RESTROW(padAt(0)),null,t0),'take off from the rooftop pad: first row on the pad at rest accepted');
  say(f.fly(padAt(5),null,t0+1000)&&f.fly(padAt(10),null,t0+2000),'climb away above the rooftop pad');
  say(!f.fly(padRow,null,t0+2100),'a row on the pad is REFUSED while the trusted state is 10 m above it (no jump-to-pad accepted)');
  // the server authorizes the return: the garage emptied / the timer fired -> parkHeli keeps the rooftop pad as the trusted state
  const rowPad=f.parkHeli(t0+2200); say(rowPad[2]===HELI_PAD[0]&&rowPad[4]===-HELI_PAD[1]&&Math.abs(rowPad[3]-HELI_PAD_Y)<1e-9&&f.heliPadRow()!==null,'server-authorized return (parkHeli) puts the trusted state on the rooftop pad');
  say(!f.fly(padAt(8),null,t0+2300),'after the authorized return, a row 8 m above the pad in 0.1 s is still refused (heliStep from the trusted pad)');
  say(f.fly(padAt(1),null,t0+3300),'after the authorized return, a normal lift-off from the trusted pad row is accepted');
  // flying back and landing on the pad is an ordinary validated flight, not a shortcut
  const g=new Fair(), t1=3e6; g.parkHeli(t1);
  say(g.fly(padAt(1),null,t1+1000)&&g.fly(row(HELI_PAD[0],HELI_PAD[1]-10,HELI_PAD_Z+1,{yaw:Math.PI}),null,t1+2000)&&g.fly(padAt(1),null,t1+3000),'fly out and back to the rooftop pad (each row validated from the previous one)');
  say(g.fly(padRow,null,t1+4000)&&Math.abs(g.cars.get(HELI_INDEX).row[3]-HELI_PAD_Y)<1e-9,'landing on the rooftop pad: the validated landing row sets the trusted state on the pad');
  say(g.fly(padAt(1),null,t1+5000),'and the next lift-off from the landed rooftop pad row is accepted');
  // a row on the pad from far away with a tiny dt is refused
  const h=new Fair(), t2=4e6; h.parkHeli(t2);
  say(h.fly(padAt(1),null,t2+1000)&&h.fly(padAt(2),null,t2+2000),'a second flight stays away for the next check');
  say(!h.fly(row(HELI_PAD[0]+60,HELI_PAD[1],HELI_PAD_Z+2,{yaw:Math.PI}),null,t2+2100),'a 60 m jump in 0.1 s is refused');
}
// ---------- seat ownership (garage): only the pilot/owner may send rows; passenger is refused
{const g=new Garage(); g.seat(1,{i:HELI,on:true},0); g.seat(2,{i:HELI,on:true,s:1},0); say(g.at(HELI).by===1&&g.at(HELI).side===2&&g.sits(2),'pilot (first) and passenger (second seat) sit in the Kestrel');
  const third=g.seat(3,{i:HELI,on:true,s:1},0); say(!(third[0]&&third[0].length)||g.at(HELI).side===2&&g.at(HELI).side!==3,'a third visitor cannot take the passenger seat');
  const one=g.left(2,1000); say(one.some(m=>m.t==='beside'&&m.i===HELI&&m.who===0),'the passenger leaving frees the second seat');
  const gone=g.left(1,2000); say(gone.some(m=>m.t==='seat'&&m.i===HELI&&m.by===0),'the pilot leaving frees the controls');
  const g2=new Garage(); g2.seat(7,{i:HELI,on:true},0); const r=padAt(1);
  say(!g2.news(8,{n:1,c:[r]},1000,()=>true),'a non-owner page cannot send a row of the Kestrel');
  say(!!g2.news(7,{n:1,c:[r]},1000,()=>true),'the owner page can');
  const g3=new Garage(); g3.seat(7,{i:HELI,on:true},0); g3.seat(8,{i:HELI,on:true,s:1},0);
  say(!g3.news(8,{n:1,c:[r]},1000,()=>true),'the passenger page cannot send rows of the Kestrel either');
}
// ---------- hardened checks: RPM/load bounds, leaky-bucket rate limit, roof-edge ceiling descent, DO wake syncHeli, rides.bin compaction
{const nr=(x,planY,alt0,o={})=>{const r=row(x,planY,alt0,o); if(o.load!==undefined)r[18]=o.load; return r};
  say(!heliStep(nr(50,45,10),nr(50,45,10,{engine:900}),1000)&&!heliStep(nr(50,45,10),nr(50,45,10,{engine:-5}),1000),'out-of-range rotor RPM (900 / -5) is refused');
  say(!heliStep(nr(50,45,10),nr(50,45,10,{load:2}),1000)&&!heliStep(nr(50,45,10),nr(50,45,10,{load:-1}),1000),'out-of-range load (2 / -1) is refused');
  say(heliStep(nr(50,45,124),nr(50,45,123),1000)&&!heliStep(nr(50,45,124),nr(50,45,124),1000)&&!heliStep(nr(50,45,124),nr(50,45,125),1000),'above ceiling (e.g. leaving a roof edge): descending is allowed while hovering/climbing stays refused');
  // leaky-bucket stops 40 msg/s additive jitter speed-hack (0.75 m per 25 ms = 30 m/s average > 21*1.1)
  const f=new Fair(); let t=6e6;
  say(f.fly(Object.assign(padAt(0),{1:1}),null,t),'leaky-bucket test: pad rest row accepted');
  let x=HELI_PAD[0], okBurst=0, failBurst=0;
  for(let k=0;k<12;k++){t+=25; x+=.75; if(f.fly(nr(x,HELI_PAD[1],HELI_PAD_Z,{yaw:Math.PI,vx:22}),null,t))okBurst++; else failBurst++}
  say(okBurst>0&&failBurst>0,`rapid 40 Hz horizontal burst (+0.75 m / 25 ms = 30 m/s) is throttled (${okBurst} ok, ${failBurst} refused)`);
  // DO hibernation wake restores trusted state from stored garage row
  const f2=new Fair(), saved=padAt(25); f2.syncHeli(saved,7e6);
  say(!f2.fly(Object.assign(padAt(0),{1:1}),saved,7e6+100),'after syncHeli at 25 m above roof, sudden jump to pad is refused');
  say(f2.fly(padAt(26),saved,7e6+1000),'after syncHeli at 25 m above roof, normal 1 m climb is accepted');
  // lib/rides.bin has zero dead unreferenced bytes
  const rb=readFileSync(new URL('lib/rides.bin',import.meta.url)), hn=rb.readUInt32LE(0), rh=JSON.parse(rb.subarray(4,4+hn));
  let ref=0; for(const v of Object.values(rh))if(v&&typeof v==='object')for(const b of ['pos','nor','col','mat','idx','far'])if(Array.isArray(v[b]))ref+=v[b][1];
  say(rb.length-4-hn===ref,`lib/rides.bin has zero dead bytes (${rb.length-4-hn-ref} dead)`);
}
// ---------- realistic crash physics: 3D building wall impact, rotor strike, tree trunk/canopy hit, outer leaf brush, and CRASH anti-cheat
{
  // Build a world with a flat floor at y=0, a tall vertical building wall at z=-10 (x in [-10,10], y in [0,25]), and a tree at (30, 0, 0)
  const wallTris=[
    {a:{x:-10,y:0,z:-10},b:{x:10,y:0,z:-10},c:{x:10,y:25,z:-10}},
    {a:{x:-10,y:0,z:-10},b:{x:10,y:25,z:-10},c:{x:-10,y:25,z:-10}}
  ];
  const trees=new Float32Array([30,0,0, 0.35, 3.2, 3.5, 9.0]); // [x,yBase,z,trunkR,canopyR,cy0,cy1]
  const wc=new World({solid:{getCapsuleTriangles:(c,T)=>{T.push({a:F[0],b:F[1],c:F[2]},{a:F[3],b:F[4],c:F[5]},...wallTris)}},trees});
  const ch=new Ride('heli',{front:1,rear:-1,track:.7,r:.3});
  const stepC=(input,sec)=>{const n=Math.round(sec*120), dt=1/120; let hit=null; for(let i=0;i<n;i++){if(i%6===0)wc.gather(ch,6.5); ch.step(dt,input,wc); if(i%2===0){const b=wc.heliHit(ch,dt*2); if(b&&!hit)hit=b}} return hit};
  // 1) Fly forward (yaw=0 -> -z) at altitude 12 m into the building wall at z=-10
  ch.place(0,12,4,0); ch.on=true; ch.rotor=1; ch.v=[0,0,-14];
  const hitWall=stepC({go:1},1.5);
  say(!!hitWall&&hitWall.crashed&&ch.crashed===1,'building wall impact triggers crashed=1 ('+(hitWall?.kind)+')');
  say(ch.at[2]>-10.05,'building wall collision pushes helicopter outside the wall (z='+ch.at[2].toFixed(2)+')');
  say(!ch.on&&Math.abs(ch.w[1])>=2.8,'crash cuts engine and triggers tail-rotor spin-out (w1='+ch.w[1].toFixed(2)+' rad/s)');
  // Let it tumble and crash dramatically into the ground (y=0), then confirm ZERO ground wobbling
  let sawFall=false, sawGround=false;
  for(let i=0;i<600;i++){if(i%6===0)wc.gather(ch,6.5); ch.step(1/120,{},wc); if(i%2===0)wc.heliHit(ch,1/60); if(ch.v[1]<-6)sawFall=true; if(ch.impact&&ch.impact.kind==='ground'){sawGround=true; ch.impact=null}}
  say(sawFall&&sawGround&&ch.crashed===2&&Math.abs(ch.at[1]-ch.s.cg)<.05,'crashed helicopter freefalls under gravity, slams into ground, and settles wrecked (crashed=2, tilt='+ch.bank.toFixed(2)+')');
  // Step 2 more seconds after settling: verify rock-solid rest (zero wobble in y, pitch, bank, yaw)
  const snap=[ch.at[1],ch.pitch,ch.bank,ch.yaw]; let maxWob=0;
  for(let i=0;i<240;i++){if(i%6===0)wc.gather(ch,6.5); ch.step(1/120,{},wc); if(i%2===0)wc.heliHit(ch,1/60); maxWob=Math.max(maxWob,Math.abs(ch.at[1]-snap[0]),Math.abs(ch.pitch-snap[1]),Math.abs(ch.bank-snap[2]),Math.abs(ch.yaw-snap[3]))}
  say(maxWob<.005,`wrecked helicopter stays rock-solid on ground with zero wobble (max delta=${maxWob.toFixed(5)})`);
  // 1b) extraSolid (other/empty town buildings) & houses AABB collision both trigger crashes
  const exWall=[{a:{x:60,y:0,z:-10},b:{x:60,y:0,z:10},c:{x:60,y:16,z:10}},{a:{x:60,y:0,z:-10},b:{x:60,y:16,z:10},c:{x:60,y:16,z:-10}}];
  const we=new World({solid:{getCapsuleTriangles:(c,T)=>{T.push({a:F[0],b:F[1],c:F[2]},{a:F[3],b:F[4],c:F[5]})}},extraSolid:{getCapsuleTriangles:(c,T)=>{T.push(...exWall)}},houses:new Float32Array([-50,0,-5, -40,8,5])});
  ch.place(55,9,0,-Math.PI/2); ch.on=true; ch.rotor=1; ch.v=[12,0,0];
  let hitEx=null; for(let i=0;i<120;i++){if(i%6===0)we.gather(ch,6.5); ch.step(1/120,{go:1},we); if(i%2===0){const b=we.heliHit(ch,1/60); if(b&&!hitEx)hitEx=b}}
  say(!!hitEx&&hitEx.crashed&&ch.crashed===1&&ch.at[0]<60,'extraSolid building wall (e.g. 0_Town / 0_Home) crashes helicopter cleanly without clipping (x='+ch.at[0].toFixed(2)+')');
  ch.place(-34,4,0,Math.PI/2); ch.on=true; ch.rotor=1; ch.v=[-12,0,0];
  let hitHs=null; for(let i=0;i<120;i++){if(i%6===0)we.gather(ch,6.5); ch.step(1/120,{go:1},we); if(i%2===0){const b=we.heliHit(ch,1/60); if(b&&!hitHs)hitHs=b}}
  say(!!hitHs&&hitHs.crashed&&ch.crashed===1&&ch.at[0]>-40,'instanced neighborhood house AABB crashes helicopter cleanly without clipping (x='+ch.at[0].toFixed(2)+')');
  // 2) Main rotor strike against building wall while hovering nearby
  ch.place(0,10,-7.55,0); ch.on=true; ch.rotor=1; ch.v=[0,0,0]; wc.gather(ch,6.5);
  const hitRot=wc.heliHit(ch,1/60);
  say(!!hitRot&&hitRot.kind==='rotor'&&ch.crashed===1,'spinning main rotor clipping a building wall triggers rotor strike crash');
  // 3) Tree trunk strike
  ch.place(30,2,2.4,0); ch.on=true; ch.rotor=1; ch.v=[0,0,-8]; wc.gather(ch,6.5);
  const hitTrunk=stepC({go:1},.5);
  say(!!hitTrunk&&hitTrunk.kind==='tree'&&ch.crashed===1,'flying into a tree trunk triggers tree crash');
  // 4) Gentle outer tree canopy brush -> aerodynamic drag + brush warning WITHOUT crashing
  ch.place(30+4.05,5.5,0,0); ch.on=true; ch.rotor=1; ch.v=[0,0,-1.5]; wc.gather(ch,6.5);
  const brushHit=wc.heliHit(ch,1/60);
  say(!brushHit&&ch.crashed===0&&ch.brush>0&&Math.abs(ch.v[2])<1.5,'slowly skimming outer tree leaves applies drag and brush>0 without crashing (brush='+ch.brush.toFixed(2)+')');
  // 5) Fast / deep canopy fly-through -> crashes into tree
  ch.place(30,5.5,3.5,0); ch.on=true; ch.rotor=1; ch.v=[0,0,-11];
  const hitCanopy=stepC({go:1},.6);
  say(!!hitCanopy&&hitCanopy.kind==='tree'&&ch.crashed===1,'flying fast into a tree canopy triggers tree crash');
  // 6) Server Fair.fly / heliStep CRASH anti-cheat rules
  const crow=(x,planY,alt0,o={})=>{const r=row(x,planY,alt0,o); r[1]|=CRASH; r[18]=o.load??0; return r};
  say(heliStep(crow(50,45,25,{vy:-12,w1:4.2}),crow(50,45,10,{vy:-15,w1:4.2}),1000),'heliStep allows downward crash freefall (-15 m/s) and spin-out (4.2 rad/s) when CRASH flag is set');
  say(!heliStep(crow(50,45,25,{vy:0}),crow(50,45,30,{vy:5}),1000),'heliStep refuses climbing while CRASH flag is set');
  say(!heliStep(crow(50,45,25,{load:0}),crow(50,45,20,{load:1}),1000),'heliStep refuses engine ON (load=1) while CRASH flag is set');
  say(!heliStep(crow(50,45,20,{vy:-5}),row(50,45,18,{vy:-2}),1000),'heliStep refuses clearing CRASH flag client-side without server parkHeli');
}
// ---------- source check: the I key in drive.js (HUD "I Engine on / off", GUIDE: I in the air == engine off -> descent <= 4 m/s)
{const drv=readFileSync(new URL('drive.js',import.meta.url),'utf8');
 const k=drv.indexOf("c==='KeyI'&&me.r.s.heli");
 const rule=k>=0?drv.slice(k,k+260):'';
 say(k>=0&&/if\(!me\.r\.on\)\{if\(me\.r\.at\[1\]-me\.r\.s\.cg-me\.r\.hx<\.08\)me\.r\.on=true\} else me\.r\.on=false\}/.test(rule),'I starts the engine only on the ground and always stops it (also in the air: engine-off descent)');}
// ---------- combined cyclic: Ride.fly and fair.js heliStep share one flight specification (HELI_FLIGHT in ride.js); the
// horizontal speed vector is normalised to the vmax circle (21 m/s). Regression for the audit finding: forward 20.99 m/s
// was accepted, but forward + sideways gave 23.704 m/s, which the server (limit 21*1.1 = 23.1) refused.
{ const c=new Ride('heli',{front:1,rear:-1,track:.7,r:.3}); c.place(50,0,-45,0); c.on=true;
  const step=(input,sec)=>{const n=Math.round(sec*60); for(let i=0;i<n;i++){ if(i%4===0)w.gather(c,3.2); c.step(1/60,input,w); }};
  const comp=()=>{const sy=Math.sin(c.yaw), cy=Math.cos(c.yaw); return {f:c.v[0]*(-sy)+c.v[2]*(-cy), l:c.v[0]*cy+c.v[2]*(-sy), h:Math.hypot(c.v[0],c.v[2])}};
  c.sideIn=1; step({hand:1},5.2); step({hand:1,go:1},5); c.sideIn=0;   // Ride.fly reads the sideways cyclic from this.sideIn (drive.js sets it)
  const a=comp();
  say(Math.abs(a.h-21)<.1&&Math.abs(a.f-18.57)<.15&&Math.abs(a.l-9.75)<.15,'combined forward+sideways: '+a.h.toFixed(3)+' m/s in all ('+a.f.toFixed(2)+' forward + '+a.l.toFixed(2)+' sideways), not 23.7');
  say(a.h<=21.0001,'the combined cyclic never exceeds the 21 m/s vmax circle');
  say(Math.abs(c.pitch-.150)<.02&&Math.abs(c.bank+.195)<.02,'the airframe tilt follows the normalised cyclic (pitch '+c.pitch.toFixed(3)+', bank '+c.bank.toFixed(3)+')');
  say(heliStep(row(50,45,10),row(50,45,10,{vx:23}),1000)&&!heliStep(row(50,45,10),row(50,45,10,{vx:23.7}),1000),'the server limit is not weakened: 23.0 m/s reported is accepted, 23.7 m/s refused');
  // every row the page sends while flying combined cyclic, turning, climbing and landing is accepted by Fair.fly / heliStep
  const hrow=r=>{const r3=v=>Math.round(v*1e3)/1e3, r2=v=>Math.round(v*100)/100, r4=v=>Math.round(v*1e4)/1e4;
    return [HELI,0,r3(r.at[0]),r3(r.at[1]),r3(r.at[2]),...r.q.map(r4),r2(r.v[0]),r2(r.v[1]),r2(r.v[2]),r2(r.w[1]),0,0,0,0,Math.round(r.engine),r2(r.load),0,0,0,0,0,r.gear||1]};
  // rooftop pad: the local test world is a flat roof at HELI_PAD_Z so the Ride lands on the same height the server map has under the pad
  const wR=new World({solid:{getCapsuleTriangles:(c,T)=>{T.push({a:{x:-1000,y:HELI_PAD_Z,z:-1000},b:{x:-1000,y:HELI_PAD_Z,z:1000},c:{x:1000,y:HELI_PAD_Z,z:1000}},{a:{x:-1000,y:HELI_PAD_Z,z:-1000},b:{x:1000,y:HELI_PAD_Z,z:1000},c:{x:1000,y:HELI_PAD_Z,z:-1000}})}}});
  const f=new Fair(), T0=9e6; f.parkHeli(T0); let prev=null, T=T0, sent=0, refused=0, maxH=0, maxV=0, maxTurn=0, minAlt=1e9, last=null;
  const feed=ms=>{ const row=hrow(c), ok=f.fly(row,prev,T+ms,false); if(ok){prev=row; sent++; last=row; maxH=Math.max(maxH,Math.hypot(row[9],row[11])); maxV=Math.max(maxV,Math.abs(row[10])); maxTurn=Math.max(maxTurn,Math.abs(row[12])); minAlt=Math.min(minAlt,row[3]-HELI_PAD_Y);} else refused++; T+=ms; return ok };
  const flyFor=(input,sec)=>{ c.sideIn=input.sideIn||0; const n=Math.round(sec*60); for(let i=0;i<n;i++){ if(i%4===0)wR.gather(c,3.2); c.step(1/60,input,wR); if((i+1)%6===0)feed(100); } };
  c.place(HELI_PAD[0],HELI_PAD_Z,-HELI_PAD[1],Math.PI); c.on=true; c.sideIn=0;   // a fresh Kestrel on its rooftop pad for the client -> server row check
  feed(100);                                   // first row on the pad
  flyFor({hand:1},5.2);                        // rotor spins up, lifts off
  flyFor({hand:1},2.6);                        // climb
  flyFor({go:1,sideIn:1},3.5);                 // combined forward + sideways
  flyFor({go:1,sideIn:1,turn:1},2.5);          // combined + turn
  flyFor({hand:1,go:1,sideIn:1},2.2);          // combined + climb
  flyFor({full:1,go:1,sideIn:1},4.0);          // combined + descent
  flyFor({full:1},6.0);                        // land
  flyFor({},0.6);                              // rest on the ground
  say(refused===0&&sent>200,'every row of combined flight, turn, climb and landing is accepted by Fair.fly ('+sent+' rows, '+refused+' refused)');
  say(maxH<=21.01&&maxV<=4.01&&maxTurn<=1.2201,'the accepted rows stay at the specification (horizontal '+maxH.toFixed(4)+' m/s, vertical '+maxV.toFixed(4)+' m/s, yaw '+maxTurn.toFixed(4)+' rad/s; rows are rounded to 0.01)');
  say(minAlt<=0.01&&Math.abs(c.at[1]-c.s.cg-HELI_PAD_Z)<=0.01&&Math.abs(c.v[1])<.01&&Math.abs(last[3]-HELI_PAD_Y)<=0.01,'it lands and rests on the rooftop after the combined flight (alt above roof '+(c.at[1]-c.s.cg-HELI_PAD_Z).toFixed(2)+' m, last row alt above pad '+(last[3]-HELI_PAD_Y).toFixed(2)+' m)');
  say(HL.vmax===HELI_FLIGHT.vmax&&HL.yaw===HELI_FLIGHT.turn&&HL.ceil===HELI_FLIGHT.ceil&&HL.range===HELI_FLIGHT.range&&HL.vup===HELI_FLIGHT.vup&&HL.vside===HELI_FLIGHT.vside&&HL.depth===HELI_FLIGHT.vdown&&HL.home[0]===HELI_HOME[0]&&HL.home[1]===-HELI_HOME[1]&&SPEC.heli.vmax===HELI_FLIGHT.vmax&&SPEC.heli.vside===HELI_FLIGHT.vside&&SPEC.heli.vup===HELI_FLIGHT.vup&&SPEC.heli.vdown===HELI_FLIGHT.vdown&&SPEC.heli.turn===HELI_FLIGHT.turn&&SPEC.heli.ceil===HELI_FLIGHT.ceil&&SPEC.heli.range===HELI_FLIGHT.range&&SPEC.heli.spinup===HELI_FLIGHT.spinup&&SPEC.heli.spindown===HELI_FLIGHT.spindown,'fair.js and ride.js read the same HELI_FLIGHT specification');
}
console.log(bad?bad+' FAILED':'heli: all fine'); process.exit(bad?1:0);
