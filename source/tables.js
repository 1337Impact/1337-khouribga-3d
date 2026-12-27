// Who plays at which pool table and at which football table. This file runs in the page and on the server, like lift.js, so test both after a change.
// play.js shows it in the page. The server keeps the tables, works out every shot with pool.js and moves every ball with foos.js, so nobody can cheat with a changed page.
import * as pool from './pool.js'; import * as foos from './foos.js';
export const POOLS=2, FOOS=5, TABLES=POOLS+FOOS, isPool=i=>i<POOLS;   // how many tables furn.py puts up. the pool tables come first
export const SHOT=45e3, AWAY=30e3, LATE=3;   // milliseconds for one shot, how long a lost connection keeps the place, and how many shots in a row a side may miss
export const BEAT=33, FAR=8, HOLD=45e3;   // milliseconds between two pieces of news of a football game, from how many metres the server itself sees that you walked away, and how many milliseconds your place waits for you then
const IDLE=[240e3,60e3], ALL=[0,1,2,3];   // whoever does nothing for that long gives the table back: pool, football
// up to four play at a table: places 0 and 2 against 1 and 3
export const side=s=>s%2, mate=s=>(s+2)%4;
// where somebody new goes: to the side with fewer people, or to the side where they stand. -1 when all four places are taken
export function place(s,want){const n=k=>(s[k]?1:0)+(s[k+2]?1:0), k=n(0)===n(1)?want:n(0)<n(1)?0:1; return s[k]?s[k+2]?-1:k+2:k}
// which rods of foos.js the one at place p holds: with a partner the two at their own goal or the two in front, alone all four
export const hands=(s,p)=>s[mate(p)]?[p]:[side(p),side(p)+2];
// whose shot it is. partners take turns, next says who of them is due
export const shooter=(s,g)=>{const a=g.f.turn+2*g.next[g.f.turn]; return s[a]?a:mate(a)};
// a table is {s:[four places],g}. a place is null or {id,key,name,t,gone,p}: gone is when the connection broke or 0, t when they last did something, and p where they stood when they came
// rest: 0 while they look at the game, 1 while they look around beside the table, 2 when they walked away, and off since when. a game against the computer waits until they look again
// g is null or {f,solo,at,next,late,over,again}: the frame of pool.js or the game of foos.js, whether somebody plays alone, since when a shot is due, who of each side shoots next, the shots each side missed, the end, and who wants to play again
// every function gives a list of [to,message]. to is the number of a visitor, or 0 for everybody in the room
export class Tables{
  constructor(old,here){this.dirty=false; this.t=Array.from({length:TABLES},(_,i)=>old?.[i]?.s.length===4?old[i]:{s:[null,null,null,null],g:null}); if(old)for(const t of this.t)for(const q of t.s)if(q&&!q.gone&&!here.has(q.id))this.left(q.id,Date.now())}
  seat(id){for(let i=0;i<TABLES;i++)for(const s of ALL){const q=this.t[i].s[s]; if(q?.id===id&&!q.gone)return [i,s]} return null}
  // who of a side is really there, and who holds a place
  there(t,k){return ALL.filter(s=>side(s)===k&&t.s[s]&&!t.s[s].gone)}
  sat(t,k){return ALL.filter(s=>side(s)===k&&t.s[s])}
  // what everybody knows about a table. ms is what is left for this shot. more than SHOT means that the balls still roll
  row(i,now){const {s,g}=this.t[i]; return {t:'play',i,s:s.map(q=>q&&[q.id,q.name]),gone:s.map(q=>q?.gone?Math.max(1,now-q.gone):0),rest:s.map(q=>q?.rest??0),g:g&&{...(isPool(i)?{f:g.f,ms:g.at+SHOT-now,who:shooter(s,g)}:{p:g.f.p,m:this.news(g.f)}),solo:g.solo,over:g.over,again:g.again}}}
  list(now){return this.t.flatMap((t,i)=>t.s.some(Boolean)?[this.row(i,now)]:[])}
  say(i,now){this.dirty=true; return [[0,this.row(i,now)]]}
  // a new game with whoever is there. two partners without anybody against them play against each other
  start(i,turn,now){const t=this.t[i]; for(const k of [0,1])if(!this.sat(t,k).length&&t.s[1-k]&&t.s[3-k]){t.s[k]=t.s[3-k]; t.s[3-k]=null} const solo=t.s.filter(Boolean).length===1; if(solo)turn=side(t.s.findIndex(Boolean));
    for(const q of t.s)if(q)q.t=now; t.g={f:isPool(i)?pool.start(turn):foos.begin(turn),solo,at:now,next:[0,0],late:[0,0],over:null,again:[false,false,false,false]}}
  end(g,won,why){g.over={won,why,first:g.first??0}; g.again=[false,false,false,false]}
  // somebody comes to a table. the first one plays alone, with the second one a new game begins, and the next two join the game that is on. want: the side where they stand
  sit(id,key,name,i,want,now){if(!Number.isInteger(i)||i<0||i>=TABLES||want!==0&&want!==1)return []; const at=this.seat(id); if(at?.[0]===i)return []; const t=this.t[i], s=place(t.s,want); if(s<0)return [[id,{t:'play',i,no:true}],[id,this.row(i,now)]];
    const out=at?this.leave(id,now):[], n=t.s.filter(Boolean).length; t.s[s]={id,key,name,t:now,gone:0,p:null}; if(n<2)this.start(i,n?1-side(s):side(s),now); return [...out,...this.say(i,now)]}
  // somebody goes. a partner plays on alone. a side without anybody loses a real game
  out(i,s,now,why='left'){const t=this.t[i], g=t.g, k=side(s); t.s[s]=null; if(!t.s.some(q=>q&&!q.gone)){t.s=[null,null,null,null]; t.g=null} else if(!this.sat(t,k).length&&!g.over){if(this.real(i))this.end(g,1-k,why); else this.start(i,1-k,now)} return this.say(i,now)}
  real(i){const g=this.t[i].g; return !g.solo&&(isPool(i)?g.f.n>1:g.f.p[0]+g.f.p[1]>0)}
  leave(id,now){const at=this.seat(id); return at?this.out(...at,now):[]}
  // a lost connection. in a game with others the place waits a while, because the page comes back by itself
  left(id,now){const at=this.seat(id); if(!at)return []; const [i,s]=at, t=this.t[i]; if(t.g.over||t.s.every((q,k)=>k===s||!q||q.gone))return this.out(i,s,now); t.s[s].gone=now; return this.say(i,now)}
  back(key,id,name,now){if(!key)return []; for(let i=0;i<TABLES;i++)for(const q of this.t[i].s)if(q?.gone&&q.key===key){Object.assign(q,{id,name,t:now,gone:0,p:null,rest:0,off:0}); const g=this.t[i].g; if(isPool(i)&&!g.over)g.at=Math.max(g.at,now-SHOT/2); return this.say(i,now)} return []}
  name(id,name,now){const at=this.seat(id); if(!at)return []; this.t[at[0]].s[at[1]].name=name; return this.say(at[0],now)}
  // is somebody busy with a game right now? whoever walked away is not
  busy(id){const at=this.seat(id); return !!at&&this.t[at[0]].s[at[1]].rest!==2}
  late(q,now){return !!q.off&&now-q.off>=HOLD}
  // somebody moved. whoever walked away for too long gives the table back, also when their page forgot to say so
  moved(at,now){const out=[]; this.t.forEach((t,i)=>ALL.forEach(s=>{const q=t.s[s]; if(!q||q.gone)return; const p=at(q.id); if(!p)return; q.p??=[p.x,p.y,p.z]; if(Math.hypot(p.x-q.p[0],p.y-q.p[1],(p.z-q.p[2])*3)>FAR&&!q.off){q.rest=2; q.off=now; out.push(...this.say(i,now))} if(this.late(q,now))out.push(...this.out(i,s,now))})); return out}
  // nobody holds a table for hours. the server asks now and then
  idle(now){const out=[]; this.t.forEach((t,i)=>ALL.forEach(s=>{const q=t.s[s]; if(q&&(q.gone?now-q.gone>=AWAY*2:this.late(q,now)||now-q.t>IDLE[isPool(i)?0:1]))out.push(...(q.gone||q.off?[]:[[q.id,{t:'play',i,idle:true}]]),...this.out(i,s,now,q.gone?'gone':'left'))})); return out}
  // a game stops while a whole side has lost the connection, and against the computer while nobody looks
  stuck(t){return !!t.g?.solo&&t.s.some(q=>q?.rest)||[0,1].some(k=>this.sat(t,k).length&&!this.there(t,k).length)}
  // whoever is about to shoot shows the others where the cue is. nobody has to keep it. null when it is not their turn or nonsense
  aim(id,o){const at=this.seat(id); if(!at)return null; const [i,s]=at, {s:q,g}=this.t[i]; if(!isPool(i)||g.over||shooter(q,g)!==s||o.n!==g.f.n||!pool.real(g.f,o))return null; return [i,{t:'play',i,by:s,n:o.n,aim:[o.x,o.y,o.p,o.s,o.e??0],...(o.c&&g.f.hand&&{c:[pool.near(o.c[0]),pool.near(o.c[1])]})}]}
  // everything else a player can say. do: shot, rod, again, time and gone
  hear(id,o,now){const at=this.seat(id); if(!at)return []; const [i,s]=at, t=this.t[i], g=t.g, q=t.s[s], f=g.f, k=side(s);
    // one of each side is enough for a new game
    if(o.do==='again'){if(!g.over)return []; q.t=now; g.again[s]=true; if([0,1].every(k=>!this.sat(t,k).length||ALL.some(s=>side(s)===k&&g.again[s])))this.start(i,isPool(i)?1-g.over.first:1-g.over.won,now); return this.say(i,now)}
    if(o.do==='gone'){const L=this.sat(t,1-k); return L.length&&L.every(s=>t.s[s].gone&&now-t.s[s].gone>=AWAY)?L.flatMap(s=>t.s[s]?this.out(i,s,now,'gone'):[]):[]}
    if(o.do==='rest'){if(![0,1,2].includes(o.v)||o.v===(q.rest??0))return []; q.rest=o.v; q.off=o.v===2?now:0; if(!o.v)q.t=now; return this.say(i,now)}
    if(g.over)return [];
    if(!isPool(i)){if(o.do==='hit'){if(!g.solo&&hands(t.s,s).includes(o.h))foos.claim(f,o.h,o.b); return []} if(o.do!=='rod')return []; for(const h of hands(t.s,s)){if(typeof o.x==='number'&&o.x>=-1&&o.x<=1)f.r[h].to=o.x; if(typeof o.w==='boolean')f.r[h].w=o.w; if(o.k!==undefined&&f.r[h].k>=foos.REST)foos.catchUp(f,h); if(o.k===true)foos.kick(f,h); else if(typeof o.k==='number'&&o.k>=0&&o.k<=1)foos.kick(f,h,o.k)} q.t=now; return []}
    if(o.do==='shot'){if(shooter(t.s,g)!==s||o.n!==f.n||now<g.at-400||!pool.real(f,o))return [[id,this.row(i,now)]]; const shot={x:o.x,y:o.y,p:o.p,s:o.s,e:o.e??0,...(o.c&&f.hand&&{c:[pool.near(o.c[0]),pool.near(o.c[1])]})}, r=pool.after(f,shot,g.solo); g.first??=k; for(const w of t.s)if(w)w.t=now; g.late[k]=0; g.f=r.f; g.at=now+r.t*1000+900; if(r.f.turn!==k)g.next[k]=s<2?1:0; if(r.won>=0)this.end(g,r.won,r.why);
      this.dirty=true; return [[0,{t:'play',i,shot,by:s,foul:r.foul,why:r.why,sec:r.t,row:this.row(i,now)}]]}
    if(o.do==='time'){if(g.solo||this.stuck(t)||now-g.at<SHOT)return [[id,this.row(i,now)]]; const w=f.turn, by=shooter(t.s,g); if(++g.late[w]>=LATE)this.end(g,1-w,'slow'); else{g.next[w]=by<2?1:0; f.turn=1-w; f.hand=true; f.n++; g.at=now} this.dirty=true; return [[0,{...this.row(i,now),slow:by}]]}
    return []}
  // ---------------------------------------------------------------- the football tables move by themselves
  // only between people. against the computer the page of the player does it
  live(){return this.t.some((t,i)=>!isPool(i)&&t.g&&!t.g.over&&!t.g.solo&&!this.stuck(t))}
  // the game of somebody who plays the computer, as their page sees it. list is for everybody, near for the people around the table
  ball(id,o,now){const at=this.seat(id); if(!at)return {list:[]}; const [i,s]=at, t=this.t[i], g=t.g, q=t.s[s]; if(isPool(i)||!g.solo||g.over||!foos.take(g.f,o.m))return {list:[]}; if(o.on===true)q.t=now; if(now-q.t>IDLE[1])return {list:[[id,{t:'play',i,idle:true}],...this.out(i,s,now)]};
    if((o.goal===0||o.goal===1)&&now-(g.last??0)>1000){g.last=now; if(foos.goal(g.f,o.goal))this.end(g,o.goal,'goals'); this.dirty=true; return {list:[[0,{...this.row(i,now),goal:o.goal}]]}}
    return {list:[],near:[i,{t:'play',i,m:this.news(g.f),...(Array.isArray(o.ev)&&{ev:['kick','wall','man'].filter(k=>o.ev.includes(k))})}]}}
  news(f){const c=v=>Math.round(v*1e3)/1e3; return {b:f.b.map(c),r:f.r.map(r=>[c(r.x),c(r.to),c(Math.min(r.k,9)),r.w?1:0,c(r.p??foos.TAP)]),w:c(Math.max(0,f.wait))}}
  // dt seconds later. it gives what everybody should hear, and in ball what only the people near a table need: [table, message]
  beat(dt,now){const out=[], ball=[]; this.t.forEach((t,i)=>{const g=t.g; if(isPool(i)||!g||g.over||g.solo||this.stuck(t))return; const f=g.f, ev=[], won=foos.move(f,dt,ev);
      if(won>=0){if(foos.goal(f,won))this.end(g,won,'goals'); out.push([0,{...this.row(i,now),goal:won}]); this.dirty=true} else ball.push([i,{t:'play',i,m:this.news(f),...(ev.length&&{ev:[...new Set(ev)]})}])}); return {out,ball}}
}
