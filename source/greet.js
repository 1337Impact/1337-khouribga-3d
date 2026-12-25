// Shaking hands. Stand less than two metres from somebody, look at each other and press E to offer your hand. The other one answers with E, or refuses with X.
// shake.js holds the rules and the server decides. This file shows the popup, tells people.js where the hands go and brings the two people together.
// crowd.js calls news() and update(), app2.js the rest.
import * as THREE from 'three';
import {ASK,LONG,REST,close,facing} from './shake.js';
const GAP=.98, UP=.62, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), near=(a,to)=>to+Math.round((a-to)/(2*Math.PI))*2*Math.PI, ease=t=>{t=clamp(t,0,1); return t*t*(3-2*t)};   // GAP: how far apart two people stand while they shake. UP: how high the hands meet, as a part of their height
let h=null, box=null, open=[], on=[], shy=new Map(), over=null, asked=false, seen='';   // over: {p,kind} is what the popup shows and what E does
// h: send, say, cam, touch, popup, wall(a,b), id(), me() like in crowd.js, tall() your height, all() the others
export function init(hooks){h=hooks; box=h.popup; const [yes,no]=box.querySelectorAll('button'); yes.onclick=()=>act(); no.onclick=()=>no_()}
const who=id=>{for(const p of h.all())if(p.id===id)return p; return null}, now=()=>performance.now();
const spot=p=>p.now&&!p.drives?p.now:null, self=()=>{const s=h.me(); return {x:s.x,y:s.y,z:s.z,yaw:s.yaw,f:(s.wet?2:0)|(s.sit?16:0)}};
export const aimed=()=>over!==null, kind=()=>over?.kind??null, mine=()=>on.find(o=>o.a===h?.id()||o.b===h?.id())??null, busy=()=>!!h&&!!mine();

// ---------------------------------------------------------------- what the server says
export function news(m){const id=h.id(), o={a:m.a,b:m.b,t:now()}, was=open.length; open=open.filter(q=>q.a!==m.a||q.b!==m.b); const p=who(m.a===id?m.b:m.a);
  if(m.s==='ask')open.push(o); else if(m.s==='yes'){on=on.filter(q=>![q.a,q.b].some(i=>i===m.a||i===m.b)); on.push(o)}
  else if(m.s==='no'&&m.a===id&&p){shy.set(p.id,now()); h.say(`${p.name} does not want to shake hands`)}
  else if(m.s==='off'&&m.b===id&&p&&was>open.length)h.say(`${p.name} took the hand back`)}
export function lost(){open=[]; on=[]; shy.clear()}

// ---------------------------------------------------------------- the popup and the keys
const at=new THREE.Vector3(), eye=new THREE.Vector3();
// free: you stand on your feet and nothing else is open. else_: you point at a button, a door or a screen, and E belongs to that
export function look(free,else_){asked=true; let o=null; const id=h?.id();
  if(id&&free&&!busy()){const me=self(), offer=open.find(q=>q.b===id&&close(me,spot(who(q.a)??{}),.7)), out=open.find(q=>q.a===id);
    if(offer)o={p:who(offer.a),kind:'answer'}; else if(out&&who(out.b))o={p:who(out.b),kind:'wait'};
    else if(!else_){let best=9; for(const p of h.all()){const s=spot(p); if(!s||!facing(me,s)||now()-(shy.get(p.id)??-1e9)<REST||on.some(q=>q.a===p.id||q.b===p.id))continue; const d=Math.hypot(s.x-me.x,s.y-me.y); if(d<best&&!h.wall(eye.copy(h.cam.position),at.set(s.x,s.z+1.3,-s.y))){best=d; o={p,kind:'ask'}}}}}
  over=o; show()}
