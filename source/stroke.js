// Petting a cat. Stand close to one, look at it and press E, click it or tap it. You walk up to it, go down on one knee and stroke it from the head to the tail. E, a step or a jump gets you up again.
// Your camera leaves your eyes for that and circles around the two of you, so you see yourself. The mouse turns it.
// pet.js holds the rules and the server passes them on. This file finds the cat, tells people.js where the knee and the hand go, and tells cats.js who is being petted. Alone, without a server, it works too.
import * as THREE from 'three';
import {REACH,WALK,DOWN,UP,LONG,knee,stroke} from './pet.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), ease=t=>{t=clamp(t,0,1); return t*t*(3-2*t)}, near=(a,to)=>to+Math.round((a-to)/(2*Math.PI))*2*Math.PI, turnTo=a=>Math.atan2(Math.sin(a),Math.cos(a));
const BACK=.62, FAR=1.5, LOW=1.16, GLIDE=1.15;   // the part of a stroke in which the hand lies on the cat. how far away the camera stands, how high above the floor at least, or app2.js would draw the furniture of the floor below, and how many seconds it needs to get there
// from the middle of the cat to the middle of the person
export const gap=(tall=1.75)=>.60*tall/1.75+.02;
let h=null, on=[], over=null, mine=null, armed=false, asked=-9, c=0, glide=null, radius=FAR, tried=-9, spot=null, body=null, breath=new Map();   // on: id, i, at in seconds, late, off, yaw, side, walk, out: when it was over, or null. place: where the cat stands. knee: where the person kneels. face: where the person looks
// h: send, live, id, all, me, cam, cats() what cats.js opened, dance() while nobody may pet, fits(x,y,z), blocked(a,b), purr(x,y,z), still for people who want no motion, touch
export function init(hooks){h=hooks}
const cats=()=>h?.cats(), now=()=>cats()?.now??0, active=()=>!!mine&&mine.out===null;
export const busy=()=>!!mine, aimed=()=>over!==null, debug={get on(){return on},get mine(){return mine},get over(){return over},get view(){return c}};

// ---------------------------------------------------------------- what the server says, or this page itself when it is alone
export function news(m){if(m.s==='off'){for(const p of on)if(p.id===m.id&&p.out===null)over_(p); return} for(const p of on)if((p.id===m.id||p.i===m.i)&&p.out===null)over_(p); on=on.filter(p=>p.id!==m.id);
  const p={id:m.id,i:m.i,at:m.at/1000,late:m.late,off:m.off,yaw:m.yaw,side:m.side,walk:m.walk,out:null,place:null}; on.push(p); if(m.id===(h.live()?h.id():0)){mine=p; armed=false; window.watch?.('cat_petted',{cat:cats()?.cats[m.i]?.c.name??null})}}
const over_=p=>{p.out=Math.max(p.at,now()); if(p===mine)back()};
export function sync(list){on=[]; mine=null; for(const m of list??[])news(m)}
// the line to the server broke. what you do alone goes on
export const lost=()=>{on=on.filter(p=>!p.id); if(mine?.id)mine=null};
// where the two of them are. the cats may load later than the news
function set(p){const C=cats(); if(p.place||!C?.cats[p.i])return !!p.place; const a=C.stop(p.i,p.late,p.at), x=a[0]+p.off[0], y=a[1]+p.off[1]; p.place=[x,y,C.floor(x,y,a[2])??a[2]]; p.face=Math.atan2(Math.cos(p.side),-Math.sin(p.side)); return true}
const kneels=(p,tall)=>[p.place[0]+Math.cos(p.side)*gap(tall),p.place[1]+Math.sin(p.side)*gap(tall)];

