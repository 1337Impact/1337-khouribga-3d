// Sitting on a chair, a stool, a pouf or a bench. A popup shows above the seat you look at. E or a click sits you down, and you can still look around and talk.
// Walking, jumping or E stands you up again, exactly where you stood before. Sitting down at an iMac is sit.js, and its chairs are in the list here too.
// crowd.js asks at() on which seat somebody else sits, and roll() moves the chair of an iMac below whoever works there.
import * as THREE from 'three';
import {place} from './sit.js';
const D2R=Math.PI/180, REACH=1.9, EYE=.66, LOW=1.12, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), near=(a,to)=>to+Math.round((a-to)/(2*Math.PI))*2*Math.PI, ease=t=>t*t*(3-2*t);   // LOW: below this app2.js would draw the furniture of the floor under you
// for each kind: how high you sit, how far in front of its middle, and where you look. 'back' has a back rest, on a 'stool' you look where you looked before, on a 'pouf' you turn around to where you came from. a 'game' chair belongs to a PlayStation, so only ps.js sits anybody down there
// the shapes stand in furn.py, roof.py and outside.py. more: where the seats of a wide piece are, along its length
const KINDS=[[/^(office|bluechair)$/,.52,0,'back'],[/^chair/,.475,-.05,'back'],[/^pschair$/,.49,-.05,'game'],[/^o_seat$/,.456,-.04,'back'],[/^spike$/,.61,.08,'back'],[/^armgrey$/,.4,0,'back'],[/^rsofa$/,.47,.06,'back',[[.06,-.77],[.06,0],[.06,.77]]],[/^rchair$/,.43,.02,'back'],[/^bean/,.5,.14,'back'],[/^stool$/,.74,0,'stool'],[/^bench$/,.46,0,'pouf',[[0,-.36],[0,.36]]],[/^gpouf$/,.39,0,'pouf',[[-.25,0],[.28,.05]]],[/^(cube|hex)/,.45,0,'pouf'],[/^wobble$/,.46,0,'pouf']];
let app=null, fixed=[], seats=[], target=null, cur=null, best=0;
export const on=()=>cur!==null, aimed=()=>target!==null, over=()=>target, aim=()=>best, drop=()=>show(null), all=()=>seats, still=()=>!!cur&&cur.turned&&!cur.up;   // still: you sit and nothing moves

export function setup(a){app=a; const nth={}; seats=[];
  for(const [n,,x,y,z,r,size=1] of a.inst){const k=nth[n]=(nth[n]??-1)+1, K=KINDS.find(q=>q[0].test(n)); if(!K)continue; const t=r*D2R, c=Math.cos(t), s=Math.sin(t), g=a.lods.find(q=>q.name===n);
    for(const [u,w] of K[4]??[[K[2],0]])seats.push({x:x+(u*c-w*s)*size,y:y+(u*s+w*c)*size,z,h:K[1]*size,off:K[2]*size,kind:K[3],yaw:K[3]==='back'||K[3]==='game'?t-Math.PI/2:null,g,k,own:[x,-y,t],now:''})}
  fixed=seats; seats=fixed.concat(more);
  const p=a.popup; p.firstChild.textContent=a.touch?'Tap to sit':'Click to sit'; p.onclick=()=>start()}

// the seats of the student residence, which come and go with its rooms, see dorm.js. they are part of the building, so nothing about them moves
let more=[]; export function extra(list){more=list; seats=fixed.concat(more); if(target&&!seats.includes(target))show(null)}

// ---------------------------------------------------------------- the seat somebody sits on, and the chairs at the iMacs
export function at(x,y,z){let b=null, m=.45; for(const s of seats){if(Math.abs(s.z-z)>.5)continue; const d=Math.hypot(s.x-x,s.y-y); if(d<m){m=d;b=s}} return b}
export function roll(s,x,y,yaw){if(!s.g)return; const now=x.toFixed(2)+y.toFixed(2)+yaw.toFixed(2); if(s.now===now)return; s.now=now; const t=yaw+Math.PI/2; place({g:s.g,k:s.k,y:s.z},x-s.off*Math.cos(t),-(y-s.off*Math.sin(t)),t)}
export function back(s){if(!s.now)return; s.now=''; place({g:s.g,k:s.k,y:s.z},...s.own)}

