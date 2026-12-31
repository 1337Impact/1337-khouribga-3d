// Everybody else on the campus. This file talks to server.js, moves the other people, shares the doors and the elevator, and shows who is here and who speaks.
// app2.js calls init() once, enter() on Start walking and update() in every frame. people.js draws the characters and voice.js carries the voices.
// Without a server, as in the tests and in a file on your disk, all of this stays quiet and you walk alone.
import * as THREE from 'three';
import {Person,LAYER,ARM} from './people.js';
import {LOOKS,colour,tidy} from './looks.js';
import {liftSync} from './lift.js';
import {SEATS} from './seats.js';
import * as sound from './sound.js';
import * as voice from './voice.js';
import * as presence from './presence.js';
import {Peers,REACH as TYPING_REACH} from './typing.js';
import * as bubble from './bubble.js';
import * as mix from './mix.js';
import * as chair from './chair.js';
import * as greet from './greet.js';
import * as stroke from './stroke.js';
import * as fists from './fists.js';
import * as board from './games.js'; import * as chess from './board.js'; import * as play from './play.js'; import * as ps from './ps.js'; import * as staff from './talk.js'; import * as wallet from './wallet.js';
// what the vehicles need, see fleet.js. drives, in a visitor, means a seat in a car, also the one beside the driver. they load late, so this keeps the news until they are there
const cars=new Map(), key=crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join(''); let fleet=null;
export const net={send:o=>send(o),id:()=>state==='on'?me.id:0,ids:()=>[...all.keys()],time:()=>h.last()-(skew??0),now:()=>performance.now()-(skew??0),join(f){fleet=f; if(state==='on')f.sync([...cars].map(([i,c])=>[i,c.by,c.r,c.side]),!all.size)},name:id=>id===me?.id?me.name:all.get(id)?.name??''};
const $=s=>document.querySelector(s), LATE=170, SEND=95, G=1, WET=2, CAB=4, OPEN=8, SIT=16, DESK=32;   // milliseconds behind the news, so everybody moves smoothly. then what a position also tells
const able=/^https?:$/.test(location.protocol)&&'WebSocket' in window, all=new Map(), group=new THREE.Group(), v=new THREE.Vector3();
let h=null, ws=null, state='off', me=null, body=null, name='', room='', part=1, tries=0, skew=null, sent='', sentAt=0, retry=0, news=[], list='';
const typers=new Peers(), PREF=[['dots','Typing dots'],['bubbles','Chat bubbles']], cb=new THREE.Vector3(), ce=new THREE.Vector3();
function prefs(){const b=$('#prefs'); if(!b)return; b.replaceChildren(...PREF.map(([k,t])=>{const l=document.createElement('label'), i=document.createElement('input'); i.type='checkbox'; i.checked=presence.on(k); i.onchange=()=>presence.set(k,i.checked); l.append(i,t); return l}))}
export const live=()=>state==='on';
// for the chat: your own name and those of all others, and whom you muted
export const who=()=>({me:me?.name??'',names:[...all.values()].map(p=>p.name)}), hushed=id=>voice.S.hushed.has(id);
export const people=()=>all.values();
export const near=(c,r)=>{for(const p of all.values())if(p.now&&Math.abs(p.now.z-c[2])<1.4&&Math.hypot(p.now.x-c[0],p.now.y-c[1])<r)return true; return false};
export const some=f=>{for(const p of all.values())if(p.now&&f(p.now.x,p.now.y,p.now.z))return true; return false};
const send=o=>{if(ws?.readyState===1)ws.send(JSON.stringify(o))};
// does somebody else sit on that seat
export const sits=s=>{for(const p of all.values())if(p.spot===s)return true; return false};
export const call=k=>send({t:'lift',k}), door=(i,on)=>send({t:'door',i,on}), chat=text=>{send({t:'chat',text}); window.watch?.('chat_sent',{people:all.size+1})};   // PostHog hears that you wrote, never what
export const type=on=>{if(state==='on')send({t:'typing',on:!!on})};   // only whether somebody is writing. no words, no place in the text

