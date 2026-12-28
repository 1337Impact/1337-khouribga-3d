// Pure walking, jumping, water, door and elevator physics shared by app2.js and headless Node tests.
// Plan metres: x to the right, y into the building, z up (three.js uses z = -y).
import {Vector3} from 'three';
import {Capsule} from 'three/examples/jsm/math/Capsule.js';
import {HZ,CX,newLift,liftCall,liftMove,between} from './lift.js';

export const H=1.7, R_BODY=.28, JUMP=4.05, D2R=Math.PI/180, CELLAR=-3.5;
export const ease=t=>t*t*(3-2*t);
export const below=z=>z<-1.2;
export const levelName=z=>below(z)?'Parking':z<2?'Ground floor':z<4.6?'Upper deck level':z<8.3?'Floor 1':z<11.6?'Floor 2':z<15?'Floor 3':'Roof';

const _v=new Vector3();

export function cabBoxes(z){
  const t=z+2.3;
  return [
    [CX-1.2,14.6,z-.4,CX+1.2,17.09,z+.012],
    [CX-1.25,14.7,z,CX-1.16,17.1,t],
    [CX+1.16,14.7,z,CX+1.25,17.1,t],
    [CX-1.2,17.04,z,CX+1.2,17.14,t],
    [CX-1.2,14.7,z,CX-.55,14.81,t],
    [CX+.55,14.7,z,CX+1.2,14.81,t],
  ];
}

export function stepLift(dt,L,inCab,inDoorway,lift_,cabParts,cabDoors,liftDoors){
  const ride=inCab(), z0=L.z;
  if(L.err){const e=Math.abs(L.err)<.002?L.err:L.err*(1-Math.exp(-dt*6)); L.z+=e; L.err-=e}
  liftMove(L,dt,inDoorway);
  if(ride&&L.z!==z0)lift_(L.z-z0);
  const e=ease(L.door);
  for(const o of cabParts)if(o)o.position.y=L.z;
  for(const c of cabDoors){
    if(c.o)c.o.position.set(c.d[0]*e,L.z,0);
    c.box=[c.b[0]+c.d[0]*e,c.b[1],L.z,c.b[3]+c.d[0]*e,c.b[4],L.z+2.1];
  }
  liftDoors.forEach((A,k)=>{
    const q=k===L.at&&L.go===null?e:0;
    for(const c of A){
      if(c.o)c.o.position.set(c.d[0]*q,0,-c.d[1]*q);
      c.box=[c.b[0]+c.d[0]*q,c.b[1],c.b[2],c.b[3]+c.d[0]*q,c.b[4],c.b[5]];
    }
  });
}

export function stepDoors(dt,x,y,z,dyn,crowdNear,npcNear,staffNear){
  for(const d of dyn){
    const q=Math.hypot(x-d.c[0],y-d.c[1]), lv=Math.abs(z-d.c[2])<1.4;
    if(d.man&&d.on&&(q>5||!lv)&&!crowdNear(d.c,5))d.on=false;
    const R_=d.r+(d.t>0?.25:0);
    const near=d.hold||(d.man?d.on:q<R_&&lv||crowdNear(d.c,R_)||npcNear(d.c,R_)||staffNear(d.c,R_));
    const t=Math.max(0,Math.min(1,d.t+(near?1:-1)*dt/(d.k==='swing'?.55:.6)));
    if(t===d.t)continue;
    d.t=t;
    const e=ease(t);
    if(d.o){
      if(d.k==='swing')d.o.rotation.y=d.a*D2R*e;
      else d.o.position.set(d.d[0]*e,0,-d.d[1]*e);
    }
  }
}

