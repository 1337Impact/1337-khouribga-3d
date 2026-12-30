// Who plays at which PlayStation of the playgrounds, and what. This file runs in the page and on the server, like lift.js, so test both after a change.
// ps.js shows the screens in the page, and the games themselves lie in the folder ps. The server never works out a game: it only says when a round starts, with which number for chance, and at which tick somebody pressed a button.
// Both pages work out the same round from that, see ps/run.js. So a game costs the server nothing, and a button travels only between the two who play.
export const SCREENS=4, GAMES=['Atlas Fighters','Rooftop Rumble','Boom Maze','Phosphate Run'];   // how many screens furn.py puts up, two on floor 1 and two on floor 2. then the games, in the order of ps/main.js
export const HZ=60, READY=3500, LATE=36, FAR=4, KEYS=64, PIECE=800, LONG=432000;   // ticks in a second, milliseconds until a round for two starts, how many ticks late a button may count, how many metres you may walk away, how many combinations of buttons there are, how many buttons fit into one message for those who watch, and the most ticks of a round, two hours
// the playgrounds in plan metres: from the meeting rooms to the outside wall, and the floors of the screens 0 and 1, then 2 and 3. only people in there see what somebody plays. more: a little room, so nobody goes in and out all the time
export const HALL=[30.4,46,-4.5,21], FLOORS=[5.3,8.55], inside=(i,p,more=0)=>!!p&&p.x>HALL[0]-more&&p.x<HALL[1]+more&&p.y>HALL[2]-more&&p.y<HALL[3]+more&&Math.abs(p.z-FLOORS[i>>1])<1.6;
const whole=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
// a screen is {s:[two places],k,n,seed,go,again}. a place is null or {id,name,p}, p is where they stood when they came
// k: the game or -1 for the menu, n: the number of the round, seed: its chance, go: when it starts on the clock of the server, again: who wants another round
// every function gives a list of [to,message]. to is the number of a visitor, or 0 for everybody in the room
export class Couches{
  constructor(old,here){this.dirty=false; this.last=[]; this.eyes=Array.from({length:SCREENS},()=>new Set()); this.t=Array.from({length:SCREENS},(_,i)=>old?.[i]?.s.length===2?old[i]:{s:[null,null],k:-1,n:0,seed:0,go:0,again:[false,false]}); if(old)this.t.forEach((t,i)=>t.s.forEach((q,s)=>{if(q&&!here.has(q.id))this.out(i,s,Date.now())}))}
  seat(id){for(let i=0;i<SCREENS;i++)for(const s of [0,1])if(this.t[i].s[s]?.id===id)return [i,s]; return null}
  // what everybody knows about a screen. now sets the clock of the page
  row(i,now){const t=this.t[i]; return {t:'ps',i,s:t.s.map(q=>q&&[q.id,q.name]),k:t.k,n:t.n,seed:t.seed,go:t.go,again:t.again,now}}
  list(now){return this.t.flatMap((t,i)=>t.s.some(Boolean)?[this.row(i,now)]:[])}
  say(i,now){this.dirty=true; return [[0,this.row(i,now)]]}
  // a new round for two
  round(i,now){const t=this.t[i]; t.n=t.n%1e6+1; t.seed=1+Math.floor(Math.random()*2147483646); t.go=now+READY; t.again=[false,false]; this.last[i]=[0,0]}
  // the first one plays alone. with the second one a round for two begins, in the game that is on
  sit(id,name,i,now){if(!Number.isInteger(i)||i<0||i>=SCREENS)return []; const at=this.seat(id); if(at?.[0]===i)return [[id,this.row(i,now)]]; const t=this.t[i], s=t.s.indexOf(null); if(s<0)return [[id,{t:'ps',i,no:true}],[id,this.row(i,now)]];
    const out=at?this.leave(id,now):[]; t.s[s]={id,name,p:null}; if(!t.s[1-s])t.k=-1; else if(t.k>=0)this.round(i,now); this.eyes[i].delete(id); return [...out,...this.say(i,now),...this.eyes[i].size?[[id,{t:'ps',i,eyes:this.eyes[i].size}]]:[]]}
  out(i,s,now){const t=this.t[i]; t.s[s]=null; t.again=[false,false]; if(t.s[1-s]&&t.go>now)t.go=now; if(!t.s[1-s]){t.k=-1; this.eyes[i].clear()} return this.say(i,now)}
  leave(id,now){const at=this.seat(id); return at?this.out(...at,now):[]}
  // somebody left the room, so they watch nothing either
  left(id,now){return [...this.leave(id,now),...this.eyes.flatMap((e,i)=>this.blink(i,id))]}
  // ---------------------------------------------------------------- the live TVs. eyes: who watches a screen. the players hear how many there are, so with nobody around their pages send nothing
  count(i){return this.t[i].s.flatMap(q=>q?[[q.id,{t:'ps',i,eyes:this.eyes[i].size}]]:[])}
  blink(i,id){return this.eyes[i].delete(id)?this.count(i):[]}
  // at(id) says where somebody stands. whoever comes new gets the round so far from the page of a player
  watch(id,i,on,at){if(!whole(i,0,SCREENS-1))return []; if(!on)return this.blink(i,id); const t=this.t[i], first=t.s.find(Boolean); if(!first||this.eyes[i].has(id)||t.s.some(q=>q?.id===id)||!inside(i,at(id),.4))return []; this.eyes[i].add(id); return [...this.count(i),[first.id,{t:'ps',i,ask:id}]]}
  name(id,name,now){const at=this.seat(id); if(!at)return []; this.t[at[0]].s[at[1]].name=name; return this.say(at[0],now)}
  // somebody moved. whoever walked away gives the place back, also when their page forgot to say so
  moved(at,now){const out=[]; this.t.forEach((t,i)=>t.s.forEach((q,s)=>{const p=q&&at(q.id); if(!p)return; q.p??=[p.x,p.y,p.z]; if(Math.hypot(p.x-q.p[0],p.y-q.p[1],(p.z-q.p[2])*3)>FAR)out.push(...this.out(i,s,now))})); this.eyes.forEach((e,i)=>{for(const id of e)if(!inside(i,at(id),.8))out.push(...this.blink(i,id))}); return out}
  // everything else a player can say. do: pick a game or -1 for the menu, again, and key: the buttons c that are down from tick q on, in round n
  hear(id,o,now){const at=this.seat(id); if(!at)return []; const [i,s]=at, t=this.t[i], two=!!t.s[1-s];
    // how many ticks the round can be old on the clock of the server. a page counts from the moment the round began, and a slow line may run a little ahead
    const Q=T=>T+3*HZ;
    if(o.do==='key'){if(!two||t.k<0||o.n!==t.n||!Number.isInteger(o.q)||!Number.isInteger(o.c)||o.c<0||o.c>=KEYS)return []; const T=Math.max(0,Math.floor((now-t.go)*HZ/1000)), L=this.last[i]??=[0,0], q=L[s]=Math.min(T,Math.max(o.q,T-LATE,L[s])), m={t:'ps',i,by:s,n:t.n,q,was:o.q,c:o.c,now}; return [...t.s.map(p=>[p.id,m]),...[...this.eyes[i]].map(id=>[id,m])]}
    // for those who watch: a round from its beginning, and what somebody who plays alone did since the last time. only numbers go through
    // a round for two has its seed and its ticks from the server, so a page cannot show the watchers another round. what somebody plays alone counts from their own start
    if(o.do==='log'){const T=Math.max(0,Math.floor((now-t.go)*HZ/1000)); if(t.k<0||o.k!==t.k||two&&(o.n!==t.n||o.seed!==t.seed)||!whole(o.n,0,1e9)||!whole(o.seed,1,2147483647)||!whole(o.q,0,LONG)||o.q>Q(T)||!Array.isArray(o.L)||o.L.length>PIECE*3||o.L.length%3||!o.L.every((v,j)=>whole(v,0,j%3===0?+two:j%3===1?(two?Math.min(LONG,Q(T)):o.q):KEYS-1)))return []; const m={t:'ps',i,log:{n:o.n,k:o.k,seed:o.seed,two,q:o.q,first:o.first===true,last:o.last===true,L:o.L}}; return (o.to===0?[...this.eyes[i]]:this.eyes[i].has(o.to)?[o.to]:[]).map(id=>[id,m])}
    if(o.do==='run'){if(two||t.k<0||!whole(o.n,0,1e9)||!whole(o.q,0,LONG)||o.q>Q(Math.max(0,Math.floor((now-t.go)*HZ/1000)))||!Array.isArray(o.L)||o.L.length>400||o.L.length%2||!o.L.every((v,j)=>whole(v,0,j%2?KEYS-1:o.q)))return []; const m={t:'ps',i,run:{n:o.n,q:o.q,L:o.L}}; return [...this.eyes[i]].map(id=>[id,m])}
    // once a game is on for two, only both together choose the next round (again), or back to the menu first. nobody sends the other back to the countdown alone
    // solo pick with carry: the ticks the page has already played in the run it continues after a lost line (ps/main.js pick, again_). The solo clock is backdated by them; without carry (or with a new game) it starts now
    if(o.do==='pick'){if(!Number.isInteger(o.k)||o.k<-1||o.k>=GAMES.length||o.k===t.k&&!two||two&&t.k>=0&&o.k>=0)return []; t.k=o.k; t.again=[false,false]; if(o.k>=0){if(two)this.round(i,now); else{const carry=whole(o.carry,0,LONG)?o.carry:0; t.go=now-Math.round(carry*1000/HZ)}} return this.say(i,now)}
    if(o.do==='again'){if(!two||t.k<0||t.again[s]||now<t.go)return []; t.again[s]=true; if(t.again[1-s])this.round(i,now); return this.say(i,now)}
    return []}
}
