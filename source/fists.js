// Your fists and your feet. F punches and R kicks, whenever you stand on your feet, also into the air. Whoever stands close in front of you gets hit. Too much of it and they fall over, lie there for a moment and get up again.
// fight.js holds the rules and the server decides who is hit. This file finds who stands in front of you, a visitor or the member of staff of the bocal in npc.js, moves you when somebody hits you, puts your eyes on the ground when you fall, and tells people.js what every body does.
// He lives on this page alone, so a hit on him never goes to the server. The others see you hit the air.
// Nothing on the screen may invite anybody to do this. A phone has two buttons beside the one for jumping, and a computer hears of the keys once, see menu.js.
import * as THREE from 'three';
import {WAIT,HIT,LAST,FELL,LIE,RISE,DOWN,reaches} from './fight.js';
import * as npc from './npc.js';
import * as sound from './sound.js';
const LOW=.52, SPEED=[3.6,5.6], DRAG=6, DIZZY=.7, TIRED=.5, ROOM=2.3, WIDE=.45, TALL=1.75, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t)};   // LOW: how high your eyes are when you lie. lower than this app2.js would take you for somebody on the floor below. SPEED: metres a second after a punch and after a kick. TIRED: how much of it is left for somebody who falls
let h=null, can=false, asked=false, shown=null, next=0, told=false; const left=[false,false], blows=new Map(), hits=new Map(), falls=new Map(), due=[], speed=[0,0];
const now=()=>performance.now()/1000, who=id=>{for(const p of h.all())if(p.id===id)return p; return null}, self=()=>{const s=h.me(); return {x:s.x,y:s.y,z:s.z,yaw:s.yaw,f:(s.wet?2:0)|(s.sit?16:0)}}, spot=p=>p?.now&&!p.drives?p.now:null, place=id=>id===h.id()?self():spot(who(id));
// h: send, say, live, id(), me() and all() like in crowd.js, cam, wake, wall(a,b), box with the buttons of a phone, still for people who want no motion
export function init(hooks){h=hooks}
const mine=()=>falls.get(h?.id());
export const down=()=>!!mine();

// ---------------------------------------------------------------- who stands in front of you
const at=new THREE.Vector3(), eye=new THREE.Vector3();
// free: you stand on your feet and nothing else is open. app2.js says it in every frame, and otherwise the buttons go away
export function look(free){asked=true; can=free&&!down(); show()}
function show(){if(can!==shown){shown=can; h.box.classList.toggle('on',can)}}
// the nearest one your fist can reach, or null
export function target(){const me=self(); let best=9, one=null; const see=(p,s)=>{if(!s||!reaches(me,s))return; const d=Math.hypot(s.x-me.x,s.y-me.y); if(d<best&&!h.wall(eye.copy(h.cam.position),at.set(s.x,s.z+1.2,-s.y))){best=d; one=p}};
  if(h.live())for(const p of h.all())if(!p.body.fall&&!p.body.pet&&!p.body.hand&&!p.body.play)see(p,spot(p)); see(npc,npc.spot()); return one}
// F and R. right and left take turns, the fists for themselves and the feet for themselves. false when you cannot do that right now
export function act(kick){const T=now(), k=kick?1:0; if(!can)return false; if(T<next)return true; next=T+WAIT[k]/1000; h.wake(); const side=left[k]; left[k]=!side; swing(h.id(),k,side,T); const p=target(); if(p===npc)due.push({npc:true,k,t:T+HIT[k]}); if(h.live())h.send({t:'punch',to:p?.id??0,kick:!!kick,left:side});
  if(p?.id&&!told){told=true; window.watch?.('somebody_punched',{kick:!!kick})} return true}
function swing(id,k,left,t){blows.set(id,{k,left,t}); const s=place(id); if(s)sound.punch(s.x,s.y,s.z+1.2,'swing')}

// ---------------------------------------------------------------- what the server says
// your own blow already began when you pressed the key, so only its landing comes from here
export function news(m){const k=m.kick?1:0, T=now(), own=m.a===h.id(), b=own&&blows.get(m.a), t=b&&T-b.t<LAST[k]?b.t:T; if(!own)swing(m.a,k,!!m.left,T); if(m.b)due.push({...m,k,t:Math.max(T,t+HIT[k])})}
// the line is gone. your own blow goes on, and everything the server said is forgotten
export function lost(){for(const i of blows.keys())if(i!==h.id())blows.delete(i); hits.clear(); falls.clear(); due.length=0; speed.fill(0)}
function land(m,T){if(m.npc)return npc.hit(m.k,self()); const s=place(m.b), me=m.b===h.id(); if(!s)return; sound.punch(s.x,s.y,s.z+1.2,m.fall?'fall':'hit'); hits.set(m.b,{x:m.x,y:m.y,kick:!!m.kick,t:T}); if(me){const v=SPEED[m.k]*(m.fall?TIRED:1); speed[0]=m.x*v; speed[1]=m.y*v}
  if(m.fall){falls.set(m.b,{t:T,...bed(s,m)}); if(me)h.say(`${who(m.a)?.name??'Somebody'} knocked you down`)}}
