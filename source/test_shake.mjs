// node test_shake.mjs   checks the rules of a handshake and what the real room makes of them, without a network
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {writeFileSync,mkdirSync} from 'fs';
import {close,facing,Hands,ASK,LONG,REST} from './shake.js';
const P=(x,y,deg,f=1,z=0)=>({x,y,z,yaw:deg*Math.PI/180,f}), A=P(0,0,0), T=1e12;   // 0 looks along +y, 180 back
assert.ok(facing(A,P(0,1.9,180))); assert.ok(!facing(A,P(0,2.05,180)),'less than two metres'); assert.ok(!facing(A,P(0,1.5,0)),'B looks away'); assert.ok(!facing(P(0,0,180),P(0,1.5,180)),'A looks away'); assert.ok(!facing(A,P(1.5,.2,180)),'side by side');
assert.ok(facing(A,P(.5,1.5,200))); assert.ok(!facing(A,P(0,1.5,180,1|16)),'nobody shakes hands from a chair'); assert.ok(!facing(A,P(0,1.5,180,2)),'or in the pool'); assert.ok(!facing(A,P(0,1.5,180,1,3.2)),'or through a floor'); assert.ok(!close(A,null));
{const at=id=>({1:A,2:P(0,1.5,180),3:P(.6,1.3,170)})[id], s=m=>m.map(x=>x.s+x.a+x.b).join(); let h=new Hands();
  assert.equal(s(h.want(1,2,at,T)),'ask12'); assert.equal(s(h.want(1,2,at,T+1)),'','once is enough'); assert.equal(s(h.want(2,1,at,T+2)),'yes12'); assert.equal(s(h.want(3,1,at,T+3)),'','busy'); assert.equal(s(h.want(3,1,at,T+LONG+3)),'ask31');
  h=new Hands(); h.want(1,2,at,T); assert.equal(s(h.stop(2,1,T+5)),'no12'); assert.equal(s(h.want(1,2,at,T+REST-5)),'','a no lasts a while'); assert.equal(s(h.want(2,1,at,T+9)),'ask21','whoever refused can still ask'); assert.equal(s(h.want(1,2,at,T+10)),'yes21');
  h=new Hands(); h.want(1,2,at,T); assert.equal(s(h.want(1,3,at,T+1)),'off12,ask13','one hand, one offer'); assert.equal(s(h.stop(1,3,T+2)),'off13','taken back'); h.want(1,2,at,T+3); assert.equal(s(h.want(2,1,at,T+4+ASK)),'ask21','an old offer is over');
  h=new Hands(); h.want(1,2,at,T); assert.equal(s(h.moved(at,T)),''); assert.equal(s(h.moved(i=>i===2?P(0,4,180):A,T)),'off12','walking away'); h.want(1,2,at,T); h.left(2); assert.equal(h.open.length,0)}
// the real room
const esbuild=createRequire(import.meta.url)('esbuild'); mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({entryPoints:[new URL('server.js',import.meta.url).pathname],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]});
const out=new URL('out/t_shake.mjs',import.meta.url); writeFileSync(out,built.outputFiles[0].text); globalThis.WebSocketRequestResponsePair??=class{}; const {Campus}=await import(out);
let done; const room=new Campus({storage:{get:async()=>undefined,put:async()=>{},setAlarm(){},deleteAlarm(){}},getWebSockets:()=>[],setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()},{}); await done;
const nap=ms=>new Promise(ok=>setTimeout(ok,ms)), join=async at=>{const got=[], w={got,send:m=>{if(typeof m==='string')got.push(JSON.parse(m))},serializeAttachment(){},close(){},say:o=>room.webSocketMessage(w,JSON.stringify(o)),go:(x,y,yaw,f=1,h=0)=>{const d=new DataView(new ArrayBuffer(16)); d.setFloat32(0,x,true); d.setFloat32(4,y,true); d.setFloat32(8,h,true); d.setInt16(12,yaw*1e4,true); d.setUint8(15,f); return room.webSocketMessage(w,d.buffer)},last:()=>{const m=got.filter(m=>m.t==='shake').at(-1); return m?m.s+(m.a===a.id?'a':m.a===b?.id?'b':'c')+(m.b===a.id?'a':m.b===b?.id?'b':'c'):''}}; await w.say({t:'hello'}); w.id=got[0].id; if(at)await w.go(...at); return w};
let a={},b=null; a=await join([0,0,0]); b=await join([0,1.6,Math.PI]); const c=await join([5,5,0]);
await a.say({t:'shake',to:b.id}); for(const w of [a,b,c])assert.equal(w.last(),'askab','everybody sees the hand'); await b.say({t:'shake',to:a.id}); for(const w of [a,b,c])assert.equal(w.last(),'yesab');
const n=a.got.length; await c.say({t:'shake',to:a.id}); for(const to of [null,'x',{},-1,c.id])await c.say({t:'shake',to}); await c.say({t:'shake',to:a.id,no:true}); assert.equal(a.got.length,n,'nonsense and people far away change nothing');
room.hands.on=[]; await b.say({t:'shake',to:a.id}); assert.equal(c.last(),'askba'); await b.go(0,6,0); await nap(200); assert.equal(c.last(),'offba','walking away ends it');
await b.go(0,1.6,Math.PI); await b.say({t:'shake',to:a.id}); await a.say({t:'shake',to:b.id,no:true}); assert.equal(b.last(),'noba'); const k=b.got.length; await b.say({t:'shake',to:a.id}); assert.equal(b.got.length,k,'a no is a no');
await a.go(24.05,0,0,1,-3.5); await b.go(24.05,1.6,Math.PI,1,-3.5);   // both in the parking, beside the bay of car 0, a facing b
await b.say({t:'seat',i:0,on:true}); assert.equal(room.cars.at(0).by,b.id,'b is the driver'); const q=a.got.length; await a.say({t:'shake',to:b.id}); assert.equal(a.got.length,q,'nobody shakes hands with a driver');
console.log('shake: all fine'); process.exit(0);
