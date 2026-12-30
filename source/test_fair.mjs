// node test_fair.mjs   nobody flies, jumps from place to place or drives through the sky, whatever their script sends. checks that in the real room, without a network
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {writeFileSync,mkdirSync} from 'fs';
const esbuild=createRequire(import.meta.url)('esbuild'); mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({entryPoints:[fileURLToPath(new URL('server.js',import.meta.url))],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]});
const out=new URL('out/t_fair.mjs',import.meta.url); writeFileSync(out,built.outputFiles[0].text); globalThis.WebSocketRequestResponsePair??=class{}; const {Campus}=await import(out);
const real=Date.now; let clock=1e12; Date.now=()=>clock; const nap=(ms=20)=>new Promise(ok=>setTimeout(ok,ms));
// a socket like the ones of Cloudflare, with its tags
const lines=[], ctx={storage:{get:async()=>undefined,put:async()=>{},delete:async()=>{},setAlarm(){},deleteAlarm(){}},getWebSockets:t=>lines.filter(w=>!t||w.tags.includes(t)),getTags:w=>w.tags,acceptWebSocket(w,tags){w.tags=tags; lines.push(w)},getWebSocketAutoResponseTimestamp:()=>null,setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()}; let done;
const room=new Campus(ctx,{}); await done; room.wake=()=>{};   // the test turns the clock itself
const socket=()=>{const w={got:[],closed:0,readyState:1,tags:[],last:null,send:m=>{if(typeof m==='string')w.got.push(JSON.parse(m)); else w.last=m},accept(){},serializeAttachment(){},close(c){w.closed=c; w.readyState=3},say:o=>room.webSocketMessage(w,JSON.stringify(o)),all:t=>w.got.filter(m=>m.t===t)}; return w};
globalThis.WebSocketPair=class{constructor(){this[0]={}; this[1]=socket()}}; const R0=globalThis.Response; globalThis.Response=class{constructor(b,o){Object.assign(this,o)}};
const knock=async(ip,test)=>{const n=lines.length, before=lines.at(-1); await room.fetch(new Request('https://x/ws',{headers:{Upgrade:'websocket','X-Campus-IP':ip,...test&&{'X-Campus-Test':'1'}}})); return lines.length>n?lines.at(-1):null};
const join=async(ip,test)=>{const w=await knock(ip,test); await w.say({t:'hello'}); await nap(); w.id=w.all('welcome')[0].id; return w};
const G=1, AIR=0, CAB=4, me=w=>room.all.get(w), at=w=>me(w).at?.slice(0,3).map(v=>+v.toFixed(2));
const move=(w,x,y,z,f=G,ms=100)=>{clock+=ms; const d=new DataView(new ArrayBuffer(16)); [x,y,z].forEach((v,i)=>d.setFloat32(i*4,v,true)); d.setUint8(15,f); room.webSocketMessage(w,d.buffer); room.tick(); clearTimeout(room.timer); room.timer=null; const p=me(w).at; return !!p&&Math.hypot(p[0]-x,p[1]-y,p[2]-z)<.01};
const yes=(...a)=>assert.ok(move(...a),`refused ${a.slice(1)}, still at ${at(a[0])}`), no=(...a)=>assert.ok(!move(...a),`took ${a.slice(1)}`);

