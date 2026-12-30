// node test_staff.mjs   checks the rounds, the dialogues and the talks of the guard and the cook, and what the real room makes of them, without a network
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {readFileSync,writeFileSync,mkdirSync} from 'fs';
import {TALK as DARIJA,BOCAL} from './darija.js';
import {onRequestGet} from '../functions/lang.js';
import {STAFF,TALK,Staff,place,period,line,LONG,LEAVE,PACE} from './staff.js';
// the rounds: nobody jumps, also not from the end to the beginning
STAFF.forEach((_,i)=>{let was=place(i,0), stops=0; for(let u=.05;u<period(i)*2;u+=.05){const p=place(i,u); assert.ok(Math.hypot(p.x-was.x,p.y-was.y)<PACE*.05+1e-6,`${STAFF[i].id} jumps at ${u}`); assert.ok(Number.isFinite(p.yaw)); if(p.does!=='walk'&&was.does==='walk')stops++; was=p} assert.ok(stops>=4); assert.deepEqual(place(i,-1),place(i,period(i)-1))});
// the dialogues: every answer leads somewhere, every line can be reached, everybody can always say goodbye, and it all fits on a phone
for(const {id} of STAFF){const T=TALK[id], seen=new Set(['hi']), go=[...seen]; while(go.length)for(const [text,to] of T[go.pop()].slice(1)){assert.ok(text.length<=28,text); assert.ok(T[to],`${id}: ${to}`); if(!seen.has(to)){seen.add(to); go.push(to)}}
  assert.deepEqual([...seen].sort(),Object.keys(T).sort(),id); for(const n in T){assert.ok(T[n][0].length<=90,T[n][0]); assert.ok(T[n].length<=5,n); assert.equal(T[n].length===1,n==='bye',n); if(n!=='bye'){const out=new Set([n]); for(const k of out)for(const [,to] of T[k].slice(1))out.add(to); assert.ok(out.has('bye'),`${id} ${n} never ends`)}}}
// the same in Darija: no line and no answer is missing, everything fits, and the letters are French
for(const {id} of STAFF){assert.deepEqual(Object.keys(DARIJA[id]),Object.keys(TALK[id]),id); for(const n in TALK[id]){const d=DARIJA[id][n]; assert.equal(d.length,TALK[id][n].length,`${id} ${n}`); d.forEach((t,k)=>{assert.ok(t&&t.length<=(k?28:90),t); assert.match(t,/^[\x20-\x7eÀ-ÿ]+$/)})}}
{const ENGLISH=new Function('return '+/BOCAL=(\{[^]*?\]\})/.exec(readFileSync(new URL('npc.js',import.meta.url),'utf8'))[1])(); assert.deepEqual(Object.keys(BOCAL),Object.keys(ENGLISH)); for(const k in ENGLISH){assert.equal(BOCAL[k].length,ENGLISH[k].length,k); for(const t of BOCAL[k])assert.ok(t.length<=48,t)}}
// the server knows the country. nothing but the language comes back, and no cache keeps it
for(const [cf,lang] of [[{country:'MA'},'ary'],[{country:'FR'},'en'],[{},'en'],[undefined,'en']]){const r=onRequestGet({request:{cf}}); assert.deepEqual(await r.json(),{lang}); assert.match(r.headers.get('cache-control'),/no-store/)}
for(const n of ['constructor','__proto__','toString',null,3,{}])assert.equal(line(0,n),null); assert.equal(line(9,'hi'),null);
{const s=new Staff(), W=2**32; for(const i of [0,1]){const a=s.at(i,W*300-20), b=s.at(i,W*300+20); assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<.06,'the clock begins again')}}
// a talk stops the round for its time, and the round goes on from the same place
for(const T of [1e12,2**32*300-5e3]){const s=new Staff(), near=()=>({...s.at(0,T),f:1}), P=(t)=>{const {x,y}=s.at(0,t); return [x,y].map(v=>+v.toFixed(3)).join()}, free=new Staff(); const [m]=s.want(7,0,'hi',near,T); assert.equal(m.who,7); assert.equal(m.n,'hi'); const at=P(T);
  assert.equal(P(T+20e3),at,'stands still'); assert.equal(s.want(7,0,'where',near,T+20e3).length,1); assert.equal(P(T+20e3+LONG-1),at,'an answer gives more time'); assert.equal(s.stop(7,T+30e3).length,1);
  for(const d of [0,1,33,60,170])assert.ok(Math.hypot(s.at(0,T+30e3+d*1e3).x-free.at(0,T+d*1e3).x)<.02,'then goes on '+d); assert.deepEqual(s.stop(7,T+31e3),[]);
  s.want(7,0,'hi',()=>s.at(0,T+60e3),T+60e3); assert.ok(Math.abs(s.at(0,T+60e3+LONG+9e3).x-free.at(0,T+39e3).x)<.02,'nobody holds them for ever');
  // a page that only hears the news works out the same place
  const page=new Staff(); for(const m of JSON.parse(JSON.stringify(s.list())))page.take(m); for(const d of [61e3,100e3,200e3,500e3])assert.deepEqual(page.at(0,(T+d)%2**32),s.at(0,T+d)); assert.deepEqual(new Staff(JSON.parse(JSON.stringify(s.s))).at(0,T+9e5),s.at(0,T+9e5),'a room that slept')}
