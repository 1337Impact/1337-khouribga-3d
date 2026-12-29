// Voice chat. Every voice goes straight from one browser to the other (WebRTC). The server only introduces the two, see server.js.
// You hear people from the side where they stand, softer from further away and dull through a floor. The microphone is off until you turn it on.
// Two browsers only connect while they are near each other and one of them has the microphone on. The one with the smaller number calls.
// Everybody chooses how far they hear and how far their own voice reaches, see mix.js. A voice goes out only where both agree, and the page of the speaker decides that, in allowed(). Nobody can widen it from outside.
// Within NEAR nobody has to ask. Whoever hears further asks with 'want'. A speaker who reaches that far calls, or answers 'come' when the other one has to call. 'no' turns a call down, and the caller waits longer after each one.
// One page never holds more than MOST lines, whoever called and whether they stand yet or not. The nearest people get them.
import {NEAR,WIDE} from './mix.js';
const EDGE=4, MORE=8, SLACK=3, ASK=8e3, LASTS=20e3, STUCK=15e3, STUN=[{urls:'stun:stun.cloudflare.com:3478'}];   // SLACK: two pages never agree to the metre where somebody stands. ASK, LASTS: how often a question goes out and how long it counts
export const ATTACK=.06, DECAY=.22;   // seconds a shown level takes to rise or fall all the way
export const shape=rms=>{const v=(rms-.008)/.12; return v<0?0:v>1?1:v};   // RMS to 0..1: silence is 0, ordinary speech climbs to the top
export const approach=(cur,target,dt)=>{const d=target-cur, s=dt/(d>0?ATTACK:DECAY); return Math.abs(d)<=s?target:cur+Math.sign(d)*s};   // one step of the bounded display level
const MOST=10;
let o=null, track=null, stream=null, on=false, mine=null, ice=null, iceAt=0, iceOk=null, off=0, asking=null; const links=new Map(), hushed=new Set(), later=new Map(), wanted=new Map(), bids=new Map(), told=new Map(), refused=new Set();   // later: whom not to call yet. wanted: who asked for my voice and when. bids: who offered me theirs. told: whom I wrote to. refused: whose call I turned down
// o: send(message), id(), people() with [{id,mic,far}], ear(id) with {x,y,z,level} as seen from your head, sound() with {ctx,out}, radius() is how far you hear and reach() how far others hear you, in metres
export function init(options){o=options}
export const S={get on(){return on},links,hushed,MOST};

// ---------------------------------------------------------------- your microphone
export const able=()=>!!(navigator.mediaDevices?.getUserMedia&&window.RTCPeerConnection);
async function open(){if(track?.readyState==='live')return; stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}); track=stream.getAudioTracks()[0]; track.enabled=false; mine?.source.disconnect(); mine=null; hand(o.people())}
let want=false;
// answers with true when the microphone is in the state you asked for, or throws when the browser says no
export async function mic(yes){want=yes; if(yes){try{await (asking??=open().finally(()=>asking=null))}catch(e){want=on=false; throw e}} if(want!==yes)return false; on=yes; off=performance.now(); if(track)track.enabled=yes; o.send({t:'mic',on:yes}); return true}
// half a minute after you stop talking the browser lets go of the microphone, so its red light goes out
function release(){if(!track||on||want||performance.now()-off<30e3)return; track.stop(); track=null; stream=null; mine?.source.disconnect(); mine=null; hand([])}

// ---------------------------------------------------------------- who hears whom. p is one of people()
const fresh=(m,p)=>performance.now()-(m.get(p.id)??-1e9)<LASTS;
const gives=(p,more=0)=>on&&p.far<o.reach()+more&&(p.far<NEAR+more||fresh(wanted,p));   // my voice may go there, and somebody wants it
const takes=(p,more=0)=>p.mic&&p.far<o.radius()+more, gets=(p,more=0)=>takes(p,more)&&(p.far<NEAR+more||fresh(bids,p));   // I want that voice. gets: and it reaches me, as far as I know
// the only place that decides who gets the microphone. no slack here. it needs half a metre less to begin, so it does not flicker at the edge
const allowed=(l,p)=>!!p&&p.far<o.reach()-(l.sent?0:.5)&&(p.far<NEAR||fresh(wanted,p));
function hand(all){for(const l of links.values()){if(!l.sender)continue; const t=track&&allowed(l,all.find(p=>p.id===l.id))?track:null; if(l.sent===t)continue; l.sent=t; l.sender.replaceTrack(t).catch(()=>{if(links.get(l.id)===l)l.sent=null})}}
// a free line for p. when all are taken, somebody who is clearly further away or has nothing to say makes room
function worst(all){let w=null, m=-1; for(const l of links.values()){const p=all.find(p=>p.id===l.id), d=!p?1e9:gives(p,MORE)||takes(p,MORE)?p.far:1e6+p.far; if(d>m){m=d; w=l}} return [w,m]}
const fits=(p,all)=>links.has(p.id)||links.size<MOST||worst(all)[1]>p.far+5;
function room(p,all){if(!fits(p,all))return false; if(!links.has(p.id)&&links.size>=MOST){const [w]=worst(all), q=all.find(q=>q.id===w.id); drop(w.id,true); wait(w.id,q?.far)} return true}
// 5 seconds after the first no, then 10, 20, 40 and 60. whoever comes 5 metres closer may try at once
function wait(id,far=0,why='no'){const n=(later.get(id)?.n??0)+1; later.set(id,{n,far,why,until:performance.now()+Math.min(60e3,5e3*2**(n-1))*(1+Math.random()*.3)})}
const ready=p=>{const w=later.get(p.id); return !w||w.until<performance.now()||w.why==='no'&&p.far<w.far-5}, sorry=id=>{if(later.get(id)?.why==='no')later.delete(id)};
const where=id=>o.people().find(p=>p.id===id)?.far;

