// node test_ban.mjs   checks the list of banned people in ban.js and what the real room makes of it, with a real SQLite database and without a network
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {writeFileSync,mkdirSync} from 'fs';
import {DatabaseSync} from 'node:sqlite';
import {EVERY} from './ban.js';
const d1=()=>{const db=new DatabaseSync(':memory:'), o={db,down:false,prepare(sql){let a=[]; const go=f=>new Promise((ok,no)=>setTimeout(()=>{try{if(o.down)throw new Error('D1_ERROR: down'); ok(f())}catch(e){no(e)}},1)), q={bind(...v){a=v; return q},first:()=>go(()=>db.prepare(sql).get(...a)??null),all:()=>go(()=>({results:db.prepare(sql).all(...a)})),run:()=>go(()=>({meta:{changes:Number(db.prepare(sql).run(...a).changes)}}))}; return q}}; return o};
const esbuild=createRequire(import.meta.url)('esbuild'); mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({entryPoints:[fileURLToPath(new URL('server.js',import.meta.url))],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]});
const out=new URL('out/t_ban.mjs',import.meta.url); writeFileSync(out,built.outputFiles[0].text); globalThis.WebSocketRequestResponsePair??=class{}; const {Campus}=await import(out);
let clock=1e12; const real=Date.now; Date.now=()=>clock; const nap=(ms=40)=>new Promise(ok=>setTimeout(ok,ms));
const open=async env=>{let done; const r=new Campus({storage:{get:async()=>undefined,put:async()=>{},delete:async()=>{},setAlarm(){},deleteAlarm(){}},getWebSockets:()=>[],setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()},env); await done; r.checkText=async()=>'allow'; return r};
const join=async(room,bank,name)=>{const got=[], w={got,closed:0,send:m=>{if(typeof m==='string')got.push(JSON.parse(m))},serializeAttachment(){},close(c){w.closed=c},say:o=>room.webSocketMessage(w,JSON.stringify(o)),all:t=>got.filter(m=>m.t===t)}; await w.say({t:'hello',bank,name}); await nap(); return w};
const db=d1(), room=await open({DB:db}), K=n=>String(n).repeat(32), sql=s=>db.db.exec(s), look=async()=>{clock+=EVERY; await a.say({t:'mic',on:false}); await nap()};
const a=await join(room,K(1),'amal'), bad=await join(room,K(2),'Sneaky'), anon=await join(room,K(3));
assert.deepEqual(db.db.prepare('SELECT * FROM ban').all(),[],'the room makes the table by itself'); assert.equal(a.closed+bad.closed+anon.closed,0);
// a ban by name reaches somebody who is here, whatever the capital letters
sql("INSERT INTO ban (who) VALUES ('sneaky')"); await a.say({t:'mic',on:false}); assert.equal(bad.closed,0,'not before the next look'); await look(); assert.equal(bad.closed,4005); assert.match(bad.all('chat').at(-1).text,/banned/); assert.equal(a.all('leave').length,1); assert.equal(a.closed+anon.closed,0,'and nobody else');
// the browser goes with the name, and nobody hears the attempts
const joins=a.all('join').length; for(const n of ['Sneaky','somebody new',undefined]){const w=await join(room,K(2),n); assert.equal(w.closed,4005); assert.equal(w.all('welcome').length,0,'not even the list of people')} assert.equal(a.all('join').length,joins); assert.equal(db.db.prepare("SELECT why FROM ban WHERE who LIKE 'b:%'").all().map(r=>r.why).join(),'sneaky');
{const w=await join(room,K(4),' SNEAKY '); assert.equal(w.closed,4005,'the name on another browser')} {const w=await join(room,K(5),'karim'); assert.equal(w.closed,0,'everybody else still comes in'); await w.say({t:'name',name:'sneaky'}); await nap(); assert.equal(w.closed,4005,'taking the name later')}
// user_ and four letters are a name too
const u=anon.all('welcome')[0].name; sql(`INSERT INTO ban (who) VALUES ('${u}')`); await look(); assert.equal(anon.closed,4005); assert.equal((await join(room,K(3))).closed,4005,'also with four new letters');
// whoever left under a banned name and comes back under another one
{const w=await join(room,K(6),'runner'); assert.equal(w.closed,0); await nap(); room.webSocketClose(w,1000); await nap(); sql("INSERT INTO ban (who) VALUES ('Runner')"); await look(); assert.equal((await join(room,K(6),'innocent')).closed,4005)}
// another room knows it too, and a database that is down keeps the last list and lets the others in
const two=await open({DB:db}); await two.bans.read(clock); assert.equal((await join(two,K(2))).closed,4005); db.down=true; const err=console.error; console.error=()=>{}; clock+=EVERY; assert.equal((await join(two,K(2))).closed,4005); assert.equal((await join(two,K(7))).closed,0); console.error=err; db.down=false;
// Refresh before removing the ban so the next greeting is inside the cache interval.
await room.police();
sql("DELETE FROM ban WHERE who='SNEAKY' OR why='SNEAKY'"); const late=await join(room,K(8),'sneaky'); assert.equal(late.closed,4005,'the old list still counts for a moment'); await look(); for(const k of [2,4,8])assert.equal((await join(room,K(k),'sneaky')).closed,0,'and then everybody is back');
// without a database nobody is banned
assert.equal((await join(await open({}),K(2),'sneaky')).closed,0); assert.equal(a.closed,0);
// a join that arrives when the list is due must police, not only read the list
{const w=await join(room,K(9),'eve'); assert.equal(w.closed,0); await nap(); sql("INSERT INTO ban (who) VALUES ('eve')");
 const accepted=[]; globalThis.WebSocketPair=class{constructor(){this[0]={}; this[1]={readyState:1, accept(){}, close(){}, serializeAttachment(v){this.att=v}}; accepted.push(this[1])}}; room.ctx.acceptWebSocket=ws=>{};
 clock+=EVERY; await room.fetch({headers:{get:()=>'1.2.3.4'}}).catch(()=>{});   // Response(101) is not available in node: the room has already done its work
 assert.equal(w.closed,4005,'the ban reaches the visitor who was already here'); assert.ok(accepted[0]?.att?.born===clock,'the new socket is stamped with its birth'); delete globalThis.WebSocketPair; delete room.ctx.acceptWebSocket}
