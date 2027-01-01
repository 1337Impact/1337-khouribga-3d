// The rooms where visitors meet. rooms/wrangler.jsonc puts this file online as a Worker of its own, because a Pages site cannot hold rooms itself.
// The website sends whoever opens /ws here, see functions/ws.js.
// One Campus object is one room. It hands every visitor a character, passes positions on about 12 times a second, runs the elevator, keeps who drives which car and introduces browsers to each other for voice.
// Voices never pass through this file: they go from browser to browser, see voice.js.
// It also counts the money. bank.js holds the rules and the database, and a page only asks.
import {DurableObject} from 'cloudflare:workers';
import {HZ,newLift,restoreLift,liftCall,liftMove,between,busy} from './lift.js';
import {LOOKS,tidy} from './looks.js';
import {Garage,PARKED} from './fleet.js';
import {Hands} from './shake.js';
import {EMOTES,isEmote,isSocial,Social} from './emote_core.js';
import {Pets} from './pet.js';
import {Fights} from './fight.js';
import {Boards} from './chess.js';
import {Tables,BEAT} from './tables.js';
import {Couches,inside as hall} from './couch.js';
import {Tunes,wish,PRICE as SONG} from './tune.js';
import {Staff} from './staff.js';
import {ChatTimeouts} from './chat_timeout.js';
import {JevBudget} from './jev_budget.js';
import {localAbuse} from './local_abuse.js';
import {moderate} from './moderation.js';
import {Bans} from './ban.js';
import {Fair} from './fair.js';
import {knock,line,alone,FULL} from './door.js';
import {mix,news,knob,atScreen,PRICE,TIME} from './show.js';
import {WIDE} from './mix.js';
import {Bank,secret,who,visit,work,played,went,spend,refund,counts,placeAt,inside,ALL,MINUTE,GAP,SAVE,STAY,WALK,MAC_DAY,PAY} from './bank.js';
import CAT from './items.json';
const MAX=32, HOME=20, MUTE=20e3, TICK=80, POS=16, GONE=150e3, REACH=WIDE+12, STUN=[{urls:'stun:stun.cloudflare.com:3478'}], DESK=32;
// HOME: how many of the 32 places one address can take. a school shares one address, so whoever comes after that lands in the next room, and a script cannot fill a room alone. MUTE: how long a line may stay open without a hello
const ANON=/^user_[a-z]{4}$/, known=n=>Number.isInteger(n)&&n>=0&&n<LOOKS, LETTERS='bcdfghjkmnpqrstvwxz';   // no vowels, so chance spells no rude words. REACH: no voice goes further than WIDE, and news is late, so a little more
// only words and numbers count: a json object like {"toString":"x"} makes String() throw, and nobody is called [object Object]
const str=s=>typeof s==='string'||typeof s==='number'?String(s):'';
const clean=s=>str(s).normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'').replace(/\s+/g,' ').trim().slice(0,18).trim();
const open=({key,bank,chatId,device,born,tour,mac,label,...q})=>q, login=p=>ANON.test(p.name)?null:p.name;   // what others may know of a visitor. never which wallet is theirs, only how much is in it
const say=s=>str(s).normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'').replace(/\s+/g,' ').trim().slice(0,200).trim();

// One object for each address, so a new room does not help. it lives only while somebody knocks, and writes down a bucket only when it runs low
export class Door extends DurableObject{
  constructor(ctx,env){super(ctx,env); this.b=null; ctx.blockConcurrencyWhile(async()=>{this.b=await ctx.storage.get('b')??null})}
  async knock(){const now=Date.now(), {ok,...b}=knock(this.b,now); this.b=b; if(ok&&b.n<FULL/2){this.ctx.storage.put('b',b); if(!await this.ctx.storage.getAlarm())this.ctx.storage.setAlarm(now+600e3)} return ok}
  alarm(){return this.ctx.storage.deleteAll()}
}

// nobody reaches this Worker from outside. only functions/ws.js of the website does
export default {fetch:()=>new Response('Not found',{status:404})};

// One private object per environment. Synchronous SQLite reserves both limits
// together, so switching rooms or opening another tab cannot reset a budget.
export class JevLimits extends DurableObject{
  reserve(browser,network){
    this.budget??=new JevBudget(this.ctx.storage.sql);
    return this.budget.reserve(browser,network,Date.now());
  }
}

