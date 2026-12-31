// Who moves the way the page can move, and who cheats. Runs on the server only. A script can send any position, so the server keeps its own idea of where everybody is and takes only what legs, wheels and gravity allow.
// ground.json holds every floor of the campus, see ground.mjs. The limits copy step() in app2.js and ride.js, with a little more, because news travels in lumps. Change them together.
// A page never moves further in one message than it can in about 0.2 seconds, on a slow computer too. After a stop of the line many messages arrive at once, so the whole way counts against the time that has passed, and only up to CAP.
import G from './ground.json';
import {CX} from './lift.js';
import {PARKED,HELI_PAD_PLAN,HELI_PAD_Z,CRASH} from './fleet.js';
import {GOALS,SIGNS} from './goals.js';
import {HELI_FLIGHT,HELI_HOME} from './ride.js';   // the one flight specification shared with the page (Ride.fly)
const map=new Uint16Array(G.w*G.h); {let i=0; for(let k=0;k<G.runs.length;k+=2){map.fill(G.runs[k+1],i,i+G.runs[k]); i+=G.runs[k]}}
const CAB=4, WET=2, STARTS=[[21.5,-59,0],[169.9,-321.9,0]];   // STARTS: START in app2.js
// is there a floor for something at height z, within r metres? it may stand down metres lower than the floor, on its edge, and up metres higher
export function floor(x,y,z,r,down,up){const c=G.cell, i0=Math.floor((x-r)/c)-G.x, i1=Math.floor((x+r)/c)-G.x, j0=Math.floor((y-r)/c)-G.y, j1=Math.floor((y+r)/c)-G.y;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const L=i<0||j<0||i>=G.w||j>=G.h?G.out:G.kinds[map[j*G.w+i]]; for(let k=0;k<L.length;k+=2)if(z>=L[k]*G.step-down&&z<=L[k+1]*G.step+up)return true} return false}
// down and over: how far below and above a floor still counts as standing on it. a page that jumps on the spot often sends no moment on the ground. low: close enough to stay there
export const LEGS={rate:8.5,cap:45,step:4,up:1.3,fall:5,r:.5,down:.45,over:.3,low:.12,hop:4.05,g:14,slack:.6}, WHEELS={rate:75,cap:400,step:16,up:2.2,fall:6,r:1.6,down:.4,over:1.5,low:1.1,hop:4,g:9.81,slack:.6};
// Kestrel K2 (PR #103), the vehicle of PARKED index 11 in fleet.js: a helicopter, the only vehicle allowed to leave the ground,
// so it gets its own rule here. The server never flies it; it only checks that no row of news (fleet.js ROW) of vehicle 11 moves
// faster, climbs higher or goes further than the flight specification (HELI_FLIGHT in ride.js) allows, that it stays inside the
// 320 m square around its home (HELI_HOME, plan 21.5, -59), and that it is above a floor (or over the open plain far out, where
// the ground is level 0). Rows of the helicopter are accepted only from the page that holds the pilot's seat in the garage
// (fleet.js Garage.seat/where); a passenger, or a page without the seat, is refused before this rule runs.
export const HELI_INDEX=11, HELI={vmax:HELI_FLIGHT.vmax,vside:HELI_FLIGHT.vside,vup:HELI_FLIGHT.vup,depth:HELI_FLIGHT.vdown,yaw:HELI_FLIGHT.turn,ceil:HELI_FLIGHT.ceil,range:HELI_FLIGHT.range,home:[HELI_HOME[0],-HELI_HOME[1]],slack:1.35};
// The Kestrel's rooftop helipad (PARKED[HELI_INDEX] in fleet.js): plan (7.8, 13.0) at z = 15.05 m on the main building roof, facing south.
// The 320 m boundary square stays centred at the campus start (plan 21.5, -59).
export const HELI_PAD=HELI_PAD_PLAN, HELI_PAD_Y=HELI_PAD_Z+.55;
// the pad row: on the rooftop helipad at rest, facing south (yaw = pi -> q = [0, 1, 0, 0])
// [i, flags, x, y, z, qx,qy,qz,qw, vx,vy,vz, w1, lean, steer, fspin, bspin, engine, load, skid0..3, slide, gear]
const HELI_PAD_ROW=[HELI_INDEX,0, HELI_PAD[0],HELI_PAD_Y,-HELI_PAD[1], 0,1,0,0, 0,0,0, 0, 0,0, 0,0, 0,0, 0,0,0,0, 0,1];
const heliNum=v=>Number.isFinite(v);
// the floor under the skids: the highest ground cell under the middle or the four corners (the skid footprint) within a metre
export function heliFloor(x,y,z){const c=G.cell, R=1.3; let top=-1e9;
  for(const [ox,oz] of [[0,0],[-1.2,-2.0],[1.2,-2.0],[-1.2,2.0],[1.2,2.0]]){const i0=Math.floor((x+ox-R)/c)-G.x, i1=Math.floor((x+ox+R)/c)-G.x, j0=Math.floor((z+oz-R)/c)-G.y, j1=Math.floor((z+oz+R)/c)-G.y;
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const L=(i<0||j<0||i>=G.w||j>=G.h)?G.out:G.kinds[map[j*G.w+i]]; for(let k=0;k<L.length;k+=2){const hi=L[k+1]*G.step; if(hi<=y+1.6&&hi>top)top=hi}}}
  return top}