export function hitBox(b,stepH,me,v,r=R_BODY){
  const f=me.start.y-r, x=me.start.x, y=-me.start.z;
  if(f>=b[5]-.001&&f>b[5]+.03||f+H<=b[2])return false;
  const nx=Math.max(b[0],Math.min(x,b[3])), ny=Math.max(b[1],Math.min(y,b[4]));
  const dx=x-nx, dy=y-ny, d=Math.hypot(dx,dy);
  if(d>=r)return false;
  if(f>=b[5]-stepH){
    if(d<r*.8&&v.y<=0){const dz=b[5]-f; me.start.y+=dz; me.end.y+=dz; return true}
    return false;
  }
  if(d>1e-5){const k=(r-d)/d; me.translate(_v.set(dx*k,0,-dy*k))}
  else{
    const o=[[x-b[0],-1,0],[b[3]-x,1,0],[y-b[1],0,-1],[b[4]-y,0,1]].sort((p,q)=>p[0]-q[0])[0];
    me.translate(_v.set(o[1]*(o[0]+r),0,-o[2]*(o[0]+r)));
  }
  return false;
}

// One physics substep. Mutates state (s) in place; zero per-step heap allocations.
export function stepBody(s,dt,fx,fy,run,env){
  env.liftStep(dt); env.doorStep(dt);
  const {me,v,ev}=s, r=R_BODY;
  const wade=s.WET!==null?.5:1, sp=(run?6.2:3.1)*wade, sn=Math.sin(s.yaw), cs=Math.cos(s.yaw);
  const [px,py]=env.drift();
  const tx=(fx*cs-fy*sn)*sp+px, tz=(-fx*sn-fy*cs)*sp-py;
  const air=!s.ground&&s.coyote<=0, k=1-Math.exp(-(air?2.5:12)*dt);
  v.x+=(tx-v.x)*k; v.z+=(tz-v.z)*k; s.coyote=s.ground?.1:s.coyote-dt; s.want-=dt;
  if(s.want>0&&s.coyote>0){v.y=JUMP; s.want=s.coyote=0; s.ground=false; ev.jump++; env.onJump?.(s.WET!==null)}
  else v.y=s.ground?-1.5:v.y-14*dt;
  if(s.WET!==null&&v.y<-1)v.y+=(-1-v.y)*(1-Math.exp(-9*dt));
  if(v.y<0&&!s.ground)s.fall=-v.y;
  const x0=me.start.x, z0=me.start.z, was=s.ground;
  me.translate(_v.set(v.x*dt,v.y*dt,v.z*dt)); s.ground=false;
  const X=me.start.x, Y=-me.start.z;
  if(Math.abs(X-CX)<2.2&&Y>13.8&&Y<17.6){
    for(const b of cabBoxes(env.L.z))if(hitBox(b,.34,me,v,r))s.ground=true;
    for(const c of env.cabDoors)if(hitBox(c.box,0,me,v,r))s.ground=true;
    for(const A of env.liftDoors)for(const c of A)if(hitBox(c.box,0,me,v,r))s.ground=true;
  }
  for(const d of env.dyn)if(d.t<.35&&Math.abs(d.c[0]-me.start.x)<2.5&&Math.abs(d.c[1]+me.start.z)<2.5)if(hitBox(d.b,0,me,v,r))s.ground=true;
  for(let i=0;i<3;i++){
    const h=env.tree.capsuleIntersect(me);
    if(!h||h.depth<1e-6)break;
    if(h.normal.y>.45){if(v.y<=.5)s.ground=true; me.translate(_v.set(0,h.depth/h.normal.y,0))}
    else{me.translate(_v.copy(h.normal).multiplyScalar(h.depth)); const d=v.dot(h.normal); if(d<0)v.addScaledVector(h.normal,-d)}
  }
  if(env.blockers)for(const o of env.blockers){const b=o?.block(me.start.x,me.start.y-r,me.start.z,r); if(b)me.translate(_v.set(b[0],0,b[1]))}
  if(s.ground&&!was&&s.fall>2.2){s.dipV-=Math.min(.9,s.fall*.13); if(s.WET===null){ev.land++; env.onLand?.(Math.min(1,s.fall/6))}}
  if(s.ground)s.fall=0;
  const foot=me.start.y-r;
  const wy=foot<.1?env.waterAt(me.start.x,me.start.z):null, now=wy!==null&&foot<wy-.02?wy:null, vh=Math.hypot(v.x,v.z);
  if(now!==null&&s.WET===null){const p=Math.max(1.1,Math.max(-v.y,s.fall)+vh*.25); ev.splash++; env.onSplash?.(me.start.x,wy,me.start.z,p,v.x,v.z)}
  s.WET=now;
  if(s.WET!==null){
    if(s.ground&&env.wade(dt,me.start.x,s.WET,me.start.z,v.x,v.z)){ev.steps++; env.onSlosh?.(Math.min(1,vh/2.4))}
    s.push=s.ground&&Math.hypot(fx,fy)>.5&&Math.hypot(me.start.x-x0,me.start.z-z0)<sp*dt*.35?s.push+dt:0;
    if(s.push>.22){s.push=0; v.y=JUMP; s.ground=false; s.coyote=0}
  }else s.push=0;
  s.dipV+=(-s.dip*170-s.dipV*20)*dt; s.dip+=s.dipV*dt;
  if(me.start.y<-20)env.putStart();
}