// h: sc, cam, L, dyn, warm, touch, me() with where you stand, up() stands you up, place(taken) to find a free spot, go(id,name) to walk to somebody, change() when you go on or off line, stop() opens the menu, back(at) puts you where the room last saw you, device() names this kind of device
export function init(hooks){h=hooks; h.cam.layers.enable(LAYER); h.cam.layers.enable(ARM); prefs();
  stroke.init({...h.pet,send,live,id:()=>me?.id??0,all:()=>all.values(),me:h.me,cam:h.cam,wake,touch:h.touch}); fists.init({...h.fight,send,live,id:()=>me?.id??0,all:()=>all.values(),me:h.me,cam:h.cam,wake,say:h.say,wall:h.wall,box:$('#pads')}); if(!able)return; document.body.classList.add('online'); h.sc.add(group);
  try{name=$('#name').value=localStorage.getItem('name')??''}catch{} room=(new URLSearchParams(location.search).get('room')??'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,30);
  voice.init({send,id:()=>me?.id??0,sound:()=>sound.S.ctx&&sound.S.voices?{ctx:sound.S.ctx,out:sound.S.voices}:null, radius:mix.radius,reach:mix.reach,people:()=>[...all.values()].filter(p=>p.now).map(p=>({id:p.id,mic:p.mic,far:away(p)})),
    ear:id=>{const p=all.get(id); if(!p?.now)return null; v.set(p.now.x,p.now.z+1.6,-p.now.y).applyMatrix4(h.cam.matrixWorldInverse); return {x:v.x,y:v.y,z:v.z,level:Math.abs(p.now.z-h.me().z)<2.4}}});
  greet.init({send,say:h.say,box:$('#shake'),cam:h.cam,touch:h.touch,wall:h.wall,me:h.me,id:()=>state==='on'?me.id:0,all:()=>all.values()});
  board.init({send,id:()=>state==='on'?me.id:0,live}); staff.init({send,id:()=>state==='on'?me.id:0,live,time:net.time,people:()=>all.values()});
  $('#name').addEventListener('change',()=>{rename(); window.watchLogin?.(name)}); $('#name').addEventListener('input',()=>{clearTimeout(typing); typing=setTimeout(rename,700); note()}); note();
  wallet.link({send}); $('#here').onclick=e=>{const r=e.target.closest('.row'); if(!r||e.target.closest('button'))return; const was=r.classList.contains('open'); open=was?null:+r.dataset.who; for(const q of rows.values())q.row.classList.toggle('open',q.row===r&&!was)};   // a phone cannot hover, so a tap on a name shows the wallet
  if(!voice.able())$('#mic').remove(); else{$('#mic').onclick=e=>{talk(!voice.S.on); if(e.detail)$('#mic').blur()}; keys()}}
const warm=g=>h.warm(g).catch(()=>{});   // the graphics card meets a character before it shows, so nobody who joins stops the picture
const away=p=>{const m=h.me(); return Math.hypot(p.now.x-m.x,p.now.y-m.y,(p.now.z-m.z)*2.2)};

// ---------------------------------------------------------------- the line to the server
// a new login counts at once, also while the menu is open. asked is what the server knows, so a change during the first seconds is not lost
// under the login: who you are now. the tick says that your login is kept
const ELSE='You are in another tab or window. Keep walking to play here.', ALONE='Looking for the others. Until they answer you walk alone.';
function note(){const n=$('#name').value.trim(), who=n||me?.name, e=$('#iam'); $('#people p').textContent=aside?ELSE:ALONE; if(aside){e.textContent=ELSE; return} $('#log').classList.toggle('saved',!!n&&n===name); if(!who||!n&&name){e.textContent='Without a login you get a random name'; return} const b=document.createElement('b'); b.textContent=who; e.replaceChildren('You are ',b)}
let asked=null, typing=0; function rename(){clearTimeout(typing); const n=$('#name').value.trim(); if(n!==name){name=n; try{localStorage.setItem('name',n)}catch{}} if(state==='on'&&asked!==name){asked=name; send({t:'name',name})} note()}
// who you are. mine is what you chose in the closet, and this browser keeps it. whoever never chose gets a character from the server
let mine=null, said=null, telling=0; try{const c=JSON.parse(localStorage.getItem('character')); if(Number.isInteger(c?.look)&&c.look>=0&&c.look<LOOKS)mine={look:c.look,style:tidy(c.style)}}catch{}
// Preparing the menu must not reserve a random character for people who skip it.
const initial={look:Math.floor(Math.random()*LOOKS),style:null};
export const preview=()=>mine??me??initial;
export const self=()=>{const {look,style}=mine??me??(mine=initial); return {look,style:style??null}};   // before the start you already are somebody, and stay that one
export function wear(look,style){mine={look,style:tidy(style)}; try{localStorage.setItem('character',JSON.stringify(mine))}catch{} clearTimeout(telling); telling=setTimeout(share,500)}   // half a second of rest, so trying on ten shirts is one message
function share(){clearTimeout(telling); if(state!=='on')return; Object.assign(me,mine); body?.wear(me.look,me.style); const s=JSON.stringify(mine); if(s!==said){said=s; send({t:'look',...mine})}}
export function enter(){if(!able)return; if(state==='off'){take=true; aside=false} rename(); window.watchLogin?.(name); if(state==='off'){tabs?.postMessage('here'); join()}}
// one browser is one visitor, and so is one device with a private window, see device in server.js. the tab where you press the button last has you, and all others stop. the server decides that for its room, and tabs tells the ones in other rooms.
// take: you pressed the button here and the server has not answered yet. aside: you walk in another tab
let take=false, aside=false; const tabs=able&&globalThis.BroadcastChannel?new BroadcastChannel('campus'):null; if(tabs)tabs.onmessage=()=>{if(state!=='off')yields()};
function yields(){const s=ws, was=state; ws=null; clearTimeout(retry); take=false; tries=0; part=1; aside=true; hidden=false; if(voice.S.on)talk(false); gone('off',was); s?.close(); show(); note()}
// the line is gone, and with it everybody else
function gone(now,was){state=now; for(const id of [...all.keys()])leave(id); typers.clear(); h.chatLost?.(); voice.reset(); greet.lost(); stroke.lost(); fists.lost(); board.lost(); if(was==='on'){staff.lost(); wallet.lost(); h.dj?.({t:'lost'}); fleet?.lost(); h.change()}}
function join(){clearTimeout(retry); state='wait'; const r=(room||'campus')+(part>1?'-'+part:''), s=ws=new WebSocket(location.origin.replace(/^http/,'ws')+'/ws?room='+r); s.binaryType='arraybuffer'; quiet=0;
  s.onopen=()=>{asked=name; const w=mine??me; said=mine&&JSON.stringify(mine); send({t:'hello',key,take,device:h.device(),bank:wallet.key(),name:name||me?.name,look:w?.look,style:w?.style})}; s.onmessage=e=>{if(s!==ws)return; quiet=0; if(typeof e.data!=='string')moves(e.data); else if(e.data!=='pong')got(JSON.parse(e.data))};
  s.onclose=e=>{if(s!==ws)return; if(e.code===4006)return yields(); ws=null; gone('wait',state); if(e.code===4001&&part<20){part++; return join()} if(tries>3)part=1; retry=setTimeout(join,Math.min(30e3,1000*2**tries++)*(.7+Math.random()*.6)); show()}}
let quiet=0; setInterval(()=>{if(ws?.readyState===1){if(++quiet>2)ws.close(); else ws.send('ping')}},15e3);   // a line can die without a word. two questions without any answer, and the page builds a new one
document.addEventListener('visibilitychange',()=>{if(document.hidden){hidden=voice.S.on; if(hidden)talk(false)} else{if(hidden)talk(true); hidden=false; if(state==='wait'&&!ws){tries=0; join()}}}); let hidden=false;   // nobody hears you while you read another tab
function got(m){const p=all.get(m.id);
  if(m.t==='welcome'){tries=0; take=false; state='on'; skew=null; sent=''; typers.clear(); me={id:m.id,look:m.look,style:tidy(m.style),name:m.name}; for(const q of m.people)add(q); cabin(m.lift); for(const p of all.values())p.now=where(p,0); if(body){h.sc.remove(body.root); body.free(); body=null} wake(); stroke.sync(m.pets); board.sync(m); staff.sync(m.npc); h.change(); h.place((x,y)=>some((a,b)=>Math.hypot(a-x,b-y)<1)); if(voice.S.on)send({t:'mic',on:true}); rename(); if(mine)share(); cars.clear(); for(const [i,by,r,side] of m.cars??[])cars.set(i,{by,r,side}); fleet?.sync(m.cars??[],!m.people.length); party(m.disco)}
  else if(m.t==='back'){if(m.at)h.back(m.at); else fleet?.back(m)}   // the room did not believe a step
  else if(m.t==='park'){cars.delete(m.i); fleet?.park(m)}
  else if(m.t==='car'){for(const r of m.c){const c=cars.get(r[0]); if(c)c.r=r; else cars.set(r[0],{by:0,r})} fleet?.news(m)} else if(m.t==='seat'){const c=cars.get(m.i); if(c)c.by=m.by; else cars.set(m.i,{by:m.by,r:null}); fleet?.seat(m)} else if(m.t==='beside'){const c=cars.get(m.i); if(c)c.side=m.who; else cars.set(m.i,{by:0,r:null,side:m.who}); fleet?.beside(m)} else if(m.t==='hit')fleet?.hit(m); else if(m.t==='noise')fleet?.noise(m)
  else if(m.t==='join'){add(m.p); tell(m.p.name+' joined')} else if(m.t==='leave'){if(p){tell(p.name+' left'); leave(m.id)}}
  else if(m.t==='name'){if(p){p.name=m.name} else if(m.id===me?.id){me.name=m.name; note(); tell('You are now '+m.name)}} else if(m.t==='mic'){if(p)p.mic=m.on} else if(m.t==='look'){if(p){p.look=m.look; p.style=tidy(m.style); p.body.wear(p.look,p.style)}}
  else if(m.t==='shake')greet.news(m); else if(m.t==='pet')stroke.news(m); else if(m.t==='punch')fists.news(m); else if(m.t==='chess')chess.news(m); else if(m.t==='play')play.news(m); else if(m.t==='ps')ps.news(m); else if(m.t==='npc')staff.news(m); else if(m.t==='disco')party(m.s); else if(m.t==='lift')cabin(m.s); else if(m.t==='door'){const d=h.dyn[m.i]; if(d?.man&&!d.lock)d.on=m.on}
  else if(m.t==='dh'){if(p)p.dh=m.dh; else if(m.id===me?.id)wallet.news(m)} else if(m.t==='purse'||m.t==='paid'||m.t==='bought'){wallet.news(m); if(m.item==='disco')h.dj?.(m)} else if(m.t==='dj')h.dj?.(m); else if(m.t==='mac')h.mac?.(m); else if(m.t==='rich')h.rich?.(m)
  else if(m.t==='typing'){if(p&&p.id!==me?.id&&typeof m.on==='boolean')typers.hear(p.id,m.on,performance.now())}
  else if(m.t==='chat'){if(p)typers.drop(m.id); const own=m.id===me?.id, look=own?me?.look:p?.look; if(p&&!own&&presence.on('bubbles')){const w=who(); p.body?.showBubble(m.text,w.names,w.me)} h.chat?.({id:m.id,name:m.name,text:m.text,own,color:Number.isInteger(look)?`hsl(${30+Math.round(look*111)%300} 72% 72%)`:''})}
  else if(m.t==='rtc'){if(all.has(m.from))voice.hear(m)} else if(m.t==='ice')voice.gotIce(m.servers)}
let met=false, partied=false;   // PostHog hears of the first person and the first disco of a visit
let till=0; const party=s=>{const now=performance.now(), fresh=now>=till; till=s?s.left!=null?now+s.left:Infinity:0; if(s){clock(s.t); if(!partied){partied=true; window.watch?.('disco_seen')} if(fresh)tell(s.who?`${s.who===me?.name?'You':s.who} started the disco! The stage is on floor 3`:'Disco! The stage is on floor 3',7)} h.disco?.(s??null,fresh)};   // see disco.js
const cabin=s=>{clock(s.t); liftSync(h.L,s,(h.last()-s.t-skew)/1000)};   // the news may have waited while the page was busy
function add(q){if(all.has(q.id))return; const style=tidy(q.style), p={...q,style,body:new Person(q.look,q.name,false,warm,style),buf:[],now:null}; p.body.root.visible=false; group.add(p.body.root); all.set(p.id,p); if(!met){met=true; window.watch?.('people_met')} if(q.at)p.buf.push(read(q.at,-1e9))}
function leave(id){const p=all.get(id); if(!p)return; typers.drop(id); voice.drop(id); if(p.spot)chair.back(p.spot); group.remove(p.body.root); p.body.free(); all.delete(id)}
const read=([x,y,z,yaw,pitch,f],t)=>({t,x,y,z,yaw:yaw/1e4,pitch:pitch/80,f});
// your own body. alone you get one as soon as you pet a cat, punch, kick or look into a mirror over a basin
function wake(){if(body||state==='wait'&&!tries||!/^https?:$/.test(location.protocol))return; const {look,style}=state==='on'?me:preview(); body=new Person(look,'',true,warm,style??null); h.sc.add(body.root)}
// how far our clock is from the one of the server. the fastest news tells it best
function clock(t){const off=performance.now()-t; if(skew===null||Math.abs(off-skew)>5000||off<skew)skew=off; else skew+=(off-skew)*.01}
function moves(b){const d=new DataView(b), t=d.getUint32(0,true); clock(t);
  for(let o=4;o+18<=b.byteLength;o+=18){const p=all.get(d.getUint16(o,true)); if(!p)continue; const s=read([d.getFloat32(o+2,true),d.getFloat32(o+6,true),d.getFloat32(o+10,true),d.getInt16(o+14,true),d.getInt8(o+16),d.getUint8(o+17)],t), l=p.buf.at(-1); if(l&&t-l.t>260)p.buf.push({...l,t:t-SEND}); p.buf.push(s); if(p.buf.length>40)p.buf.shift()}}   // whoever stands still sends nothing. so a new step starts now, not back then
const turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k, high=s=>s.f&CAB?h.L.z+s.z:s.z;
function where(p,t){const B=p.buf; if(!B.length)return null; while(B.length>1&&B[1].t<=t)B.shift(); const a=B[0], b=B[1]; let k=b&&b.t>a.t?Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t))):0; if(b&&Math.hypot(b.x-a.x,b.y-a.y)>4)k=k<1?0:1; const q=b??a, za=high(a), c=k>.5?q:a; return {x:a.x+(q.x-a.x)*k,y:a.y+(q.y-a.y)*k,z:za+(high(q)-za)*k,yaw:turn(a.yaw,q.yaw,k),pitch:a.pitch+(q.pitch-a.pitch)*k,f:c.f,ground:!!(c.f&G),wet:!!(c.f&WET)}}