// the heading of a row, out of its quaternion (a pure yaw: x = z = 0, y = sin(yaw/2), w = cos(yaw/2)); the same atan2(M[6], M[8]) as Ride.yaw
export function heliYaw(r){return Math.atan2(2*(r[6]*r[8]+r[5]*r[7]), 1-2*(r[6]*r[6]+r[5]*r[5]))}
// the tilt of a row: the Kestrel's airframe tilt is drawn only, the quaternion stays a pure yaw. true: within tolerance of one
export function heliPureYaw(r){return Math.abs(r[5])<=.08&&Math.abs(r[7])<=.08&&Math.abs(Math.hypot(r[5],r[6],r[7],r[8])-1)<=.03}
const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a));
// may the helicopter go from row a to row b, dt milliseconds after a was taken?  a is the last accepted (trusted) row of the room.
// Validated: position and horizontal speed (<= 21 m/s), altitude above the floor and vertical speed (normal <= 4 m/s; crashed freefall <= 22 m/s down only),
// the 320 m square around home, the 120 m ceiling, heading from the quaternion (normal <= 1.22 rad/s; crashed spin-out <= 6.2 rad/s), rotor/load bounds,
// and the reported velocities within the limits of the flight model.
export function heliStep(a,b,dt){const k=Math.min(3,Math.max(.02,dt/1000));
  if(!b||b[0]!==HELI_INDEX)return false;
  for(const i of [2,3,4,9,10,11,12,5,6,7,8,17,18])if(!heliNum(b[i]))return false;
  if(b[17]<-.5||b[17]>481||b[18]<-.05||b[18]>1.05)return false;
  if(!heliPureYaw(b))return false;
  const cr=!!(b[1]&CRASH), wasCr=!!(a[1]&CRASH);
  if(wasCr&&!cr)return false;   // once crashed, cannot uncrash without server-authorized parkHeli
  if(cr&&b[18]>.05)return false;   // engine must stay off while crashed
  const dx=b[2]-a[2], dy=b[3]-a[3], dz=b[4]-a[4], h=Math.hypot(dx,dz);
  // horizontal: 21 m/s (the circle of radius 21 bounds 21 forward and 11 sideways), 10% + 0.8 m for lumps of news
  if(h>HELI.vmax*1.1*k+.8)return false;
  // vertical: normal <= 4 m/s up/down; crashed allows gravity freefall up to 22 m/s down and tiny ground bounce, never climbing
  if(cr){if(dy>3.6*k+.8||-dy>22*k+1.4||b[10]>4||b[10]<-22)return false}
  else{if(Math.abs(dy)>HELI.vup*1.15*k+.8||Math.abs(b[10])>HELI.vup*1.15)return false}
  // the velocity the row reports: horizontal within 21*1.1 m/s
  if(Math.hypot(b[9],b[11])>HELI.vmax*1.1)return false;
  // the turn the row reports (spin slot, w[1]) and quaternion heading change
  const maxYaw=cr?6.2:HELI.yaw*1.1, yawSlack=cr?.55:.25;
  if(Math.abs(b[12])>maxYaw+.05)return false;
  const dyaw=Math.abs(wrapAngle(heliYaw(b)-heliYaw(a)));
  if(dyaw>maxYaw*k+yawSlack)return false;
  // the 320 m square around home (plan x, y = row x, -row z)
  const x=b[2], y=-b[4]; if(x<HELI.home[0]-HELI.range||x>HELI.home[0]+HELI.range||y<HELI.home[1]-HELI.range||y>HELI.home[1]+HELI.range)return false;
  // altitude above the floor under it: never under the floor (the skids; the map has 0.5 m steps; row y = skid base + 0.55) and at most 120 m above it
  // if flying horizontally off an elevated roof above 120 m over the lower ground, only descending rows are allowed until back below ceiling
  const fl=heliFloor(x,b[3],y); if(fl<-1e8)return Math.abs(b[3]-.55)<2;
  const maxY=fl+.55+HELI.ceil+.5;
  if(b[3]<fl+.55-.8)return false;
  if(b[3]>maxY&&!(dy<-1e-3&&a[3]>maxY&&b[3]<=maxY+20))return false;
  return true}

