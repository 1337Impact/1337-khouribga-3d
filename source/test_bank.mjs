// node test_bank.mjs   checks what pays how much and how often, the database behind it, and the room that hands the money out. without a network, in a real SQLite
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {writeFileSync,mkdirSync} from 'fs';
process.removeAllListeners('warning'); process.on('warning',()=>{});
const {DatabaseSync}=await import('node:sqlite');
import {START,PAY,MAC_DAY,CHESS_DAY,PLACES,ALL,MINUTE,GAP,IDLE,BEAT,Bank,fresh,tidy,today,visit,work,played,went,spend,counts,placeAt,seen,who,secret} from './bank.js';
// the few calls of D1 that bank.js uses. writes counts the rows that would count on the bill, slow makes the answers arrive late
const d1=()=>{const db=new DatabaseSync(':memory:'), o={db,writes:0,reads:0,down:false,prepare(sql){let a=[]; const go=f=>new Promise((ok,no)=>setTimeout(()=>{try{if(o.down)throw new Error('D1_ERROR: down'); ok(f())}catch(e){no(e)}},1)); const q={bind(...v){a=v; return q},first:()=>go(()=>{o.reads++; return db.prepare(sql).get(...a)??null}),run:()=>go(()=>{const r=db.prepare(sql).run(...a); o.writes+=Number(r.changes); return {meta:{changes:Number(r.changes)}}})}; return q}}; return o};
const T=Date.UTC(2026,11,26,12), DAY=864e5;
// the rules
assert.equal(START,1000); assert.equal(PAY.mac,10); assert.ok(BEAT<GAP&&GAP<=IDLE,'a page that works is heard in time');
{const w=fresh(T); assert.equal(w.dh,1000); assert.equal(visit(w),0,'the day of the scholarship pays no visit'); const n=tidy(w,T+DAY); assert.equal(visit(n),50); assert.equal(visit(n),0,'once a day'); assert.equal(n.dh,1050)}
{const w=fresh(T); assert.equal(work(3)(w),30); assert.equal(work(100)(w),MAC_DAY-30,'a day has a limit'); assert.equal(work(1)(w),0); assert.equal(tidy(w,T+DAY).s.mac,0,'and the next day starts again')}
{const w=fresh(T); assert.equal(played(false)(w),30); assert.equal(played(true)(w),100); played(true)(w); assert.equal(played(true)(w),0); assert.equal(w.s.chess,CHESS_DAY)}
{const w=fresh(T); PLACES.forEach((_,i)=>assert.equal(went(i)(w),i===PLACES.length-1?200:0)); assert.equal(w.s.tour,ALL); assert.equal(went(0)(w),0); assert.equal(seen(ALL),PLACES.length); assert.equal(tidy(w,T+DAY).s.tour,ALL,'the tour stays done')}
{const w=fresh(T); assert.equal(spend(4)(w),-4); assert.equal(spend(5000)(w),0); assert.equal(w.dh,996)}
assert.ok(!counts('resign',4)&&counts('resign',10)&&counts('mate',4)&&!counts('early',1));
assert.equal(today(Date.UTC(2026,6,1,23,30)),'2026-07-02','midnight in Khouribga'); for(const bad of [null,{},{dh:-5,s:7},{dh:'9',s:{mac:-1,tour:1e9,visit:4}},{dh:1.5}]){const w=tidy(bad,T); assert.ok(w.dh===0&&w.s.mac===0&&w.s.tour<=ALL)}
// the places do not overlap, and somebody who starts stands in none
for(const [n,a,b,c,d,e,f] of PLACES)assert.ok(a<d&&b<e&&c<f,n); assert.equal(placeAt(21.5,-59,0),-1); assert.equal(placeAt(9,8.8,0),0); assert.equal(placeAt(16.65,7.5,5.3),1); assert.equal(placeAt(9,8.8,8.55),2); assert.equal(placeAt(9,14,11.8),3); assert.equal(placeAt(20,9,-3.5),4); assert.equal(placeAt(161,-373,0),5);
// the database
{const db=d1(), b=new Bank(db), id=await who('a'.repeat(32)); assert.match(id,/^b:[0-9a-f]{32}$/); assert.ok(!id.includes('aaaa')); for(const s of ['',null,'x'.repeat(32),'A'.repeat(32),'a'.repeat(31),{}])assert.ok(!secret(s));
  const o=await b.open(id,T); assert.ok(o.born&&o.w.dh===1000,'the first visitor makes the table'); assert.ok(!(await b.open(id,T)).born); assert.equal((await b.change(id,spend(4),T)).w.dh,996); assert.equal(db.writes,2,'one row for one change');
  const n=await b.change(id,spend(2000),T); assert.ok(!n.did&&n.w.dh===996); assert.equal(db.writes,2);
  // many at once, and the same wallet in another room
  const c=new Bank(db); await c.open(id,T); await Promise.all(Array.from({length:12},(_,i)=>(i%2?b:c).change(id,spend(10),T))); assert.equal((await new Bank(db).open(id,T)).w.dh,876,'nothing gets lost'); await b.change(id,spend(876),T); assert.ok(!(await c.change(id,spend(1),T)).did,'two rooms cannot spend the same money'); await b.change(id,work(1),T); assert.ok((await c.change(id,spend(10),T)).did,'nor refuse what the other one earned');
  await assert.rejects(b.change('b:nobody',spend(1),T)); db.down=true; await assert.rejects(b.change(id,work(1),T)); db.down=false; assert.equal((await b.change(id,work(1),T)).w.dh,10,'and it goes on after a break'); b.forget(id); assert.equal(b.line.size,0)}
