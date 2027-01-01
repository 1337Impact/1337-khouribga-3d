// How other people stand at a pool or a football table: they walk around it, bend down behind the cue ball with a real cue in both hands, wait with the cue upright, or hold the rods.
// play.js says what somebody does, step() moves their feet and act() bends the body in people.js. It is only what you see. The server and the people themselves know nothing of it.
// A table counts its places like pool.js: x across, y along, in metres from its middle. The body counts x to its left, y up and z ahead.
import * as THREE from 'three';
import * as hand from './hand.js';
import {tools} from './people.js';
import * as felt from './felt.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), mix=(a,b,k)=>a+(b-a)*k, ease=t=>t*t*(3-2*t), SIDE=V(1,0,0), UP=V(0,1,0), AHEAD=V(0,0,1);
const {joint,carry,limb,hip,qh}=tools, EDGE=[.7,1.3], ROOM=.24, WALK=1.9, APART=.85;   // half the size of a pool table, how far from it people stand, metres a second, and how near two of them may come
export const cues=new Set();   // the people with a cue, see tidy()

// ---------------------------------------------------------------- the feet
// where somebody stands to hit the ball at c towards x,y: behind it if there is floor, or at the nearest side of the table
export function feet(c,x,y){const p=[c[0]-x*1.02-y*.1,c[1]-y*1.02+x*.1], a=EDGE[0]+ROOM, b=EDGE[1]+ROOM; if(Math.abs(p[0])>=a||Math.abs(p[1])>=b)return p; return a-Math.abs(p[0])<b-Math.abs(p[1])?[p[0]<0?-a:a,p[1]]:[p[0],p[1]<0?-b:b]}
// outside the table, and as a place on the way around it, counted in metres
const out=(p,[a,b],m=ROOM)=>{a+=m; b+=m; if(Math.abs(p[0])>=a||Math.abs(p[1])>=b)return p; return a-Math.abs(p[0])<b-Math.abs(p[1])?[p[0]<0?-a:a,p[1]]:[p[0],p[1]<0?-b:b]};
const crosses=(p,q,[a,b])=>{let lo=0, hi=1; for(const [s,d,e] of [[p[0],q[0]-p[0],a+.12],[p[1],q[1]-p[1],b+.12]]){if(Math.abs(d)<1e-6){if(Math.abs(s)>=e)return false; continue} const u=(-e-s)/d, w=(e-s)/d; lo=Math.max(lo,Math.min(u,w)); hi=Math.min(hi,Math.max(u,w))} return lo<hi-1e-6};
// the next corner on the shorter way around
function via(p,q,E){if(!crosses(p,q,E))return q; const a=E[0]+ROOM+.04, b=E[1]+ROOM+.04; let best=null, l=1e9; const C=[[a,b],[a,-b],[-a,-b],[-a,b]], far=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]); C.forEach((c,i)=>{if(crosses(p,c,E))return; for(const d of [1,3]){let s=far(p,c), k=i, n=0; while(crosses(C[k],q,E)&&n++<4){const m=(k+d)%4; s+=far(C[k],C[m]); k=m} s+=far(C[k],q); if(s<l){l=s; best=c}}}); return best??q}
const iv=V(), w=V(), w2=V(), inside=(t,q,o)=>{iv.set(q.x,q.z,-q.y).applyMatrix4(t.inv); o[0]=iv.x; o[1]=-iv.z; return o}, world=(t,x,y,z,o=w2)=>o.set(x,z,-y).applyMatrix4(t.m);