// ---------------------------------------------------------------- every frame. s: x y z yaw pitch ground wet cab open
// on which seat somebody sits. the chair of an iMac rolls to where they sit. when two people share a seat, even after reconnecting, the one with the lower number keeps it
function sitting(p,q,s){const spot=q.f&SIT?p.spot&&Math.hypot(p.spot.x-q.x,p.spot.y-q.y)<.3&&Math.abs(p.spot.z-q.z)<.5?p.spot:chair.at(q.x,q.y,q.z):null, desk=!!(q.f&DESK); if(p.spot&&p.spot!==spot)chair.back(p.spot); p.spot=spot;
  if(spot){if(desk)chair.roll(spot,q.x,q.y,q.yaw); else chair.back(spot); if(s.sit&&p.id<me.id&&chair.at(s.x,s.y,s.z)===spot)h.up()}
  return q.f&SIT&&spot?{h:spot.h,yaw:desk?q.yaw:spot.yaw,desk}:null}   // a sit pose only on a real seat: on the way to it the body still walks
// you see yourself only in the mirrors over the basins and of the cabin, also from outside through the open doors, your own arm while you give somebody your hand, or the leg while you punch or kick, and all of you while you pet a cat. in a car you see yourself below the neck, or all of you from outside
function own(dt,s){const seat=h.ride?.(); if(s.glass||seat)wake(); if(!body)return; if(seat){body.alone(seat.inside&&'ride',!seat.inside); body.root.visible=true; body.ride(dt,seat.car,h.cam,seat.side,0,true,seat.inside?seat.light:0); return} const pet=!!body.pet||body.kneel>.002, arm=s.cab||pet||body.fall?false:body.blow?(body.blow.kick?'kick':'punch')+(body.blow.left?'Left':''):(!!body.hand||body.arm>.02)&&'hand'; body.alone(arm,pet); const on=body.root.visible=!!(s.cab||s.mirror||arm||pet); if(on)body.pose(dt,s,pet?h.cam:null); else{body.arm=body.kneel=0; body.last=body.turn=null}}
// the nearest accepted bubbles that are worth a look: same floor, unmuted, not behind a wall, at most MOST. farther ones stay hidden
function bubbles(s,now){const on=presence.on('bubbles'), list=[]; for(const p of all.values()){const b=p.body; if(!b)continue; b.bubbleOn=false; if(!on||!p.now||voice.S.hushed.has(p.id)||b.bubUntil<=now||!bubble.near(p.now,s))continue; p.bubD=Math.hypot(p.now.x-s.x,p.now.y-s.y); list.push(p)} if(list.length>1)list.sort((a,b)=>a.bubD-b.bubD); ce.copy(h.cam.position); for(let k=0;k<list.length&&k<bubble.MOST;k++){const p=list[k], q=p.now; if(h.wall?.(ce,cb.set(q.x,q.z+1.8,-q.y)))continue; p.body.bubbleOn=true}}
let tick=0; export function update(dt){const now=performance.now(), s=h.me(); stroke.update(body); fists.update(dt,body); if(!able||state==='off'){if(aside)h.stop(); return own(dt,s)}   // at an iMac the menu waits until you stand up
  if(state==='on'){
    if(now-sentAt>=SEND){const f=(s.ground?G:0)|(s.wet?WET:0)|(s.cab?CAB:0)|(s.open?OPEN:0)|(s.sit?SIT:0)|(s.desk?DESK:0), z=s.cab?s.z-h.L.z:s.z, yaw=Math.atan2(Math.sin(s.yaw),Math.cos(s.yaw)), key=[s.x.toFixed(2),s.y.toFixed(2),z.toFixed(2),yaw.toFixed(2),s.pitch.toFixed(2),f].join(); if(key!==sent&&ws?.readyState===1){sent=key; sentAt=now; const d=new DataView(new ArrayBuffer(16)); d.setFloat32(0,s.x,true); d.setFloat32(4,s.y,true); d.setFloat32(8,z,true); d.setInt16(12,Math.round(yaw*1e4),true); d.setInt8(14,Math.round(s.pitch*80)); d.setUint8(15,f); ws.send(d.buffer)}}
    board.update(); greet.update(body); for(const p of all.values()){const q=p.now=where(p,now-(skew??0)-LATE); p.body.root.visible=!!q; if(!q)continue; p.body.say(p.name,p.mic&&voice.talking(p.id)); p.body.typing=presence.on('dots')&&!voice.S.hushed.has(p.id)&&typers.typing(p.id,now)&&Math.hypot(q.x-s.x,q.y-s.y,q.z-s.z)<=TYPING_REACH; const car=fleet?.of(p.id)??fleet?.aside(p.id); p.drives=!!car; if(car){const o=car.o.position, hip=SEATS[car.kind]?.hip, seat=h.ride?.(), side=car.n.side===p.id?1:0; if(hip)v.set(side?-hip[0]:hip[0],0,hip[2]).applyQuaternion(car.o.quaternion).add(o); else v.copy(o); q.x=v.x; q.y=-v.z; q.z=o.y; p.body.ride(dt,car,h.cam,side,Math.atan2(Math.sin(q.yaw-car.r.yaw),Math.cos(q.yaw-car.r.yaw)),!!seat?.inside&&seat.car===car,seat?.inside&&seat.car===car?seat.light:0)} else if(q.seat=sitting(p,q,s),board.stand(p,q,dt,all),ps.hold(p,!!q.seat&&ps.plays(p.id),h.cam.position.distanceTo(p.body.root.position)),p.body.pose(dt,q,h.cam))sound.walker(q.x,q.y,q.z,p.body.sp>4.4,q.f&CAB?'stepscab':q.f&OPEN?'out':'stepsin')}
  }
  bubbles(s,now); own(dt,s); voice.update(dt); tick+=dt; if(tick>.12){tick=0; show()}}
