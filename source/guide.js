// Walks you to somebody else by itself. crowd.js has the button in the list of people, app2.js asks steer() before every small step.
// It looks for a way over the same shape you bump into, so it takes the stairs, opens doors by hand and never goes through a wall. It never takes the elevator.
// The search runs in small pieces, a few milliseconds a frame, so the picture does not stop.
import {Triangle,Vector3} from 'three';
import {Capsule} from 'three/examples/jsm/math/Capsule.js';
import {HZ,CX} from './lift.js';
const S=.3, BIG=3, R=.26, H=1.7, KNEE=.03, CLIMB=.17, DROP=.5, CLOSE=1.5, LOOSE=1.35;   // metres: one cell, cells in a big step, the body, a little air under the feet, how high a step may be, how deep you may drop, where the walk ends. LOOSE makes the search prefer the direct way
const TURN=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]], turn=a=>Math.atan2(Math.sin(a),Math.cos(a));
const cap=new Capsule(new Vector3(),new Vector3(),R), hits=[], back=new Triangle(), p1=new Vector3(), p2=new Vector3();

// ---------------------------------------------------------------- the ground under your feet. plan metres: x to the right, y to the back, z up
// w: solid, dyn, water(x,z), block(x,y,z,r)
export class Ground{
  constructor(w){this.w=w}
  // the floor at x,y for somebody whose feet are at z, or null
  floor(x,y,z,up=.5,down=.7){return this.w.solid.floor(x,-y,z+up,z-down)}
  shaft(x,y){return Math.abs(x-CX)<1.45&&y>14.35&&y<17.3}
  bump(t){const h=this.w.solid.triangleCapsuleIntersect(cap,t); return h&&h.depth>1e-3&&h.normal.y<=.45}
  // three.js only feels a wall from its front, so inside a thick wall there would be room. walls count from both sides here
  // can a body stand here. 0 no, else how much a metre costs
  room(x,y,z){if(this.shaft(x,y))return 0;
    cap.start.set(x,z+R+KNEE,-y); cap.end.set(x,z+H-R,-y); hits.length=0; this.w.solid.getCapsuleTriangles(cap,hits); for(const t of hits){if(this.bump(t))return 0; if(this.w.solid.steep(t)&&this.bump(back.set(t.a,t.c,t.b)))return 0}
    let cost=1; for(const d of this.w.dyn){const b=d.b; if(x<b[0]-R||x>b[3]+R||y<b[1]-R||y>b[4]+R||z+H<b[2]||z>b[5]-.1)continue; if(d.lock)return 0; if(d.man)cost=4}
    if(this.w.block?.(x,z,-y,R))return 0;
    const wet=z<.1?this.w.water?.(x,-y)??null:null; return wet!==null&&z<wet-.02?6:cost}
  // from one place to the next in a straight line. gives the height at the end, or null
  pass(x,y,z,X,Y,wet){const n=Math.ceil(Math.hypot(X-x,Y-y)/.1); for(let i=1;i<=n;i++){const q=this.floor(x+(X-x)*i/n,y+(Y-y)*i/n,z); if(q===null||q-z>(wet?.55:CLIMB)||z-q>DROP)return null; z=q} return z}
  // the same with the whole body, for a shortcut
  clear(a,b){const L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.ceil(L/.2)); let z=a[2]; for(let i=1;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n, y=a[1]+(b[1]-a[1])*i/n, px=a[0]+(b[0]-a[0])*(i-1)/n, py=a[1]+(b[1]-a[1])*(i-1)/n; z=this.pass(px,py,z,x,y,false); if(z===null||this.room(x,y,z)!==1)return false} return Math.abs(z-b[2])<.3}
  sees(a,b){return !this.w.solid.blocked(p1.set(a[0],a[2]+1.4,-a[1]),p2.set(b[0],b[2]+1.4,-b[1]))}}
