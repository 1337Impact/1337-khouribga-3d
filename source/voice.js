// Voice chat. Every voice goes straight from one browser to the other (WebRTC). The server only introduces the two, see server.js.
// You hear people from the side where they stand, softer from further away and dull through a floor. The microphone is off until you turn it on.
// Two browsers only connect while they are near each other and one of them has the microphone on. The one with the smaller number calls.
// Everybody chooses how far they hear, see mix.js. Whoever hears further than NEAR and has the larger number asks the other one to call with 'want'.
import {NEAR,WIDE} from './mix.js';
const EDGE=4, MORE=8, MOST=10, STUN=[{urls:'stun:stun.cloudflare.com:3478'}];
let o=null, track=null, stream=null, on=false, mine=null, ice=null, iceAt=0, iceOk=null, off=0, asking=null; const links=new Map(), hushed=new Set(), later=new Map(), wanted=new Map(), told=new Map();   // wanted: who asked me to call and when. told: whom I asked
// o: send(message), id(), people() with [{id,mic,far}], ear(id) with {x,y,z,level} as seen from your head, sound() with {ctx,out}, radius() in metres
export function init(options){o=options}
export const S={get on(){return on},links,hushed};

// ---------------------------------------------------------------- your microphone
export const able=()=>!!(navigator.mediaDevices?.getUserMedia&&window.RTCPeerConnection);
async function open(){if(track?.readyState==='live')return; stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}); track=stream.getAudioTracks()[0]; track.enabled=false; mine?.source.disconnect(); mine=null; for(const l of links.values())l.sender?.replaceTrack(track).catch(()=>{})}
let want=false;
// answers with true when the microphone is in the state you asked for, or throws when the browser says no
export async function mic(yes){want=yes; if(yes){try{await (asking??=open().finally(()=>asking=null))}catch(e){want=on=false; throw e}} if(want!==yes)return false; on=yes; off=performance.now(); if(track)track.enabled=yes; o.send({t:'mic',on:yes}); return true}
// half a minute after you stop talking the browser lets go of the microphone, so its red light goes out
function release(){if(!track||on||want||performance.now()-off<30e3)return; track.stop(); track=null; stream=null; mine?.source.disconnect(); mine=null; for(const l of links.values())l.sender?.replaceTrack(null).catch(()=>{})}

