// node test_busy_sit.mjs   nobody sits down at a chess table or in a car while lying on the ground, shaking hands or petting a cat, like the pool tables and the screens, without a network
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {fileURLToPath} from 'url';
import {writeFileSync,mkdirSync} from 'fs';
import {HIT,DOWN,SAFE} from './fight.js';
import {LONG as HANDS} from './shake.js';
const esbuild=createRequire(import.meta.url)('esbuild'); mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({entryPoints:[fileURLToPath(new URL('server.js',import.meta.url))],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]});
const out=new URL('out/t_busy_sit.mjs',import.meta.url); writeFileSync(out,built.outputFiles[0].text); globalThis.WebSocketRequestResponsePair??=class{}; const {Campus}=await import(out);
let done; const room=new Campus({storage:{get:async()=>undefined,put:async()=>{},delete:async()=>{},setAlarm(){},deleteAlarm(){}},getWebSockets:()=>[],setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()},{}); await done;
room.checkText=async()=>'allow';
const join=async at=>{const got=[], w={got,send:m=>{if(typeof m==='string')got.push(JSON.parse(m))},serializeAttachment(){},close(){},say:o=>room.webSocketMessage(w,JSON.stringify(o)),go:(x,y,yaw,f=1)=>{const d=new DataView(new ArrayBuffer(16)); d.setFloat32(0,x,true); d.setFloat32(4,y,true); d.setInt16(12,yaw*1e4,true); d.setUint8(15,f); return room.webSocketMessage(w,d.buffer)}}; await w.say({t:'hello'}); w.id=got[0].id; if(at)await w.go(...at); return w};
const real=Date.now; let ahead=0; Date.now=()=>real()+ahead;
const a=await join([0,0,0]), b=await join([0,1.2,Math.PI]), c=await join([0,2.4,Math.PI]);
const heard=w=>w.got.length, chess=()=>c.got.filter(m=>m.t==='chess').length, seats=()=>c.got.filter(m=>m.t==='seat').length;
// b lies on the ground after two kicks
await a.say({t:'punch',to:b.id}); ahead+=1000; await a.say({t:'punch',to:b.id,kick:true}); ahead+=1000; await a.say({t:'punch',to:b.id,kick:true});
assert.ok(room.fights.down(b.id,Date.now()),'b lies on the ground');
const ch0=chess(), st0=seats(), a0=heard(a), b0=heard(b);
await b.say({t:'chess',do:'sit',i:0,s:0}); assert.equal(chess(),ch0,'lying down: no chess seat'); assert.equal(heard(b),b0,'and the page hears nothing');
await b.say({t:'seat',i:0,on:true}); assert.equal(seats(),st0,'lying down: no wheel'); assert.equal(heard(a),a0,'others hear nothing'); assert.deepEqual(b.got.at(-1),{t:'seat',i:0,by:0,own:0,no:true},'only the page is told no'); assert.ok(!room.cars.at(0).by,'nobody sits in the car');
await b.say({t:'seat',i:0,on:true,s:1}); assert.equal(seats(),st0,'lying down: no seat beside either'); assert.deepEqual(b.got.at(-1),{t:'beside',i:0,who:0,no:true}); assert.ok(!room.cars.at(0).side);
// up again, then a handshake
ahead+=(HIT[1]+DOWN)*1000+SAFE+100; assert.ok(!room.fights.down(b.id,Date.now()),'b stands up');
await a.say({t:'shake',to:b.id}); await b.say({t:'shake',to:a.id}); assert.ok(room.hands.busy(a.id,Date.now())&&room.hands.busy(b.id,Date.now()),'a and b shake hands');
const ch1=chess(), st1=seats(), a1=heard(a);
await b.say({t:'chess',do:'sit',i:0,s:0}); assert.equal(chess(),ch1,'during a handshake: no chess seat');
await b.say({t:'seat',i:0,on:true}); assert.equal(seats(),st1,'during a handshake: no car'); assert.equal(heard(a),a1,'others hear nothing'); assert.equal(b.got.at(-1).no,true);
// the handshake ends after its time, and then both work
ahead+=HANDS+100; assert.ok(!room.hands.busy(b.id,Date.now()),'the handshake ends');
await b.say({t:'chess',do:'sit',i:0,s:0}); assert.equal(chess(),ch1+1,'then the chess seat is theirs'); assert.equal(c.got.filter(m=>m.t==='chess').at(-1).s[0][0],b.id);
await b.say({t:'seat',i:0,on:true}); assert.equal(seats(),st1+1,'and the car too'); assert.equal(room.cars.at(0).by,b.id);
Date.now=real;
console.log('busy sit guard: all fine'); process.exit(0);
