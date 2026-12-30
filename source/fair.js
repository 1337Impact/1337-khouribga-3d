// Who moves the way the page can move, and who cheats. Runs on the server only. A script can send any position, so the server keeps its own idea of where everybody is and takes only what legs, wheels and gravity allow.
// ground.json holds every floor of the campus, see ground.mjs. The limits copy step() in app2.js and ride.js, with a little more, because news travels in lumps. Change them together.
// A page never moves further in one message than it can in about 0.2 seconds, on a slow computer too. After a stop of the line many messages arrive at once, so the whole way counts against the time that has passed, and only up to CAP.
import G from './ground.json';
import {CX} from './lift.js';
import {PARKED} from './fleet.js';
import {GOALS,SIGNS} from './goals.js';
const map=new Uint16Array(G.w*G.h); {let i=0; for(let k=0;k<G.runs.length;k+=2){map.fill(G.runs[k+1],i,i+G.runs[k]); i+=G.runs[k]}}
const CAB=4, WET=2, STARTS=[[21.5,-59,0],[169.9,-321.9,0]];   // STARTS: START in app2.js
// is there a floor for something at height z, within r metres? it may stand down metres lower than the floor, on its edge, and up metres higher
export function floor(x,y,z,r,down,up){const c=G.cell, i0=Math.floor((x-r)/c)-G.x, i1=Math.floor((x+r)/c)-G.x, j0=Math.floor((y-r)/c)-G.y, j1=Math.floor((y+r)/c)-G.y;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const L=i<0||j<0||i>=G.w||j>=G.h?G.out:G.kinds[map[j*G.w+i]]; for(let k=0;k<L.length;k+=2)if(z>=L[k]*G.step-down&&z<=L[k+1]*G.step+up)return true} return false}
// down and over: how far below and above a floor still counts as standing on it. a page that jumps on the spot often sends no moment on the ground. low: close enough to stay there
export const LEGS={rate:8.5,cap:45,step:4,up:1.3,fall:5,r:.5,down:.45,over:.3,low:.12,hop:4.05,g:14,slack:.6}, WHEELS={rate:75,cap:400,step:16,up:2.2,fall:6,r:1.6,down:.4,over:1.5,low:1.1,hop:4,g:9.81,slack:.6};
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
  static at(i,r){const v=PARKED[i]; return r?[r[2],-r[4],r[3]]:[v[2],v[3],.5]}
  // a row of news about a vehicle. was: the row before. fresh: the driver has just come in, perhaps after a lost line
  drive(r,was,now,fresh){const i=r[0], v=PARKED[i]; if(!v||Math.hypot(r[9],r[10],r[11])>WHEELS.rate)return false; const [x,y,z]=Fair.at(i,r), on=floor(x,y,z,WHEELS.r,WHEELS.down,WHEELS.over); let s=this.cars.get(i);
    if(!s||!was){s={room:WHEELS.cap,t:now,way:[]}; this.set(s,...!was&&fresh&&on?[x,y,z]:Fair.at(i,was)); this.cars.set(i,s)}
    // Reset puts it back into its bay or to a place where it drove before
    if(on&&(near([v[2],v[3]],x,y,3)&&z<2||s.way.some(a=>near(a,x,y,6)&&Math.abs(a[2]-z)<1.5))){s.t=now; this.set(s,x,y,z)} else if(!this.go(WHEELS,s,x,y,z,on,now))return false;
    if(on&&!s.way.some(a=>near(a,x,y,4)&&Math.abs(a[2]-z)<1)){s.way.push([x,y,z]); if(s.way.length>120)s.way.shift()} s.low=on&&floor(x,y,z,WHEELS.r,WHEELS.down,WHEELS.low); if(s.low)s.last=r; return true}
  floats(i,now){const s=this.cars.get(i); if(!s||s.low!==false)return false; if(now-s.t<2e3)return true; s.low=true; if(!s.last)return false; this.set(s,...Fair.at(i,s.last)); return s.last}
}