// ---------------------------------------------------------------- the cat you look at
const dir=new THREE.Vector3(), A=new THREE.Vector3(), B=new THREE.Vector3(), ray=new THREE.Raycaster(), ball=new THREE.Sphere(new THREE.Vector3(),.3);
// free: you stand on your feet and nothing else is open. else_: you point at something that E belongs to
export function look(free,else_){const C=cats(); let b=null, v=9; if(C&&free&&!else_&&!mine&&!h.dance()){const me=h.me(), e=h.cam.position; h.cam.getWorldDirection(dir); const l=Math.hypot(dir.x,dir.z)||1, down=Math.asin(dir.y);
    C.cats.forEach((k,i)=>{const g=k.g.position; if(!k.g.visible||Math.abs(g.y-me.z)>.6||on.some(p=>p.i===i&&p.out===null))return; const x=g.x-e.x, z=g.z-e.z, d=Math.hypot(x,z); if(d<6)h.wake(); if(d>REACH||d<.05)return; const turn=(x*dir.x+z*dir.z)/d/l, dip=Math.abs(Math.atan2(g.y+.2-e.y,d)-down); if(turn<.8||dip>.75)return; const w=Math.acos(clamp(turn,-1,1))+dip*.4+d*.1; if(w<v&&!h.blocked(e,A.set(g.x,g.y+.25,g.z))){v=w; b=i}})}
  if(b!==null&&(performance.now()-tried>200||spot?.i!==b)){tried=performance.now(); spot={i:b,side:room(b)}} over=b!==null&&spot.side!==null?{i:b,side:spot.side,kind:C.cats[b].c.kind==='kitten'?'kitten':'cat'}:null}
// from which side there is room to kneel. the way you come from is the best one
function room(i){const C=cats(), k=C.cats[i], a=C.stop(i,k.late,C.now+.1), x=a[0]+k.off[0], y=a[1]+k.off[1], me=h.me(), from=Math.atan2(me.y-y,me.x-x), d=gap(body?.height); for(const t of [0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9]){const s=from+t, X=x+Math.cos(s)*d, Y=y+Math.sin(s)*d, z=C.floor(X,Y,me.z); if(z!==null&&Math.abs(z-me.z)<.12&&h.fits(X,Y,z))return s} return null}
export const hint=()=>active()?'petup':over&&!mine?'pet'+over.kind:'';
// E. true means nothing else hears the key
export function act(){if(mine)return end(); if(!over)return false; const t=performance.now(); if(t-asked<900)return true; asked=t; const C=cats(), {i,side}=over, k=C.cats[i], a=C.stop(i,k.late,C.now), me=h.me(), d=gap(body?.height), x=a[0]+k.off[0]+Math.cos(side)*d, y=a[1]+k.off[1]+Math.sin(side)*d;
  // the cat turns its side to you, its face a little towards you, and takes the shorter way there
  const yaw=[1,-1].map(s=>Math.atan2(-Math.sin(side)*s*.95+Math.cos(side)*.3,-(Math.cos(side)*s*.95+Math.sin(side)*.3))).sort((p,q)=>Math.abs(turnTo(p-k.yaw))-Math.abs(turnTo(q-k.yaw)))[0], o={t:'pet',i,late:k.late,off:[k.off[0],k.off[1]],yaw,side:turnTo(side),walk:clamp(Math.hypot(x-me.x,y-me.y)/1.5,.1,WALK)};
  h.wake(); if(h.live())h.send(o); else news({...o,s:'on',id:0,at:C.now*1000}); over=null; return true}
export function end(){if(active()){if(h.live()&&mine.id)h.send({t:'pet',no:true}); over_(mine)} return true}
// a click on the picture. the middle is where a locked mouse and a game controller aim
export function click(nx,ny){if(!over||mine)return false; if(nx||ny){ray.setFromCamera(new THREE.Vector2(nx,ny),h.cam); ball.center.copy(cats().cats[over.i].g.position); ball.center.y+=.2; if(!ray.ray.intersectsSphere(ball))return false} return act()}