// Standalone headless walker for Node simulations (mirrors app2.js window.T).
export function createWalker({tree,dyn,cabDoors,liftDoors,waterAt,start=[21.5,-59,0,1,4],blockers=null}){
  const L={...newLift(),err:0};
  const s={me:new Capsule(new Vector3(),new Vector3(),R_BODY),v:new Vector3(),yaw:0,pitch:0,ground:false,want:0,coyote:0,fall:0,WET:null,push:0,dip:0,dipV:0,ev:{splash:0,land:0,jump:0,steps:0}};
  let stride=0;
  const X=()=>s.me.start.x, Y=()=>-s.me.start.z, foot=()=>s.me.start.y-R_BODY;
  const lift_=dz=>{s.me.start.y+=dz; s.me.end.y+=dz};
  const inCab=()=>Math.abs(X()-CX)<1.25&&Y()>14.62&&Y()<17.2&&Math.abs(foot()-L.z)<.6;
  const inDoorway=()=>between(L,X(),Y(),foot());
  const nearLift=()=>{if(inCab())return -1; if(Math.abs(X()-CX)>1.9||Y()<11.7||Y()>14.7)return -1; return HZ.findIndex(h=>Math.abs(h-foot())<.5)};
  const nearDoor=()=>{let b=null,m=1.7; for(const d of dyn)if(d.man&&Math.abs(foot()-d.c[2])<1){const q=Math.hypot(X()-d.c[0],Y()-d.c[1])*(d.stall?1.6:1); if(q<m){m=q;b=d}} return b};
  const put=([x,y,z,h=0,p=0])=>{s.me.start.set(x,z+R_BODY+.02,-y); s.me.end.set(x,z+H-R_BODY+.02,-y); s.v.set(0,0,0); s.yaw=h*D2R; s.pitch=p*D2R};
  const wade=(dt,_x,_y,_z,vx,vz)=>{const spd=Math.hypot(vx,vz); if(spd<.15){stride=.3; return false} stride+=spd*dt; if(stride<.62)return false; stride=0; return true};
  const no=()=>false, zero=[0,0];
  const env={
    tree,dyn,cabDoors,liftDoors,L,waterAt,blockers,
    drift:()=>zero,
    wade,
    liftStep:dt=>stepLift(dt,L,inCab,inDoorway,lift_,[],cabDoors,liftDoors),
    doorStep:dt=>stepDoors(dt,X(),Y(),foot(),dyn,no,no,no),
    putStart:()=>put(start),
  };
  put(start);
  return {
    s,L,dyn,ev:s.ev,
    put,
    pos:()=>[X(),Y(),foot()],
    aim:(x,y)=>{s.yaw=Math.atan2(-(x-X()),y-Y())},
    jump:()=>{s.want=.14},
    call:k=>liftCall(L,k),
    handle:d=>{d.on=!d.on&&!d.lock},
    act:()=>{const d=nearDoor(); if(d){d.on=!d.on&&!d.lock; return} const n=nearLift(); if(n>=0)liftCall(L,n)},
    step:(dt,fx,fy,run)=>stepBody(s,dt,fx,fy,run,env),
    wet:()=>s.WET,
    level:()=>levelName(foot()),
    get yaw(){return s.yaw}, set yaw(v){s.yaw=v},
    get pitch(){return s.pitch}, set pitch(v){s.pitch=v},
    setBlockers:b=>{env.blockers=b},
  };
}
