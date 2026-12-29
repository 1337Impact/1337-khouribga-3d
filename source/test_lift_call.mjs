// node test_lift_call.mjs   the room answers a lift call only from beside the lift (on a floor) or inside the cabin, and not faster than its cooldown, without a network
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {fileURLToPath} from 'url';
import {writeFileSync,mkdirSync} from 'fs';
import {HZ} from './lift.js';
const esbuild=createRequire(import.meta.url)('esbuild'); mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({entryPoints:[fileURLToPath(new URL('server.js',import.meta.url))],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]});
const out=new URL('out/t_lift_call.mjs',import.meta.url); writeFileSync(out,built.outputFiles[0].text); globalThis.WebSocketRequestResponsePair??=class{}; const {Campus}=await import(out);
let done; const room=new Campus({storage:{get:async()=>undefined,put:async()=>{},delete:async()=>{},setAlarm(){},deleteAlarm(){}},getWebSockets:()=>[],setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()},{}); await done;
room.wake=()=>{};   // no timer: the cabin stays still and the test runs without waiting
const real=Date.now; let ahead=0; Date.now=()=>real()+ahead;
const join=async()=>{const got=[], w={got,send:m=>{if(typeof m==='string')got.push(JSON.parse(m))},serializeAttachment(){},close(){},say:o=>room.webSocketMessage(w,JSON.stringify(o)),go:(x,y,h,f=1)=>{const d=new DataView(new ArrayBuffer(16)); d.setFloat32(0,x,true); d.setFloat32(4,y,true); d.setFloat32(8,h,true); d.setUint8(15,f); return room.webSocketMessage(w,d.buffer)},lifts:()=>got.filter(m=>m.t==='lift').length}; await w.say({t:'hello'}); w.id=got[0].id; return w};
const X=22.35, DOOR=13;   // in front of the lift doors, plan metres
const a=await join(), b=await join(), c=await join(), d=await join();
const count=()=>[a,b,c,d].map(w=>w.lifts());
// nobody has said where they stand yet: the call stays with the caller, nobody else hears it
const st=JSON.stringify(room.lift);
await a.say({t:'lift',k:1}); assert.deepEqual(count(),[1,0,0,0],'without a position the call is not broadcast'); assert.equal(JSON.stringify(room.lift),st,'and the cabin is not moved');
// at the doors of floor 0
await b.go(X,DOOR,HZ[0]); await b.say({t:'lift',k:2}); assert.deepEqual(count(),[2,1,1,1],'in front of the doors of the ground floor the whole room hears the call');
// the same visitor calls again at once: it stays with them
ahead+=50; await b.say({t:'lift',k:3}); assert.deepEqual(count(),[2,2,1,1],'a second call right after the first is not sent to the room'); assert.ok(!room.lift.q.includes(3)&&room.lift.go!==3,'and does not reach the cabin');
ahead+=250; await b.say({t:'lift',k:3}); assert.deepEqual(count(),[3,3,2,2],'after the cooldown it goes through');
// at the doors of another floor (floor 2, height 8.55)
await c.go(X,DOOR,HZ[2]); await c.say({t:'lift',k:0}); assert.deepEqual(count(),[4,4,3,3],'in front of the doors of floor 2 too');
// a visitor on floor 1, at another x far from the lift
await a.go(5,DOOR,HZ[1]); await a.say({t:'lift',k:0}); assert.deepEqual(count(),[5,4,3,3],'from far away on the same level nothing is heard');
// beside the lift on floor 1, but not at a floor height (mid stairs)
await a.go(X,DOOR,2.5); await a.say({t:'lift',k:0}); assert.deepEqual(count(),[6,4,3,3],'near its place but at no floor level: not broadcast');
await a.go(X,DOOR,HZ[1]); await a.say({t:'lift',k:0}); assert.deepEqual(count(),[7,5,4,4],'on floor 1 at the doors: broadcast');
// inside the cabin: height is relative to the cabin and the cabin flag is set
await d.go(X,15.5,0,1|4); await d.say({t:'lift',k:1}); assert.deepEqual(count(),[8,6,5,5],'inside the cabin the floor buttons work');
// outside the doors sideways (the lift is at 22.35): a few metres to the side
await d.go(X+4,15.5,0,1|4); ahead+=250; await d.say({t:'lift',k:1}); assert.deepEqual(count(),[8,6,5,6],'too far to the side of the cabin: not broadcast');
Date.now=real;
console.log('lift call guard: all fine'); process.exit(0);
