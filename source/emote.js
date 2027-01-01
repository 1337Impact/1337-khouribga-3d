// Emotes and social interactions. Individual emotes are transient compact events; paired actions (high-five, fist bump, hug,
// synchronized celebration) need the other visitor's yes through the same prompt as the handshake. The server validates and
// decides; this file shows prompts, aligns the two people with a small walk, sets body.emote and body.hand for people.js,
// and opens the radial wheel.
import * as wheel from './emote_wheel.js';
import {EMOTES,SOCIAL,isEmote,isSocial,ASK,gapFor,facingFor,stands} from './emote_core.js';
import * as THREE from 'three';
const VERB={highfive:'high-five',fistbump:'fist bump',hug:'hug',cheer:'celebrate together'}, ASK_TEXT={highfive:'high-five',fistbump:'fist bump',hug:'hug',cheer:'celebration'};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t)}, near=(a,to)=>to+Math.round((a-to)/(Math.PI*2))*Math.PI*2;
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), eye=V(), at=V();
let h=null, ownBody=null, box=null, kids=[], boxShown=false, boxKey='', canPrompt=false, blocked=false, lastWheel=0, quietClose=false, lastStart=0;
const own={k:null,t:0,dur:0,loop:false,start:0,ox:0,oy:0}, ownState={k:null,t:0,dur:0,paired:false};
const remote=new Map(); let open=[], on=[]; let over=null;
const selfId=()=>h?.id?.()??0, nowMs=()=>h?.time?.()??performance.now();
const who=id=>{if(!h)return null; for(const p of h.all())if(p.id===id)return p; return null};
const hlen=p=>p?.body?.height??1.75;
function elapsed(atServer,now){let d=(now-atServer)%2**32; if(d<0)d+=2**32; if(d>2**31)d-=2**32; return d<0?0:d}
function selfState(){const s=h.me(), f=(s.wet?2:0)|(s.sit?16:0)|(s.cab?4:0)|(s.desk?32:0); return {x:s.x,y:s.y,z:s.z,yaw:s.yaw,f,drive:!!s.cab,body:ownBody,height:hlen(ownBody)}}
function stateOf(id){if(id===selfId())return selfState(); const p=who(id), q=p?.now; if(!q)return null; return {x:q.x,y:q.y,z:q.z,yaw:q.yaw,f:q.f,drive:!!p.drives,body:p.body,height:hlen(p.body),p}}
function wallBetween(A,B){return h.wall(eye.copy(h.cam.position),at.set(B.x,B.z+1.2,-B.y))}

// ---------------------------------------------------------------- individual emotes
function startOwn(k){const now=nowMs(); if(now-lastStart<700)return false; lastStart=now; own.k=k; own.dur=EMOTES[k].dur/1000; own.loop=!!EMOTES[k].loop; own.start=now; const s=h.me(); own.ox=s.x; own.oy=s.y; if(h.live())h.send({t:'emote',k}); window.watch?.('emote_used',{k}); return true}
function cancelOwn(send){if(!own.k)return; const k=own.k; own.k=null; if(ownBody)ownBody.emote=null; if(send&&h.live())h.send({t:'emote',k:'stop'})}
export function news(m){if(!h||!m)return; if(m.k==='stop'){if(m.a!==selfId())remote.delete(m.a); return} if(!isEmote(m.k))return; const id=selfId();
  if(m.a===id)return; // our own emote already started locally; the server echo is only for the room
  const atS=nowMs()-elapsed(m.at,nowMs()); let e=remote.get(m.a); if(!e){e={k:m.k,at:atS,t:0,dur:EMOTES[m.k].dur/1000,loop:!!EMOTES[m.k].loop,paired:false,face:undefined}; remote.set(m.a,e)} else {e.k=m.k; e.at=atS; e.dur=EMOTES[m.k].dur/1000; e.loop=!!EMOTES[m.k].loop}
}