function show(){if(!box)return; const key=over?over.kind+over.p.id+over.p.name:''; if(key!==seen){seen=key; box.classList.toggle('on',!!over); if(over){const [t,yes,no]=[box.querySelector('b'),...box.querySelectorAll('button')], k=over.kind, n=over.p.name;   // names come from strangers, so they are only ever set as text
      t.textContent=k==='answer'?`${n} wants to shake hands`:k==='wait'?`Waiting for ${n}`:''; t.hidden=k==='ask'; yes.hidden=k==='wait'; no.hidden=k==='ask'; yes.firstChild.textContent=k==='ask'?'Shake hands':'Shake'; no.firstChild.textContent=k==='wait'?'Cancel':'No'}}
  if(!over)return; const s=over.p.now, w=box.offsetWidth/2+12; at.set(s.x,s.z+over.p.body.height+.3,-s.y).project(h.cam); const back=at.z>1;   // somebody behind you: the popup waits at the top
  box.style.transform=`translate(${(back?innerWidth/2:clamp((at.x+1)/2*innerWidth,w,Math.max(w,innerWidth-w))).toFixed(1)}px,${(back?90:clamp((1-at.y)/2*innerHeight,90,innerHeight-90)).toFixed(1)}px) translate(-50%,-100%)`}
// E. true means nothing else hears the key
export function act(){if(busy())return true; if(!over)return false; if(over.kind!=='wait')h.send({t:'shake',to:over.p.id}); return true}
// X refuses an offer or takes your own hand back
const no_=()=>{if(!over||over.kind==='ask')return false; h.send({t:'shake',to:over.p.id,no:true}); return true};
export {no_ as no};
// you open the menu while your hand is out
export function leave(){const o=open.find(o=>o.a===h?.id()); if(o)h.send({t:'shake',to:o.b,no:true})}

// ---------------------------------------------------------------- both step together and look at each other
// what app2.js walks and looks while your handshake runs, or null. x and y are like the keys
export function pull(yaw,pitch,dt){const o=h&&mine(); if(!o)return null; const p=who(o.a===h.id()?o.b:o.a), s=p&&spot(p); if(!s)return null; const me=h.me(), dx=s.x-me.x, dy=s.y-me.y, d=Math.hypot(dx,dy)||1, t=now()-o.t, e=d-GAP; let m=t<LONG-700&&Math.abs(e)>.03?clamp(e*1.3,-.3,.5):0;
  const c=Math.cos(yaw), q=Math.sin(yaw), X=dx/d*m, Y=dy/d*m, out={x:X*c+Y*q,y:Y*c-X*q,yaw,pitch}; if(t<1500){const k=1-Math.exp(-dt*7), to=near(Math.atan2(-dx,dy),yaw); out.yaw=yaw+(to-yaw)*k; out.pitch=pitch+(-.3-pitch)*k} return out}

// ---------------------------------------------------------------- every frame, before crowd.js draws the people
export function update(body){if(!h)return; const T=now(), id=h.id(); if(!asked){over=null; show()} asked=false;
  for(const o of open)if(T-o.t>=ASK&&o.a===id&&who(o.b))h.say(`${who(o.b).name} did not answer`);
  const here=i=>i===id||!!who(i); open=open.filter(o=>T-o.t<ASK&&here(o.a)&&here(o.b)); on=on.filter(o=>T-o.t<LONG&&here(o.a)&&here(o.b));
  const B=i=>i===id?body:who(i)?.body, S=i=>i===id?h.me():spot(who(i)), tall=b=>b?.height??1.75;
  for(const p of h.all())p.body.hand=null; if(body)body.hand=null;
  for(const o of open){const b=B(o.a); if(b&&S(o.a))b.hand={out:true}}
  // the hands meet in the middle, go up and down three times and let go
  for(const o of on){const a=S(o.a), b=S(o.b), t=(T-o.t)/1000; if(!a||!b||t>LONG/1000-.45||Math.hypot(a.x-b.x,a.y-b.y)>2.9)continue; const A=B(o.a), C=B(o.b), way=Math.atan2(-(b.x-a.x),b.y-a.y), bob=Math.sin((t-1)*Math.PI*2*2.1)*.04*ease((t-1)/.25)*ease((2.45-t)/.25);
    const at={x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:(a.z+b.z)/2+UP*(tall(A)+tall(C))/2+bob}; if(A)A.hand={...at,face:way}; if(C)C.hand={...at,face:way+Math.PI}}}
export const debug={get open(){return open},get on(){return on},get over(){return over}};