// two at once, walking away, and nonsense
{const T=5e11, s=new Staff(), at={1:{...s.at(0,T)},2:{...s.at(0,T)}}, w=id=>at[id]; s.want(1,0,'hi',w,T); s.want(2,0,'fun',w,T+1); assert.deepEqual(s.stop(1,T+2),[],'the other one still talks'); assert.deepEqual(s.moved(w,T+3),[]); at[2].x+=LEAVE+2; assert.equal(s.moved(w,T+4).length,1); assert.equal(s.on.size,0); assert.deepEqual(s.want(2,0,'hi',w,T),[],'too far away'); at[1].z=5; assert.deepEqual(s.want(1,0,'hi',w,T),[],'another floor'); at[1].z=0; assert.deepEqual(s.want(3,0,'hi',w,T),[]); for(const [i,n] of [[-1,'hi'],[9,'hi'],['0','hi'],[0,'x'],[0,null],[0,'__proto__'],[.5,'hi']])assert.deepEqual(s.want(1,i,n,w,T),[]); s.take({i:0,late:NaN}); s.take(null); s.take({i:7}); assert.ok(Number.isFinite(s.at(0,T).x))}
{ // a room that sleeps while somebody talks: the talk can still be ended
  const T2=6e11, s=new Staff(), P={1:{...s.at(0,T2)}}; s.want(1,0,'hi',id=>P[id]??null,T2); assert.ok(s.busy(0,T2+10));
  const z=new Staff(JSON.parse(JSON.stringify(s.s)),T2+10,new Set([1])); assert.ok(z.busy(0,T2+10)); assert.equal(z.stop(1,T2+20).length,1,'after a sleep the visitor still ends the talk'); assert.ok(!z.busy(0,T2+20),'and the guard walks on');
  const y=new Staff(JSON.parse(JSON.stringify(s.s)),T2+30,new Set([1])), near=id=>P[id]??null; assert.equal(y.moved(near,T2+30).length,0,'standing there keeps it');
  P[1]={x:P[1].x+LEAVE+2,y:P[1].y,z:0}; assert.equal(y.moved(near,T2+40).length,1,'after a sleep walking away still ends it'); assert.ok(!y.busy(0,T2+40))}
{ // the cook is done, the guard is busy: after a sleep the guard still belongs to the visitor
  const T3=6e11+1e5, s=new Staff(), P={1:{...s.at(1,T3)}}, near=id=>P[id]??null; s.want(1,1,'hi',near,T3); s.stop(1,T3+1000); P[1]={...s.at(0,T3+2000)}; s.want(1,0,'hi',near,T3+2000); assert.ok(s.busy(0,T3+3000)&&!s.busy(1,T3+3000));
  const z=new Staff(JSON.parse(JSON.stringify(s.s)),T3+3000,new Set([1])); assert.equal(z.on.get(1),0,'the older talk does not replace the new one'); assert.equal(z.stop(1,T3+4000).length,1,'the guard is free again'); assert.ok(!z.busy(0,T3+4000),'and walks on');
  assert.equal(new Staff(JSON.parse(JSON.stringify(s.s)),T3+3000,new Set()).on.size,0,'nobody connected, nobody holds them');
  const y=new Staff(JSON.parse(JSON.stringify(s.s)),T3+3000,new Set([1])); assert.equal(y.moved(near,T3+3000).length,0,'standing there keeps it'); P[1]={x:P[1].x+LEAVE+2,y:P[1].y,z:0}; assert.equal(y.moved(near,T3+4000).length,1,'after a sleep walking away still ends it'); assert.ok(!y.busy(0,T3+4000))}