// where somebody is, for guide.js. undefined when they left, null while there is no news yet
export const whereIs=id=>{const p=all.get(id); return p?p.now&&{x:p.now.x,y:p.now.y,z:p.now.z,car:!!(fleet?.of(id)??fleet?.aside(id))}:undefined};
export const dots=()=>live()?[...all.values()].filter(p=>p.now).map(p=>[p.now.x,p.now.y,p.now.z,colour(p.look)]):[];

// ---------------------------------------------------------------- the microphone button and V. a short press switches, a long press talks until you let go
let why='', held=0, was=false;
// whoever lets their voice reach further than usual hears about it when the microphone goes on, and again after a change
let warned=mix.NEAR; const warn=()=>{const m=mix.reach(); if(!voice.S.on||m===warned)return; warned=m; if(m>mix.NEAR)tell(`People up to ${m} m away can hear you`,7)}; let soon=0; mix.on(()=>{clearTimeout(soon); soon=setTimeout(warn,800)});
async function talk(yes){why=''; try{await voice.mic(yes); if(yes){window.watch?.('voice_on'); warn()}}catch(e){why=e?.name==='NotFoundError'?'No microphone found':e?.name==='NotAllowedError'?'The browser blocks the microphone. Allow it next to the address of this page.':'The microphone does not start'; tell(why,7)} show()}
function keys(){const v=e=>e.code==='KeyV'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.target.tagName!=='INPUT'; addEventListener('keydown',e=>{if(!v(e)||e.repeat||!live())return; held=e.timeStamp||1; was=voice.S.on; if(!was)talk(true)}); const up=t=>{if(!held)return; const long=t-held>350; held=0; if(was||long)talk(false)}; addEventListener('keyup',e=>{if(e.code==='KeyV')up(e.timeStamp)}); addEventListener('blur',()=>{if(held){held=0; talk(false)}})}