// somebody hit from the front lands on the back, somebody hit from behind on the hands. they fall where there is room, and where there is none the body comes back from the wall
// the blow still moves them while they fall, so the place to look at is where that ends
function bed({x:X0,y:Y0,z,yaw},{x,y,k}){let g=SPEED[k]*TIRED/DRAG; while(g>0&&h.wall(eye.set(X0,z+1,-Y0),at.set(X0+x*(g+.3),z+1,-Y0-y*(g+.3))))g-=.1; g=Math.max(g,0); const s={x:X0+x*g,y:Y0+y*g,z,yaw}; let a=0, long=-1;
  // the arms lie WIDE apart, so three lines have to be free: to the head and to both hands
  const free=(X,Y,l)=>[0,WIDE,-WIDE].every(w=>[.35,1].every(q=>!h.wall(eye.set(s.x,z+q,-s.y),at.set(s.x+X*l-Y*w,z+q,-s.y-Y*l-X*w))));
  for(const t of [0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6,2,-2]){const c=Math.cos(t), q=Math.sin(t), X=x*c-y*q, Y=x*q+y*c; let l=ROOM; while(l>.3&&!free(X,Y,l))l-=.2; if(l>long+.01){long=l; a=t} if(l===ROOM)break}
  const c=Math.cos(a), q=Math.sin(a), X=x*c-y*q, Y=x*q+y*c, back=-Math.sin(yaw)*x+Math.cos(yaw)*y<.2; return {back,face:back?Math.atan2(X,-Y):Math.atan2(-X,Y),shift:clamp(TALL+.3-long,0,1.6)}}

// ---------------------------------------------------------------- every frame, before crowd.js draws the people
export function update(dt,body){if(!h)return; const T=now(), id=h.id(); if(!asked){can=false; show()} asked=false;
  for(let i=due.length;i--;)if(T>=due[i].t){const m=due[i]; due.splice(i,1); land(m,T)}
  const set=(b,i)=>{const w=blows.get(i), q=hits.get(i), f=falls.get(i); if(w&&T-w.t>LAST[w.k])blows.delete(i); if(q&&T-q.t>DIZZY)hits.delete(i); if(f&&T-f.t>DOWN)falls.delete(i); if(!b)return;
    b.blow=blows.has(i)?{kick:w.k===1,left:w.left,t:T-w.t}:null; b.jolt=hits.has(i)?{...q,k:smooth(0,.07,T-q.t)*(1-smooth(.12,DIZZY,T-q.t))}:null; b.fall=falls.has(i)?{...f,t:T-f.t}:null};
  set(body,id); for(const p of h.all())set(p.drives?null:p.body,p.id); for(const M of [blows,hits,falls])for(const i of M.keys())if(i!==id&&!who(i))M.delete(i);
  const k=Math.exp(-dt*DRAG); speed[0]*=k; speed[1]*=k; if(Math.hypot(...speed)<.05)speed.fill(0)}
// how fast the last hit still moves you, for the steps in app2.js
export const drift=()=>speed;

// ---------------------------------------------------------------- your eyes while you fall, lie and get up
const depth=t=>t<FELL?(t/FELL)**2:t<FELL+LIE?1:1-smooth(FELL+LIE+RISE*.1,DOWN,t);
export const low=()=>{const f=mine(); return f?depth(now()-f.t):0};   // from 0, standing, to 1
// app2.js puts the camera into your eyes, and this lets it drop. foot: how high the floor is. people who want no motion only sink
export function view(cam,foot){const f=mine(), q=hits.get(h?.id()), T=now(); if(q&&!h.still){const k=smooth(0,.06,T-q.t)*(1-smooth(.08,.5,T-q.t))*.09, s=Math.sin(cam.rotation.y), c=Math.cos(cam.rotation.y); cam.rotation.x=clamp(cam.rotation.x+(-s*q.x+c*q.y)*k,-1.5,1.5); cam.rotation.z-=(c*q.x+s*q.y)*k}
  if(!f)return; const t=T-f.t, d=depth(t); cam.position.y+=(foot+LOW-cam.position.y)*d; if(h.still)return; if(t>FELL)cam.position.y+=Math.abs(Math.sin((t-FELL)*13))*.09*Math.exp(-(t-FELL)*8); cam.rotation.x=clamp(cam.rotation.x+(f.back?.62:-.38)*d,-1.5,1.5); cam.rotation.z+=.3*d}
export const debug={blows,hits,falls,speed,get can(){return can},due};