// ---------------------------------------------------------------- paired social interactions
const socialState=(o,role)=>({k:o.k,t:0,dur:o.dur/1000,paired:true,role,contact:o.contact/1000,gap:1,face:0});
export function socialNews(m){
  if(!h||!m)return; const id=selfId(), now=nowMs();
  if(m.s==='ask'){
    if(!isSocial(m.k)||!Number.isInteger(m.a)||!Number.isInteger(m.b))return; if(m.a!==id&&m.b!==id)return;
    for(let i=open.length-1;i>=0;i--)if(open[i].a===m.a&&open[i].b===m.b&&open[i].k===m.k)open.splice(i,1);
    open.push({a:m.a,b:m.b,k:m.k,at:now});
    if(m.b===id)window.watch?.('social_asked',{k:m.k});
    return;
  }
  if(m.s==='yes'){
    if(!isSocial(m.k))return; const start=now-elapsed(m.at,now);
    for(let i=open.length-1;i>=0;i--)if([m.a,m.b].includes(open[i].a)||[m.a,m.b].includes(open[i].b))open.splice(i,1);
    for(let i=on.length-1;i>=0;i--)if([m.a,m.b].includes(on[i].a)||[m.a,m.b].includes(on[i].b))on.splice(i,1);
    const o={a:m.a,b:m.b,k:m.k,at:start,dur:SOCIAL[m.k].dur,contact:SOCIAL[m.k].contact,sa:null,sb:null,ha:{kind:m.k,out:false},hb:{kind:m.k,out:false}};
    o.sa=socialState(o,0); o.sb=socialState(o,1); on.push(o);
    if(m.a===id||m.b===id){if(wheel.state.open)wheel.close(false); if(own.k)cancelOwn(true); window.watch?.('social_done',{k:m.k,asked:m.a===id})}
    return;
  }
  if(m.s==='no'){
    for(let i=open.length-1;i>=0;i--)if(open[i].a===m.a&&open[i].b===m.b)open.splice(i,1);
    if(m.a===id){const p=who(m.b); if(p)h.say(`${p.name} does not want to ${VERB[m.k]??'do that'}`)}
    return;
  }
  if(m.s==='off'){
    for(let i=open.length-1;i>=0;i--)if(open[i].a===m.a&&open[i].b===m.b)open.splice(i,1);
    for(let i=on.length-1;i>=0;i--)if(on[i].a===m.a&&on[i].b===m.b)on.splice(i,1);
  }
}
function cancelSession(o){const id=selfId(); for(let i=on.length-1;i>=0;i--)if(on[i]===o)on.splice(i,1); if((o.a===id||o.b===id)&&h.live())h.send({t:'social',to:o.a===id?o.b:o.a,s:'off'})}
function updateSession(o,now,id){
  const A=stateOf(o.a), B=stateOf(o.b), self=o.a===id||o.b===id;
  const elapsedS=Math.max(0,(now-o.at)/1000);
  if(elapsedS>=o.dur/1000){for(let i=on.length-1;i>=0;i--)if(on[i]===o)on.splice(i,1); return false}
  if(!A||!B||!A.body||!B.body){if(self)cancelSession(o); else for(let i=on.length-1;i>=0;i--)if(on[i]===o)on.splice(i,1); return false}
  const R=SOCIAL[o.k], dx=B.x-A.x, dy=B.y-A.y, d=Math.hypot(dx,dy)||.001;
  const bad=!stands(A)||!stands(B)||A.drive||B.drive||Math.abs(A.z-B.z)>.6||d<.18||d>R.reach+1.1||(self&&wallBetween(A,B));
  if(bad){if(self)cancelSession(o); else for(let i=on.length-1;i>=0;i--)if(on[i]===o)on.splice(i,1); return false}
  const way=Math.atan2(-dx,dy), gap=d;
  o.sa.k=o.k; o.sa.t=elapsedS; o.sa.dur=o.dur/1000; o.sa.role=0; o.sa.contact=o.contact/1000; o.sa.gap=gap; o.sa.face=way;
  o.sb.k=o.k; o.sb.t=elapsedS; o.sb.dur=o.dur/1000; o.sb.role=1; o.sb.contact=o.contact/1000; o.sb.gap=gap; o.sb.face=way+Math.PI;
  A.body.emote=o.sa; B.body.emote=o.sb;
  if(o.k==='highfive'||o.k==='fistbump'){
    const ct=o.contact/1000, raise=smooth(ct-.32,ct,elapsedS)*(1-smooth(ct+.26,ct+.62,elapsedS));
    const pull=(1-raise)*.17, lift=(1-raise)*.10, off=o.k==='fistbump'?.042:.006, mx=(A.x+B.x)/2, my=(A.y+B.y)/2, ux=dx/d, uy=dy/d;
    const cy=(A.z+B.z)/2+R.height*((A.height+B.height)/2)-lift;
    o.ha.x=mx-ux*(pull+off); o.ha.y=my-uy*(pull+off); o.ha.z=cy; o.ha.face=way; o.ha.long=B.body.b?.h?.hands[0]?.long; o.ha.kind=o.k; o.ha.out=false;
    o.hb.x=mx+ux*(pull+off); o.hb.y=my+uy*(pull+off); o.hb.z=cy; o.hb.face=way+Math.PI; o.hb.long=A.body.b?.h?.hands[0]?.long; o.hb.kind=o.k; o.hb.out=false;
    A.body.hand=o.ha; B.body.hand=o.hb;
  }
  return true;
}
function removeOpen(o){for(let i=open.length-1;i>=0;i--)if(open[i]===o)open.splice(i,1)}
function partnerOffer(){const id=selfId(); for(let i=open.length-1;i>=0;i--)if(open[i].b===id)return open[i]; return null}
function ownOffer(){const id=selfId(); for(let i=0;i<open.length;i++)if(open[i].a===id)return open[i]; return null}
function activeMine(){const id=selfId(); for(let i=0;i<on.length;i++)if(on[i].a===id||on[i].b===id)return on[i]; return null}
export function aimed(){return !!over}
export function busy(){return !!activeMine()}
export const openNow=()=>wheel.state.open;

