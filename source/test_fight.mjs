import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
const built=await build({stdin:{contents:"export {Campus} from './server.js';export * from './fight-rules.js';",resolveDir:fileURLToPath(new URL('.',import.meta.url))},bundle:true,platform:'node',format:'esm',write:false,plugins:[{name:'test-runtime',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'workers',namespace:'test'}));b.onLoad({filter:/.*/,namespace:'test'},()=>({contents:'export class DurableObject {}'}))}}]});
const {Campus,canPunch,punch,COOLDOWN}=await import('data:text/javascript;base64,'+Buffer.from(built.outputFiles[0].text+'\n//# sourceURL=fight-test-runtime.js').toString('base64'));
const a={x:0,y:0,z:0,yaw:0,f:1},b={x:0,y:1.4,z:0,yaw:Math.PI,f:1};
assert(canPunch(a,b));assert(canPunch(b,a));
for(const f of [2,4,16,32]){assert(!canPunch({...a,f},b));assert(!canPunch(a,{...b,f}))}
assert(!canPunch({...a,yaw:Math.PI},b));assert(!canPunch(a,{...b,y:4}));assert(!canPunch(a,{...b,z:3.25}));assert(!canPunch(a,{...b,x:NaN}));
assert.equal(punch(a,b,1,1,1000),null);assert.equal(punch({...a,punchedAt:1000},b,1,2,1001),null);
assert(punch({...a,punchedAt:1000},b,1,2,1000+COOLDOWN));
const c=Object.create(Campus.prototype), logs=[[],[],[]];
const sockets=logs.map(log=>({send:s=>log.push(JSON.parse(s)),serializeAttachment(){}}));
const player=(id,s)=>({id,at:[s.x,s.y,s.z,Math.round(s.yaw*1e4),0,s.f]});
Object.assign(c,{all:new Map(sockets.map((ws,i)=>[ws,player(i+1,i===1?b:a)])),cars:{c:{}},lift:{z:0},hands:{busy:()=>false},pets:{has:()=>false},budget:new Map()});
const request=async(i,to)=>c.webSocketMessage(sockets[i],JSON.stringify({t:'punch',to,dx:9999,force:9999}));
await request(0,2); assert.equal(logs[0].length,1);assert.deepEqual(logs[0],logs[1]);assert.deepEqual(logs[1],logs[2]);assert.equal(logs[0][0].dx,0);assert.equal(logs[0][0].dy,1);assert.equal(logs[0][0].force,undefined);
await request(0,2);assert.equal(logs[0].length,1); // spam cooldown
await request(1,1);assert.equal(logs[0].length,2); // other player can punch back
const reset=()=>{for(const p of c.all.values())p.punchedAt=0};
reset();await request(0,999);await request(0,1);await request(0,'2');assert.equal(logs[0].length,2);
c.all.get(sockets[1]).at[2]=3.25;await request(0,2);assert.equal(logs[0].length,2);c.all.get(sockets[1]).at[2]=0;
c.hands.busy=id=>id===2;await request(0,2);assert.equal(logs[0].length,2);c.hands.busy=()=>false;
c.pets.has=id=>id===1;await request(0,2);assert.equal(logs[0].length,2);c.pets.has=()=>false;
c.cars.c={car:{by:2}};await request(0,2);assert.equal(logs[0].length,2);c.cars.c={};
for(const f of [2,4,16,32]){c.all.get(sockets[1]).at[5]=f;await request(0,2);assert.equal(logs[0].length,2)}
console.log('Player punch checks passed: range, facing, floors, states, cooldown, reciprocal punches, server-chosen direction and three-client broadcast.');