export class Campus extends DurableObject{
  constructor(ctx,env){super(ctx,env); this.lift=newLift(); this.cars=new Garage(); this.hands=new Hands(); this.social=new Social(); this.emo=new Map(); this.eb=new Map(); this.pets=new Pets(); this.fights=new Fights(); this.boards=new Boards(); this.tables=new Tables(); this.screens=new Couches(); this.beats=null; this.staff=new Staff(); this.moved=new Set(); this.budget=new Map(); this.chat=new Map(); this.pending=new Map(); this.timer=null; this.ice=null; this.last=0; this.told=0; this.phase=''; this.show=null; this.tunes=new Tunes(); this.bank=env.DB?new Bank(env.DB):null; this.bans=new Bans(env.DB); this.fair=new Fair(); this.pulled=new WeakMap(); this.greeting=new WeakSet(); this.best=null; this.births={n:60,t:Date.now()}; this.purses=new WeakMap(); this.stays=new WeakMap(); this.chairs();
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping','pong'));
    // the object sleeps while nobody moves. each socket carries its visitor, so nothing is lost
    this.all=new Map(); for(const ws of ctx.getWebSockets()){const p=ws.deserializeAttachment(); if(p&&p.id!==undefined)this.all.set(ws,p)}   // {born} only: a socket that never said hello is no visitor
    ctx.blockConcurrencyWhile(async()=>{this.lift=await restoreLift(ctx.storage); this.show=await ctx.storage.get('show')??null; this.tunes=new Tunes(await ctx.storage.get('tunes')); this.staff=new Staff(await ctx.storage.get('staff')); if(this.all.size){this.cars=new Garage(await ctx.storage.get('cars')); this.cars.wake(new Set([...this.all.values()].map(p=>p.id))); this.cars.dirty=true; this.park(); const here=new Set([...this.all.values()].map(p=>p.id)); this.boards=new Boards(await ctx.storage.get('chess'),here); this.chairs(); this.tables=new Tables(await ctx.storage.get('tables'),here); this.play([]); this.screens=new Couches(await ctx.storage.get('ps'),here); this.ps([])}})}
  async fetch(request){
    const home=line(request.headers.get('X-Campus-IP')||'unknown'), network=await who('network:'+home);
    if(this.bans.due(Date.now()))await this.police();
    const {0:mine,1:ws}=new WebSocketPair(); this.sweep();
    const open=w=>w.readyState===1, born=Date.now(), tags=[network,'since:'+born]; if(request.headers.get('X-Campus-Test')==='1')tags.push('test'); if(alone(home,this.env.SHARED_IPS))tags.push('alone');
    if(this.ctx.getWebSockets().filter(open).length>=MAX||this.ctx.getWebSockets(network).filter(open).length>=HOME){ws.accept(); ws.close(4001,'full')} else{this.ctx.acceptWebSocket(ws,tags); ws.serializeAttachment({born})}
    return new Response(null,{status:101,webSocket:mine})}
  // disco mode: what plays and since when, see show.js. what a visitor sends comes here only through party() and dj() below
  async disco(o){const now=Date.now(); if(o){this.show=mix(this.show,o,now); if(this.show)await this.ctx.storage.put('show',this.show); else await this.ctx.storage.delete('show'); if(this.show)this.say(this.pets.clear()); this.tell({t:'disco',s:news(this.show,now)})}
    return {people:this.all.size,show:news(this.show,now)}}
  // YouTube in the playgrounds, see tune.js. how loud somebody hears it is up to their page, so everybody gets the news
  tuned(){this.ctx.storage.put('tunes',this.tunes.t); this.tell({t:'tune',s:this.tunes.news(Date.now())})}
  // the PlayStation somebody sits at, or -1. whoever says so from somewhere else does not count
  screen(p){const i=this.screens.seat(p.id)?.[0]??-1; return i>=0&&hall(i,this.spot(p.id),.8)?i:-1}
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
  // where somebody stands, for the handshakes in shake.js, the cats in pet.js, the blows in fight.js and the talks in staff.js. nobody does that in a car
  spot(id){const a=this.all.get(this.find(id))?.at; return !a||this.cars.sits(id)?null:{x:a[0],y:a[1],z:a[5]&4?this.lift.z+a[2]:a[2],yaw:a[3]/1e4,f:a[5]}}
  say(list){for(const m of list)this.tell(m)}
  // the news of the chess tables, see chess.js. every one knows whom it is for, 0 means everybody
  send(list){for(const [to,m] of list){if(!to){this.tell(m); continue} const ws=this.find(to); if(ws)try{ws.send(JSON.stringify(m))}catch{}}}
  chess(list){this.send(list); if(this.boards.dirty){this.boards.dirty=false; this.ctx.storage.put('chess',this.boards.t)}}
  // the pool and the football tables, see tables.js. while somebody plays football the ball moves here, and the people near that table hear about it 30 times a second
  play(list){this.send(list); if(this.tables.dirty){this.tables.dirty=false; this.ctx.storage.put('tables',this.tables.t)} if(this.beats===null&&this.tables.live()){this.beaten=Date.now(); this.beats=setTimeout(()=>this.beat(),BEAT)}}
  // the PlayStations, see couch.js. the games run on the pages of the two who play
  ps(list){this.send(list); if(this.screens.dirty){this.screens.dirty=false; this.ctx.storage.put('ps',this.screens.t)}}
  // people at a game keep their hands to themselves
  plays(id){return !!(this.tables.seat(id)||this.screens.seat(id))}
  near(i,m,not=0){const ids=this.tables.t[i].s.flatMap(q=>q&&!q.gone?[q.id]:[]), at=ids.map(id=>this.all.get(this.find(id))).find(p=>p?.at), s=JSON.stringify(m); for(const [ws,p] of this.all)if(p.id!==not&&(ids.includes(p.id)||at&&this.close(p,at,14)))try{ws.send(s)}catch{}}   // for a table and whoever is close to it
  beat(){const now=Date.now(), dt=Math.min(.1,(now-this.beaten)/1000); this.beaten=now; this.beats=null; const {out,ball}=this.tables.beat(dt,now);
    for(const [i,m] of ball)this.near(i,m);
    if(now-(this.rested??0)>5e3){this.rested=now; out.push(...this.tables.idle(now))} this.play(out)}
  chairs(){this.boards.done=(...end)=>this.game(...end)}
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
  async checkText(field,text,ws,visitor,sent){
    if(!text)return 'allow';
    if(localAbuse(text))return 'block';
    this.timeouts??=new ChatTimeouts(this.ctx.storage.sql);
    if(this.timeouts.review(visitor,false,sent,Date.now()))return 'timeout';
    try{
      const limits=this.env.JEV_LIMITS, network=this.ctx.getTags(ws)[0]||'unknown';
      const allowed=await limits.get(limits.idFromName('moderation')).reserve(visitor,network);
      if(!allowed)return 'limited';
      if(!this.all.has(ws)||this.timeouts.review(visitor,false,sent,Date.now()))return 'timeout';
      return await moderate(this.env.OPENROUTER_API_KEY,field,text);
    }catch{return 'unavailable'}
  }
  // Wait for the previous decision before spending tokens on another message.
  // Bound the queue during upstream delays. Movement never waits.
  review(ws,p,field,text){
    const sent=Date.now(), queue=this.pending.get(ws)??{depth:0};
    if(queue.depth>=5){
      this.post(ws,{t:'chat',id:0,name:'Campus',text:'Too many pending messages. Please slow down.'});
      return;
    }
    queue.depth++;
    queue.ready=Promise.resolve(queue.ready).then(()=>{
      if(this.all.get(ws)===p)return this.publish(ws,p,field,text,sent);
    }).finally(()=>{if(--queue.depth===0)this.pending.delete(ws)});
    this.pending.set(ws,queue);
    return queue.ready;
  }
  async publish(ws,p,field,text,sent){
    const visitor=p.chatId??p.bank??('session:'+p.id);
    const result=await this.checkText(field,text,ws,visitor,sent);
    if(field==='chat'){
      this.timeouts??=new ChatTimeouts(this.ctx.storage.sql);
      const notice=this.timeouts.review(visitor,result==='block',sent,Date.now());
      if(notice){
        if(this.all.get(ws)===p)this.post(ws,{t:'chat',id:0,name:'Campus',text:notice});
        return;
      }
    }
    if(this.all.get(ws)!==p)return;
    if(result!=='allow'){
      const reason=result==='block'?'Please rephrase.':result==='limited'?'Moderation limit reached. Try again later.':
        result==='timeout'?'Wait until your chat timeout ends.':'Moderation unavailable. Try again later.';
      this.post(ws,{t:'chat',id:0,name:'Campus',text:(field==='chat'?'Message not sent. ':'Name not changed. ')+reason});
    }else if(field==='chat')this.tell({t:'chat',id:p.id,name:p.name,text});
    else {
      if(!text)text=ANON.test(p.name)?p.name:this.anon();
      if(text===p.name)return;
      if(this.banned(ws,p.chatId??p.bank,text))return;
      p.name=text; this.keep(ws,p); this.tell({t:'name',id:p.id,name:text});
      this.chess(this.boards.name(p.id,text));
      this.play(this.tables.name(p.id,text,Date.now()));
      this.ps(this.screens.name(p.id,text,Date.now()));
      if(p.bank&&this.purseOk(ws))this.label(p);
    }
  }
  // whoever is on the list in ban.js goes, at the next look after you add a name
  async police(){await this.bans.read(Date.now()); if(this.bans.any)for(const [ws,p] of [...this.all])this.banned(ws,p.chatId??p.bank,p.name)}
  banned(ws,id,...names){if(!this.bans.hit(id,...names))return false; this.post(ws,{t:'chat',id:0,name:'Campus',text:'You are banned from this campus.'}); this.drop(ws,4005,'banned'); return true}
  // the browser is known before anybody hears that somebody came. all tabs of a browser share one wallet, and one browser is one visitor
  async greet(ws,o){if(this.greeting.has(ws))return; this.greeting.add(ws); const key=typeof o.key==='string'&&/^[\w-]{16,40}$/.test(o.key)?o.key:'', wallet=secret(o.bank), id=await who(wallet?o.bank:key||crypto.randomUUID()), device=await this.device(ws,o.device);
    if(ws.readyState>1||this.bans.any&&this.banned(ws,wallet?id:null,clean(o.name))||!this.only(ws,id,key,o.take===true,device))return; return this.hello(ws,o,key,id,wallet,device)}
  // a private window keeps its secrets, so there the same kind of device behind the same address counts as the same visitor. not where many people share an address, see alone in door.js
  async device(ws,d){const tags=this.ctx.getTags?.(ws)??[]; return tags.includes('alone')&&!tags.includes('test')&&typeof d==='string'&&d.length>7?who(tags[0]+d.slice(0,300)):''}
  // take: somebody pressed the button in this tab, so it wins and the other one stops. a tab that only lost its line never says take, or two tabs would throw each other out for ever. never do this by address: a whole school shares one
  only(ws,id,key,take,device=''){const others=[...this.all].filter(([w,q])=>w!==ws&&((q.chatId??q.bank)===id||device&&q.device===device)&&!(key&&q.key===key)); if(others.length&&!take){this.drop(ws,4006,'another tab'); return false} for(const [w] of others)this.drop(w,4006,'another tab'); return true}
  async webSocketMessage(ws,m){
    if(!this.allow(ws))return this.drop(ws,4002,'too fast');
    if(this.bans.due(Date.now()))this.police();
    const p=this.all.get(ws);
    if(typeof m!=='string'){if(p&&m.byteLength===POS)this.move(ws,p,m); return}
    if(m.length>16e3)return; let o; try{o=JSON.parse(m)}catch{return} if(!o||typeof o!=='object')return;
    if(o.t==='hello')return p||this.greet(ws,o); if(!p)return;
    if(o.t==='name'&&this.chatOk(ws))return this.review(ws,p,'displayName',clean(o.name));
    else if(o.t==='look'){if(known(o.look)){p.look=o.look; p.style=tidy(o.style); this.keep(ws,p); this.tell({t:'look',id:p.id,look:p.look,style:p.style},ws)}}   // somebody changed
    else if(o.t==='mic'){p.mic=o.on===true; this.keep(ws,p); this.tell({t:'mic',id:p.id,on:p.mic},ws)}
    else if(o.t==='door'){if(Number.isInteger(o.i)&&o.i>=0&&o.i<1000)this.tell({t:'door',i:o.i,on:o.on===true},ws)}
    else if(o.t==='lift'){if(Number.isInteger(o.k)&&HZ[o.k]!==undefined){liftCall(this.lift,o.k); this.sayLift(); this.wake()}}
    else if(o.t==='car'){this.steer(ws,p,o)}   // at once, not with the next tick. at 100 km/h every moment counts
    else if(o.t==='seat'){if(o.on===true&&!this.beside(ws,p,o.i))return this.post(ws,o.s===1?{t:'beside',i:o.i,no:true,who:this.cars.c[o.i]?.side||0}:{t:'seat',i:o.i,no:true,by:this.cars.c[o.i]?.by||0}); const [all,one]=this.cars.seat(p.id,o,Date.now()); if(all)this.tell(all); if(one)ws.send(JSON.stringify(one)); this.park()}
    else if(o.t==='hit'){if(!this.rams(ws,p,o))return; const m=this.cars.hit(o,Date.now()), to=m&&m[0]!==p.id&&this.find(m[0]); if(to)try{to.send(JSON.stringify(m[1]))}catch{}}
    else if(o.t==='noise'){const m=this.cars.noise(p.id,o,Date.now()); if(m)this.tell(m,ws)}
    // social actions and emotes join the existing busy rules; sitting at a table or screen keeps its own rule (you may change seats)
    else if(o.t==='shake'){const now=Date.now(); if(Number.isInteger(o.to)&&this.find(o.to))this.say(o.no===true?this.hands.stop(p.id,o.to,now):this.hands.want(p.id,o.to,id=>this.pets.has(id,now)||this.fights.down(id,now)||this.plays(id)||this.social.busy(id,now)||(this.emo.get(id)?.until??0)>now?null:this.spot(id),now))}
    else if(o.t==='pet'){const now=Date.now(); this.say(o.no===true?this.pets.stop(p.id):news(this.show,now)||this.hands.busy(p.id,now)||this.fights.down(p.id,now)||this.plays(p.id)||this.social.busy(p.id,now)||(this.emo.get(p.id)?.until??0)>now?[]:this.pets.want(p.id,o,id=>this.spot(id),now))}
    else if(o.t==='punch'){const now=Date.now(), list=this.fights.want(p.id,o.to,{kick:o.kick===true,left:o.left===true},id=>this.spot(id),id=>this.pets.has(id,now)||this.hands.busy(id,now)||this.plays(id)||this.social.busy(id,now)||(this.emo.get(id)?.until??0)>now,now); this.say(list); for(const m of list)if(m.fall){this.say(this.hands.end(o=>o.a===m.b||o.b===m.b)); this.say(this.social.stop(m.b,undefined,now)); this.emo.delete(m.b)}}   // whoever falls takes the hand back
    else if(o.t==='chess'){const now=Date.now(); this.chess(o.do==='sit'?this.boards.sit(p.id,p.key,p.name,o.i,o.s,now):o.do==='up'?this.boards.leave(p.id,now):this.boards.hear(p.id,o,now))}
    else if(o.t==='ps'){const now=Date.now(); this.ps(o.do==='sit'?this.fights.down(p.id,now)||this.hands.busy(p.id,now)||this.pets.has(p.id,now)||this.social.busy(p.id,now)||(this.emo.get(p.id)?.until??0)>now?[]:this.screens.sit(p.id,p.name,o.i,now):o.do==='up'?this.screens.leave(p.id,now):o.do==='watch'?this.screens.watch(p.id,o.i,o.on===true,id=>this.spot(id)):this.screens.hear(p.id,o,now))}
    else if(o.t==='play'&&o.do==='aim'){const m=this.tables.aim(p.id,o); if(m)this.near(...m,p.id)}
    else if(o.t==='play'){const now=Date.now(); this.play(o.do==='sit'&&(this.fights.down(p.id,now)||this.hands.busy(p.id,now)||this.pets.has(p.id,now)||this.social.busy(p.id,now)||(this.emo.get(p.id)?.until??0)>now)?[]:o.do==='sit'?this.tables.sit(p.id,p.key,p.name,o.i,o.s,now):o.do==='up'?this.tables.leave(p.id,now):this.tables.hear(p.id,o,now))}
    else if(o.t==='npc')this.npc(o.no===true?this.staff.stop(p.id,Date.now()):this.staff.want(p.id,o.i,o.n,id=>this.spot(id),Date.now()))
    else if(o.t==='chat'){const text=say(o.text); if(text&&this.chatOk(ws))return this.review(ws,p,'chat',text)}
    else if(o.t==='buy')await this.buy(ws,p,o);
    else if(o.t==='emote')this.emote(ws,p,o);
    else if(o.t==='social')this.socialMsg(ws,p,o);
    else if(o.t==='dj')await this.dj(p,o);
    else if(o.t==='tune')this.tune(p,o);
    else if(o.t==='mac')await this.mac(ws,p,o);
    else if(o.t==='rich')await this.rich(ws,p);
    else if(o.t==='rtc')this.rtc(ws,p,o);
    else if(o.t==='ice')ws.send(JSON.stringify({t:'ice',servers:await this.servers()}))}
  hello(ws,o,key,chatId,wallet,device){if(key)for(const [old,q] of this.all)if(q.key===key)this.drop(old,4004,'again');   // the same page after a lost connection. its old self would sit in the car for minutes
    const used=[...this.all.values()]; let id; do id=1+Math.floor(Math.random()*65535); while(used.some(p=>p.id===id));
    // a random character, and nobody gets a twin while other characters are free. whoever chose one, or lost the connection, says which
    const count=Array(LOOKS).fill(0); for(const p of used)count[p.look]++; const least=Math.min(...count), free=count.flatMap((n,i)=>n===least?[i]:[]);
    const look=known(o.look)?o.look:free[Math.floor(Math.random()*free.length)];
    const p={id,look,style:known(o.look)?tidy(o.style):null,name:this.anon(),mic:false,at:null}, chess=this.boards.back(key,id,p.name,Date.now()), play=this.tables.back(key,id,p.name,Date.now());   // whoever lost the connection in a game of chess gets the seat back
    ws.send(JSON.stringify({t:'welcome',id,look,style:p.style,name:p.name,people:used.map(open),lift:this.news(),cars:this.cars.list(),disco:news(this.show,Date.now()),tune:this.tunes.news(Date.now()),pets:this.pets.list(Date.now(),Date.now()),chess:this.boards.list(),play:this.tables.list(Date.now()),ps:this.screens.list(Date.now()),npc:this.staff.list()})); this.keep(ws,{...p,key,chatId,device,born:Date.now()}); this.tell({t:'join',p},ws); this.chess(chess); this.play(play);
    // Let visitors walk under a safe name while we check their chosen one.
    const name=clean(o.name), visitor=this.all.get(ws);
    return Promise.all([this.purse(ws,wallet?chatId:null),name&&this.review(ws,visitor,'displayName',name)])}
  move(ws,p,b){const d=new DataView(b), at=[d.getFloat32(0,true),d.getFloat32(4,true),d.getFloat32(8,true),d.getInt16(12,true),d.getInt8(14),d.getUint8(15)]; if(!at.slice(0,3).every(v=>Math.abs(v)<2000)||!this.honest(ws,p,at))return; const f=p.at?.[5]; p.at=at; if(f!==at[5])this.keep(ws,p); this.moved.add(ws); this.wake(); if(this.social.open.length||this.social.on.length){const out=this.social.moved(i=>this.spot(i),Date.now()); if(out.length)this.say(out)} if(p.bank&&p.tour!==ALL&&!(at[5]&4))this.walks(ws,p,at)}
  // ---------------------------------------------------------------- no flying, see fair.js. whoever moves in a way that no page can stays where they were for everybody else, and their page hears where that is
  tested(ws){return !!this.ctx.getTags?.(ws).includes('test')}   // only the tests on a computer jump around, see functions/ws.js
  // whoever has just come back from a lost line still sits in the car, wherever that is
  fresh(ws){return Date.now()-(+this.ctx.getTags?.(ws)[1]?.slice(6)||0)<1e4}
  honest(ws,p,at){if(this.tested(ws))return true; const now=Date.now(), i=this.cars.where(p.id); if(i!==null){const [x,y,z]=Fair.at(i,this.cars.c[i].r); at[0]=x; at[1]=y; at[2]=z-.5; at[5]&=~4; this.fair.ride(p.id,x,y,z-.5,now); return true}
    if(this.fair.walk(p.id,at,p.at,this.lift.z,now)){this.calm(ws,'legs'); return true} if(p.at)this.pull(ws,'legs',()=>this.all.has(ws)&&this.cars.where(p.id)===null&&{t:'back',at:p.at}); return false}
  // often enough to help, and never a flood
  // a page that stands still says nothing more, so the last word is always ours
  pull(ws,k,m){const b=this.pulled.get(ws)??{t:{},late:{}}, wait=700-(Date.now()-(b.t[k]??0)); this.pulled.set(ws,b); if(wait>0){b.late[k]??=setTimeout(()=>{delete b.late[k]; const o=m(); if(o)this.pull(ws,k,()=>o)},wait); return} const o=m(); if(o){b.t[k]=Date.now(); this.post(ws,o)}}
  calm(ws,k){const b=this.pulled.get(ws); if(b?.late[k]){clearTimeout(b.late[k]); delete b.late[k]}}
  // the news of a page about its vehicles
  steer(ws,p,o){const now=Date.now(), free=this.tested(ws), m=this.cars.news(p.id,o,now,(r,c)=>{if(free||(c?.by===p.id||this.beside(ws,p,r[0],40)||now-(c?.rolls??0)<8e3)&&this.fair.drive(r,c?.r??null,now,this.fresh(ws))){this.calm(ws,r[0]); return true} if(c?.r&&c.by===p.id)this.pull(ws,r[0],()=>{const c=this.cars.c[r[0]]; return c?.r&&c.by===p.id&&{t:'back',i:r[0],r:c.r}}); return false}); if(m){this.tell(m,ws); this.park(); this.wake()}}   // at once, not with the next tick. at 100 km/h every moment counts
  // is somebody near a vehicle?
  beside(ws,p,i,far=15){if(this.tested(ws)||!p.at||this.fresh(ws))return true; if(!Number.isInteger(i)||i<0||i>=PARKED.length)return false; const [x,y,z]=Fair.at(i,this.cars.c[i]?.r); return Math.hypot(p.at[0]-x,p.at[1]-y)<far&&Math.abs(p.at[2]-z)<4}
  // a push counts only from a vehicle that this page moves, and only from close by
  rams(ws,p,o){if(this.tested(ws))return true; if(![o.a,o.i].every(i=>Number.isInteger(i)&&PARKED[i])||this.cars.owner(o.a,Date.now())!==p.id)return false; const [a,b]=[o.a,o.i].map(i=>Fair.at(i,this.cars.c[i]?.r)); return Math.hypot(a[0]-b[0],a[1]-b[1])<30&&Math.abs(a[2]-b[2])<3}
  // a page that stops in the air would hang there for everybody. true while somebody still is up there
  land(now){let up=false; for(const [ws,p] of this.all){const h=this.fair.hangs(p.id,now,this.lift.z); if(h===true)up=true; else if(h){p.at=h; this.keep(ws,p); this.moved.add(ws)}}
    for(const i in this.cars.c){const h=this.fair.floats(+i,now); if(h===true)up=true; else if(h){const c=this.cars.c[i], r=[...h]; r[1]|=1; r[9]=r[10]=r[11]=r[12]=0; c.r=r; this.cars.dirty=true; this.tell({t:'car',by:0,n:now%2**32,c:[r]}); this.park()}} return up}
  wake(){if(this.timer===null){this.last=Date.now(); this.timer=setTimeout(()=>this.tick(),TICK)}}
  tick(){const now=Date.now(), L=this.lift; let dt=Math.min(1,(now-this.last)/1000); this.last=now;
    const up=this.land(now), who=[...this.moved].filter(ws=>this.all.has(ws)); this.moved.clear();
    if(who.length){const b=new ArrayBuffer(4+who.length*18), d=new DataView(b); d.setUint32(0,now%2**32,true); who.forEach((ws,i)=>{const p=this.all.get(ws), o=4+i*18, a=p.at; ws.serializeAttachment(p); d.setUint16(o,p.id,true); for(let k=0;k<3;k++)d.setFloat32(o+2+k*4,a[k],true); d.setInt16(o+14,a[3],true); d.setInt8(o+16,a[4]); d.setUint8(o+17,a[5])}); this.tell(b); this.say(this.hands.moved(id=>this.spot(id),now)); this.say(this.pets.moved(id=>this.spot(id),now)); this.chess(this.boards.moved(id=>this.spot(id),now)); this.play(this.tables.moved(id=>this.spot(id),now)); this.ps(this.screens.moved(id=>this.spot(id),now)); this.npc(this.staff.moved(id=>this.spot(id),now))}
    if(busy(L)){const held=()=>[...this.all.values()].some(p=>p.at&&between(L,p.at[0],p.at[1],p.at[5]&4?L.z+p.at[2]:p.at[2])); while(dt>0){liftMove(L,Math.min(dt,.02),held); dt-=.02}
      const f=[L.go,L.at,L.hold>0,L.q].join('|'); if(f!==this.phase||now-this.told>400){this.phase=f; this.sayLift(now)} if(!busy(L))this.ctx.storage.put('at',L.at)}
    this.timer=null; if(this.moved.size||who.length||busy(L)||up)this.timer=setTimeout(()=>this.tick(),TICK); if(now-(this.swept??0)>30e3){this.sweep(); this.play(this.tables.idle(now))}}
  news(){return {...this.lift,t:Date.now()%2**32}}
  sayLift(now=Date.now()){this.told=now; this.tell({t:'lift',s:this.news()})}
  // a laptop that went to sleep never says goodbye. every page sends a ping, so silence means it is gone
  sweep(){
    const now=this.swept=Date.now();
    for(const ws of this.ctx.getWebSockets()){
      const p=this.all.get(ws), ping=this.ctx.getWebSocketAutoResponseTimestamp(ws)?.getTime()??0;
      // Tags survive hibernation. Sockets from the previous staging worker may only carry an attachment.
      const born=p?.born||Number(this.ctx.getTags?.(ws)?.[1]?.slice(6))||ws.deserializeAttachment?.()?.born||0;
      const last=Math.max(ping,this.budget.get(ws)?.t??0,born);
      if((!p&&born&&now-born>MUTE)||(last&&now-last>GONE))this.drop(ws,4003,'silent')
    }
  }
  drop(ws,code,why){this.left(ws); try{ws.close(code,why)}catch{}}
  left(ws){const p=this.all.get(ws); this.all.delete(ws); this.moved.delete(ws); this.budget.delete(ws); this.chat.delete(ws); this.pending.delete(ws); if(!p)return; if(p.mac)this.settle(ws,p,'lost'); if(p.bank&&p.label!==login(p))this.label(p).then(()=>this.away(p.bank)); this.away(p.bank); this.hands.left(p.id); this.pets.left(p.id); this.fights.left(p.id); this.fair.left(p.id); this.emo.delete(p.id); this.eb.delete(p.id); {const out=this.social.left(p.id,Date.now()); if(out.length)this.say(out)} this.npc(this.staff.stop(p.id,Date.now())); this.tell({t:'leave',id:p.id}); for(const m of this.cars.left(p.id,Date.now()))this.tell(m); this.chess(this.boards.left(p.id,Date.now())); this.play(this.tables.left(p.id,Date.now())); this.ps(this.screens.left(p.id,Date.now())); if(!this.all.size)this.cars.empty(); this.park()}
  // ---------------------------------------------------------------- the money, see bank.js. nothing here may ever stop the room, so without the database people still meet
  post(ws,o){try{ws.send(JSON.stringify(o))}catch{}}
  // the wallet of somebody who came in. their page alone hears what the day pays, everybody hears how much they have
  async purse(ws,id){try{if(!this.bank||!id)throw null; const now=Date.now(), {w,born}=await this.bank.open(id,now,()=>this.birthOk()); if(this.all.has(ws)&&this.banned(ws,id,this.bank.rows.get(id)?.name))return this.away(id); let v=w, paid=born?[['start',w.dh]]:[]; if(!born){const r=await this.bank.change(id,visit,now); v=r.w; if(r.n)paid=[['day',r.n]]}
      const p=this.all.get(ws); if(!p)return this.away(id); p.bank=id; p.tour=v.s.tour; this.post(ws,{t:'purse',dh:v.dh,s:v.s,paid}); this.worth(id,v,ws); this.label(p); if(this.isDj(p))this.post(ws,{t:'dj',mine:true})}
    catch(e){if(e)console.error('wallet',e.message); this.post(ws,{t:'purse',dh:null})}}
  // everybody hears the new balance
  worth(id,w,but){for(const [ws,p] of this.all)if(p.bank===id){p.dh=w.dh; p.tour=w.s.tour; this.keep(ws,p); this.tell({t:'dh',id:p.id,dh:w.dh},but)}}
  away(id){if(id&&![...this.all.values()].some(p=>p.bank===id))this.bank.forget(id)}
  // a task is done. why says which one, for the words in reward.js
  async give(ws,p,why,task,more){try{const {n,w,did}=await this.bank.change(p.bank,task,Date.now()); if(did){this.post(ws,{t:'paid',why,n,dh:w.dh,s:w.s,...more}); this.worth(p.bank,w,ws)} this.away(p.bank); return n}catch(e){console.error('wallet',why,e.message); return 0}}
  // a page that asks for its money all the time only uses up the database of everybody. so 20 questions at once, then one a second. and never more than 30 new wallets a minute
  purseOk(ws){const now=Date.now(), b=this.purses.get(ws)??{n:20,t:now}; b.n=Math.min(20,b.n+Math.max(0,now-b.t)/1e3); b.t=now; this.purses.set(ws,b); if(b.n<1)return false; b.n--; return true}
  birthOk(){const now=Date.now(), b=this.births; b.n=Math.min(60,b.n+Math.max(0,now-b.t)/2e3); b.t=now; if(b.n<1)return false; b.n--; return true}
  // the login goes into the database, for the list of the richest. whoever has none is not in the list
  async label(p){const n=login(p); if(p.label===n)return; try{if(await this.bank.named(p.bank,n))this.best=null; p.label=n}catch(e){console.error('wallet name',e.message)}}
  // the ten richest, for the page that asks. me marks its own line, and nobody hears a wallet's id. place: where you stand, 0 without a login
  async rich(ws,p){if(!p.bank||!this.purseOk(ws))return; try{const now=Date.now(); await this.label(p); if(!this.best||now-this.best.t>3e3){const b=this.best={t:now,list:this.bank.top(10)}; b.list.catch(()=>{if(this.best===b)this.best=null})}
      const list=await this.best.list; this.post(ws,{t:'rich',list:list.map(r=>[r.name,r.dh,r.id===p.bank?1:0]),place:login(p)?1+await this.bank.above(p.dh):0})}catch(e){console.error('wallet list',e.message)}}
  // the tour. a place counts after a moment in it, and the next one not before anybody could have come there
  walks(ws,p,at){const now=Date.now(), i=placeAt(...at), s=this.stays.get(ws)??{i:-1,t:0,last:0}; this.stays.set(ws,s); if(i!==s.i){s.i=i; s.t=now} if(i<0||p.tour>>i&1||now-s.t<STAY||now-s.last<WALK)return; s.last=now; p.tour|=1<<i; this.keep(ws,p); this.give(ws,p,'tour',went(i),{i})}
  // a visitor pays for ten minutes of disco for everybody. the money goes first, and only then the lights. selling: one buyer at a time, because the database takes a moment and two would both pay
  async party(ws,p,o){const no=(why,dh)=>this.post(ws,{t:'bought',item:'disco',q:o.q,ok:false,why,...(dh!==undefined&&{dh})}), busy=()=>!!news(this.show,Date.now()), a=p.at;
    if(!p.bank||!this.purseOk(ws))return no('down'); if(!a||a[5]&4||this.cars.sits(p.id)||!atScreen(...a))return no('far'); if(this.selling||busy())return no('busy'); this.selling=true;
    try{const by=p.bank, who=p.name, {w,did}=await this.bank.change(by,spend(PRICE),Date.now()); if(!did)return no('poor',w.dh);
      let on=false, why='busy'; if(!busy())try{why='down'; const k=knob(o); await this.disco({on:true,minutes:TIME,by,who,song:k?.song??null,from:k?.from}); on=true}catch(e){console.error('disco',e.message); this.show=null; this.tell({t:'disco',s:null})}
      if(!on){const r=await this.bank.change(by,refund(PRICE),Date.now()); no(why,r.w.dh); return this.worth(by,r.w,ws)}   // whoever runs the campus was faster, or the room could not keep it
      this.post(ws,{t:'bought',item:'disco',q:o.q,ok:true,dh:w.dh}); this.worth(by,w,ws); for(const [s,q] of this.all)if(q.bank===by)this.post(s,{t:'dj',mine:true})}
    catch(e){console.error('wallet disco',e.message); no('down')} finally{this.selling=false}}
  // ten minutes of YouTube in a playground. the money goes first, so nobody hears a second of it for nothing, and comes back when somebody else was faster or the room fails
  async song(ws,p,o){const no=(why,dh)=>this.post(ws,{t:'bought',item:'music',q:o.q,ok:false,why,...(dh!==undefined&&{dh})}), i=this.screen(p), k=wish(o);
    if(!p.bank||!this.purseOk(ws)||!k?.song)return no('down'); if(i<0)return no('far'); if(this.tunes.at(i,Date.now()))return no('busy');
    try{const by=p.bank, who=p.name, {w,did}=await this.bank.change(by,spend(SONG),Date.now()); if(!did)return no('poor',w.dh);
      if(!this.tunes.start(i,k,who,Date.now())){const r=await this.bank.change(by,refund(SONG),Date.now()); no('busy',r.w.dh); return this.worth(by,r.w,ws)}
      this.post(ws,{t:'bought',item:'music',q:o.q,ok:true,dh:w.dh}); this.worth(by,w,ws); this.tuned()}catch(e){console.error('wallet music',e.message); no('down')}}
  // whoever sits at the PlayStation that plays changes the video, the volume or turns it off, for free. a few times a second is enough
  tune(p,o){const now=Date.now(), i=this.screen(p), k=wish(o); if(i<0||!k)return; const b=(this.dials??=[])[i]??={n:8,t:now}; b.n=Math.min(8,b.n+Math.max(0,now-b.t)/1e3); b.t=now; if(b.n<1)return; b.n--; if(this.tunes.turn(i,k,now))this.tuned()}
  // shared social interactions and individual emotes. Emotes are transient: one compact event to the room, start time in the short server clock.
  // Paired actions need the other visitor's yes; emote_core.js validates kinds, distance, floor, facing, busy people, cooldowns and declines.
  busyNow(id,now){return this.pets.has(id,now)||this.fights.down(id,now)||this.hands.busy(id,now)||this.plays(id)||this.social.busy(id,now)||(this.emo.get(id)?.until??0)>now}
  emote(ws,p,o){const now=Date.now(), id=p.id;
    if(o.k==='stop'){if(this.emo.delete(id))this.tell({t:'emote',a:id,k:'stop'}); return}
    if(!isEmote(o.k))return;
    const a=this.spot(id); if(!a||(a.f&(2|4|16))||this.plays(id)||this.fights.down(id,now)||this.hands.busy(id,now)||this.social.busy(id,now)||this.pets.has(id,now))return;
    if(now-(this.eb.get(id)??0)<700)return; this.eb.set(id,now);
    const offs=[...this.hands.end(q=>(q.a===id||q.b===id)),...this.social.stop(id,undefined,now)]; if(offs.length)this.say(offs);
    this.emo.set(id,{k:o.k,until:now+(EMOTES[o.k].dur||0)+120});
    this.tell({t:'emote',a:id,k:o.k,at:now%2**32,n:now%2**32});
  }
  socialMsg(ws,p,o){const now=Date.now(), id=p.id, to=Number.isInteger(o.to)?o.to:0, at=i=>this.spot(i), busy=i=>this.busyNow(i,now);
    if(o.yes===true){this.say(this.social.accept(id,to,isSocial(o.k)?o.k:null,at,busy,now)); return}
    if(o.no===true){this.say(this.social.decline(id,to,now)); return}
    if(o.s==='off'||o.off===true){this.say(this.social.stop(id,to,now)); return}
    if(isSocial(o.k)&&to&&to!==id&&this.find(to))this.say(this.social.want(id,to,o.k,at,busy,now));
  }
  isDj(p){return !!p.bank&&this.show?.by===p.bank&&!!news(this.show,Date.now())}
  // the DJ turns a knob. everybody hears it, so never more than 8 at once and then one a second
  async dj(p,o){const k=knob(o), now=Date.now(); if(!k||!this.isDj(p))return; const b=this.knobs??={n:8,t:now}; b.n=Math.min(8,b.n+Math.max(0,now-b.t)/1e3); b.t=now; if(b.n<1)return; b.n--; await this.disco(k)}
  async buy(ws,p,o){if(o.item==='disco')return this.party(ws,p,o); if(o.item==='music')return this.song(ws,p,o); const i=typeof o.item==='string'&&Object.hasOwn(CAT.items,o.item)?CAT.items[o.item]:null; let ok=false; if(i&&p.bank&&this.purseOk(ws))try{const {w,did}=await this.bank.change(p.bank,spend(i.price),Date.now()); ok=did; this.post(ws,{t:'bought',q:o.q,ok,dh:w.dh}); if(did)this.worth(p.bank,w,ws); return}catch(e){console.error('wallet buy',e.message)} this.post(ws,{t:'bought',q:o.q,ok:false})}
  // a game of chess ended. nobody gets money for a game against themselves
  game(seats,won,how,moves,ms){if(!this.bank||!counts(how,moves,ms))return; const P=seats.map(id=>{const ws=id&&this.find(id); return ws?[ws,this.all.get(ws)]:null}); if(!P[0]?.[1].bank||!P[1]?.[1].bank||P[0][1].bank===P[1][1].bank)return; P.forEach((q,s)=>{if(how==='left'&&s!==won)return; this.give(...q,s===won?'win':'chess',played(s===won))})}
  // somebody works at an iMac. the page says so after every minute, and this clock counts. on: still there, idle: but does nothing, without on: stood up. ago: how many ms ago that was, if the line was broken. more: this sitting began before the line broke
  // p.mac is the sitting. at: counted up to here, 0 in a break. last: the same without the break. ms: how long, saved: the minutes that are paid, n: the dirhams of this sitting, left: what the day still pays
  async mac(ws,p,o){if(!p.bank||!this.purseOk(ws))return; const now=Date.now(), on=o.on===true&&!!p.at&&!!(p.at[5]&DESK)&&inside(...p.at), ago=Number.isFinite(o.ago)?Math.round(Math.min(GAP,Math.max(0,o.ago))):0, over=()=>this.post(ws,{t:'mac',end:true}); let m=p.mac;
    if(!m){if(o.on===true&&!on)return; if(!on&&o.more!==true)return over(); if([...this.all.values()].some(q=>q.bank===p.bank&&q.mac))return; let s; try{s=(await this.bank.open(p.bank,now)).w.s}catch(e){return console.error('wallet mac',e.message)} if(this.all.get(ws)!==p)return;
      if(!(m=p.mac)){const goes=o.more===true&&s.sit&&now-s.sit.last<=GAP; if(!on&&!goes)return over(); m=p.mac={...goes?{...s.sit,again:true}:{at:0,last:now,ms:0,saved:0,n:0},left:MAC_DAY-s.mac}}}
    this.work(m,now-ago); if(!on){if(await this.settle(ws,p,'end'))over(); return}
    if(o.idle===true)m.at=0; this.keep(ws,p); if(Math.floor(m.ms/MINUTE)-m.saved>=SAVE)await this.settle(ws,p,'save'); this.post(ws,{t:'mac',ms:m.ms,n:m.n+Math.min(m.left,PAY.mac*(Math.floor(m.ms/MINUTE)-m.saved)),left:m.left})}
  work(m,t){t=Math.max(t,m.last); if(m.at&&t-m.at<=GAP)m.ms+=t-m.at; m.at=m.last=t}
  // write the minutes down. end: stood up, and the page hears what it was worth. lost: the line broke, so the sitting waits in the database for the page to come back. save: in between. it says if that worked
  async settle(ws,p,how){const m=p.mac, end=how==='end', k=Math.floor((m.ms+(end?1500:0))/MINUTE)-m.saved, was={...m}; if(how==='save')m.saved+=k; else p.mac=null;   // the news travels too, so a second is a present
    let w=null; if(k>0||how==='lost'||m.again)try{const r=await this.bank.change(p.bank,work(k,was,how==='lost'),Date.now()); w=r.w; m.n+=r.n; m.left=MAC_DAY-w.s.mac}catch(e){console.error('wallet mac',e.message); if(how==='save')m.saved-=k; else if(end&&this.all.get(ws)===p){p.mac??=m; this.keep(ws,p)} return false}
    if(end&&m.n)this.post(ws,{t:'paid',why:'mac',n:m.n,dh:w?.dh??p.dh,...(w&&{s:w.s}),min:Math.floor((m.ms+1500)/MINUTE)}); if(w)this.worth(p.bank,w,ws);
    if(!this.all.has(ws))this.away(p.bank); else{if(w)p.dh=w.dh; this.keep(ws,p)} return true}
  webSocketClose(ws,code){this.left(ws); try{ws.close(code===1005||code===1006?1000:code)}catch{}}
  webSocketError(ws){this.left(ws)}
  // some networks, like a school or a phone provider, block voices between browsers. a TURN key from Cloudflare helps there. without one, most people still hear each other
  async servers(){const {TURN_KEY_ID:id,TURN_KEY_TOKEN:key}=this.env; if(!id||!key)return STUN; if(this.ice&&Date.now()-this.ice.t<6*36e5)return this.ice.list;
    try{const r=await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${id}/credentials/generate-ice-servers`,{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:'{"ttl":86400}'}); if(!r.ok)throw new Error('TURN '+r.status);
      const list=[(await r.json()).iceServers].flat().map(s=>({...s,urls:[s.urls].flat().filter(u=>!/:53(\?|$)/.test(u))})); this.ice={t:Date.now(),list}; return list}catch(e){console.error(e.message); return STUN}}
}