// ---------------------------------------------------------------- the shared prompt box (#shake), also used by the handshake
function refreshPrompt(){
  const id=selfId(), now=nowMs();
  for(let i=open.length-1;i>=0;i--)if(now-open[i].at>ASK){const o=open[i]; open.splice(i,1); if(o.a===id){const p=who(o.b); if(p)h.say(`${p.name} did not answer`)}}
  const inc=partnerOffer(), out=ownOffer();
  let o=null;
  if(blocked||!canPrompt||wheel.state.open){over=null; hideBox(); return}
  if(inc){const p=who(inc.a); if(p)o={kind:'answer',p,k:inc.k,ref:inc}} else if(out){const p=who(out.b); if(p)o={kind:'wait',p,k:out.k,ref:out}}
  over=o; showBox();
}
function showBox(){
  if(!box||!kids.length)return; const key=over?over.kind+over.p.id+over.p.name+over.k:'';
  if(!over){if(boxShown)hideBox(); return}
  boxShown=true; if(key===boxKey&&box.dataset.holder==='emote')return; boxKey=key;
  const [E,text,X,no]=kids, {kind:k,p:{name:n},k:act}=over, tap=h.touch;
  text.textContent=k==='wait'?`Waiting for ${n}`:`Accept ${n}'s ${ASK_TEXT[act]}`;
  E.hidden=k==='wait'; X.hidden=k!=='answer'||tap; no.hidden=k!=='answer'||tap; no.textContent='Refuse'; no.dataset.no='1';
  box.dataset.holder='emote'; box.classList.add('on'); box.classList.toggle('plain',k==='wait'); document.body.classList.toggle('social-prompt',k==='answer');
}
function hideBox(){if(box&&boxShown){if(box.dataset.holder==='emote'){box.classList.remove('on'); box.dataset.holder=''; document.body.classList.remove('social-prompt')} boxShown=false; boxKey=''}}
export const prompting=()=>!!over&&boxShown;
export function boxClick(e){if(!over||!boxShown)return; if(e?.target?.closest?.('[data-no]'))no(); else act()}
export function act(){if(!over||blocked||!canPrompt)return false; if(over.kind==='answer'){const o=over.ref; removeOpen(o); over=null; hideBox(); if(h.live())h.send({t:'social',to:o.a,k:o.k,yes:true}); return true} if(over.kind==='wait')return true; return false}
export function no(){if(blocked)return false;
  if(over?.kind==='answer'){const o=over.ref; removeOpen(o); over=null; hideBox(); if(h.live())h.send({t:'social',to:o.a,k:o.k,no:true}); return true}
  if(over?.kind==='wait'){const o=over.ref; removeOpen(o); over=null; hideBox(); if(h.live())h.send({t:'social',to:o.b,k:o.k,s:'off'}); return true}
  const a=activeMine(); if(a){cancelSession(a); return true} return false}