// ---------------------------------------------------------------- the lines to other people
function servers(){if(ice&&performance.now()-iceAt<6*36e5)return Promise.resolve(ice); return new Promise(ok=>{const before=iceOk; iceOk=list=>{before?.(list); ok(list)}; if(!before)o.send({t:'ice'}); setTimeout(()=>ok(ice??STUN),3000)})}
const say=(l,kind,data)=>o.send({t:'rtc',to:l.id,n:l.n,kind,data});
function line(id,n,caller){drop(id); const l={id,n,caller,pc:null,sent:null,queue:[],born:performance.now(),near:performance.now(),level:0,loud:0,heard:false,lvl:0}; links.set(id,l); return l}
async function connect(l){const list=await servers(); if(links.get(l.id)!==l)return false; const pc=l.pc=new RTCPeerConnection({iceServers:list});
  pc.onicecandidate=e=>{if(e.candidate)say(l,'ice',e.candidate.toJSON())};
  pc.ontrack=e=>{l.stream=new MediaStream([e.track]); const a=l.audio=new Audio(); a.muted=true; a.srcObject=l.stream; a.play().catch(()=>{})};   // Chrome only unpacks a voice that some audio element plays
  pc.onconnectionstatechange=()=>{if(links.get(l.id)!==l)return; if(pc.connectionState==='connected'){later.delete(l.id); refused.delete(l.id)} else if(pc.connectionState==='failed'){drop(l.id); wait(l.id,0,'fail')}}; return true}
async function call(id){const l=line(id,Math.floor(Math.random()*1e9),true); try{if(!await connect(l))return; l.sender=l.pc.addTransceiver('audio',{direction:'sendrecv'}).sender; hand(o.people()); await l.pc.setLocalDescription(); say(l,'offer',l.pc.localDescription.sdp)}catch(e){fail(l,e)}}
const fail=(l,e)=>{console.warn('voice',e); if(links.get(l.id)===l){drop(l.id); wait(l.id,0,'fail')}};
async function settle(l,type,sdp){await l.pc.setRemoteDescription({type,sdp}); l.open=true; for(const c of l.queue.splice(0))await l.pc.addIceCandidate(c).catch(()=>{})}
export async function hear({from,n,kind,data}){let l=links.get(from); if(kind==='want'||kind==='come'){(kind==='want'?wanted:bids).set(from,performance.now()); sorry(from); return}
  if(kind==='offer'){if(typeof data!=='string'||from>o.id())return; const all=o.people(), p=all.find(p=>p.id===from); if(!p||!(gives(p,SLACK)||takes(p,SLACK))||!room(p,all)){drop(from); refused.add(from); o.send({t:'rtc',to:from,n,kind:'no'}); return} l=line(from,n,false); try{if(!await connect(l))return; await settle(l,'offer',data); const t=l.pc.getTransceivers()[0]; t.direction='sendrecv'; l.sender=t.sender; hand(o.people()); await l.pc.setLocalDescription(); say(l,'answer',l.pc.localDescription.sdp)}catch(e){fail(l,e)} return}
  if(!l||l.n!==n)return; if(kind==='bye'||kind==='no'){drop(from); if(l.caller)wait(from,where(from)); return}
  try{if(kind==='answer'&&l.caller)await settle(l,'answer',data); else if(kind==='ice'){if(l.open)await l.pc.addIceCandidate(data).catch(()=>{}); else if(l.queue.length<50)l.queue.push(data)}}catch(e){fail(l,e)}}