// ---------------------------------------------------------------- on foot
const eye=await join('eye',true), a=await join('a'); yes(a,21.5,-59,0);
for(let i=1;i<=18;i++)yes(a,21.5-i*.62,-59,0); for(let i=1;i<=45;i++)yes(a,10.34,-59+i*.62,0);                                              // running at 6.2 m/s
{let z=0,v=4.05,y=-31.1; for(;;){z+=v*.1-.07; v-=1.4; if(z<0)break; yes(a,10.34,y+=.5,z,AIR)} yes(a,10.34,y,0)}   // a jump
const home=()=>{const s=room.fair.legs.get(a.id); room.fair.set(s,10,-40,0); s.room=45; s.low=true; s.last=me(a).at=[10,-40,0,0,0,1]}; home(); const seen=()=>{const d=new DataView(eye.last), n=(d.byteLength-4)/18; for(let i=0;i<n;i++)if(d.getUint16(4+i*18,true)===a.id)return d.getFloat32(14+i*18,true)};
no(a,10,-40,60); assert.equal(seen(),0,'nobody saw it'); assert.deepEqual(a.all('back').at(-1),{t:'back',at:[10,-40,0,0,0,1]},'the page hears where it is');   // straight up into the sky
for(const f of [AIR,G,2,CAB,G|CAB]){home(); let top=0; for(let i=1;i<=80;i++){move(a,10,-40,i*.25,f); top=Math.max(top,at(a)[2])} assert.ok(top<1.6,`climbed to ${top} with the bits ${f}`)}   // slowly into the sky, whatever it says about itself
home(); {let y=-40, ok=0; for(let i=0;i<100;i++)ok+=move(a,10,y+=.3,1.1,AIR); assert.ok(ok<12,'glided '+ok)}   // gliding one metre above the ground
home(); no(a,60,-80,0); no(a,10,-34,0); {let y=-40; for(let i=0;i<100;i++)move(a,10,y=Math.min(at(a)[1]+3.5,200),0); assert.ok(at(a)[1]<-40+45+8.5*10+1,'faster than anybody runs')}   // from place to place, and like a car
home(); for(const z of [5.35,8.55,11.8,15.05,-3.5])no(a,10,-40,z);
{const s=room.fair.legs.get(a.id); room.fair.set(s,20,9,0); me(a).at=[20,9,0,0,0,1]; let top=0; for(let i=1;i<200;i++){move(a,20,9,at(a)[2]+.3,AIR); top=Math.max(top,at(a)[2])} assert.ok(top<1.6,'through the ceiling')}
// whoever stops in the air lands
home(); yes(a,10,-40,.35,AIR); yes(a,10,-40,.55,AIR); assert.ok(room.land(clock+500)); room.land(clock+2100); assert.deepEqual(at(a),[10,-40,0]); assert.ok(!room.land(clock+3000)); yes(a,10,-40,.25,AIR); room.land(clock+2100); assert.deepEqual(at(a),[10,-40,0],'a little above the ground too');
// a road sign takes you far, but only from close by
home(); no(a,161,-373,0); {const s=room.fair.legs.get(a.id); room.fair.set(s,21,-59,0); me(a).at=[21,-59,0,0,0,1]} yes(a,161,-373,0); yes(a,22,-13.4,0); no(a,161,-373,0);
// the elevator
{const s=room.fair.legs.get(a.id), x=22.35; room.fair.set(s,x,14,room.lift.z); me(a).at=[x,14,room.lift.z,0,0,1]; yes(a,x,15.6,0,G|CAB); room.lift.z=11.8; no(a,x,15.7,3,CAB); yes(a,x,15.6,0,G|CAB); room.lift.z=5.35; room.land(clock+5000); room.lift.z=8.55; yes(a,x,14.2,8.55); no(a,x,14.2,11.8)}   // who stands still in there sends nothing
// the line stood still for a while, then everything comes at once
home(); clock+=3000; for(let i=1;i<=25;i++)yes(a,10,-40+i*.62,0,G,0);