// ---------------------------------------------------------------- what the screen says. names come from strangers, so they are only ever set as text
export function tell(text,sec=4){news.push([text,performance.now()+sec*1000]); if(news.length>3)news.shift()}
const row=(text,kind)=>{const e=document.createElement('div'); e.textContent=text; e.className=kind; return e};
let open=null, seen=''; function show(){const now=performance.now(), n=all.size, on=voice.S.on; news=news.filter(x=>x[1]>now);
  const lines=[[state==='on'?n?n+1+' people here':'You are the first one here':aside?'You are in another tab or window':'Playing alone. Looking for the others.','n'],...(voice.talking()?[['You','t']]:[]),...[...all.values()].filter(p=>p.mic&&voice.talking(p.id)).slice(0,5).map(p=>[p.name,'t']),...news.map(x=>[x[0],'told'])], key=JSON.stringify(lines); if(key!==seen){seen=key; $('#who').replaceChildren(...lines.map(l=>row(...l)))}
  const b=$('#mic'); if(b){b.classList.toggle('off',!on); b.classList.toggle('talk',voice.talking()); b.setAttribute('aria-pressed',String(on)); b.setAttribute('aria-label',on?'Turn the microphone off':'Turn the microphone on')}
  $('#n').textContent=state==='on'?n+1:''; const k=JSON.stringify([me?.name,state,[...all.values()].map(p=>[p.id,p.name,voice.S.hushed.has(p.id)])]), box=$('#here');
  if(k!==list){list=k; note(); box.hidden=state!=='on'; const focus=document.activeElement?.dataset?.id; rows.clear(); box.replaceChildren(...box.hidden?[]:[line(0,me.name),...[...all.values()].map(p=>line(p.id,p.name))]); if(focus)box.querySelector(`[data-id="${focus}"]`)?.focus()}
  for(const [id,r] of rows){const p=all.get(id), far=p?p.now?Math.round(away(p))+' m':'':'You', t=p?!!p.mic&&voice.talking(id):voice.talking(); if(r.far.textContent!==far)r.far.textContent=far; if(r.bars.hidden===t)r.bars.hidden=!t; const dh=p?p.dh:wallet.ready()?wallet.balance():null, w=Number.isInteger(dh)?wallet.money(dh):'No wallet yet'; if(r.dh.textContent!==w)r.dh.textContent=w}}
