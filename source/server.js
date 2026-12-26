// The rooms where visitors meet. rooms/wrangler.jsonc puts this file online as a Worker of its own, because a Pages site cannot hold rooms itself.
// The website sends whoever opens /ws here, see functions/ws.js.
// One Campus object is one room. It hands every visitor a character, passes positions on about 12 times a second, runs the elevator, keeps who drives which car and introduces browsers to each other for voice.
// Voices never pass through this file: they go from browser to browser, see voice.js.
import {DurableObject} from 'cloudflare:workers';
import {HZ,newLift,restoreLift,liftCall,liftMove,between,busy} from './lift.js';
import {LOOKS,tidy} from './looks.js';
import {Garage} from './fleet.js';
import {Hands} from './shake.js';
import {Pets} from './pet.js';
import {Boards} from './chess.js';
import {Tables,BEAT} from './tables.js';
import {Staff} from './staff.js';
import {mix,news} from './show.js';
import {WIDE} from './mix.js';
const MAX=32, TICK=80, POS=16, GONE=150e3, REACH=WIDE+12, STUN=[{urls:'stun:stun.cloudflare.com:3478'}];
const ANON=/^user_[a-z]{4}$/, known=n=>Number.isInteger(n)&&n>=0&&n<LOOKS, LETTERS='bcdfghjkmnpqrstvwxz';   // no vowels, so chance spells no rude words. REACH: no voice goes further than WIDE, and news is late, so a little more
const clean=s=>String(s??'').normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'').replace(/\s+/g,' ').trim().slice(0,18).trim();
const say=s=>String(s??'').normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'').replace(/\s+/g,' ').trim().slice(0,200).trim();

// nobody reaches this Worker from outside. only functions/ws.js of the website does
export default {fetch:()=>new Response('Not found',{status:404})};