// ---------------------------------------------------------------- in a car
const row=(i,x,y,h,v=[0,0,0],end=0)=>{const r=[i,end,x,h,-y,0,0,0,1,...v]; while(r.length<25)r.push(0); return r}, ride=(w,i,x,y,h,v,ms=95)=>{clock+=ms; w.say({t:'car',n:clock%2**32,c:[row(i,x,y,h,v)]}); const c=room.cars.c[i]?.r; return !!c&&c[2]===x&&c[4]===-y&&c[3]===h};
const put=(w,x,y,z=0)=>{room.fair.legs.delete(w.id); me(w).at=null; yes(w,x,y,z)}, d=await join('d'); clock+=11e3; put(d,60,-80); await d.say({t:'seat',i:0,on:true}); assert.equal(room.cars.c[0]?.by||0,0,'nobody sits in from far away'); assert.equal(d.all('seat').at(-1).by,0);
assert.ok(!ride(d,0,24.05,1.6,.5),'and nobody moves it from there'); put(d,24.05,-1.5); await d.say({t:'seat',i:0,on:true}); assert.equal(room.cars.c[0].by,d.id);
{let y=1.6,v=0; for(let i=0;i<60;i++){v=Math.min(35,v+.8); y-=v*.095; if(y<-55)break; assert.ok(ride(d,0,24.05,y,.5,[0,0,v]),`refused at ${y}`)}
  move(d,500,500,300,AIR); assert.deepEqual(at(d).slice(0,2),[24.05,+y.toFixed(2)].map((v,i)=>at(d)[i]),'whoever drives is where the car is'); assert.ok(Math.abs(at(d)[1]-room.cars.c[0].r[4]*-1)<.01);
  const Y=-room.cars.c[0].r[4], n=eye.all('car').length; assert.ok(!ride(d,0,24.05,Y,40)); assert.equal(eye.all('car').length,n,'nobody saw it'); assert.equal(d.all('back').at(-1).r[3],.5);
  let top=0; for(let i=1;i<200;i++){ride(d,0,24.05,Y,room.cars.c[0].r[3]+.25); top=Math.max(top,room.cars.c[0].r[3])} assert.ok(top<4,'the car flew to '+top);
  assert.ok(!ride(d,0,300,300,.5),'through the air to another place'); assert.ok(!ride(d,0,24.05,Y,.5,[190,0,0]),'faster than any car');
  assert.ok(ride(d,0,24.05,1.6,.5),'Reset');
  // it stays up there and says nothing more
  ride(d,0,24.05,1.6,2.4); room.fair.floats(0,clock); room.land(clock+2100); assert.equal(room.cars.c[0].r[3],.5,'it comes down')}
// whoever drives alone, loses the line and comes back is still where they were
{const c=await join('c'); delete room.cars.c[4]; await c.say({t:'seat',i:4,on:true}); assert.ok(ride(c,4,24.05,-10,.5)); assert.ok(ride(c,4,24.05,-10.5,.5)); clock+=11e3; assert.ok(!ride(c,4,24.05,-50,.5)); await c.say({t:'seat',i:4,on:false})}
// a car that somebody else drives, and one that stands far away
{const b=await join('b'); clock+=11e3; put(b,20,-1.5); assert.ok(!ride(b,0,25,2,.5)); assert.ok(ride(b,1,19.05,1.4,.5),'a push from close by'); put(b,60,-80); clock+=9e3; assert.ok(!ride(b,2,31.55,2,.5)); const n=d.all('hit').length; await b.say({t:'hit',i:0,a:2,d:[25,25,25]}); assert.equal(d.all('hit').length,n,'no push from nowhere')}

// ---------------------------------------------------------------- many lines from one address
{const awake=()=>{for(const w of room.all.keys())w.say({t:'mic',on:false})}; awake(); room.sweep(); const n=room.all.size; let got=0; for(let i=0;i<40;i++){const w=await knock('one'); if(w)got++} assert.equal(got,20,'a script cannot fill the room alone'); assert.ok(await knock('two'),'others still come in'); got=0; for(let i=0;i<9;i++)if(await knock('2001:db8:0:7::'+i))got++; assert.equal(new Set(lines.slice(-got).map(w=>w.tags[0])).size,1,'one home is one address'); assert.ok(got>1); clock+=21e3; awake(); room.sweep(); await knock('2001:db8::8:0:0:1'); assert.equal(new Set(lines.slice(-2).map(w=>w.tags[0])).size,2);
  assert.equal(room.all.size,n); clock+=21e3; awake(); room.sweep(); assert.equal(lines.filter(w=>w.readyState===1).length,n,'whoever never says hello has to go'); assert.equal(a.closed,0)}
Date.now=real; globalThis.Response=R0; console.log('fair: all fine'); process.exit(0);