// ---------------------------------------------------------------- you walk up to the cat, and the camera leaves you
const pivot=()=>{const k=kneels(mine,body?.height); return A.set((mine.place[0]*.55+k[0]*.45),mine.place[2]+.5,-(mine.place[1]*.55+k[1]*.45))}, away=()=>innerWidth<innerHeight?FAR*1.15:FAR;
// how far the camera can go back in that direction
function open_(p,yaw,pitch){const c=Math.cos(pitch), x=Math.sin(yaw)*c, y=-Math.sin(pitch), z=Math.cos(yaw)*c; for(const k of [1,.85,.7,.55,.42]){const r=away()*k; B.set(p.x+x*(r+.2),Math.max(p.y+y*(r+.2),mine.place[2]+LOW),p.z+z*(r+.2)); if(!h.blocked(p,B))return r} return away()*.32}
// from the right side, where the hand is, and a little from the front. somewhere else when a wall is in the way
function sides(yaw){const p=pivot(); let b=null, m=0; for(const s of [1.95,1.3,-1.95,-1.3,2.6,-2.6,.6,-.6]){const r=open_(p,mine.face+s,-.42)*(Math.abs(s)>2.5||Math.abs(s)<1?.9:1); if(r>m+.05){m=r; b=s}} return near(yaw,mine.face+b)}
const slide=(yaw,pitch,to,down)=>{glide={t:0,yaw:to-yaw,pitch:down-pitch}}, back=()=>{glide=null; mine.leave=true};
// what app2.js walks and looks while you pet a cat, or null. push: you want to walk
export function pull(yaw,pitch,dt,push){if(!mine)return null; const p=mine, u=now()-p.at; if(!set(p))return {x:0,y:0,yaw,pitch}; if(!push)armed=true; else if(armed&&active())end();
  const me=h.me(), out={x:0,y:0,yaw,pitch}; if(p.out===null&&u<p.walk+DOWN+.5){const k=kneels(p,body?.height), dx=k[0]-me.x, dy=k[1]-me.y, d=Math.hypot(dx,dy), m=d>.015?clamp(d*2.2,.03,.62)/d:0, c=Math.cos(yaw), s=Math.sin(yaw), X=dx*m, Y=dy*m; out.x=X*c+Y*s; out.y=Y*c-X*s}
  const third=!!body?.b; if(p.leave&&p.out!==null){p.leave=false; if(p.third)slide(yaw,pitch,near(yaw,p.face),-.55)} else if(p.out===null&&!p.third&&third){p.third=true; radius=away(); slide(yaw,pitch,sides(yaw),-.42)} else if(p.out===null&&!p.third&&u<.5){const k=1-Math.exp(-dt*7); out.yaw+=(near(yaw,p.face)-yaw)*k; out.pitch+=(-.6-pitch)*k}
  if(glide){const a=ease(glide.t); glide.t=h.still?1:Math.min(1,glide.t+dt/(p.out===null?GLIDE:UP)); const b=ease(glide.t)-a; out.yaw+=glide.yaw*b; out.pitch+=glide.pitch*b; if(glide.t===1)glide=null} else if(p.third&&p.out===null)out.pitch=clamp(out.pitch,-1.15,-.38);
  return out}
// app2.js puts the camera into your eyes, and this takes it out again
export function view(e,yaw,pitch,dt){const to=mine?.third&&mine.out===null?1:0; if(h?.still)c=to; else c=clamp(c+(to?dt/GLIDE:-dt/UP),0,1); if(!c||!mine?.place)return; const p=pivot().clone(), r=open_(p,yaw,pitch), k=ease(c); radius+=(r-radius)*(1-Math.exp(-dt*(r<radius?14:3))); const q=Math.cos(pitch)*radius; B.set(p.x+Math.sin(yaw)*q,Math.max(p.y-Math.sin(pitch)*radius,mine.place[2]+LOW),p.z+Math.cos(yaw)*q); e.lerp(B,k)}
// where the others see you look, or null
export const facing=()=>mine?.place?mine.face:null;

// ---------------------------------------------------------------- every frame, before crowd.js draws the people
const top=new THREE.Vector3();
export function update(own){body=own; if(!h)return; const C=cats(), T=now(), id=h.live()?h.id():0; for(const p of h.all())p.body.pet=null; if(body)body.pet=null; if(!C)return;
  for(const p of on){const u=T-p.at; if(p.out===null&&u>=LONG)over_(p); const who=p.id===id?null:[...h.all()].find(q=>q.id===p.id); if(p.id!==id&&!who&&p.out===null)over_(p); if(!set(p))continue;
    const f=stroke(p,u), out=p.out===null?null:T-p.out, lies=f<BACK, s=lies?ease(f/BACK)*.6+f/BACK*.4:1-ease((f-BACK)/(1-BACK)), lift=lies?0:Math.sin((f-BACK)/(1-BACK)*Math.PI)*.085; p.phase=f;
    const b=who?who.now&&!who.drives?who.body:null:body, hand=out===null&&u>p.walk+DOWN*.55&&C.touch(p.i,s,top); if(b)b.pet={k:knee(p,u,out),face:p.face,x:top.x,y:-top.z,z:top.y+lift,hand,lift:lift/.085,beat:f};
    if(out===null&&u>p.walk+DOWN&&(breath.get(p.i)??-9)<T-2.55){breath.set(p.i,T); h.purr(p.place[0],p.place[1],p.place[2]+.2)}}
  if(mine&&(mine.out!==null&&T-mine.out>UP+.05||mine.out===null&&!on.includes(mine))&&!glide)mine=null; on=on.filter(p=>p.out===null||T-p.out<UP+.3)}
// for cats.js
export const held=()=>on;