// ---------------------------------------------------------------- the lines to other people
function servers(){if(ice&&performance.now()-iceAt<6*36e5)return Promise.resolve(ice); return new Promise(ok=>{const before=iceOk; iceOk=list=>{before?.(list); ok(list)}; if(!before)o.send({t:'ice'}); setTimeout(()=>ok(ice??STUN),3000)})}
const say=(l,kind,data)=>o.send({t:'rtc',to:l.id,n:l.n,kind,data});
function line(id,n,caller){drop(id); const l={id,n,caller,pc:null,queue:[],near:performance.now(),level:0,loud:0}; links.set(id,l); return l}
async function connect(l){const list=await servers(); if(links.get(l.id)!==l)return false; const pc=l.pc=new RTCPeerConnection({iceServers:list});
  pc.onicecandidate=e=>{if(e.candidate)say(l,'ice',e.candidate.toJSON())};
  pc.ontrack=e=>{l.stream=new MediaStream([e.track]); const a=l.audio=new Audio(); a.muted=true; a.srcObject=l.stream; a.play().catch(()=>{})};   // Chrome only unpacks a voice that some audio element plays
  pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'){drop(l.id); later.set(l.id,performance.now()+6000)}}; return true}
async function call(id){const l=line(id,Math.floor(Math.random()*1e9),true); try{if(!await connect(l))return; l.sender=l.pc.addTransceiver('audio',{direction:'sendrecv'}).sender; if(track)await l.sender.replaceTrack(track); await l.pc.setLocalDescription(); say(l,'offer',l.pc.localDescription.sdp)}catch(e){fail(l,e)}}
const fail=(l,e)=>{console.warn('voice',e); if(links.get(l.id)===l){drop(l.id); later.set(l.id,performance.now()+6000)}};
async function settle(l,type,sdp){await l.pc.setRemoteDescription({type,sdp}); l.open=true; for(const c of l.queue.splice(0))await l.pc.addIceCandidate(c).catch(()=>{})}
export async function hear({from,n,kind,data}){let l=links.get(from); if(kind==='want'){wanted.set(from,performance.now()); return}
  if(kind==='offer'){if(typeof data!=='string'||from>o.id())return; l=line(from,n,false); try{if(!await connect(l))return; await settle(l,'offer',data); const t=l.pc.getTransceivers()[0]; t.direction='sendrecv'; l.sender=t.sender; if(track)await l.sender.replaceTrack(track); await l.pc.setLocalDescription(); say(l,'answer',l.pc.localDescription.sdp)}catch(e){fail(l,e)} return}
  if(!l||l.n!==n)return; if(kind==='bye')return drop(from);
  try{if(kind==='answer'&&l.caller)await settle(l,'answer',data); else if(kind==='ice'){if(l.open)await l.pc.addIceCandidate(data).catch(()=>{}); else if(l.queue.length<50)l.queue.push(data)}}catch(e){fail(l,e)}}
export function drop(id,tell=false){const l=links.get(id); if(!l)return; links.delete(id); if(tell)say(l,'bye'); if(l.node){l.node.source.disconnect(); l.node.gain.disconnect()} if(l.audio){l.audio.srcObject=null} l.pc?.close()}
export function reset(){for(const id of [...links.keys()])drop(id); hushed.clear(); later.clear(); wanted.clear(); told.clear()}
export function gotIce(list){if(Array.isArray(list)&&list.length){ice=list; iceAt=performance.now()} iceOk?.(ice??STUN); iceOk=null}
export const hush=(id,yes)=>yes?hushed.add(id):hushed.delete(id);

// ---------------------------------------------------------------- what you hear
function meter(ctx,from){const a=ctx.createAnalyser(); a.fftSize=512; from.connect(a); return {a,b:new Float32Array(512)}}
const loud=m=>{m.a.getFloatTimeDomainData(m.b); let s=0; for(const v of m.b)s+=v*v; return Math.sqrt(s/m.b.length)};
function wire(l,{ctx,out}){const source=ctx.createMediaStreamSource(l.stream), dull=ctx.createBiquadFilter(), pan=ctx.createPanner(), gain=ctx.createGain(); dull.type='lowpass'; dull.frequency.value=16000; pan.panningModel='HRTF'; pan.distanceModel='linear'; pan.refDistance=2; pan.maxDistance=NEAR+EDGE; pan.rolloffFactor=1; gain.gain.value=0; source.connect(dull); dull.connect(pan); pan.connect(gain); gain.connect(out); l.node={source,dull,pan,gain,meter:meter(ctx,source)}}
let slow=0;
// call this in every frame
export function update(dt){const now=performance.now(), snd=o.sound(), reach=o.radius(), c=snd?.ctx, t=c?.currentTime;
  if(track&&c&&!mine){const source=c.createMediaStreamSource(stream); mine={source,...meter(c,source),loud:0}} if(mine&&on&&loud(mine)>.012)mine.loud=now;
  for(const l of links.values()){if(c&&l.stream&&!l.node)wire(l,snd); if(!l.node)continue; const e=o.ear(l.id), n=l.node; if(!e)continue; if(n.pan.maxDistance!==reach+EDGE)n.pan.maxDistance=reach+EDGE; if(loud(n.meter)>.01&&Math.hypot(e.x,e.y,e.z)<reach+EDGE)l.loud=now;
    const set=(p,v)=>p.setTargetAtTime(v,t,.05); set(n.pan.positionX,e.x); set(n.pan.positionY,e.y); set(n.pan.positionZ,e.z); set(n.gain.gain,hushed.has(l.id)?0:e.level?1.5:.6); set(n.dull.frequency,e.level?16000:700)}
  slow+=dt; if(slow<.4)return; slow=0; release();
  const all=o.people(), me=o.id(), by=new Map(all.map(p=>[p.id,p])), wide=Math.max(NEAR,reach);
  const asks=p=>p.far<WIDE+MORE&&now-(wanted.get(p.id)??-1e9)<8e3, near=(p,more)=>(on||p.mic)&&p.far<NEAR+more||p.mic&&p.far<wide+more||on&&asks(p);
  for(const p of all)if(p.id<me&&p.mic&&p.far>=NEAR&&p.far<wide+(links.has(p.id)?MORE:0)&&now-(told.get(p.id)??-1e9)>2500){told.set(p.id,now); o.send({t:'rtc',to:p.id,n:0,kind:'want'})}
  for(const l of [...links.values()]){const p=by.get(l.id); if(!p){drop(l.id);continue} if(near(p,MORE))l.near=now; else if(l.caller&&now-l.near>15e3)drop(l.id,true)}
  let room=MOST-[...links.values()].filter(l=>l.caller).length; for(const p of all.filter(p=>p.id>me&&near(p,0)&&!links.has(p.id)&&(later.get(p.id)??0)<now).sort((a,b)=>a.far-b.far)){if(room--<=0)break; call(p.id)}}
export const talking=id=>performance.now()-(id===undefined?mine?.loud??-1e9:links.get(id)?.loud||-1e9)<350&&(id===undefined?on:!hushed.has(id));
