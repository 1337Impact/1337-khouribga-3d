// The rules of chess, and who sits at which chess table. This file runs in the page and on the server, like lift.js, so test both after a change.
// board.js shows it in the page. The server keeps the tables and checks every move and both clocks, so nobody can cheat with a changed page.

// ---------------------------------------------------------------- the game itself
// a position is {b,t,c,e,h,seen}. b has 64 letters from a1 to h8, big ones for white and ' ' for an empty square. t: 0 white moves, 1 black. c: who may still castle.
// e: the square behind a pawn that just made two steps, or -1. h: half moves since a pawn moved or something was taken. seen counts how often each position was there
// a move is {a,z,up,k}: from, to, what a pawn turns into, and a kind: '', 'two', 'ep' or 'castle'
const START='RNBQKBNRPPPPPPPP'+' '.repeat(32)+'pppppppprnbqkbnr', file=s=>s&7, rank=s=>s>>3, own=(c,t)=>c!==' '&&(c<'a')===(t===0), as=(t,k)=>t?k.toLowerCase():k;
const LINE=[[1,0],[-1,0],[0,1],[0,-1]], DIAG=[[1,1],[1,-1],[-1,1],[-1,-1]], JUMP=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]], ALL=[...LINE,...DIAG];
const step=(s,f,r)=>{const x=file(s)+f, y=rank(s)+r; return x<0||x>7||y<0||y>7?-1:y*8+x};
export const square=s=>'abcdefgh'[file(s)]+(rank(s)+1), write=m=>square(m.a)+square(m.z)+(m.up?m.up.toLowerCase():'');
export const LONGEST=600;   // half moves. then it is a draw, so a game cannot grow forever

// does side t attack the square s
function hits(b,s,t){const N=as(t,'N'), K=as(t,'K'), P=as(t,'P'), Q=as(t,'Q');
  for(const [f,r] of JUMP){const q=step(s,f,r); if(q>=0&&b[q]===N)return true}
  for(const [f,r] of ALL){const q=step(s,f,r); if(q>=0&&b[q]===K)return true}
  for(const f of [-1,1]){const q=step(s,f,t?1:-1); if(q>=0&&b[q]===P)return true}
  for(const [D,k] of [[LINE,as(t,'R')],[DIAG,as(t,'B')]])for(const [f,r] of D)for(let q=step(s,f,r);q>=0;q=step(q,f,r)){if(b[q]===k||b[q]===Q)return true; if(b[q]!==' ')break}
  return false}
export const check=p=>hits(p.b,p.b.indexOf(as(p.t,'K')),1-p.t);
// the squares after a move
function put(b,m,t){b=b.slice(); const c=b[m.a]; b[m.a]=' '; b[m.z]=m.up?as(t,m.up):c; if(m.k==='ep')b[m.z+(t?8:-8)]=' '; if(m.k==='castle'){const [a,z]=m.z>m.a?[m.z+1,m.z-1]:[m.z-2,m.z+1]; b[z]=b[a]; b[a]=' '} return b}
// every move the rules allow
export function moves(p){const {b,t,c,e}=p, out=[], add=(a,z,k='',up='')=>out.push({a,z,up,k});
  for(let a=0;a<64;a++){const w=b[a]; if(!own(w,t))continue; const kind=w.toUpperCase();
    if(kind==='P'){const d=t?-1:1, last=t?0:7, go=(z,k)=>{if(rank(z)===last)for(const u of 'QRBN')add(a,z,k,u); else add(a,z,k)}, one=step(a,0,d);
      if(b[one]===' '){go(one); const two=step(a,0,2*d); if(rank(a)===(t?6:1)&&b[two]===' ')add(a,two,'two')}
      for(const f of [-1,1]){const z=step(a,f,d); if(z<0)continue; if(own(b[z],1-t))go(z); else if(z===e)add(a,z,'ep')}}
    else if(kind==='N'||kind==='K')for(const [f,r] of kind==='N'?JUMP:ALL){const z=step(a,f,r); if(z>=0&&!own(b[z],t))add(a,z)}
    else for(const [f,r] of kind==='R'?LINE:kind==='B'?DIAG:ALL)for(let z=step(a,f,r);z>=0;z=step(z,f,r)){if(own(b[z],t))break; add(a,z); if(b[z]!==' ')break}}
  const k=t?60:4, free=(...q)=>q.every(s=>b[s]===' '), safe=(...q)=>q.every(s=>!hits(b,s,1-t));
  if(c.includes(as(t,'K'))&&free(k+1,k+2)&&safe(k,k+1,k+2))add(k,k+2,'castle'); if(c.includes(as(t,'Q'))&&free(k-1,k-2,k-3)&&safe(k,k-1,k-2))add(k,k-2,'castle');
  const K=as(t,'K'); return out.filter(m=>{const n=put(b,m,t); return !hits(n,n.indexOf(K),1-t)})}