// ---------------------------------------------------------------- opening the wheel and choosing
export function look(free){blocked=!!h?.blocked?.(); canPrompt=!!free; refreshPrompt()}
export function targetFor(k){if(!h||!isSocial(k))return null; const me=selfState(); if(!stands(me)||me.drive)return null; let best=null, bd=99;
  for(const p of h.all()){const q=p.now; if(!q||p.drives||(q.f&(2|16))||!p.body||p.body.fall||p.body.play||p.body.pet||p.body.emote||p.body.hand)continue;
    if(on.some(o=>o.a===p.id||o.b===p.id))continue; const s={x:q.x,y:q.y,z:q.z,yaw:q.yaw,f:q.f}; if(!facingFor(me,s,k))continue; const d=Math.hypot(s.x-me.x,s.y-me.y); if(d<bd&&!h.wall(eye.copy(h.cam.position),at.set(s.x,s.z+1.2,-s.y))){bd=d;best=p}}
  return best}
export function info(k){
  if(k==='more')return {label:'More',sub:'Emotes and social'}; if(k==='back')return {label:'Emotes',sub:'Wave, salute, applause…'};
  if(isSocial(k)){const t=targetFor(k), live=h?.live?.(); return {label:SOCIAL[k].label,sub:t?`With ${t.name}`:(live?'No one in front':'Needs another visitor'),off:!t||!live}}
  return {label:EMOTES[k]?.label??k,sub:''};
}
export function pick(k){
  if(isSocial(k)){const t=targetFor(k); if(!h.live())return 'Social actions need another visitor'; if(!t)return 'Stand face to face with another visitor';
    h.send({t:'social',to:t.id,k}); return true}
  if(!isEmote(k))return false;
  if(activeMine()){return 'Finish the interaction first'}
  return startOwn(k)?true:'One moment';
}
export function openWheel(){if(!h||wheel.state.open)return false; blocked=!!h.blocked?.(); if(blocked||activeMine())return false; if(h.canOpen&&!h.canOpen())return false; cancelOwn(true); if(h.freeMouse)h.freeMouse(); wheel.openWheel(0); return true}
export function closeWheel(cancel=true){if(wheel.state.open)wheel.close(cancel)}
export function toggleWheel(){if(wheel.state.open){wheel.close(true); return} openWheel()}

// ---------------------------------------------------------------- leaving, menu, lost line
export function leave(){quietClose=true; if(wheel.state.open)wheel.close(true); quietClose=false; cancelOwn(true); const id=selfId(); if(!h)return;
  for(const o of [...open])if(o.a===id&&h.live())h.send({t:'social',to:o.b,k:o.k,s:'off'}); open=open.filter(o=>o.a!==id);
  const a=activeMine(); if(a)cancelSession(a); over=null; hideBox()}
export function lost(){remote.clear(); open=[]; on=[]; over=null; hideBox(); if(wheel.state.open)wheel.close(false)}