// a socket that never says a word is swept once it is old enough
{const silent={readyState:1, closed:0, att:undefined, deserializeAttachment(){return this.att}, serializeAttachment(v){this.att=v}, close(c){this.closed=c}, send(){}}; silent.att={born:clock};
 let done; const r2=new Campus({storage:{get:async()=>undefined,put:async()=>{},delete:async()=>{},setAlarm(){},deleteAlarm(){}},getWebSockets:()=>[silent],getWebSocketAutoResponseTimestamp:()=>null,setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()},{}); await done;
 assert.equal(r2.all.size,0,'a socket carrying only its birth is no visitor'); clock+=20e3-1; r2.sweep(); assert.equal(silent.closed,0,'still within its time'); clock+=2; r2.sweep(); assert.equal(silent.closed,4003,'silent for too long: dropped')}
// After sleep the in-memory budget is empty. A visitor who sent hello but never pinged still expires.
{const visitor=()=>({closed:0,send(){},close(c){this.closed=c},serializeAttachment(p){this.att=structuredClone(p)},deserializeAttachment(){return this.att}});
 const quiet=visitor(), active=visitor(), before=await open({});
 for(const w of [quiet,active])await before.webSocketMessage(w,JSON.stringify({t:'hello'}));
 let done; const after=new Campus({...before.ctx,getWebSockets:()=>[quiet,active],getWebSocketAutoResponseTimestamp:w=>w===active?new Date(clock):null,blockConcurrencyWhile:f=>done=f()},{}); await done;
 clock+=150e3+1; after.sweep(); assert.equal(quiet.closed,4003); assert.equal(active.closed,0); assert.equal(after.all.size,1)}
Date.now=real; console.log('bans: all fine'); process.exit(0);