const CORNER={0:'Q',7:'K',4:'KQ',56:'q',63:'k',60:'kq'};
const mark=p=>p.b.join('')+p.t+p.c+p.e;
export function begin(){const p={b:[...START],t:0,c:'KQkq',e:-1,h:0,seen:new Map()}; p.seen.set(mark(p),1); return p}
// the position after a move. it does not ask whether the move is allowed
export function make(p,m){const n={b:put(p.b,m,p.t),t:1-p.t,c:[...p.c].filter(k=>!((CORNER[m.a]??'')+(CORNER[m.z]??'')).includes(k)).join(''),e:-1,h:p.b[m.a].toUpperCase()==='P'||p.b[m.z]!==' '?0:p.h+1,seen:p.seen};
  if(m.k==='two'){n.e=(m.a+m.z)/2; if(!moves(n).some(q=>q.k==='ep'))n.e=-1}   // it only counts when a pawn can really take
  n.seen=n.h?new Map(p.seen):new Map(); const k=mark(n); n.seen.set(k,(n.seen.get(k)??0)+1); return n}
export const find=(p,s)=>moves(p).find(m=>write(m)===s)??null;
// 'e2e4 e7e5' back to a position. all of these moves were checked before
export function replay(s){let p=begin(); for(const w of s?s.split(' '):[]){const m=find(p,w); if(!m)break; p=make(p,m)} return p}
// can this side still win at all? a king alone never can
const alone=(b,t)=>b.every(c=>!own(c,t)||c.toUpperCase()==='K');
function dead(b){const L=[]; b.forEach((c,s)=>{if(c!==' '&&c.toUpperCase()!=='K')L.push([c.toUpperCase(),(file(s)+rank(s))%2])}); return !L.length||L.length===1&&/[BN]/.test(L[0][0])||L.every(l=>l[0]==='B'&&l[1]===L[0][1])}
// how it ended, or null. won: 0 white, 1 black, -1 nobody
export function verdict(p,n=0){if(!moves(p).length)return check(p)?{won:1-p.t,how:'mate'}:{won:-1,how:'stalemate'}; const how=dead(p.b)?'dead':p.seen.get(mark(p))>=3?'three':p.h>=100?'fifty':n>=LONGEST?'long':''; return how?{won:-1,how}:null}
// the way people write a move, like Nf3 or exd5
export function short(p,m){const k=p.b[m.a].toUpperCase(), takes=p.b[m.z]!==' '||m.k==='ep', n=make(p,m), end=check(n)?moves(n).length?'+':'#':''; if(m.k==='castle')return (m.z>m.a?'O-O':'O-O-O')+end;
  let who=k==='P'?(takes?square(m.a)[0]:''):k; if(k!=='P'){const same=moves(p).filter(q=>q.z===m.z&&q.a!==m.a&&p.b[q.a]===p.b[m.a]); if(same.length)who+=same.every(q=>file(q.a)!==file(m.a))?square(m.a)[0]:same.every(q=>rank(q.a)!==rank(m.a))?square(m.a)[1]:square(m.a)}
  return who+(takes?'x':'')+square(m.z)+(m.up?'='+m.up:'')+end}