export class Campus extends DurableObject{
  constructor(ctx,env){super(ctx,env); this.lift=newLift(); this.cars=new Garage(); this.hands=new Hands(); this.pets=new Pets(); this.boards=new Boards(); this.tables=new Tables(); this.beats=null; this.staff=new Staff(); this.moved=new Set(); this.budget=new Map(); this.chat=new Map(); this.timer=null; this.ice=null; this.last=0; this.told=0; this.phase=''; this.show=null;
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping','pong'));
    // the object sleeps while nobody moves. each socket carries its visitor, so nothing is lost
    this.all=new Map(); for(const ws of ctx.getWebSockets()){const p=ws.deserializeAttachment(); if(p)this.all.set(ws,p)}
    ctx.blockConcurrencyWhile(async()=>{this.lift=await restoreLift(ctx.storage); this.show=await ctx.storage.get('show')??null; this.staff=new Staff(await ctx.storage.get('staff')); if(this.all.size){this.cars=new Garage(await ctx.storage.get('cars')); this.cars.wake(new Set([...this.all.values()].map(p=>p.id))); this.cars.dirty=true; this.park(); const here=new Set([...this.all.values()].map(p=>p.id)); this.boards=new Boards(await ctx.storage.get('chess'),here); this.tables=new Tables(await ctx.storage.get('tables'),here); this.play([])}})}
  async fetch(){const {0:mine,1:ws}=new WebSocketPair(); this.sweep();
    if(this.ctx.getWebSockets().filter(w=>w.readyState===1).length>=MAX){ws.accept(); ws.close(4001,'full')} else this.ctx.acceptWebSocket(ws);
    return new Response(null,{status:101,webSocket:mine})}
  // disco mode: what plays and since when, see show.js. nothing a visitor sends may ever end up here
  async disco(o){const now=Date.now(); if(o){this.show=mix(this.show,o,now); if(this.show)await this.ctx.storage.put('show',this.show); else await this.ctx.storage.delete('show'); if(this.show)this.say(this.pets.clear()); this.tell({t:'disco',s:news(this.show,now)})}
    return {people:this.all.size,show:news(this.show,now)}}
  // everybody except one
  tell(o,but){const s=typeof o==='object'&&!(o instanceof ArrayBuffer)?JSON.stringify(o):o; for(const ws of this.all.keys())if(ws!==but)try{ws.send(s)}catch{}}
  keep(ws,p){this.all.set(ws,p); ws.serializeAttachment(p)}
  // a car that came to rest or changed its driver, so it survives a sleep
  park(){
    if(!this.cars.dirty)return;
    const next=this.cars.nextReturn(Date.now()), storage=this.ctx.storage;
    this.cars.dirty=false; storage.put('cars',this.cars.c);
    // One alarm for the room, even while all visitors stand still.
    if(next!==this.nextPark){
      this.nextPark=next;
      if(Number.isFinite(next))storage.setAlarm(next); else storage.deleteAlarm()
    }
  }
  alarm(){
    for(const i of this.cars.expired(Date.now()))this.tell({t:'park',i});
    this.nextPark=null; this.cars.dirty=true; this.park()
  }
  // where somebody stands, for the handshakes in shake.js and the cats in pet.js and the talks in staff.js. nobody does that at the wheel
  spot(id){const a=this.all.get(this.find(id))?.at; return !a||Object.values(this.cars.c).some(c=>c.by===id)?null:{x:a[0],y:a[1],z:a[5]&4?this.lift.z+a[2]:a[2],yaw:a[3]/1e4,f:a[5]}}
  say(list){for(const m of list)this.tell(m)}
  // the news of the chess tables, see chess.js. every one knows whom it is for, 0 means everybody
  send(list){for(const [to,m] of list){if(!to){this.tell(m); continue} const ws=this.find(to); if(ws)try{ws.send(JSON.stringify(m))}catch{}}}
  chess(list){this.send(list); if(this.boards.dirty){this.boards.dirty=false; this.ctx.storage.put('chess',this.boards.t)}}
  // the pool and the football tables, see tables.js. while somebody plays football the ball moves here, and the people near that table hear about it 30 times a second
  play(list){this.send(list); if(this.tables.dirty){this.tables.dirty=false; this.ctx.storage.put('tables',this.tables.t)} if(this.beats===null&&this.tables.live()){this.beaten=Date.now(); this.beats=setTimeout(()=>this.beat(),BEAT)}}
  near(i,m,not=0){const ids=this.tables.t[i].s.flatMap(q=>q?[q.id]:[]), at=this.all.get(this.find(ids[0])), s=JSON.stringify(m); for(const [ws,p] of this.all)if(p.id!==not&&(ids.includes(p.id)||at&&this.close(p,at,14)))try{ws.send(s)}catch{}}   // for a table and whoever is close to it
  beat(){const now=Date.now(), dt=Math.min(.1,(now-this.beaten)/1000); this.beaten=now; this.beats=null; const {out,ball}=this.tables.beat(dt,now);
    for(const [i,m] of ball)this.near(i,m);
    if(now-(this.rested??0)>5e3){this.rested=now; out.push(...this.tables.idle(now))} this.play(out)}
  // the guard and the cook, see staff.js. the time they lost in talks survives a sleep, or they would jump
  npc(list){this.say(list); if(this.staff.dirty){this.staff.dirty=false; this.ctx.storage.put('staff',this.staff.s)}}
  find(id){for(const [ws,p] of this.all)if(p.id===id)return ws; return null}
  // whoever has no login is user_ and four random letters, different for everybody in the room
  anon(){let n; do n='user_'+Array.from({length:4},()=>LETTERS[Math.floor(Math.random()*LETTERS.length)]).join(''); while([...this.all.values()].some(p=>p.name===n)); return n}
  // a visitor may send 40 messages a second, with some room for a start
  allow(ws){const now=Date.now(), b=this.budget.get(ws)??{n:300,t:now}; b.n=Math.min(300,b.n+(now-b.t)*.04)-1; b.t=now; this.budget.set(ws,b); return b.n>0}
  // up to five chat messages in a burst, then about one every 0.7 s
  chatOk(ws){const now=Date.now(), b=this.chat.get(ws)??{n:5,t:now}; b.n=Math.min(5,b.n+Math.max(0,now-b.t)/700); b.t=now; this.chat.set(ws,b); if(b.n<1)return false; b.n-=1; return true}
  // near enough to introduce two browsers? a floor counts more than twice, like away() in crowd.js. whoever never said where they stand is near nobody
  close(p,q,far=REACH){if(!p.at||!q.at)return false; const z=a=>a[5]&4?this.lift.z+a[2]:a[2]; return Math.hypot(p.at[0]-q.at[0],p.at[1]-q.at[1],(z(p.at)-z(q.at))*2.2)<far}
  // a call shows both network addresses, so it needs somebody near and a microphone that is on. hanging up always works, and a refused caller hears no
  rtc(ws,p,o){const to=this.find(o.to), q=to&&this.all.get(to), end=o.kind==='bye'||o.kind==='no', ok=q&&(end||this.close(p,q)&&(o.kind!=='offer'||p.mic||q.mic)); if(!ok&&o.kind!=='offer')return; try{ok?to.send(JSON.stringify({t:'rtc',from:p.id,n:o.n,kind:o.kind,data:o.data})):ws.send(JSON.stringify({t:'rtc',from:o.to,n:o.n,kind:'no'}))}catch{}}
  async webSocketMessage(ws,m){
    if(!this.allow(ws))return this.drop(ws,4002,'too fast');
    const p=this.all.get(ws);
    if(typeof m!=='string'){if(p&&m.byteLength===POS)this.move(ws,p,m); return}
    if(m.length>16e3)return; let o; try{o=JSON.parse(m)}catch{return} if(!o||typeof o!=='object')return;
    if(o.t==='hello')return p||this.hello(ws,o); if(!p)return;
    if(o.t==='name'){const n=clean(o.name)||(ANON.test(p.name)?p.name:this.anon()); if(n!==p.name){p.name=n; this.keep(ws,p); this.tell({t:'name',id:p.id,name:n}); this.chess(this.boards.name(p.id,n)); this.play(this.tables.name(p.id,n,Date.now()))}}
    else if(o.t==='look'){if(known(o.look)){p.look=o.look; p.style=tidy(o.style); this.keep(ws,p); this.tell({t:'look',id:p.id,look:p.look,style:p.style},ws)}}   // somebody changed
    else if(o.t==='mic'){p.mic=o.on===true; this.keep(ws,p); this.tell({t:'mic',id:p.id,on:p.mic},ws)}
    else if(o.t==='door'){if(Number.isInteger(o.i)&&o.i>=0&&o.i<1000)this.tell({t:'door',i:o.i,on:o.on===true},ws)}
    else if(o.t==='lift'){if(Number.isInteger(o.k)&&HZ[o.k]!==undefined){liftCall(this.lift,o.k); this.sayLift(); this.wake()}}
    else if(o.t==='car'){const m=this.cars.news(p.id,o,Date.now()); if(m){this.tell(m,ws); this.park()}}   // at once, not with the next tick. at 100 km/h every moment counts
    else if(o.t==='seat'){const [all,one]=this.cars.seat(p.id,o,Date.now()); if(all)this.tell(all); if(one)ws.send(JSON.stringify(one)); this.park()}
    else if(o.t==='hit'){const m=this.cars.hit(o,Date.now()), to=m&&m[0]!==p.id&&this.find(m[0]); if(to)try{to.send(JSON.stringify(m[1]))}catch{}}
    else if(o.t==='noise'){const m=this.cars.noise(p.id,o,Date.now()); if(m)this.tell(m,ws)}
    else if(o.t==='shake'){if(Number.isInteger(o.to)&&this.find(o.to))this.say(o.no===true?this.hands.stop(p.id,o.to,Date.now()):this.hands.want(p.id,o.to,id=>this.pets.has(id,Date.now())?null:this.spot(id),Date.now()))}
    else if(o.t==='pet')this.say(o.no===true?this.pets.stop(p.id):news(this.show,Date.now())||this.hands.busy(p.id,Date.now())?[]:this.pets.want(p.id,o,id=>this.spot(id),Date.now()))
    else if(o.t==='chess'){const now=Date.now(); this.chess(o.do==='sit'?this.boards.sit(p.id,p.key,p.name,o.i,o.s,now):o.do==='up'?this.boards.leave(p.id,now):this.boards.hear(p.id,o,now))}
    else if(o.t==='play'&&o.do==='aim'){const m=this.tables.aim(p.id,o); if(m)this.near(...m,p.id)}
    else if(o.t==='play'){const now=Date.now(); this.play(o.do==='sit'?this.tables.sit(p.id,p.key,p.name,o.i,o.s,now):o.do==='up'?this.tables.leave(p.id,now):this.tables.hear(p.id,o,now))}
    else if(o.t==='npc')this.npc(o.no===true?this.staff.stop(p.id,Date.now()):this.staff.want(p.id,o.i,o.n,id=>this.spot(id),Date.now()))
    else if(o.t==='chat'){const text=say(o.text); if(text&&this.chatOk(ws))this.tell({t:'chat',id:p.id,name:p.name,text})}
    else if(o.t==='rtc')this.rtc(ws,p,o);
    else if(o.t==='ice')ws.send(JSON.stringify({t:'ice',servers:await this.servers()}))}
  hello(ws,o){const key=typeof o.key==='string'&&/^[\w-]{16,40}$/.test(o.key)?o.key:''; if(key)for(const [old,q] of this.all)if(q.key===key)this.drop(old,4004,'again');   // the same page after a lost connection. its old self would sit in the car for minutes
    const used=[...this.all.values()]; let id; do id=1+Math.floor(Math.random()*65535); while(used.some(p=>p.id===id));
    // a random character, and nobody gets a twin while other characters are free. whoever chose one, or lost the connection, says which
    const count=Array(LOOKS).fill(0); for(const p of used)count[p.look]++; const least=Math.min(...count), free=count.flatMap((n,i)=>n===least?[i]:[]);
    const look=known(o.look)?o.look:free[Math.floor(Math.random()*free.length)];
    const p={id,look,style:known(o.look)?tidy(o.style):null,name:clean(o.name)||this.anon(),mic:false,at:null}, open=({key,...q})=>q, chess=this.boards.back(key,id,p.name,Date.now()), play=this.tables.back(key,id,p.name,Date.now());   // whoever lost the connection in a game of chess gets the seat back
    ws.send(JSON.stringify({t:'welcome',id,look,style:p.style,name:p.name,people:used.map(open),lift:this.news(),cars:this.cars.list(),disco:news(this.show,Date.now()),pets:this.pets.list(Date.now(),Date.now()),chess:this.boards.list(),play:this.tables.list(Date.now()),npc:this.staff.list()})); this.keep(ws,{...p,key}); this.tell({t:'join',p},ws); this.chess(chess); this.play(play)}
  move(ws,p,b){const d=new DataView(b), at=[d.getFloat32(0,true),d.getFloat32(4,true),d.getFloat32(8,true),d.getInt16(12,true),d.getInt8(14),d.getUint8(15)]; if(!at.slice(0,3).every(v=>Math.abs(v)<2000))return; p.at=at; this.moved.add(ws); this.wake()}
  wake(){if(this.timer===null){this.last=Date.now(); this.timer=setTimeout(()=>this.tick(),TICK)}}
  tick(){const now=Date.now(), L=this.lift; let dt=Math.min(1,(now-this.last)/1000); this.last=now;
    const who=[...this.moved].filter(ws=>this.all.has(ws)); this.moved.clear();
    if(who.length){const b=new ArrayBuffer(4+who.length*18), d=new DataView(b); d.setUint32(0,now%2**32,true); who.forEach((ws,i)=>{const p=this.all.get(ws), o=4+i*18, a=p.at; ws.serializeAttachment(p); d.setUint16(o,p.id,true); for(let k=0;k<3;k++)d.setFloat32(o+2+k*4,a[k],true); d.setInt16(o+14,a[3],true); d.setInt8(o+16,a[4]); d.setUint8(o+17,a[5])}); this.tell(b); this.say(this.hands.moved(id=>this.spot(id),now)); this.say(this.pets.moved(id=>this.spot(id),now)); this.chess(this.boards.moved(id=>this.spot(id),now)); this.play(this.tables.moved(id=>this.spot(id),now)); this.npc(this.staff.moved(id=>this.spot(id),now))}
    if(busy(L)){const held=()=>[...this.all.values()].some(p=>p.at&&between(L,p.at[0],p.at[1],p.at[5]&4?L.z+p.at[2]:p.at[2])); while(dt>0){liftMove(L,Math.min(dt,.02),held); dt-=.02}
      const f=[L.go,L.at,L.hold>0,L.q].join('|'); if(f!==this.phase||now-this.told>400){this.phase=f; this.sayLift(now)} if(!busy(L))this.ctx.storage.put('at',L.at)}
    this.timer=null; if(this.moved.size||who.length||busy(L))this.timer=setTimeout(()=>this.tick(),TICK); if(now-(this.swept??0)>30e3){this.sweep(); this.play(this.tables.idle(now))}}
  news(){return {...this.lift,t:Date.now()%2**32}}
  sayLift(now=Date.now()){this.told=now; this.tell({t:'lift',s:this.news()})}
  // a laptop that went to sleep never says goodbye. every page sends a ping, so silence means it is gone
  sweep(){const now=this.swept=Date.now(); for(const ws of this.ctx.getWebSockets()){const a=this.ctx.getWebSocketAutoResponseTimestamp(ws)?.getTime()??0, b=this.budget.get(ws)?.t??0, t=Math.max(a,b); if(t&&now-t>GONE)this.drop(ws,4003,'silent')}}
  drop(ws,code,why){this.left(ws); try{ws.close(code,why)}catch{}}
  left(ws){const p=this.all.get(ws); this.all.delete(ws); this.moved.delete(ws); this.budget.delete(ws); this.chat.delete(ws); if(!p)return; this.hands.left(p.id); this.pets.left(p.id); this.npc(this.staff.stop(p.id,Date.now())); this.tell({t:'leave',id:p.id}); for(const m of this.cars.left(p.id,Date.now()))this.tell(m); this.chess(this.boards.left(p.id,Date.now())); this.play(this.tables.left(p.id,Date.now())); if(!this.all.size)this.cars.empty(); this.park()}
  webSocketClose(ws,code){this.left(ws); try{ws.close(code===1005||code===1006?1000:code)}catch{}}
  webSocketError(ws){this.left(ws)}
  // some networks, like a school or a phone provider, block voices between browsers. a TURN key from Cloudflare helps there. without one, most people still hear each other
  async servers(){const {TURN_KEY_ID:id,TURN_KEY_TOKEN:key}=this.env; if(!id||!key)return STUN; if(this.ice&&Date.now()-this.ice.t<6*36e5)return this.ice.list;
    try{const r=await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${id}/credentials/generate-ice-servers`,{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:'{"ttl":86400}'}); if(!r.ok)throw new Error('TURN '+r.status);
      const list=[(await r.json()).iceServers].flat().map(s=>({...s,urls:[s.urls].flat().filter(u=>!/:53(\?|$)/.test(u))})); this.ice={t:Date.now(),list}; return list}catch(e){console.error(e.message); return STUN}}
}
