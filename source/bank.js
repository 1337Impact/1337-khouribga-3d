// The rules of the wallets: what everybody starts with, what pays how much, and how often. The page reads them to show them, and the server alone counts the money, like lift.js.
// Bank at the end keeps the wallets in a D1 database. server.js uses it, the page never does.
// A task is a function of a wallet. It changes the wallet and gives back how many dirhams came in, or went out below 0. A new task needs a line in PAY, a function here, words in reward.js and somebody in server.js who calls it.
export const START=1000, MAX=1e6;
export const PAY={start:START,day:50,mac:10,chess:30,win:100,tour:200};   // whole dirhams. mac is for each minute
export const MAC_DAY=600, CHESS_DAY=3, MOVES=10;   // the most a day pays at the iMacs, how many games of chess a day pays, and how many moves both players make before a game counts
export const MINUTE=60e3, BEAT=60e3, IDLE=180e3, GAP=150e3, SAVE=5, GAME=60e3, STAY=3e3, WALK=15e3;   // milliseconds: how often a page says that you still work, after how long without a key or the mouse the counter rests, and which silence the server does not pay. then after how many minutes it writes them down. how long a game of chess lasts at least before it pays, how long you stay in a place of the tour, and how long the way to the next one takes at least
// the places of the tour, in plan metres. x0 y0 z0 x1 y1 z1
export const PLACES=[['Cantine',1,4.6,-.5,14.6,12.6,1.5],['Cluster on floor 1',-7,-5,4.9,46,22,6.4],['Cluster on floor 2',-7,-5,8.1,46,22,9.7],['Stage on floor 3',-7,-5,11.4,46,22,13],['Parking',-7,-5,-6,46,21,-2],['Dormitory',110,-430,-3,215,-315,30]];
export const placeAt=(x,y,z)=>PLACES.findIndex(([,a,b,c,d,e,f])=>x>=a&&x<=d&&y>=b&&y<=e&&z>=c&&z<=f);
export const inside=(x,y,z)=>x>-8&&x<48&&y>-6&&y<24&&z>-1&&z<15;   // the main building, where the iMacs stand
export const ALL=2**PLACES.length-1, seen=bits=>PLACES.filter((_,i)=>bits>>i&1).length;
const MOROCCO=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit'});
export const today=now=>MOROCCO.format(now);   // 2026-12-26. a new day begins at midnight in Khouribga

// a wallet is {dh,s}. s: day and what it paid already (mac in dirhams, chess in games), visit the last day that paid for coming, tour the places as bits, till the moment up to which the minutes at the iMacs are paid, sit a sitting that lost its line, see work
export const fresh=now=>({dh:START,s:{day:today(now),mac:0,chess:0,visit:today(now),tour:0,till:0,sit:null}});   // the day of the scholarship pays no visit on top
const num=(n,max)=>Number.isSafeInteger(n)&&n>0?Math.min(n,max):0;
export function tidy(w,now){const s=w?.s??{}, day=today(now), same=s.day===day; return {dh:num(w?.dh,MAX),s:{day,mac:same?num(s.mac,MAC_DAY):0,chess:same?num(s.chess,CHESS_DAY):0,visit:typeof s.visit==='string'?s.visit.slice(0,10):'',tour:num(s.tour,ALL)&ALL,till:num(s.till,8e15),sit:s.sit&&['at','last','ms','saved','n'].every(k=>num(s.sit[k],8e15)===s.sit[k])?s.sit:null}}}
const add=(w,n)=>{const was=w.dh; w.dh=Math.min(MAX,w.dh+n); return w.dh-was};
export const visit=w=>{if(w.s.visit===w.s.day)return 0; w.s.visit=w.s.day; return add(w,PAY.day)};
// minutes of a sitting m, which server.js counts. nobody gets more minutes than have passed since the last ones, so two pages with one wallet earn no more than one. keep: the line broke, and the sitting may go on in a moment
export const work=(minutes,m={last:Date.now(),ms:0,saved:0,n:0},keep=false)=>w=>{const k=Math.max(0,Math.min(minutes,Math.floor((m.last-w.s.till+2e3)/MINUTE))), n=Math.max(0,Math.min(k*PAY.mac,MAC_DAY-w.s.mac)), saved=m.saved+minutes; if(minutes>0)w.s.till=Math.max(w.s.till,m.last-Math.max(0,m.ms-saved*MINUTE)); w.s.mac+=n; const got=add(w,n); w.s.sit=keep?{at:m.at,last:m.last,ms:m.ms,saved,n:m.n+got}:null; return got};
export const played=won=>w=>{if(w.s.chess>=CHESS_DAY)return 0; w.s.chess++; return add(w,won?PAY.win:PAY.chess)};
export const went=i=>w=>{const bits=w.s.tour|1<<i; if(bits===w.s.tour)return 0; w.s.tour=bits; return bits===ALL?add(w,PAY.tour):0};
export const spend=price=>w=>{if(w.dh<price)return 0; w.dh-=price; return -price};
export const refund=n=>w=>add(w,n);   // money back for something that did not come
// a game that pays: a mate, or an end after enough moves, and never in a few seconds, so nobody sits down, gives up and takes the money
export const counts=(how,moves,ms)=>ms>=GAME&&(how==='mate'||moves>=MOVES);