// ---------------------------------------------------------------- every frame, before crowd.js draws the people
export function update(body){
  ownBody=body; if(!h)return; blocked=!!h.blocked?.(); const id=selfId(), now=nowMs();
  if(body)body.emote=null; for(const p of h.all())p.body.emote=null;
  // own individual emote: moving, jumping, sitting, driving or a new action interrupts it
  if(own.k){const t=(now-own.start)/1000, m=h.me(), moved=Math.hypot(m.x-own.ox,m.y-own.oy)>.07;
    if(t>=own.dur){own.k=null} else if(moved||!m.ground||m.wet||m.sit||m.cab||m.desk){cancelOwn(true)} else if(body){ownState.k=own.k; ownState.t=t; ownState.dur=own.dur; ownState.paired=false; ownState.face=undefined; body.emote=ownState}}
  // other visitors' individual emotes, timed from the shared server start
  for(const [rid,e] of remote){if(rid===id)continue; const p=who(rid); if(!p||!p.now||p.drives||(p.now.f&(2|16))||p.body.fall||p.body.play){remote.delete(rid); continue}
    const t=(now-e.at)/1000; if(t>=e.dur){remote.delete(rid); continue} if(t<-.2)continue; e.t=Math.max(0,t); p.body.emote=e}
  // paired actions, for the two people and for everybody watching
  for(let i=0;i<on.length;){if(updateSession(on[i],now,id))i++}
  refreshPrompt();
  if(wheel.state.open&&now-lastWheel>160){lastWheel=now; wheel.refresh()}
}

// what app2.js walks and looks while a paired action runs, or null
export function pull(yaw,pitch,dt,push){
  const o=activeMine(); if(!o)return null; const id=selfId(); if(push){cancelSession(o); return null}
  const p=who(o.a===id?o.b:o.a), s=p?.now; if(!s||p.drives){cancelSession(o); return null}
  const me=selfState(), dx=s.x-me.x, dy=s.y-me.y, d=Math.hypot(dx,dy)||1, ux=dx/d, uy=dy/d, t=Math.max(0,(nowMs()-o.at)/1000), dur=o.dur/1000, ct=o.contact/1000, gap=gapFor(o.k,me.height,hlen(p.body));
  if(me.drive||!stands(me)||!stands(s)||Math.abs(me.z-s.z)>.6||wallBetween(me,s)){cancelSession(o); return null}
  // the partner's position is LATE behind the news. lead by how fast they walk towards us, or we would stop a step too close
  if(!o.pm){o.pt=t; o.pd=d; o.pm=[me.x,me.y]; o.pv=0}
  const dtv=t-o.pt;
  if(dtv>0.008){if(dtv<0.5){const vc=(o.pd-d)/dtv, vo=((me.x-o.pm[0])*ux+(me.y-o.pm[1])*uy)/dtv; o.pv=o.pv*.5+Math.max(0,Math.min(3,vc-vo))*.5} else o.pv=0; o.pt=t; o.pd=d; o.pm[0]=me.x; o.pm[1]=me.y}
  const e=(d-o.pv*.27)-gap;
  let m=0;
  if(t<Math.min(dur-.55,ct)){if(e>.03)m=Math.min(.5,e*1.1); else if(d<gap-.04)m=Math.max(-.2,Math.min(0,(d-gap+.04)*.6))}
  const c=Math.cos(yaw), q=Math.sin(yaw), X=ux*m, Y=uy*m, out={x:X*c+Y*q,y:Y*c-X*q,yaw,pitch};
  if(t<1.35){const k=1-Math.exp(-dt*7), to=near(yaw,Math.atan2(-dx,dy)); out.yaw=yaw+(to-yaw)*k; out.pitch=pitch+(-.22-pitch)*k}
  return out;
}

export function init(hooks){
  h=hooks; box=document.getElementById('shake'); kids=box?[...box.children]:[];
  blocked=false;
  wheel.init({info,pick,onClose:()=>{if(!quietClose&&h.grabMouse&&!h.touch)h.grabMouse(); refreshPrompt()}});
  // the box is shared with the handshake: when we show a social prompt, the click belongs to us
  if(box){const old=box.onclick; box.onclick=e=>{if(over&&boxShown)boxClick(e); else if(old)old.call(box,e)}}
}
export const debug={get open(){return open},get on(){return on},get over(){return over},get own(){return own},get remote(){return remote},get wheel(){return wheel.state},targetFor};