// ---------------------------------------------------------------- every picture, for everybody at a table
// p is somebody of crowd.js and q where they stand. o says what they do, or null when they left the table: {t,E,feet,busy,see,cue,rods}
// t: the table of felt.js. E: half its size. feet: where to stand, or null to stay. busy: the place of whoever shoots. see: where to look. cue: null or {tip,dir}. rods: null or two of {p,roll}, left and right
const gap=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1]);
export function step(p,q,dt,o,all){const b=p.body; let s=p.stance; if(s&&o&&s.t!==o.t){drop(p); s=null} if(!s){if(!o)return; const real=[0,0]; inside(o.t,q,real); s=p.stance={t:o.t,E:o.E,x:real[0],y:real[1],real,here:[real[0],real[1]],to:null,k:0,hold:0,cue:null,tip:null,dir:null,ball:null,_tip:V(),_dir:V(),_ball:V(),rods:null,_rods:[{p:V(),roll:0},{p:V(),roll:0}],u:.24,g:1,seen:0}; b.act=act; b.play=s}
  s.seen=performance.now(); const real=inside(s.t,q,s.real), here=s.here; here[0]=s.x; here[1]=s.y; let to;
  if(!o)to=real; else if(o.feet)to=s.to&&o.keep&&gap(s.to,o.feet)<.2?s.to:o.feet; else{to=s.to??out(real,s.E); const clear=c=>{if(o.busy&&gap(c,o.busy)<=APART)return false; if(all)for(const r of all.values())if(r!==p&&r.stance&&r.stance.t===s.t&&gap(c,r.stance.to??r.stance.here)<=APART*.7)return false; return true};
    if(!clear(to)&&(!s.wait||s.seen>s.wait)){s.wait=s.seen+700; const a=s.E[0]+ROOM+.2, d=s.E[1]+ROOM+.2, L=[]; for(const x of [-a,a])for(const y of [-1,-.5,0,.5,1])L.push([x,y*(d-.3)]); for(const y of [-d,d])for(const x of [-.4,.4])L.push([x,y]); L.sort((m,n)=>gap(m,here)-gap(n,here)); to=L.find(clear)??to}}
  s.to=to; const left=gap(here,to), next=left>.02?via(here,to,s.E):to, d=gap(here,next), v=Math.min(WALK+Math.max(0,left-1.5)*.7,left*5+.15)*dt; if(d>1e-4){const f=Math.min(1,v/d); s.x+=(next[0]-s.x)*f; s.y+=(next[1]-s.y)*f}
  const ready=!!o&&left<.16&&!!(o.cue||o.rods); s.k=clamp(s.k+(ready?dt*2.6:-dt*3.2),0,1); s.hold=clamp(s.hold+(o?.pool?dt*3:-dt*3),0,1); if(o?.cue){s.tip=s._tip.copy(o.cue.tip); s.dir=s._dir.copy(o.cue.dir); s.ball=s._ball.copy(o.cue.ball); s.floor=o.cue.floor} if(o){if(o.rods){for(let i=0;i<2;i++){s._rods[i].p.copy(o.rods[i].p); s._rods[i].roll=o.rods[i].roll} s.rods=s._rods} else s.rods=null} s.pool=o?!!o.pool:s.pool;
  if(!o&&left<.05&&s.k===0&&s.hold===0)return drop(p);
  world(s.t,s.x,s.y,0,w); q.x=w.x; q.y=-w.z; const go=left>.45, see=go?next:o?.see??null; if(see){const e=world(s.t,...see,0,w2); s.face=Math.atan2(-(e.x-w.x),-(e.z-w.z))} if(s.face!==undefined&&(o||go)){q.yaw=s.face; q.pitch=0}
  if(s.pool&&s.hold>0&&!s.cue){s.cue=felt.stick(); cues.add(p)} if(s.cue)s.cue.visible=s.hold>.02&&!!b.mesh}
export function drop(p){const s=p.stance; if(!s)return; if(s.cue)s.cue.removeFromParent(); cues.delete(p); p.stance=null; p.body.act=p.body.play=null}
// whoever left the campus takes the cue along
export function tidy(){const now=performance.now(); for(const p of cues)if(now-p.stance.seen>400)drop(p)}

// ---------------------------------------------------------------- the body
const LA=V(), RT=V(), P=V(), D=V(), L=V(), B=V(), T=V(), O=V(), pole=V(), a_=V(), b_=V(), c_=V(), q1=new THREE.Quaternion(), q2=new THREE.Quaternion(), qr=new THREE.Quaternion(), mirror=v=>V(-v.x,v.y,v.z);
const ARMS=['Left','Right'].flatMap(s=>['Shoulder','Arm','ForeArm','Hand'].map(n=>s+n)), CUE_UP=V(-.02,1,.05).normalize(), DOWN=V(0,-1,0), WAIT_A=V(.35,-.12,1), WAIT_O=V(1,0,-.35), WAIT_ON=WAIT_O.clone().normalize(), AT=V(), G1=V();
// the turn of a hand whose fingers point along a, with the skin of the palm towards o. the left one is a mirror of the right one
export const left=H=>H.left??={along:mirror(H.along),up:mirror(H.up),out:mirror(H.out),mid:mirror(hand.middle(H))};
export function grip(H,a,o,is,q){a_.copy(a).normalize(); b_.copy(o).addScaledVector(a_,-o.dot(a_)).normalize(); c_.copy(a_).cross(b_); if(is)c_.negate(); return hand.aimed(is?left(H):H,a_,c_,b_,q)}
// Down over the table. a sets the bend, turn brings the left shoulder ahead, split puts one foot ahead.
// Optional sidesteps give the hips and feet in metres to the player's right.
export function bow(p,id,tilt,a,turn,split,z,feet){joint(p,id.LeftFoot,LA); joint(p,id.RightFoot,RT); LA.z+=.17*split*z; LA.x+=.03*split*z; RT.z-=.15*split*z;
  if(feet){LA.x=feet.x-feet.left.x; RT.x=feet.x-feet.right.x; LA.y+=feet.left.lift; RT.y+=feet.right.lift; hip.y-=feet.drop}
  tilt(id.Hips,SIDE,.42*a); tilt(id.Spine,SIDE,.68*a); tilt(id.Spine1,SIDE,.88*a); tilt(id.Spine2,SIDE,a); for(const n of ARMS)tilt(id[n],SIDE,a); tilt(id.Neck,SIDE,.62*a); tilt(id.Head,SIDE,.22*a); tilt(id.Spine,UP,.4*turn); tilt(id.Spine1,UP,.7*turn); tilt(id.Spine2,UP,turn); for(const n of ARMS)tilt(id[n],UP,turn);
  hip.z-=.15*Math.sin(a)*z; hip.y-=(.055*split+.02*a)*z; limb(p,id.LeftUpLeg,id.LeftLeg,id.LeftFoot,LA,pole.set(.08,0,1),1); limb(p,id.RightUpLeg,id.RightLeg,id.RightFoot,RT,pole.set(-.1,0,1),1)}