// ---------------------------------------------------------------- the database
// A visitor is a secret that only their browser knows. The database holds its hash, so whoever reads the database cannot open a wallet. b: means a browser. A real 42 login can get a kind of its own later.
export const secret=s=>typeof s==='string'&&/^[0-9a-f]{32}$/.test(s);
export async function who(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('1337 wallet '+s)); return 'b:'+Array.from(new Uint8Array(b).slice(0,16),v=>v.toString(16).padStart(2,'0')).join('')}
export const TABLE='CREATE TABLE IF NOT EXISTS wallet (id TEXT PRIMARY KEY, dh INTEGER NOT NULL, s TEXT NOT NULL, v INTEGER NOT NULL, born INTEGER NOT NULL, at INTEGER NOT NULL, name TEXT) WITHOUT ROWID', INDEX='CREATE INDEX IF NOT EXISTS rich ON wallet (dh DESC,born) WHERE name IS NOT NULL';   // name: the login, only for the list of the richest. null without one, and then nobody finds the wallet there
export class Bank{
  constructor(db){this.db=db; this.rows=new Map(); this.line=new Map()}   // rows: the wallets of the people here. line: one change after the other for each wallet
  async run(f){try{return await f()}catch(e){const old=/no such column|no column named/i.test(e.message); if(!old&&!/no such table/i.test(e.message))throw e; if(old)await this.db.prepare('ALTER TABLE wallet ADD COLUMN name TEXT').run().catch(e=>{if(!/duplicate/i.test(e.message))throw e}); else await this.db.prepare(TABLE).run(); await this.db.prepare(INDEX).run(); return f()}}   // the first visitor ever makes the table, and a table from before the names gets them
  async read(id){const r=await this.run(()=>this.db.prepare('SELECT dh,s,v,name FROM wallet WHERE id=?').bind(id).first()); if(!r)return null; let s; try{s=JSON.parse(r.s)}catch{} const row={dh:r.dh,s,v:r.v,name:r.name??null}; this.rows.set(id,row); return row}
  queue(id,f){const p=(this.line.get(id)??Promise.resolve()).catch(()=>{}).then(f); this.line.set(id,p); const done=()=>{if(this.line.get(id)===p)this.line.delete(id)}; p.then(done,done); return p}
  // {w,born}. born is true for a wallet that did not exist. may says if there can be a new one now
  open(id,now,may=()=>true){return this.queue(id,async()=>{let r=await this.read(id), born=false;
    if(!r){if(!may())throw new Error('too many new wallets'); const w=fresh(now); born=(await this.run(()=>this.db.prepare('INSERT OR IGNORE INTO wallet (id,dh,s,v,born,at) VALUES (?,?,?,1,?,?)').bind(id,w.dh,JSON.stringify(w.s),now,now).run())).meta.changes>0; r=await this.read(id)}
    return {w:tidy(r,now),born}})}
  // one task on one wallet. the number v grows with every change, so the same wallet in two rooms never loses one. n is what came in or went out, did says if anything changed
  change(id,task,now){return this.queue(id,async()=>{for(let i=0;i<6;i++){const known=!i&&this.rows.get(id), r=known||await this.read(id); if(!r)throw new Error('no wallet'); const w=tidy(r,now), was=JSON.stringify(w), n=task(w);
      if(JSON.stringify(w)===was){if(known)continue; return {w,n:0,did:false}}   // another room may have changed it, so a no counts only after a fresh look
      const s=JSON.stringify(w.s), {meta}=await this.db.prepare('UPDATE wallet SET dh=?,s=?,v=v+1,at=? WHERE id=? AND v=?').bind(w.dh,s,now,id,r.v).run(); if(meta.changes>0){this.rows.set(id,{dh:w.dh,s:w.s,v:r.v+1,name:(this.rows.get(id)??r).name}); return {w,n,did:true}}}
    throw new Error('the wallet is busy')})}
  // the login next to the wallet, or null
  named(id,name){return this.queue(id,async()=>{const r=this.rows.get(id)??await this.read(id); if(!r||r.name===name)return false; await this.db.prepare('UPDATE wallet SET name=? WHERE id=?').bind(name,id).run(); r.name=name; return true})}
  // the richest with a login, and how many of them have more than dh
  async top(n){return (await this.run(()=>this.db.prepare('SELECT id,name,dh FROM wallet WHERE name IS NOT NULL ORDER BY dh DESC,born LIMIT ?').bind(n).all())).results}
  async above(dh){return (await this.run(()=>this.db.prepare('SELECT COUNT(*) AS n FROM wallet WHERE name IS NOT NULL AND dh>?').bind(dh).first())).n}
  forget(id){this.rows.delete(id)}}
