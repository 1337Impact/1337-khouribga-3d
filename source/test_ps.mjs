// node test_ps.mjs   checks the games on the PlayStations: that the same buttons always give the same round, also when they arrive late, that every game ends, and who plays at which screen. without a browser and without a network
import assert from 'node:assert/strict';
import {readFileSync} from 'fs';
import {Couches,SCREENS,GAMES,HZ,READY,LATE,FAR,KEYS,PIECE,LONG,inside} from './couch.js';
import {Run,LEFT,RIGHT,UP,DOWN,A,B} from './ps/run.js';
import * as fight from './ps/fight.js'; import * as rumble from './ps/rumble.js'; import * as boom from './ps/boom.js'; import * as mine from './ps/mine.js';
import {POSE,CAST} from './ps/cast.js';
const PLAY=[fight,rumble,boom,mine], T=1e12; let seed=11; const rnd=()=>(seed=seed*16807%2147483647)/2147483647, pick=a=>a[Math.floor(rnd()*a.length)];
assert.equal(PLAY.length,GAMES.length); assert.ok((LEFT|RIGHT|UP|DOWN|A|B)<KEYS);
// furn.py puts up as many screens as the server knows: two on each of two floors
{const s=readFileSync(new URL('furn.py',import.meta.url),'utf8'), n=[...s.matchAll(/put\('tvgame'/g)].length; assert.equal(n*2*2,SCREENS)}
// a game must not ask the browser for anything that two browsers answer differently. what only draws may
for(const f of ['pick','fight','rumble','boom','mine']){const t=readFileSync(new URL(`ps/${f}.js`,import.meta.url),'utf8'), s=t.split(f==='pick'?'const STAT':/\/\/ -+ the picture/)[0].replace(/\/\/.*/g,''); assert.ok(s.length<t.length,f); assert.ok(!/Math\.(sin|cos|tan|atan2?|pow|hypot|exp|log|random)\b|\*\*|Date|performance/.test(s),f)}
// buttons for a whole round, as somebody plays who knows nothing
const mess=(n,two)=>{const L=[]; for(let t=0;t<n;t+=2+Math.floor(rnd()*22))L.push([two&&rnd()<.5?1:0,t,pick([0,LEFT,RIGHT,UP,DOWN,A,B,LEFT|UP,RIGHT|A,UP|A,LEFT|B])]); return L};
const plain=(g,s,L,n)=>{const r=new Run(g,s,true); for(const [i,t,c] of L){r.to(t); r.press(i,t,c)} r.to(n); return r};
// ---------------------------------------------------------------- two pages far apart end in the same round
PLAY.forEach((g,k)=>{for(let m=0;m<6;m++){const s=1+Math.floor(rnd()*1e9), n=60*40, L=mess(n,true), want=JSON.stringify(plain(g,s,L,n).g);
  assert.equal(JSON.stringify(plain(g,s,L,n).g),want,'the same buttons, the same round');
  // side 0 presses at once, and everything of side 1 comes 2 to 30 ticks late, in its order. some of the own buttons count later than guessed
  const real=[], late=[]; let last=[0,0]; const r=new Run(g,s,true); for(const [i,t,c] of L){const q=Math.max(last[i],rnd()<.2?t+Math.floor(rnd()*20):t); last[i]=q; real.push([i,q,c]); late.push({i,t,q,c,at:i?0:t})}
  let line=[0,0]; for(const e of late){e.come=line[e.i]=Math.max(line[e.i],e.q+2+Math.floor(rnd()*28))}
  for(let t=0;t<n+60;t++){r.to(t); for(const e of late){if(!e.i&&e.t===t)r.guess(0,t,e.c)} for(const e of late)if(e.come===t)e.i?r.press(1,e.q,e.c):r.agree(0,e.t,e.q,e.c)}
  const o=plain(g,s,real.sort((a,b)=>a[1]-b[1]||a[0]-b[0]),n+59); assert.equal(JSON.stringify(r.g),JSON.stringify(o.g),`${GAMES[k]}: late buttons change nothing`); assert.ok(r.snaps.length<=10,'it keeps only a few pictures')}});
// going back is quick: ten seconds of the slowest game in one go
{let worst=0; PLAY.forEach(g=>{const r=new Run(g,5,true); for(const [i,t,c] of mess(2400,true)){r.to(t); r.press(i,t,c)} r.to(2400); const a=performance.now(); for(let i=0;i<40;i++){r.press(1,2360+i%5,i%2); r.to(2400)} worst=Math.max(worst,(performance.now()-a)/40)}); assert.ok(worst<12,`going back takes ${worst.toFixed(1)} ms`)}
// ---------------------------------------------------------------- every game comes to an end, alone and with two
const until=(g,s,two,play,most)=>{const r=new Run(g,s,two); let old=[0,0]; while(!r.over&&r.t<most){play(r.g,r.t).forEach((c,i)=>{if(c!==old[i]&&(two||!i)){r.press(i,r.t,c); old[i]=c}}); r.tick()} return r}, MIN=3600;
// somebody who runs at the other one and hits the buttons
const brave=i=>(g,t)=>{if(g.ph==='pick')return t%40<4?A:0; if(g.ph!=='fight')return 0; const f=g.f[i], o=g.f[1-i], d=Math.abs(o.x-f.x), to=o.x>f.x?RIGHT:LEFT; return d>30?to:t%8<4?f.e>=50?A|B:t%160<90?A:B:0};
{const idle=until(fight,3,false,()=>[0],MIN*8); assert.deepEqual(idle.over,{won:1},'the computer beats whoever sleeps'); let n=0; for(let i=0;i<8;i++){const r=until(fight,1+i*77,false,(g,t)=>[brave(0)(g,t)],MIN*20); assert.ok(r.over); n+=r.g.lv} assert.ok(n>=6&&n<32,`somebody who only hits wins some fights and not all of them, ${n} of 32`);
 const w=until(fight,9,true,(g,t)=>[brave(0)(g,t),0],MIN*8); assert.deepEqual(w.over,{won:0}); assert.ok(until(fight,9,true,()=>[0,0],MIN*9).over,'two who sleep do not fight for ever');
 // blocking, the low kick and the special move
 const duel=(k0,k1,x=[140,170])=>{const r=new Run(fight,5,true); while(r.g.ph!=='fight')r.tick(); const [a,b]=r.g.f; a.x=x[0]; b.x=x[1]; a.e=100; r.press(1,r.t,k1); r.to(r.t+3); r.press(0,r.t,k0); r.to(r.t+30); return r.g.f}, full=CAST[1].life;
 assert.ok(duel(A,0)[1].hp<full,'a punch hurts'); assert.equal(duel(A,RIGHT)[1].hp,full,'hold away and it does not'); assert.ok(duel(DOWN|B,RIGHT)[1].hp<full,'a sweep goes under a standing block'); assert.equal(duel(DOWN|B,RIGHT|DOWN)[1].hp,full,'but not under a crouching one'); {const [a]=duel(A|B,0,[60,250]); assert.equal(a.e,50,'the special move costs half of the bar')}}
{const idle=until(rumble,3,false,()=>[0],MIN*8); assert.deepEqual(idle.over,{won:1}); let n=0; for(let i=0;i<8;i++){const ai={m:0,w:0,up:0}; const r=until(rumble,1+i*77,false,(g,t)=>[g.ph==='fight'?rumble.bot({...g,f:[g.f[1],g.f[0]],ai,lv:3,r:t*77+i}):t%40<4?A:0],MIN*30); assert.ok(r.over); n+=r.g.lv} assert.ok(n>=6,`somebody who knows how wins fights, ${n} of 32`); assert.ok(until(rumble,4,true,()=>[0,0],MIN*4).over,'the clock ends it')}
{const r=until(boom,4,false,()=>[0],MIN*12); assert.deepEqual(r.over,{won:-1},'the walls close in on whoever sleeps'); const w=until(boom,4,true,()=>[0,0],MIN*12); assert.ok(w.over&&w.over.won>=0); let n=0, long=0; for(let i=0;i<6;i++){const q=new Run(boom,1+i*77,false); let old=0; while(!q.over&&q.t<MIN*20){const c=q.g.ph==='play'&&!q.g.p[0].dead?boom.think(q.g,q.g.p[0]):0; if(c!==old){q.press(0,q.t,c); old=c} const a=performance.now(); q.tick(); long=Math.max(long,performance.now()-a)} assert.ok(q.over||q.g.lv>3); n+=q.g.lv} assert.ok(n>=3,`somebody who knows how clears mazes, ${n}`); assert.ok(long<25,`the robots think for ${long.toFixed(1)} ms`)}
// Phosphate Run: a search looks for a way to the flag, in every level and in the races
const ACTS=[RIGHT,RIGHT|A,RIGHT|B,RIGHT|B|A,0,LEFT,A,LEFT|A], solve=g0=>{while(g0.ph==='intro')mine.step(g0,[0,0],[0,0],[]); const seen=new Set(), Q=[{g:structuredClone(g0),k:0,n:0,v:0}]; let tries=0, best=0; while(Q.length&&tries<60000){let j=0; for(let i=1;i<Q.length;i++)if(Q[i].v>Q[j].v)j=i; const {g,k,n}=Q.splice(j,1)[0]; for(const a of ACTS){tries++; const q=structuredClone(g); let was=k; for(let t=0;t<8;t++){mine.step(q,[a,0],[a&~was,0],[]); was=a} const w=q.w[0]; if(w.done)return ''; if(w.dead)continue; best=Math.max(best,w.x/256); const key=[w.x/6,w.y/6,w.vy,w.vx*1.5].map(Math.round).join()+w.on; if(seen.has(key))continue; seen.add(key); Q.push({g:q,k:a,n:n+1,v:w.x-n*.5})}} return `stuck in piece ${Math.floor(best)}: ${g0.rows.map(r=>r.slice(Math.floor(best)*16,Math.floor(best)*16+16)).join('\n')}`};
for(let lv=1;lv<16;lv++){const g=mine.begin(lv*7+1,false); Object.assign(g,{lv:lv-1,ph:'flag',n:149}); mine.step(g,[0,0],[0,0],[]); assert.equal(g.lv,lv); assert.equal(solve(g),'',`level ${lv+1}`)} for(let i=0;i<4;i++)assert.equal(solve(mine.begin(i*991+50,true)),'','a race');
{const r=until(mine,3,false,(g,t)=>[RIGHT],MIN*5); assert.deepEqual(r.over,{won:-1},'whoever never jumps falls'); const g=mine.begin(5,true); while(g.ph!=='run')mine.step(g,[0,0],[0,0],[]); g.w[1].x=(g.end-8)*16; for(let i=0;i<150;i++)mine.step(g,[0,RIGHT],[0,0],[]); assert.deepEqual([g.first,g.won],[1,[0,1]],'whoever is first at the flag')}
// ---------------------------------------------------------------- who plays where
const mk=()=>{const b=new Couches(); b.sit(1,'A',0,T); return b}, rows=(L,i=0)=>L.filter(m=>m[1].s).at(-1)?.[1];
{const b=new Couches(); for(const i of [-1,SCREENS,.5,'0',null])assert.deepEqual(b.sit(1,'A',i,T),[],'no such screen'); let r=rows(b.sit(1,'A',0,T)); assert.deepEqual([r.s,r.k,r.now],[[[1,'A'],null],-1,T]); assert.deepEqual(b.hear(9,{do:'pick',k:1},T),[],'only watching'); for(const k of [-2,4,1.5,'1'])assert.deepEqual(b.hear(1,{do:'pick',k},T),[]);
 r=rows(b.hear(1,{do:'pick',k:1},T)); assert.deepEqual([r.k,r.n],[1,0],'alone the server keeps no round'); r=rows(b.sit(2,'B',0,T)); assert.deepEqual([r.s[1],r.k,r.n,r.go],[[2,'B'],1,1,T+READY],'the second one starts a round'); assert.ok(r.seed>0&&r.seed<2147483647); r=b.sit(3,'C',0,T); assert.ok(r[0][0]===3&&r[0][1].no); assert.equal(b.seat(3),null);
 // buttons go to the two players only, and never far into the past or the future
 const go=T+READY, key=(id,q,c,t,n=1)=>b.hear(id,{do:'key',n,q,c},t); let m=key(1,5,A,go+200); assert.deepEqual(m.map(x=>x[0]),[1,2]); assert.deepEqual([m[0][1].by,m[0][1].q,m[0][1].was],[0,5,5]); assert.equal(key(1,3,0,go+200)[0][1].q,5,'never before the last one'); assert.equal(key(1,900,A,go+1000)[0][1].q,60,'not in the future'); assert.equal(key(2,0,A,go+10000)[0][1].q,600-LATE,'not long ago'); for(const [q,c,n] of [[.5,1,1],[1,KEYS,1],[1,-1,1],[1,'1',1],[1,1,2]])assert.deepEqual(key(1,q,c,go+10000,n),[]);
 b.hear(1,{do:'again'},go-1); assert.ok(!b.t[0].again[0]); b.hear(1,{do:'again'},go+1); assert.equal(b.t[0].n,1); b.hear(2,{do:'again'},go+1); assert.deepEqual([b.t[0].n,b.t[0].again],[2,[false,false]],'both want it'); r=rows(b.hear(2,{do:'pick',k:-1},go)); assert.equal(r.k,-1); r=rows(b.hear(2,{do:'pick',k:3},go)); assert.deepEqual([r.k,r.n],[3,3]);
 r=rows(b.leave(1,T)); assert.deepEqual([r.s,r.k],[[null,[2,'B']],3],'the other one keeps the game'); r=rows(b.leave(2,T)); assert.deepEqual([r.s,r.k],[[null,null],-1]); assert.deepEqual(b.list(T),[]); assert.deepEqual(b.leave(2,T),[])}
{const b=mk(); b.sit(1,'A',2,T); assert.deepEqual(b.seat(1),[2,0],'one screen at a time'); assert.equal(b.t[0].s[0],null); const at=x=>()=>({x,y:0,z:0}); assert.deepEqual(b.moved(at(0),T),[]); assert.deepEqual(b.moved(at(FAR-.1),T),[]); assert.equal(b.moved(at(FAR+.1),T).length,1,'whoever walks away gives it back'); b.sit(1,'A',0,T); assert.equal(rows(b.name(1,'Z',T)).s[0][1],'Z'); b.sit(2,'B',0,T); b.dirty=false; const c=new Couches(JSON.parse(JSON.stringify(b.t)),new Set([2])); assert.deepEqual([c.seat(1),c.seat(2),c.dirty],[null,[0,1],true],'after a sleep of the room'); assert.equal(new Couches([{s:[null]}],new Set()).t.length,SCREENS)}
// ---------------------------------------------------------------- the live TVs: only people in the same playground see what somebody plays
{const P={5:{x:34,y:8,z:5.3},6:{x:34,y:8,z:8.55},7:{x:29,y:8,z:5.3},8:{x:42,y:15,z:5.31}}, at=id=>P[id]??null, b=new Couches(), ids=L=>L.map(m=>m[0]).sort().join(); assert.deepEqual([5,6,7,8].map(i=>inside(0,P[i])),[true,false,false,true]); assert.deepEqual([5,6].map(i=>inside(3,P[i])),[false,true]);
 assert.deepEqual(b.watch(5,0,true,at),[],'nobody plays'); b.sit(1,'A',0,T); assert.deepEqual([6,7,9].flatMap(i=>b.watch(i,0,true,at)),[],'another floor, outside, and nowhere'); for(const i of [-1,SCREENS,.5,'0',null])assert.deepEqual(b.watch(5,i,true,at),[]); assert.deepEqual(b.watch(1,0,true,()=>P[5]),[],'not your own screen');
 assert.deepEqual(b.watch(5,0,true,at),[[1,{t:'ps',i:0,eyes:1}],[1,{t:'ps',i:0,ask:5}]],'the page of the player hears of it'); assert.deepEqual(b.watch(5,0,true,at),[],'once is enough'); b.watch(8,0,true,at); b.hear(1,{do:'pick',k:2},T);
 const log=(o={})=>b.hear(1,{do:'log',to:0,n:1,k:2,seed:5,q:9,first:true,last:true,L:[0,3,A],...o},T), go=(o={})=>b.hear(1,{do:'run',n:1,q:20,L:[10,A,12,0],...o},T); assert.equal(ids(log()),'5,8'); assert.equal(ids(log({to:8})),'8'); assert.equal(ids(log({to:7})),''); assert.equal(ids(go()),'5,8','what you do alone goes to those who watch and to nobody else');
 for(const o of [{L:[1,3,A]},{L:[0,3]},{L:[0,-1,A]},{L:[0,3,KEYS]},{L:'x'},{L:Array(PIECE*3+3).fill(0)},{q:1e9},{q:.5},{seed:0},{k:1},{n:-1}])assert.deepEqual(log(o),[],JSON.stringify(o).slice(0,40)); for(const o of [{L:[1]},{L:[1,KEYS]},{L:[-1,A]},{L:Array(500).fill(0)},{q:-1},{n:'1'}])assert.deepEqual(go(o),[],JSON.stringify(o).slice(0,40)); assert.deepEqual(b.hear(5,{do:'run',n:1,q:20,L:[]},T),[],'whoever watches says nothing'); assert.deepEqual(Object.keys(log({evil:'<b>'})[0][1].log).join(),'n,k,seed,two,q,first,last,L');
 assert.deepEqual(b.sit(2,'B',0,T).at(-1),[2,{t:'ps',i:0,eyes:2}],'the second player hears it too'); assert.deepEqual(go(),[],'with two the server knows every button'); assert.equal(ids(b.hear(2,{do:'key',n:1,q:1,c:A},T+READY+50)),'1,2,5,8'); assert.deepEqual(log({n:99}),[],'another round'); assert.deepEqual(b.hear(1,{do:'log',to:5,n:b.t[0].n,k:2,seed:b.t[0].seed%2147483647+1,q:9,first:true,last:true,L:[1,3,A]},T),[],'not with another seed than the round of the server'); assert.equal(ids(b.hear(1,{do:'log',to:5,n:b.t[0].n,k:2,seed:b.t[0].seed,q:9,first:true,last:true,L:[1,3,A]},T)),'5');
 P[5]={x:28,y:8,z:5.3}; assert.equal(ids(b.moved(id=>id<3?{x:38,y:6,z:5.3}:at(id),T)),'1,2','out of the playground'); assert.deepEqual([...b.eyes[0]],[8]); b.left(8,T); assert.equal(b.eyes[0].size,0,'and out of the room'); P[5]={x:34,y:8,z:5.3}; b.watch(5,0,true,at); b.leave(1,T); b.leave(2,T); assert.equal(b.eyes[0].size,0,'nobody plays any more')}
// ---------------------------------------------------------------- the server keeps the round of two and the clock of every log, and nobody pushes both back to the countdown alone
{const T0=5e12, P={5:{x:34,y:8,z:5.3}}, at=id=>P[id]??null, b=new Couches(), ids=L=>L.map(x=>x[0]).sort().join();
 b.sit(1,'A',0,T0); b.watch(5,0,true,at); b.hear(1,{do:'pick',k:1},T0);
 const log=(o={},t=T0)=>b.hear(1,{do:'log',to:0,n:1,k:1,seed:7,q:60,first:true,last:true,L:[0,30,A],...o},t), run=(o={},t=T0)=>b.hear(1,{do:'run',n:1,q:60,L:[20,A,40,0],...o},t);
 assert.equal(ids(log()),'5','the ticks count from the pick'); assert.deepEqual(log({q:181}),[],'not more ticks than the clock since the pick, plus three seconds for a slow line');
 assert.deepEqual(log({L:[0,61,A]}),[],'no tick of the log beyond q'); assert.deepEqual(run({L:[20,A,61,0]}),[],'nor of a run');
 assert.deepEqual(log({q:432000}),[],'not two hours of game at once'); assert.equal(ids(log({q:181},T0+100)),'5','a moment later the clock allows a few more'); assert.deepEqual(log({q:181},T0+16),[],'16 ms later not yet');
 assert.equal(ids(run({q:240},T0+3000)),'5','three seconds on: 180 ticks + 180 of slack'); assert.deepEqual(run({q:361},T0+3000),[]);
 b.sit(2,'B',0,T0); const g=T0+READY, seed=b.t[0].seed, n=b.t[0].n;
 const two=(o={},t=g+50)=>b.hear(1,{do:'log',to:0,n,k:1,seed,q:9,first:true,last:true,L:[1,3,A],...o},t);
 assert.equal(ids(two()),'5'); assert.deepEqual(two({seed:seed%2147483647+1}),[],'not with another seed than the round of the server'); assert.deepEqual(two({q:200}),[],'not more ticks than the clock since go, plus three seconds');
 assert.equal(ids(two({L:[1,10,A]})),'5','a tick rolled back past q, after a snapshot, still fits the clock'); assert.deepEqual(two({L:[1,184,A]}),[],'but not a tick beyond the clock and its slack'); assert.equal(ids(two({q:183})),'5','three ticks on the clock and three seconds of slack');
 assert.deepEqual(b.hear(1,{do:'pick',k:2},g+100),[],'a pick while a game is on for two changes nothing'); assert.deepEqual([b.t[0].k,b.t[0].n,b.t[0].go],[1,n,g],'neither the game, nor the round, nor its start');
 assert.deepEqual(b.hear(2,{do:'pick',k:1},g+200),[]); assert.deepEqual([b.t[0].n,b.t[0].go],[n,g]);
 assert.equal(rows(b.hear(2,{do:'pick',k:-1},g+300)).k,-1,'back to the menu first'); const r3=rows(b.hear(1,{do:'pick',k:3},g+400)); assert.deepEqual([r3.k,r3.n,r3.go],[3,n+1,g+400+READY],'and then a new game starts a new round');
}
// ---------------------------------------------------------------- a solo player who lost the line sits again and picks again: the page starts a fresh round, so its ticks count from the new pick
{const T1=5.1e12, P={5:{x:34,y:8,z:5.3}}, at=id=>P[id]??null, b=new Couches(), ids=L=>L.map(x=>x[0]).sort().join();
 b.sit(1,'A',0,T1); b.watch(5,0,true,at); b.hear(1,{do:'pick',k:0},T1);
 assert.equal(ids(b.hear(1,{do:'log',to:0,n:1,k:0,seed:5,q:3600,first:true,last:true,L:[0,30,A]},T1+60100)),'5','sixty seconds of solo play');
 b.left(1,T1+60200); b.sit(1,'A',0,T1+60300); assert.equal(b.t[0].k,-1,'sitting again puts the screen back to the menu');
 b.watch(5,0,true,at); b.hear(1,{do:'pick',k:0},T1+60400);
 assert.equal(ids(b.hear(1,{do:'log',to:0,n:2,k:0,seed:9,q:120,first:true,last:true,L:[0,30,A]},T1+60600)),'5','after the re-pick the fresh round counts from zero');
 assert.equal(ids(b.hear(1,{do:'run',n:2,q:120,L:[20,A,40,0]},T1+60600)),'5'); assert.deepEqual(b.hear(1,{do:'run',n:2,q:400,L:[20,A,40,0]},T1+60600),[],'and not ahead of the new clock');}
// ---------------------------------------------------------------- solo recovery keeps the run: a quiet pick with 'carry' backdates the solo clock by the ticks already played
{const T1=5.15e12, P={5:{x:34,y:8,z:5.3}}, at=id=>P[id]??null, b=new Couches(), ids=L=>L.map(x=>x[0]).sort().join();
 b.sit(1,'A',0,T1); b.watch(5,0,true,at); b.hear(1,{do:'pick',k:0},T1);
 // 60 s of play, then the screen is back at the menu (row k=-1): the page sends a quiet recovery pick for the same run with carry=60 s
 b.t[0].k=-1; b.hear(1,{do:'pick',k:0,carry:3600},T1+60100);   // carry is in ticks (60 s = 3600 ticks)
 assert.equal(b.t[0].k,0); assert.ok(Math.abs(b.t[0].go-(T1+100))<2,'the solo clock is backdated by the carried ticks');
 assert.equal(ids(b.hear(1,{do:'log',to:0,n:1,k:0,seed:5,q:3600,first:true,last:true,L:[0,30,A]},T1+60200)),'5','the carried clock accepts the run so far (tick 3600 at 60 s)');
 assert.equal(ids(b.hear(1,{do:'run',n:1,q:3660,L:[3600,A,3660,0]},T1+60200)),'5','and what was played since');
 assert.deepEqual(b.hear(1,{do:'log',to:0,n:1,k:0,seed:5,q:3900,first:false,last:true,L:[0,30,A]},T1+60200),[],'but not more than the clock since the backdated start plus slack');
 // a carry cannot exceed LONG, and is ignored when negative, missing or not a number
 b.t[0].k=-1; b.hear(1,{do:'pick',k:0,carry:1e12},T1+70000); assert.ok(b.t[0].go>=T1+70000-LONG*1000/HZ-1,'carry is clamped to LONG');
 b.t[0].k=-1; b.hear(1,{do:'pick',k:0,carry:1.5},T1+71000); assert.equal(b.t[0].go,T1+71000,'a fractional carry is ignored');
 b.t[0].k=-1; b.hear(1,{do:'pick',k:0,carry:-5},T1+80000); assert.equal(b.t[0].go,T1+80000,'a negative carry is ignored');
 b.t[0].k=-1; b.hear(1,{do:'pick',k:0},T1+81000); assert.equal(b.t[0].go,T1+81000,'a pick without carry starts now');
 b.t[0].k=-1; b.hear(1,{do:'pick',k:0,carry:'60'},T1+82000); assert.equal(b.t[0].go,T1+82000,'a carry that is not a number is ignored');
 // two carries in a row do not stack beyond the clock: the second backdates from the time of that pick
 b.t[0].k=-1; b.hear(1,{do:'pick',k:0,carry:1800},T1+90000); assert.ok(Math.abs(b.t[0].go-(T1+90000-30000))<2);
 b.t[0].k=-1; b.hear(1,{do:'pick',k:0,carry:1800},T1+100000); assert.ok(Math.abs(b.t[0].go-(T1+100000-30000))<2,'the clock follows the carried run, it does not add up');
}
// ---------------------------------------------------------------- a second player leaving during the countdown must not leave the solo round with a future start
{const T2=5.2e12, P={5:{x:34,y:8,z:5.3}}, at=id=>P[id]??null, b=new Couches(), ids=L=>L.map(x=>x[0]).sort().join();
 b.sit(1,'A',0,T2); b.watch(5,0,true,at); b.hear(1,{do:'pick',k:1},T2); b.sit(2,'B',0,T2);
 const t=b.t[0], g=t.go; assert.equal(g,T2+READY,'the round for two counts down');
 // Player 2 leaves 200 ms into the countdown (Player 1 stays seated): the round goes on as a solo one, its start clamped to now
 const out=b.left(2,T2+200); assert.ok(out.some(x=>x[1]?.t==='ps'&&x[1]?.i===0&&x[1]?.s[0]?.[0]===1&&x[1]?.s[1]===null),'the screen keeps the one left on it');
 assert.equal(b.t[0].go,T2+200,'the countdown is clamped to now'); assert.equal(b.t[0].k,1);
 // Player 1 clicks "Play alone" (start) without a pick: 3 s later the page's own q (180 ticks) fits the clock, and 181 does not
 assert.equal(ids(b.hear(1,{do:'log',to:0,n:1,k:1,seed:t.seed,q:180,first:true,last:true,L:[0,90,A]},T2+200+3000)),'5','solo log after the clamp fits the clock');
 assert.deepEqual(b.hear(1,{do:'log',to:0,n:1,k:1,seed:t.seed,q:361,first:true,last:true,L:[0,90,A]},T2+200+3000),[],'solo log beyond the clamped clock + 3 s slack refused');
 assert.equal(ids(b.hear(1,{do:'run',n:1,q:180,L:[20,A,180,0]},T2+200+3000)),'5','solo run at the fresh clock');
 assert.deepEqual(b.hear(1,{do:'run',n:1,q:361,L:[20,A,40,0]},T2+200+3000),[],'solo run ahead of the clock refused');
}
// ---------------------------------------------------------------- two-player log ticks stay valid up to LONG even when the clock ran past it, and bounded by Q(T) before that
{const T3=5.3e12, P={5:{x:34,y:8,z:5.3}}, at=id=>P[id]??null, b=new Couches(), ids=L=>L.map(x=>x[0]).sort().join();
 b.sit(1,'A',0,T3); b.sit(2,'B',0,T3); b.watch(5,0,true,at); b.hear(1,{do:'pick',k:1},T3); const t=b.t[0], n=t.n, seed=t.seed, g=t.go;
 const two=(o={},t2=g+50)=>b.hear(1,{do:'log',to:0,n,k:1,seed,q:9,first:true,last:true,L:[1,3,A],...o},t2);
 // right after go: a tick past Q(T) (~183) is refused
 assert.deepEqual(two({L:[1,184,A]}),[],'tick beyond Q(T) refused at the start');
 assert.equal(ids(two({L:[1,183,A]})),'5','tick at Q(T) accepted at the start');
 // more than two hours later: Q(T) > LONG, a tick up to LONG is still a valid stored tick, beyond LONG refused
 const late=g+2.1*3600*1000;
 assert.equal(ids(two({L:[1,400000,A]},late)),'5','a tick inside LONG is accepted late in the round, bounded by min(LONG, Q(T))');
 assert.deepEqual(two({L:[1,LONG+1,A]},late),[],'a tick beyond LONG is refused even late');
 // and the two-player pick rule still holds: alone a pick during a two-player round changes nothing, -1 then a game starts a new round
 assert.deepEqual(b.hear(2,{do:'pick',k:2},g+10),[]); assert.equal(ids(b.hear(2,{do:'pick',k:-1},g+20)),'0');
}
// ---------------------------------------------------------------- source checks for the ps/main.js rules (no browser): no unconditional pick(k) on reconnect; explicit buttons re-pick
{const src=readFileSync(new URL('ps/main.js',import.meta.url),'utf8');
 assert.ok(!/at!=='home'&&r\.k!==k\)pick\(k\)/.test(src),'row() must not pick(k) unconditionally on reconnect');
 assert.ok(/at==='play'&&r\.k!==k\)again_\(\)/.test(src),'row() only schedules a fresh solo pick while playing');
 assert.ok(/button\('Play on',resume/.test(src)&&/row\.k!==k\)return pick\(k\)/.test(src),'Play on re-picks a solo round the server dropped');
 assert.ok(/if\(row&&row\.k!==k\)o\.send\(\{do:'pick',k\}\)/.test(src),'Play again tells the server when its screen is back at the menu');
 assert.ok(/if\(at!=='play'\|\|!run\|\|run\.two\|\|!row\|\|row\.k===k\|\|tried>=MAXTRY\)return; const wait=ASK-\(now\(\)-recAt\); if\(recAt&&wait>0\)return again_\(\); tried\+\+; recAt=now\(\); pick\(k,true,run&&!run\.two\?run\.seed:null,run&&!run\.two\?run\.t:0\)/.test(src),'recovery: while playing only, at most MAXTRY quiet picks per solo round, at least ASK ms apart, same seed, carries the ticks played');
 assert.ok(/const ASK=1500, MAXTRY=2;/.test(src),'recovery limits (MAXTRY quiet picks, at least ASK ms between recovery picks)');
 assert.ok(/function pick\(i,quiet,seed,carry\)\{k=i; if\(!quiet\)\{note\('pick'\); tried=0; recAt=0\} o\.send\(\{do:'pick',k:i,\.\.\.\(carry>0\?\{carry\}:\{\}\)\}\); if\(!two\(\)&&!\(carry>0\)\)start\(i,quiet,seed\)\}/.test(src),'a recovery pick is quiet (no blip; the explicit pick re-arms the guard) and carries the ticks of the run so the page keeps its Run');
 assert.ok(/function start\(g,quiet,seed\)\{side=0; begin\(g,seed\?\?1\+Math\.floor\(Math\.random\(\)\*2147483646\),false\); solo\+\+; if\(eyes\)log\(0\); if\(!quiet\)o\.told\(GAMES\[g\],false\)\}/.test(src),'quiet recovery does not fire playstation_played again');
 assert.ok(!/tried=0; go\(\)\}/.test(src),'begin() does not re-arm the recovery guard (quiet restarts stay bounded)');
 assert.ok(/if\(re\)\{clearTimeout\(re\); re=0\} if\(r&&r\.k===k\)tried=0;/.test(src),'a real server row clears the pending timer and re-arms the guard');
 assert.ok(/close\(\)\{clearInterval\(timer\); if\(re\)\{clearTimeout\(re\); re=0\} recAt=0; tried=0;/.test(src),'close() leaves no recovery timer behind');
 assert.ok(/function home\(\)\{at='home'; run=null; gone=false; if\(re\)\{clearTimeout\(re\); re=0\} forget\(\);/.test(src),'home() drops a pending recovery');
}
console.log('ok   the PlayStations: '+GAMES.join(', '));