// a list that gives the smallest first
class Heap{constructor(){this.k=[];this.v=[]}
  push(k,v){const K=this.k,V=this.v; let i=K.length; while(i){const p=i-1>>1; if(K[p]<=k)break; K[i]=K[p];V[i]=V[p];i=p} K[i]=k;V[i]=v}
  pop(){const K=this.k,V=this.v,top=V[0],k=K.pop(),v=V.pop(),n=K.length; if(n){let i=0; for(;;){let c=2*i+1; if(c>=n)break; if(c+1<n&&K[c+1]<K[c])c++; if(K[c]>=k)break; K[i]=K[c];V[i]=V[c];i=c} K[i]=k;V[i]=v} return top}
  get size(){return this.k.length}}
const STAIRS=[22.35,13.2,18.8], FLOOR=2.9, flat=(a,b)=>{a=Math.abs(a);b=Math.abs(b);return Math.max(a,b)+.4142*Math.min(a,b)};   // the stairs connect all floors, so another floor is always searched for through them. x, then y from and to
// yields now and then, and returns the way as [x,y,z] points. far says how near counts as there
export function* search(g,from,to,far=CLOSE,avoid=null,most=25e3){
  const open=(x,y)=>(x<-7||x>46.5||y<-4||y>22)&&!g.w.indoors?.(x,y), st=g.w.stairs?.(to[0],to[1])??g.w.stairs?.(from[0],from[1])??STAIRS;   // away from the buildings big steps are enough
  const N=[], at=new Map(), heap=new Heap(), key=(i,j,z)=>((i+4096)*8192+j+4096)*128+Math.round((z+6)*4), left=(x,y,z)=>{const up=Math.abs(z-to[2]); return up>FLOOR?flat(x-st[0],Math.max(0,st[1]-y,y-st[2]))+up*4.5+flat(st[0]-to[0],st[1]-to[1]):flat(x-to[0],y-to[1])+up};
  const add=(i,j,z,cost,from_)=>{const x=i*S,y=j*S,k=key(i,j,z); let n=at.get(k); if(!n){let r=g.room(x,y,z); if(r&&avoid?.some(a=>Math.hypot(a[0]-x,a[1]-y)<.5&&Math.abs(a[2]-z)<1))r=0; n={i,j,x,y,z,r,c:Infinity,h:left(x,y,z),p:null,done:false}; at.set(k,n)} if(!n.r)return false; const c=(from_?from_.c:0)+cost*(from_?(n.r+from_.r)/2:1); if(c<n.c-1e-6&&!n.done){n.c=c; n.p=from_; heap.push(c+n.h*LOOSE,n)} return true};
  const fi=Math.round(from[0]/S), fj=Math.round(from[1]/S);
  for(let r=0;r<4&&!heap.size;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(Math.max(Math.abs(i),Math.abs(j))===r){const x=(fi+i)*S,y=(fj+j)*S,z=g.floor(x,y,from[2]); if(z!==null)add(fi+i,fj+j,z,Math.hypot(x-from[0],y-from[1]),null)}
  let best=null, n=0, end=null;
  while(heap.size&&n<most){const a=heap.pop(); if(a.done)continue; a.done=true; if(!(++n%6))yield n;
    if(!best||a.h<best.h)best=a;
    if(Math.hypot(a.x-to[0],a.y-to[1])<far&&Math.abs(a.z-to[2])<1.2&&g.sees([a.x,a.y,a.z],to)){end=a; break}
    const wet=a.r===6, wide=!wet&&open(a.x,a.y)&&a.h>6&&a.i%BIG===0&&a.j%BIG===0;
    for(const [u,v] of TURN){
      if(wide){const x=a.x+u*S*BIG,y=a.y+v*S*BIG; if(open(x,y)){let z=a.z, ok=true; for(let s=1;s<=BIG&&ok;s++){z=g.pass(a.x+u*S*(s-1),a.y+v*S*(s-1),z,a.x+u*S*s,a.y+v*S*s,false); ok=z!==null&&(s===BIG||g.room(a.x+u*S*s,a.y+v*S*s,z)===1)} if(ok&&add(a.i+u*BIG,a.j+v*BIG,z,S*BIG*Math.hypot(u,v),a))continue}}
      const z=g.pass(a.x,a.y,a.z,a.x+u*S,a.y+v*S,wet); if(z!==null)add(a.i+u,a.j+v,z,S*Math.hypot(u,v),a)}}
  const way=[]; for(let a=end??best;a;a=a.p)way.push([a.x,a.y,a.z]); way.reverse(); yield n;
  // pull the string tight, so the walk is straight where nothing stands in the way
  const out=way.length?[way[0]]:[]; for(let i=0;i<way.length-1;){let k=i+1; for(let s=2;i+s<way.length&&s<=64;s=s*2){yield n; if(!g.clear(way[i],way[i+s]))break; k=i+s} for(let s=k-i>>1;s>=1;s>>=1){yield n; if(k+s<way.length&&g.clear(way[i],way[k+s]))k+=s} out.push(way[k]); i=k; yield n}
  return {way:out,there:!!end,n}}

// ---------------------------------------------------------------- the walk
const $=s=>document.querySelector(s), WORK=5, RUN=6;   // milliseconds of search a frame, metres from which it is worth to run
let h=null, ground=null, goal=null, job=null, way=[], at=0, state='', free=0, stuck=0, best=1e9, tries=0, avoid=[], since=0, there=false, shown='';
export const on=()=>state!=='', now=()=>({state,way,at,goal,there,h});
// h: solid, dyn, water, block, me() as [x,y,z], yaw(), turn(yaw,pitch) to add to where you look, pitch(), who(id) with {x,y,z,car} or null while there is no news, or undefined when they are gone, open(door), say(text), touch
export function init(hooks){h=hooks; ground=new Ground(h); $('#to').onclick=e=>{e.currentTarget.blur(); stop()}}
export function go(id,name){stop(); goal={id,name,x:0,y:0,z:0,far:CLOSE}; state='seek'; avoid=[]; tries=0; free=0; if(!aim()||!plan())return; show()}
export function stop(say){if(!state)return; state=''; job=null; way=[]; goal=null; if(say)h.say(say); show()}
export const looked=()=>{free=1.5};   // you look around while your feet go on
// where the other one is now. says if they are still here
function aim(){const p=h.who(goal.id); if(p===undefined){stop(); return false} if(p){goal.now=p; goal.dist=Math.hypot(p.x-h.me()[0],p.y-h.me()[1])} return true}
// whoever rides the elevator is met in front of its doors, on the floor it is closest to
const spot=p=>ground.shaft(p.x,p.y)?[CX,13.3,HZ.reduce((a,b)=>Math.abs(b-p.z)<Math.abs(a-p.z)?b:a)]:[p.x,p.y,p.z];
function plan(){const p=goal.now; if(!p)return true; goal.to=spot(p); goal.far=p.car?3.4:CLOSE; job=search(ground,h.me(),goal.to,goal.far,avoid); since=0; return true}
const arrived=()=>{const p=goal.now, m=h.me(); return p&&Math.hypot(p.x-m[0],p.y-m[1])<goal.far&&Math.abs(p.z-m[2])<1.2&&ground.sees(m,[p.x,p.y,p.z])};
const moved=()=>Math.hypot(...spot(goal.now).map((v,i)=>v-goal.to[i]));   // how far they went since the last search
const greet=()=>{state='greet'; goal.to=spot(goal.now); job=null; since=0; free=0};
function adopt(r){const m=h.me(); job=null; there=r.there; way=r.way; at=0; if(!way.length)return give();
  // you may have walked on during the search, so go on from the nearest piece of the way
  let d=1e9; for(let i=0;i+1<way.length;i++){const a=way[i],b=way[i+1],u=b[0]-a[0],v=b[1]-a[1],k=Math.max(0,Math.min(1,((m[0]-a[0])*u+(m[1]-a[1])*v)/(u*u+v*v||1))),q=Math.hypot(a[0]+u*k-m[0],a[1]+v*k-m[1])+Math.abs(a[2]+(b[2]-a[2])*k-m[2]); if(q<d-.01){d=q;at=k>0?i+1:i} if(i>12)break}
  state='walk'; best=1e9; stuck=0}
const give=()=>stop(`There is no way to ${goal.name} on foot`);
// once a frame, also while you stand
export function update(dt){if(!state)return; since+=dt; free-=dt; if(!aim())return;
  if(state==='greet'){if(moved()>.8){state='seek'; tries=0; plan()} else if(since>.9)stop(); show(); return}   // whoever walks on is not reached yet
  if(arrived())greet();
  else if(job){const t0=performance.now(); let r; do r=job.next(); while(!r.done&&performance.now()-t0<WORK); if(r.done)adopt(r.value)}
  else if(!goal.to||(since>.8&&moved()>1.2))plan();
  if(state)show()}
// how to walk in this small step: [side, ahead, run], or null when you walk yourself
export function steer(dt){if(!state)return null; const m=h.me();
  if(state==='greet'){const p=goal.now; if(free<=0)face(p.x-m[0],p.y-m[1],dt,Math.atan2(p.z-m[2]-(p.car?.6:.05),Math.max(.5,goal.dist))); return [0,0,false]}
  if(state!=='walk')return [0,0,false];
  let w,dx,dy,d; for(;;){w=way[at]; if(!w){end(); return [0,0,false]} dx=w[0]-m[0]; dy=w[1]-m[1]; d=Math.max(1e-6,Math.hypot(dx,dy)); const a=way[at-1], past=a&&(w[0]-a[0])*dx+(w[1]-a[1])*dy<=0&&d<.6; if((d<.16||past)&&Math.abs(w[2]-m[2])<.7){at++; best=1e9; stuck=0; continue} break}
  if(d<best-.04){best=d; stuck=0} else stuck+=dt;
  if(stuck>1.6){stuck=0; if(++tries>4)give(); else{avoid.push([m[0]+dx/d*.45,m[1]+dy/d*.45,m[2]]); state='seek'; plan()} return [0,0,false]}
  for(const q of h.dyn)if(q.man&&!q.lock&&!q.on&&Math.abs(q.c[2]-m[2])<1){const x=q.c[0]-m[0],y=q.c[1]-m[1],k=(x*dx+y*dy)/d; if(k>-.1&&k<1.4&&k<d+.5&&Math.abs(x*dy-y*dx)/d<.6)h.open(q)}
  const n=way[at+1], bend=n?Math.abs(turn(Math.atan2(n[1]-w[1],n[0]-w[0])-Math.atan2(dy,dx))):0, flat=Math.abs(w[2]-m[2])<.12*d+.1, run=flat&&goal.dist>RUN&&(d>1.3||bend<.5);
  if(free<=0)face(dx,dy,dt,Math.max(-.35,Math.min(.35,Math.atan2(w[2]-m[2],Math.max(2,d))))); const y=h.yaw(), s=Math.sin(y), c=Math.cos(y); return [(dx*c+dy*s)/d,(dy*c-dx*s)/d,run]}
function end(){if(there&&(moved()<.4||tries>3))greet(); else if(there||moved()>1.2)tries+=there?.5:0,state='seek',plan(); else{const n=goal.name; stop(`This is as close as you can get to ${n}`)}}   // they went on while you came
function face(dx,dy,dt,pitch){if(Math.hypot(dx,dy)<.05)return; const k=1-Math.exp(-dt*5), t=turn(Math.atan2(-dx,dy)-h.yaw())*k, most=dt*3.4; h.turn(Math.max(-most,Math.min(most,t)),(pitch-h.pitch())*k*.6)}
// the line at the bottom. names come from strangers, so they are only ever set as text
function show(){const e=$('#to'), s=!state?'':state==='greet'?`You are with ${goal.name}`:`Walking to ${goal.name}`, far=state&&state!=='greet'&&goal.now?Math.round(goal.dist)+' m':'', all=s+far; if(all===shown)return; shown=all; document.body.classList.toggle('guided',!!s); e.hidden=!s; if(!s)return;
  e.children[0].textContent=s; e.children[1].textContent=far; e.children[2].textContent=state==='greet'?'':h.touch?'Tap to stop':'Move to stop'}