// the real room
const esbuild=createRequire(import.meta.url)('esbuild'); mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({entryPoints:[new URL('server.js',import.meta.url).pathname],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]});
const out=new URL('out/t_bank.mjs',import.meta.url); writeFileSync(out,built.outputFiles[0].text); globalThis.WebSocketRequestResponsePair??=class{}; const {Campus}=await import(out);
let clock=Date.now(); const real=Date.now; Date.now=()=>clock; const nap=(ms=60)=>new Promise(ok=>setTimeout(ok,ms));
const open=async env=>{let done; const r=new Campus({storage:{get:async()=>undefined,put:async()=>{},delete:async()=>{},setAlarm(){},deleteAlarm(){}},getWebSockets:()=>[],setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()},env); await done; return r};
const join=async(room,bank)=>{const got=[], w={got,kept:null,send:m=>{if(typeof m==='string')got.push(JSON.parse(m))},serializeAttachment(p){w.kept=p},close(){},say:o=>room.webSocketMessage(w,JSON.stringify(o)),go:(x,y,z,f=1)=>{const d=new DataView(new ArrayBuffer(16)); d.setFloat32(0,x,true); d.setFloat32(4,y,true); d.setFloat32(8,z,true); d.setUint8(15,f); return room.webSocketMessage(w,d.buffer)},all:t=>got.filter(m=>m.t===t),last:t=>got.filter(m=>m.t===t).at(-1)}; await w.say({t:'hello',bank}); w.id=got[0].id; return w};
const db=d1(), room=await open({DB:db}), K='1'.repeat(32), L='2'.repeat(32), wait=m=>{clock+=m};
const a=await join(room,K); assert.deepEqual(a.last('purse').paid,[['start',1000]],'the scholarship'); const b=await join(room,L);
assert.equal(b.got[0].people[0].dh,1000,'whoever comes sees the wallets'); assert.equal(a.last('dh').id,b.id); assert.equal(a.last('dh').dh,1000);
await a.say({t:'buy',item:'cola',q:1}); assert.deepEqual(a.last('bought'),{t:'bought',q:1,ok:true,dh:996},'the room knows the price'); assert.equal(b.last('dh').dh,996,'everybody hears it');
for(const item of ['gold','__proto__',null,7,'constructor']){await a.say({t:'buy',item,q:2,price:-900}); assert.ok(!a.last('bought').ok)} assert.equal((await room.bank.open(a.kept.bank,clock)).w.dh,996);
// nobody ever hears whose wallet it is
const c=await join(room,'3'.repeat(32)); for(const w of [a,b,c]){const s=JSON.stringify(w.got); for(const x of [a,b,c])assert.ok(!s.includes(x.kept.bank)); assert.ok(!s.includes(K)&&!s.includes(L)&&!s.includes('"bank"'))} for(const p of c.got[0].people)assert.ok(!('tour' in p)&&!('mac' in p));
// the iMac. 32 means at an iMac
await a.say({t:'mac',on:true}); assert.equal(a.last('mac'),undefined,'only at an iMac'); await a.go(16.65,7.5,5.3,1|16|32); await nap(); assert.equal(a.last('paid').why,'tour'); assert.equal(a.last('paid').n,0); assert.equal(a.last('paid').s.tour,2);
await a.say({t:'mac',on:true}); assert.deepEqual(a.last('mac'),{t:'mac',ms:0,n:0,left:600}); wait(60e3); await a.say({t:'mac',on:true}); assert.equal(a.last('mac').n,10); wait(60e3); await a.say({t:'mac',on:true,idle:true}); wait(120e3); await a.say({t:'mac',on:true}); assert.equal(a.last('mac').n,20,'a break pays nothing'); wait(GAP+1); await a.say({t:'mac',on:true}); assert.equal(a.last('mac').n,20,'nor does silence');
const w0=db.writes; assert.equal(a.all('paid').length,1,'nothing pops up while you work'); wait(59e3); await a.say({t:'mac'}); assert.equal(a.last('paid').n,30); assert.equal(a.last('paid').min,3); assert.equal(a.last('paid').dh,1026); assert.equal(db.writes-w0,1,'one write for the whole sitting'); assert.equal(b.last('dh').dh,1026); await a.say({t:'mac'}); assert.equal(a.all('paid').length,2);
await a.say({t:'mac',on:true}); for(let i=0;i<70;i++){wait(60e3); await a.say({t:'mac',on:true})} assert.equal(a.last('mac').n,570,'the day has a limit'); await a.say({t:'mac'}); assert.equal(a.last('paid').n,570); assert.equal(a.last('paid').dh,1596); assert.ok(db.writes<w0+20);
await b.go(16.65,7.5,5.3,49); await b.say({t:'mac',on:true}); wait(120e3); await b.say({t:'mac',on:true}); {const again=await join(room,L); await again.go(16.65,6.5,5.3,49); await again.say({t:'mac',on:true}); assert.equal(again.last('mac'),undefined,'one counter for one wallet'); assert.deepEqual(again.last('purse').paid,[]); room.webSocketClose(b,1000); await nap(); assert.equal(again.last('dh').dh,1020,'whoever leaves keeps what they earned'); room.webSocketClose(again,1000)}
// the tour
for(const [x,y,z] of [[9,8.8,0],[9,8.8,8.55],[9,14,11.8],[20,9,-3.5],[161,-373,0],[161,-374,0]]){await a.go(x,y,z); await nap(20)} assert.deepEqual([a.last('paid').why,a.last('paid').n,a.last('paid').dh],['tour',200,1796]); assert.equal(a.all('paid').filter(m=>m.why==='tour').length,6);
// chess: c beats a. nobody is paid for a game against themselves
const game=async(p,q,i,ms)=>{await p.say({t:'chess',do:'sit',i,s:0}); await q.say({t:'chess',do:'sit',i,s:1}); for(const [n,m] of ms.split(' ').entries())await (n%2?q:p).say({t:'chess',do:'move',m,n}); await nap()};
await game(a,c,0,'f2f3 e7e5 g2g4 d8h4'); assert.deepEqual([a.last('paid').why,a.last('paid').n],['chess',30]); assert.deepEqual([c.last('paid').why,c.last('paid').n],['win',100]);
{const n=a.all('paid').length; await a.say({t:'chess',do:'again'}); await c.say({t:'chess',do:'again'}); await c.say({t:'chess',do:'move',m:'e2e4',n:0}); await a.say({t:'chess',do:'move',m:'e7e5',n:1}); await a.say({t:'chess',do:'resign'}); await nap(); assert.equal(a.all('paid').length,n,'two moves and a white flag pay nothing')}
{const me=await join(room,K), n=me.all('paid').length; await game(a,me,3,'f2f3 e7e5 g2g4 d8h4'); assert.equal(me.all('paid').length,n,'nor a game against yourself')}
// the next day, a broken database and none at all
wait(DAY); {const d=await join(room,'3'.repeat(32)); assert.deepEqual(d.last('purse').paid,[['day',50]]); assert.equal(d.last('purse').dh,1150)}
const quiet=console.error; console.error=()=>{}; db.down=true; {const d=await join(room,'4'.repeat(32)); assert.equal(d.last('purse').dh,null,'people still meet'); await d.say({t:'buy',item:'cola',q:9}); assert.ok(!d.last('bought').ok); await a.say({t:'buy',item:'cola',q:9}); assert.ok(!a.last('bought').ok)} console.error=quiet;
{const poor=await open({}), d=await join(poor,K); assert.equal(d.last('purse').dh,null); await d.say({t:'mac',on:true}); await d.go(9,8.8,0); await d.say({t:'mac',on:true}); await d.say({t:'buy',item:'cola'})}
Date.now=real; console.log('bank: all fine'); process.exit(0);