// ---------------------------------------------------------------- the tables
export const TABLES=15, TIME=600e3, AWAY=30e3;   // how many tables furn.py puts up. then milliseconds: what each player has for all their moves, and how long a lost connection keeps the seat
const STAND=8e3, SIT=16;   // somebody who sat down may take that long until the server hears that they sit. SIT is the bit of a position in crowd.js
// a table is {s:[seat,seat],g}. seat 0 is the one at -x. a seat is null or {id,key,name,t,gone}, gone is when the connection broke or 0.
// g is null or {m,w,c,on,d,asked,over,again}: the moves, which seat plays white, the milliseconds left for each seat, since when the clock runs, which seat offers a draw, when each seat last offered one, the end, and who wants to play again
// every function gives a list of [to,message]. to is the number of a visitor, or 0 for everybody in the room
export class Boards{
  constructor(old,here){this.dirty=false; this.at=[]; this.t=Array.from({length:TABLES},(_,i)=>old?.[i]??{s:[null,null],g:null}); if(old)for(const t of this.t)for(const q of t.s)if(q&&!q.gone&&!here.has(q.id))this.left(q.id,Date.now())}
  seat(id){for(let i=0;i<TABLES;i++)for(const s of [0,1])if(this.t[i].s[s]?.id===id&&!this.t[i].s[s].gone)return [i,s]; return null}
  row(i){const {s,g}=this.t[i]; return {t:'chess',i,s:s.map(q=>q&&[q.id,q.name]),on:!!g&&!g.over,...(g&&{m:g.m,w:g.w})}}   // m and w: the moves and the white seat, so everybody at the table can watch
  list(){return this.t.flatMap((t,i)=>t.s[0]||t.s[1]?[this.row(i)]:[])}
  // what the two players know about their game. c is what is left right now
  game(i,now,g=this.t[i].g,s=this.t[i].s){if(!g)return []; const c=[...g.c]; if(g.on)c[this.turn(g)]-=now-g.on; const m={t:'chess',i,g:{m:g.m,w:g.w,c,run:g.on>0,d:g.d,over:g.over,again:g.again,gone:s.map(q=>q?.gone?Math.max(1,now-q.gone):0)}}; return s.flatMap(q=>q&&!q.gone?[[q.id,m]]:[])}
  count(g){return g.m?g.m.split(' ').length:0}
  turn(g){return this.count(g)%2?1-g.w:g.w}
  // the position of a table. it stays in memory, and after a sleep the moves bring it back
  pos(i){return this.at[i]??=replay(this.t[i].g.m)}
  start(i,w){this.at[i]=null; this.t[i].g={m:'',w,c:[TIME,TIME],on:0,born:0,d:-1,asked:[-1,-1],over:null,again:[false,false]}}
  end(g,won,how,now){if(g.on)g.c[this.turn(g)]=Math.max(0,g.c[this.turn(g)]-(now-g.on)); g.on=0; g.d=-1; g.over={won,how}; const t=this.t.find(t=>t.g===g); if(t)this.done?.(t.s.map(q=>q&&!q.gone?q.id:0),won,how,this.count(g),g.born?now-g.born:0)}   // done: the server pays for a game, see bank.js
  // somebody sits down. the first one waits, and with the second one the game begins
  sit(id,key,name,i,s,now){if(!Number.isInteger(i)||i<0||i>=TABLES||s!==0&&s!==1)return []; const at=this.seat(id); if(at&&at[0]===i&&at[1]===s)return []; const t=this.t[i]; if(t.s[s])return [[id,{t:'chess',i,no:true}],[id,this.row(i)]];
    const out=at?this.leave(id,now):[]; this.dirty=true; t.s[s]={id,key,name,t:now,gone:0}; if(t.s[1-s])this.start(i,0); return [...out,[0,this.row(i)],...this.game(i,now)]}
  // the seat gets empty. whoever leaves a real game loses it, before both have moved it just ends
  out(i,s,now,how='left'){const t=this.t[i], g=t.g; let out=[]; this.dirty=true;
    // Settle with both players still seated so the room can check both wallets on a forfeit.
    if(g&&!g.over){const real=this.count(g)>1; this.end(g,real?1-s:-1,real?how:'early',now)}
    t.s[s]=null; if(g)out=this.game(i,now); t.g=null; this.at[i]=null; if(t.s[1-s]?.gone)t.s[1-s]=null; return [...out,[0,this.row(i)]]}
  leave(id,now){const at=this.seat(id); return at?this.out(...at,now):[]}
  // a lost connection. in a game the seat waits a while, because the page comes back by itself
  left(id,now){const at=this.seat(id); if(!at)return []; const [i,s]=at, t=this.t[i]; if(!t.g||t.g.over||t.s[1-s].gone)return this.out(i,s,now); this.dirty=true; t.s[s].gone=now; return this.game(i,now)}
  // the same page is here again, with a new number
  back(key,id,name,now){if(!key)return []; for(let i=0;i<TABLES;i++)for(const q of this.t[i].s)if(q?.gone&&q.key===key){this.dirty=true; Object.assign(q,{id,name,t:now,gone:0}); return [[0,this.row(i)],...this.game(i,now)]} return []}
  // somebody moved. whoever no longer sits gives the seat back, also when their page forgot to say so
  moved(at,now){const out=[]; this.t.forEach((t,i)=>t.s.forEach((q,s)=>{if(q&&!q.gone&&now-q.t>STAND){const p=at(q.id); if(p&&!(p.f&SIT))out.push(...this.out(i,s,now))}})); return out}
  // somebody changed the name
  name(id,name){const at=this.seat(id); if(!at)return []; this.dirty=true; this.t[at[0]].s[at[1]].name=name; return [[0,this.row(at[0])]]}
  // everything else a player can say. do: move, resign, draw, nodraw, again, time and gone
  hear(id,o,now){const at=this.seat(id); if(!at)return []; const [i,s]=at, t=this.t[i], g=t.g, say=()=>{this.dirty=true; return [...this.game(i,now),...(g.over?[[0,this.row(i)]]:[])]}; if(!g)return [];
    if(o.do==='again'){if(!g.over)return []; g.again[s]=true; if(!g.again[1-s])return say(); this.start(i,1-g.w); this.dirty=true; return [[0,this.row(i)],...this.game(i,now)]}
    if(o.do==='gone'&&t.s[1-s]?.gone&&now-t.s[1-s].gone>=AWAY)return this.out(i,1-s,now,'gone');   // also after the game is over: the seat of whoever lost the line frees the table
    if(g.over)return []; const n=this.count(g), mine=this.turn(g)===s;
    if(o.do==='move'){if(!mine||o.n!==n)return this.game(i,now).filter(m=>m[0]===id); if(g.on&&now-g.on>=g.c[s])return this.late(g,s,i,now,say);
      const p=this.pos(i), m=typeof o.m==='string'&&find(p,o.m); if(!m)return this.game(i,now).filter(m=>m[0]===id);
      if(g.on)g.c[s]-=now-g.on; g.m+=(n?' ':'')+o.m; g.on=now; g.born||=now; if(g.d===1-s)g.d=-1; const q=this.at[i]=make(p,m), v=verdict(q,n+1); if(v){g.on=0; this.end(g,v.won<0?-1:v.won?1-g.w:g.w,v.how,now)} return [[0,{t:'chess',i,n,mv:o.m}],...say()]}   // everybody hears one move, only the players get the clocks
    if(o.do==='resign'){this.end(g,n>1?1-s:-1,n>1?'resign':'early',now); return say()}
    if(o.do==='draw'){if(g.d===1-s){this.end(g,-1,'draw',now); return say()} if(g.d===s||n<2||g.asked[s]===n)return []; g.d=s; g.asked[s]=n; return say()}
    if(o.do==='nodraw'){if(g.d<0)return []; g.d=-1; return say()}
    if(o.do==='time'){const w=this.turn(g); return g.on&&now-g.on>=g.c[w]?this.late(g,w,i,now,say):this.game(i,now).filter(m=>m[0]===id)}
    return []}
  // the time of seat s is over. against a king alone it is only a draw
  late(g,s,i,now,say){this.end(g,alone(this.pos(i).b,1-s===g.w?0:1)?-1:1-s,'time',now); return say()}
}