export function drop(id,tell=false){const l=links.get(id); if(!l)return; l.lvl=0; l.heard=false; links.delete(id); if(tell)say(l,'bye'); if(l.node){l.node.source.disconnect(); l.node.gain.disconnect()} if(l.audio){l.audio.srcObject=null} l.pc?.close()}
export function reset(){for(const id of [...links.keys()])drop(id); hushed.clear(); later.clear(); wanted.clear(); bids.clear(); told.clear(); refused.clear()}
export function gotIce(list){if(Array.isArray(list)&&list.length){ice=list; iceAt=performance.now()} iceOk?.(ice??STUN); iceOk=null}
export const hush=(id,yes)=>yes?hushed.add(id):hushed.delete(id);

// ---------------------------------------------------------------- what you hear
function meter(ctx,from){const a=ctx.createAnalyser(); a.fftSize=512; from.connect(a); return {a,b:new Float32Array(512)}}
const loud=m=>{m.a.getFloatTimeDomainData(m.b); let s=0; for(const v of m.b)s+=v*v; return Math.sqrt(s/m.b.length)};
function wire(l,{ctx,out}){const source=ctx.createMediaStreamSource(l.stream), dull=ctx.createBiquadFilter(), pan=ctx.createPanner(), gain=ctx.createGain(); dull.type='lowpass'; dull.frequency.value=16000; pan.panningModel='HRTF'; pan.distanceModel='linear'; pan.refDistance=2; pan.maxDistance=NEAR; pan.rolloffFactor=1; gain.gain.value=0; source.connect(dull); dull.connect(pan); pan.connect(gain); gain.connect(out); l.node={source,dull,pan,gain,meter:meter(ctx,source)}}
let slow=0, quick=0;
// call this in every frame
export function update(dt){const now=performance.now(), snd=o.sound(), reach=o.radius(), c=snd?.ctx, t=c?.currentTime;
  if(track&&c&&!mine){const source=c.createMediaStreamSource(stream); mine={source,...meter(c,source),loud:0}} if(mine&&on&&loud(mine)>.012)mine.loud=now;
  for(const l of links.values()){if(c&&l.stream&&!l.node)wire(l,snd); if(!l.node)continue; const e=o.ear(l.id), n=l.node; if(!e){l.heard=false; l.lvl=approach(l.lvl,0,dt); continue} if(n.pan.maxDistance!==reach)n.pan.maxDistance=reach;
    const inR=Math.hypot(e.x,e.y,e.z)<reach, rms=loud(n.meter); l.heard=inR; if(rms>.01&&inR)l.loud=now; l.lvl=approach(l.lvl,inR&&!hushed.has(l.id)?shape(rms):0,dt);   // the RMS of this frame, once, shapes the shown level
    const set=(p,v)=>p.setTargetAtTime(v,t,.05); set(n.pan.positionX,e.x); set(n.pan.positionY,e.y); set(n.pan.positionZ,e.z); set(n.gain.gain,hushed.has(l.id)?0:e.level?1.5:.6); set(n.dull.frequency,e.level?16000:700)}
  quick+=dt; if(quick<.1)return; slow+=quick; quick=0; const all=o.people(); hand(all); if(slow<.4)return; slow=0; release();
  const me=o.id(), by=new Map(all.map(p=>[p.id,p])), write=(p,kind)=>{const k=kind+p.id; if(now-(told.get(k)??-1e9)<ASK)return; told.set(k,now); o.send({t:'rtc',to:p.id,n:0,kind})}; all.sort((a,b)=>a.far-b.far);
  // ask the nearest speakers beyond the usual distance, a bit before somebody gets there so the voice does not break off, and whoever I turned down before
  let n=MOST; for(const p of all)if(takes(p)&&!hushed.has(p.id)&&(p.far>NEAR-EDGE||refused.has(p.id))&&fits(p,all)){if(n--<=0)break; write(p,'want')}
  for(const p of all)if(p.id<me&&gives(p)&&(p.far>NEAR-EDGE&&fresh(wanted,p)||refused.has(p.id))&&fits(p,all))write(p,'come');
  for(const l of [...links.values()]){const p=by.get(l.id); if(!p){drop(l.id);continue} if(gives(p,MORE)||gets(p,MORE))l.near=now; if(!l.caller)continue; if(!l.open&&now-l.born>STUCK){drop(l.id,true); wait(l.id,0,'fail')} else if(now-l.near>15e3)drop(l.id,true)}
  for(const p of all)if(p.id>me&&(gives(p)||gets(p))&&!links.has(p.id)&&ready(p)){if(!room(p,all))break; call(p.id)}}
export const talking=id=>performance.now()-(id===undefined?mine?.loud??-1e9:links.get(id)?.loud||-1e9)<350&&(id===undefined?on:!hushed.has(id));
// the shown voice level of a player who is heard right now, 0..1. zero when muted, disconnected or out of reach. nothing here goes on the network
export const level=id=>{const l=links.get(id); return l&&l.heard&&!hushed.has(id)?l.lvl:0};