function act(W,id,b,tilt){const s=this.play; if(!s||s.k<=0&&s.hold<=0)return; const H=b.h.hands[0], z=this.height/1.75, k=ease(s.k), hold=ease(s.hold), c=Math.cos(this.turn), n=Math.sin(this.turn), R=this.root.position;
  const turn=(v,o)=>o.set(n*v.z-c*v.x,v.y,-n*v.x-c*v.z), body=(v,o)=>turn(o.copy(v).sub(R),o), room=(v,o)=>o.set(-c*v.x-n*v.z,v.y,n*v.x-c*v.z);
  if(!s.pool){if(!s.rods||k<=0)return; bow(this,id,tilt,.3*k,0,.5*k,z); s.rods.forEach((r,i)=>{const is=i===0, m=is?-1:1; body(r.p,P); qr.setFromAxisAngle(AHEAD,r.roll*.6); T.set(m*.38,-.5,.78).applyQuaternion(qr); O.set(m*.72,-.7,0).applyQuaternion(qr); grip(H,T,O,is,qh); P.addScaledVector(b_,-.018); carry(this,id,P,pole.set(-m*.55,-1,-.35),k,is?'Left':'Right',is?left(H).mid:undefined)}); for(const i of [0,1])hand.bend(b.h.hands[i],this.fingers[i],k,1); this.bent[0]=this.bent[1]=true; return}
  // waiting: the cue stands on the floor next to the right foot
  AT.set(-.30*z,1.44,.26*z);
  if(k>0&&s.tip){body(s.tip,P); turn(s.dir,D); body(s.ball,B); L.crossVectors(UP,D).normalize();
    // the left hand lies on the cloth in front of the body. whoever is too far away moves it back along the cue, and bends down as far as needed
    const long=(b.rest[id.LeftForeArm].length()+b.rest[id.LeftHand].length())*.96, trunk=b.h.joints[id.LeftArm][1]-b.h.joints[id.Hips][1], reach=(u,a)=>{O.copy(B).addScaledVector(D,-u-.13); O.x-=.17*z; O.y=s.floor+.05-(hip.y+trunk*Math.cos(a)-.08*z); O.z-=trunk*Math.sin(a)-.15*Math.sin(a)*z+.08*z; return O.length()-long};
    let u=.22; while(u<.95&&reach(u,1.3)>0)u+=.02; s.u=mix(s.u,u,.12); let lo=.72, hi=1.3; for(let i=0;i<7;i++){const m=(lo+hi)/2; if(reach(s.u,m)>0)lo=m; else hi=m} s.a=mix(s.a??hi,hi,.15);
    bow(this,id,tilt,s.a*k,-.42*k,k,z); T.copy(B).addScaledVector(D,-s.u-.05); T.y=Math.max(s.floor+.012,P.y+D.y*(-s.u)-.05); O.set(D.x,0,D.z).normalize(); grip(H,O,DOWN,true,qh); carry(this,id,T,pole.set(.7,-.35,-.3),k,'Left',left(H).mid);
    // the right hand takes the cue under the shoulder and stays there while the cue goes back and ahead
    joint(this,id.RightArm,O); s.g=mix(s.g,clamp(T.copy(B).sub(O).dot(D)+.02,.7,1.3),.15)}
  const tip=T.copy(AT), dir=O.copy(CUE_UP); if(k>0&&s.tip){tip.lerp(P,k); dir.lerp(D,k).normalize()} const g=mix(.24,s.g,k);
  grip(H,WAIT_A,WAIT_O,false,q1); if(k>0&&s.tip){grip(H,G1.copy(DOWN).addScaledVector(D,-.15),L,false,q2); q1.slerp(q2,k)} qh.copy(q1); B.copy(tip).addScaledVector(dir,-g); B.addScaledVector(k>.5&&s.tip?L:WAIT_ON,-.012); pole.set(mix(-.6,-.45,k),mix(-1,.75,k),mix(-.3,-.7,k)); carry(this,id,B,pole,hold); hand.bend(H,this.fingers[0],hold,1); this.bent[0]=true;
  if(s.cue){room(tip,s.cue.position).add(R); room(dir,a_); s.cue.quaternion.setFromUnitVectors(SIDE,a_)}}