// how high something can be t seconds after it left the floor
const arc=(R,t)=>{const top=R.hop/R.g; return t<top?R.hop*top/2:R.hop*t-R.g*t*t/2};
const BEAT=.09;   // seconds that pass in a page between two messages, at least
const near=(a,x,y,d)=>Math.hypot(a[0]-x,a[1]-y)<d;
export class Fair{
  constructor(){this.legs=new Map(); this.cars=new Map()}
  left(id){this.legs.delete(id)}
  // may it go from s to x y z? on: there is a floor. whoever has just left one cannot fall far yet. s changes only when it may
  go(R,s,x,y,z,on,now){s.room=Math.min(R.cap,s.room+Math.max(0,now-s.t)/1e3*R.rate); s.t=now; const d=Math.hypot(x-s.x,y-s.y), n=on?0:s.n+1;
    if(d>R.step||d>s.room||z-s.z>R.up||s.z-z>Math.min(R.fall,1.2+s.n*1.5)||!on&&z>s.ref+arc(R,Math.max(0,n-1)*BEAT)+R.slack)return false;
    s.room-=d; return this.set(s,x,y,z,n)}
  set(s,x,y,z,n=0){s.x=x; s.y=y; s.z=z; s.n=n; if(!n)s.ref=z; return true}
  // somebody walks. at: a position of crowd.js, was: the last one the room took, lift: how high the cabin is
  walk(id,at,was,lift,now){const [x,y,q,,,f]=at, cab=!!(f&CAB), z=cab?lift+q:q, on=cab?Math.abs(x-CX)<1.4&&y>14.4&&y<17.4&&Math.abs(q)<1.4:floor(x,y,z,LEGS.r,LEGS.down,LEGS.over)||!!(f&WET)&&z<.1&&floor(x,y,z,LEGS.r,LEGS.down,2);
    let s=this.legs.get(id); if(!s&&was){s={room:LEGS.cap,t:now,cab:was[5]&CAB?lift:undefined}; this.set(s,was[0],was[1],was[5]&CAB?lift+was[2]:was[2]); this.legs.set(id,s)}
    if(!s){if(!on)return false; s={room:LEGS.cap,t:now}; this.legs.set(id,s); this.set(s,x,y,z)}
    // the cabin has carried them since
    if(s.cab!==undefined){const d=lift-s.cab; s.z+=d; s.ref+=d}
    // a road sign, the start after a fall out of the world, and getting out of a car
    if(on&&(STARTS.some(a=>near(a,x,y,1)&&Math.abs(z-a[2])<1)||SIGNS.some(g=>near([g.x,g.y],s.x,s.y,12)&&g.arrows.some(a=>near(GOALS[a.goal].to,x,y,8)))||s.car&&near([s.x,s.y],x,y,25)&&Math.abs(z-s.z)<3)){s.t=now; this.set(s,x,y,z)}
    else if(!this.go(LEGS,s,x,y,z,on,now)){if(s.cab!==undefined)s.cab=lift; return false}
    s.car=false; s.cab=cab?lift:undefined; s.low=on&&(cab||!!(f&WET)||floor(x,y,z,LEGS.r,LEGS.down,LEGS.low)); if(s.low)s.last=at; return true}
  // somebody sits in a car, so they are where the car is
  ride(id,x,y,z,now){const s=this.legs.get(id)??{}; s.room=LEGS.cap; s.t=now; s.car=true; s.cab=undefined; s.last=null; this.set(s,x,y,z); this.legs.set(id,s)}
  // a page that stops in the middle of a jump would hang in the air for everybody. true: still in the air. a position: put them back there
  hangs(id,now,lift=0){const s=this.legs.get(id); if(!s||s.car||s.low!==false)return false; if(now-s.t<2e3)return true; s.low=true; if(!s.last)return false; const [x,y,z,,,f]=s.last, cab=!!(f&CAB); s.cab=cab?lift:undefined; this.set(s,x,y,cab?lift+z:z); return s.last}
  // where a vehicle stands, in plan metres. r: its last row of news
  static at(i,r){const v=PARKED[i]; return r?[r[2],-r[4],r[3]]:[v[2],v[3],i===HELI_INDEX?HELI_PAD_Y:.5]}
  // a row of news about a vehicle. was: the row before. fresh: the driver has just come in, perhaps after a lost line
  drive(r,was,now,fresh,unpiloted=false){const i=r[0], v=PARKED[i]; if(!v)return false; if(i===HELI_INDEX)return this.fly(r,was,now,fresh,unpiloted); if(Math.hypot(r[9],r[10],r[11])>WHEELS.rate)return false; const [x,y,z]=Fair.at(i,r), on=floor(x,y,z,WHEELS.r,WHEELS.down,WHEELS.over); let s=this.cars.get(i);
    if(!s||!was){s={room:WHEELS.cap,t:now,way:[]}; this.set(s,...!was&&fresh&&on?[x,y,z]:Fair.at(i,was)); this.cars.set(i,s)}
    // Reset puts it back into its bay or to a place where it drove before
    if(on&&(near([v[2],v[3]],x,y,3)&&z<2||s.way.some(a=>near(a,x,y,6)&&Math.abs(a[2]-z)<1.5))){s.t=now; this.set(s,x,y,z)} else if(!this.go(WHEELS,s,x,y,z,on,now))return false;
    if(on&&!s.way.some(a=>near(a,x,y,4)&&Math.abs(a[2]-z)<1)){s.way.push([x,y,z]); if(s.way.length>120)s.way.shift()} s.low=on&&floor(x,y,z,WHEELS.r,WHEELS.down,WHEELS.low); if(s.low)s.last=r; return true}
  floats(i,now){const s=this.cars.get(i); if(!s||s.low!==false)return false; if(now-s.t<2e3)return true; s.low=true; if(!s.last)return false; this.set(s,...Fair.at(i,s.last)); return s.last}
  // a row of the Kestrel K2 (vehicle 11). The room keeps the last accepted row (trusted state), its timestamp, and leaky-bucket
  // movement budgets (bh horizontal, bv vertical, by yaw) so rapid packet bursts cannot stack per-packet slack into a speed-hack.
  // true when the row is the Kestrel standing on its rooftop helipad: within 3 m of the pad and at rest
  static heliAtPad(r){return r[0]===HELI_INDEX&&Math.abs(r[2]-HELI_PAD[0])<3&&Math.abs(-r[4]-HELI_PAD[1])<3&&Math.abs(r[3]-HELI_PAD_Y)<.35&&Math.hypot(r[9],r[11])<.5}
  static heliState(row,now=0,pad=false){return {t:now,row:row.slice(),bh:.8,bv:1,by:.25,...(pad?{pad:true}:{})}}
  // the ONLY way a row on the pad is taken without a validated flight: the server authorizes the return (the garage emptied,
  // the 2-minute timer of an abandoned Kestrel, or a wake with the Kestrel parked). Keeps the pad row as the trusted state
  // and marks it, so the next regular row is stepped FROM the pad (leaving the pad is a normal flight) instead of being jumped to.
  parkHeli(now=0){const row=HELI_PAD_ROW.slice(); this.cars.set(HELI_INDEX,Fair.heliState(row,now,true)); return row}
  // restore trusted helicopter state after Durable Object hibernation wake (when garage storage holds a non-pad row)
  syncHeli(row,now=0){if(row&&row[0]===HELI_INDEX)this.cars.set(HELI_INDEX,Fair.heliState(row,now,Fair.heliAtPad(row))); else this.cars.delete(HELI_INDEX)}
  // the Kestrel is on its pad in the trusted state (a page joining can be given that row as its starting point)
  heliPadRow(){const s=this.cars.get(HELI_INDEX); return s&&Fair.heliAtPad(s.row)?s.row.slice():null}
  fly(r,was,now,fresh,unpiloted=false){let s=this.cars.get(HELI_INDEX);
    if(!s){s=Fair.heliState(HELI_PAD_ROW,now); this.cars.set(HELI_INDEX,s)}   // trust starts at the pad: the first row must still be reachable from it
    const dt=Math.max(0,now-s.t), stepDt=was?dt:Math.min(3000,dt);
    if(!heliStep(s.row,r,stepDt))return false;
    const sec=Math.min(3,stepDt/1000), h=Math.hypot(r[2]-s.row[2],r[4]-s.row[4]), dy=r[3]-s.row[3], ady=Math.abs(dy), dyaw=Math.abs(wrapAngle(heliYaw(r)-heliYaw(s.row)));
    // unpiloted autorotation after pilot disconnect/exit: allow controlled descent & spin-down only (no climb, no flying away, no spin-up, no nudging once stopped on the ground)
    if(unpiloted){const sfl=heliFloor(s.row[2],s.row[3],-s.row[4]), air=s.row[3]-.55-sfl>.15, sv=Math.hypot(s.row[9],s.row[11]), rv=Math.hypot(r[9],r[11]);
      if(!air&&s.row[17]<=0&&sv<.05&&Math.abs(s.row[10])<.05)return false;
      if(dy>.08||r[10]>.2||r[17]>s.row[17]+8||rv>sv+.35||h>(air?sv*sec+.35:Math.max(.08,sv*sec+.15)))return false}
    // leaky-bucket budgets: allow single-packet jitter slack once, not stacked at 40 msg/s (crashed rows may freefall/spin downward)
    const cr=!!(r[1]&CRASH), vr=cr?22:HELI.vup*1.15, yr=cr?6.2:HELI.yaw*1.1;
    const bh=Math.min(HELI.vmax*1.1*3+.8,s.bh+HELI.vmax*1.1*sec);
    const bv=Math.min(vr*3+(cr?1.4:.8),s.bv+vr*sec);
    const by=Math.min(yr*3+(cr?.55:.25),s.by+yr*sec);
    if(h>bh||ady>bv||dyaw>by)return false;
    s.bh=bh-h; s.bv=bv-ady; s.by=by-dyaw; delete s.pad; s.t=now; s.row=r.slice(); return true}
  // the helicopter can stay in the air: a page that stops sending rows is handled on the pages (fleet.js lets it down after a lost
  // line); there is nothing for the room to pull back. Kept as a method so land() can call it for every vehicle.
}