// ---------------------------------------------------------------- the popup
const dir=new THREE.Vector3(), tip=new THREE.Vector3(), ray=new THREE.Raycaster(), ball=new THREE.Sphere(new THREE.Vector3(),.42);
function show(s){if(!!s!==!!target)app?.popup.classList.toggle('on',!!s); target=s}
// the seat you look at. the direction decides, not the distance, or the neighbour of a chair would win. best says how exactly, so an iMac in the same direction can win
export function look(free=true){if(!app)return; const e=app.cam.position; app.cam.getWorldDirection(dir); let b=null, v=1e9; best=0;
  if(free&&!cur){const dl=Math.hypot(dir.x,dir.z)||1, down=Math.asin(dir.y); for(const s of seats){if(s.kind==='game')continue; const x=s.x-e.x, z=-s.y-e.z, y=s.z+s.h+.1-e.y; if(Math.abs(x)>REACH||Math.abs(z)>REACH||Math.abs(y+1.05)>.65)continue; const d=Math.hypot(x,z); if(d>REACH)continue;
    const turn=d<.3?1:(x*dir.x+z*dir.z)/d/dl, dip=Math.abs(Math.atan2(y,d)-down); if(turn<.9||dip>.45)continue; const w=Math.acos(clamp((x*dir.x+y*dir.y+z*dir.z)/Math.hypot(d,y),-1,1))+d*.05; if(w<v&&!app.taken(s)){v=w;b=s}}}
  if(b&&app.solid.blocked(e,tip.set(b.x,b.z+b.h+.35,-b.y)))b=null;   // a wall or a high table between you
  if(b)best=tip.set(b.x,b.z+b.h+.1,-b.y).sub(e).normalize().dot(dir); show(b)}
// app2.js calls this after an iMac had its chance
export function paint(){if(!target)return; tip.set(target.x,target.z+target.h+.5,-target.y).project(app.cam); app.popup.style.transform=`translate(${clamp((tip.x+1)/2*innerWidth,80,innerWidth-80).toFixed(1)}px,${clamp((1-tip.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`}
// a click on the picture. the middle is where a locked mouse and a game controller aim
export function click(nx,ny){if(!target||cur)return false; if(nx||ny){ray.setFromCamera(new THREE.Vector2(nx,ny),app.cam); ball.center.set(target.x,target.z+target.h+.15,-target.y); if(!ray.ray.intersectsSphere(ball))return false} start(); return true}

// ---------------------------------------------------------------- down and up
// board.js brings its own seat, and how far you look down there
// fix: your head keeps looking there, whatever the camera does
export function start(s=target,down=-.1,fix=false){if(!s||cur)return; window.watch?.('seat_taken',{seat:s.g?.name??s.kind}); const c=app.cam, e=c.position, yaw=c.rotation.y, to=s.yaw??(s.kind==='stool'?yaw:Math.atan2(-(e.x-s.x),-e.z-s.y));
  cur={s,down,t:app.still?1:0,up:false,armed:false,from:[e.x,e.y,e.z],yaw,pitch:c.rotation.x,to:near(yaw,to),turned:false,fix}; show(null); app.calm(); app.sound(true)}
export function stand(){if(!cur||cur.up)return; cur.up=true; if(app.still)cur.t=0; app.sound(false)}
// from one seat to another without standing up between them
export function swap(s,down,fix=false){if(!cur)return start(s,down,fix); Object.assign(cur,{s,down,fix,up:false,armed:false,turned:false,t:app.still?1:Math.max(.4,Math.min(.9,cur.t)),yaw:cur.to,pitch:cur.down,to:near(cur.to,s.yaw)})}
// one frame. go says that you want to walk. a key you still hold from the way here does not count
export function tick(dt,go){if(!cur)return; if(!go)cur.armed=true; else if(cur.armed)stand();
  if(cur.up){cur.t-=dt/.6; if(cur.t<=0){cur=null; app.free()} return}
  if(cur.turned)return; cur.t=Math.min(1,cur.t+dt/.8); const k=ease(cur.t); app.turn(cur.yaw+(cur.to-cur.yaw)*k,cur.pitch+(cur.down-cur.pitch)*k); cur.turned=cur.t===1}
// where your eyes are
export function eye(v){const {s,from}=cur, k=ease(clamp(cur.t,0,1)), low=ease(clamp(cur.t*1.5-.5,0,1)); return v.set(from[0]+(s.x-from[0])*k,from[1]+(s.z+Math.max(LOW,s.h+EYE)-from[1])*low,from[2]+(-s.y-from[2])*k)}
// what the others see, like me() in app2.js
export const current=()=>cur?.s, seated=()=>cur&&!cur.up?cur.s:null;
export function body(yaw,pitch){if(!cur)return null; const {s,from}=cur, k=ease(clamp(cur.t,0,1)); if(cur.fix&&!cur.up){yaw=cur.to; pitch=cur.down} return {x:from[0]+(s.x-from[0])*k,y:-from[2]+(s.y+from[2])*k,z:s.z,yaw,pitch,sit:!cur.up&&cur.t>.35}}