// the real room
const esbuild=createRequire(import.meta.url)('esbuild'); mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({entryPoints:[new URL('server.js',import.meta.url).pathname],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]});
const out=new URL('out/t_staff.mjs',import.meta.url); writeFileSync(out,built.outputFiles[0].text); globalThis.WebSocketRequestResponsePair??=class{}; const {Campus}=await import(out);
const kept=new Map(), open=async()=>{let done; const r=new Campus({storage:{get:async k=>kept.get(k),put:async(k,v)=>{kept.set(k,structuredClone(v))},delete:async()=>{},setAlarm(){},deleteAlarm(){}},getWebSockets:()=>[],setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()},{}); await done; r.tested=()=>true; return r}; const room=await open(), nap=ms=>new Promise(ok=>setTimeout(ok,ms));
const join=async()=>{const got=[], w={got,send:m=>{if(typeof m==='string')got.push(JSON.parse(m))},serializeAttachment(){},close(){},say:o=>room.webSocketMessage(w,JSON.stringify(o)),go:(x,y)=>{const d=new DataView(new ArrayBuffer(16)); d.setFloat32(0,x,true); d.setFloat32(4,y,true); d.setUint8(15,1); return room.webSocketMessage(w,d.buffer)},last:()=>got.filter(m=>m.t==='npc').at(-1)}; await w.say({t:'hello'}); w.id=got[0].id; return w};
const a=await join(), b=await join(), p=new Staff().at(1,Date.now()); assert.equal(a.got[0].npc.length,STAFF.length,'the welcome says where they are');
await a.say({t:'npc',i:1,n:'hi'}); assert.equal(b.last(),undefined,'not before the room knows where you stand'); await a.go(p.x,p.y-1.5); await a.say({t:'npc',i:1,n:'hi'}); assert.equal(b.last().who,a.id); assert.equal(b.last().n,'hi'); await a.say({t:'npc',i:1,n:'I say something rude'}); assert.equal(b.last().n,'hi','only lines from the list');
const c=await join(); assert.equal(c.got[0].npc[1].who,a.id,'whoever comes later knows it too'); await a.say({t:'npc',no:true}); assert.ok(since0(b.last())<LONG); function since0(m){return m.to-m.from}
await a.say({t:'npc',i:1,n:'hi'}); const n=b.got.length; await a.go(p.x+20,p.y); await nap(200); assert.ok(b.got.slice(n).some(m=>m.t==='npc'),'walking away ends it'); await a.go(p.x,p.y-1.5); await a.say({t:'npc',i:1,n:'hi'}); const k=b.got.length; room.webSocketClose(a,1000); assert.ok(b.got.slice(k).some(m=>m.t==='npc'),'and so does leaving');
{const again=await open(); assert.deepEqual(again.staff.s[1],room.staff.s[1],'an empty room keeps the lost time')}
console.log('staff: all fine'); process.exit(0);