// one person in the list: name, what is in their wallet while you point at them, moving bars while they speak, how far away, a button that walks you there, and a loudspeaker that mutes them
const rows=new Map(), icon=(n,c)=>`<svg class="i ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
function line(id,name){const r=document.createElement('div'), m=id&&voice.S.hushed.has(id); r.className='row p'+(m?' mute':''); r.innerHTML='<span></span><em class="dh">'+icon('wallet','')+'<b></b></em><div class="bars" hidden><i></i><i></i><i></i></div><small></small>'; r.firstChild.textContent=name; r.dataset.who=id; r.classList.toggle('open',open===id); rows.set(id,{row:r,dh:r.children[1].lastChild,bars:r.children[2],far:r.children[3]});
  if(id){const g=document.createElement('button'); g.type='button'; g.className='go'; g.dataset.id='go'+id; g.textContent='Go'; g.title='Walk there'; g.setAttribute('aria-label','Walk to '+name); g.onclick=()=>h.go(id,name); r.append(g);
    const q=document.createElement('button'); q.type='button'; q.dataset.id=id; q.setAttribute('aria-pressed',String(!m)); q.setAttribute('aria-label','Hear '+name); q.title=m?'Unmute':'Mute'; q.innerHTML=icon('snd','yes')+icon('sndoff','no'); q.onclick=()=>{voice.hush(id,!m); show()}; r.append(q)} return r}
export const debug={get state(){return state},get me(){return me},get body(){return body},all,voice,talk,get ws(){return ws}};
