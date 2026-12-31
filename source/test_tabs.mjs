// node test_tabs.mjs   one browser is one visitor, however many tabs it opens. checks that in the real room, without a network
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {writeFileSync,mkdirSync} from 'fs';
const esbuild=createRequire(import.meta.url)('esbuild'); mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({entryPoints:[fileURLToPath(new URL('server.js',import.meta.url))],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]});
const out=new URL('out/t_tabs.mjs',import.meta.url); writeFileSync(out,built.outputFiles[0].text); globalThis.WebSocketRequestResponsePair??=class{}; const {Campus}=await import(out);
const nap=(ms=40)=>new Promise(ok=>setTimeout(ok,ms));
const open=async env=>{let done; const r=new Campus({storage:{get:async()=>undefined,put:async()=>{},delete:async()=>{},setAlarm(){},deleteAlarm(){}},getWebSockets:()=>[],getTags:w=>w.tags??[],setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()},env); await done; r.checkText=async()=>'allow'; return r};
const join=async(room,bank,{key,take,name,device,tags}={})=>{const got=[], w={got,tags,closed:0,send:m=>{if(typeof m==='string')got.push(JSON.parse(m))},serializeAttachment(){},close(c){w.closed=c},say:o=>room.webSocketMessage(w,JSON.stringify(o)),all:t=>got.filter(m=>m.t===t)}; await w.say({t:'hello',bank,key,take,name,device}); await nap(); return w};
const room=await open({}), K=n=>String(n).repeat(32), page=n=>'page-of-a-browser-'+n, here=()=>[...room.all.keys()], id=w=>w.all('welcome')[0]?.id;
const other=await join(room,K(2),{key:page(0),take:true}), a=await join(room,K(1),{key:page(1),take:true}); assert.deepEqual(here(),[other,a]);
// forty tabs take one place, and the last one has it
let last=a; for(let i=2;i<42;i++){const w=await join(room,K(1),{key:page(i),take:true}); assert.equal(last.closed,4006); assert.deepEqual(here(),[other,w]); last=w} assert.equal(other.closed,0,'nobody else notices'); assert.equal(other.all('leave').length,40);
// all at once
{const all=await Promise.all([50,51,52,53].map(i=>join(room,K(1),{key:page(i),take:true}))); assert.equal(here().length,2); assert.equal(all.filter(w=>!w.closed).length,1); last=all.find(w=>!w.closed)}
// a tab that comes back by itself never throws out the one you use. an old version of the page does the same
for(const take of [undefined,false,1,'true']){const w=await join(room,K(1),{key:page(60),take}); assert.equal(w.closed,4006); assert.equal(w.got.length,0,'not even the list of people'); await w.say({t:'chat',text:'hi'}); assert.equal(last.closed,0)}
// the same page after a lost line gets its place back
{const w=await join(room,K(2),{key:page(0)}); assert.equal(other.closed,4004); assert.equal(w.closed,0); assert.ok(id(w)); assert.equal(here().length,2);
  // whoever closes the tab can come back in any other
  room.webSocketClose(last,1000); assert.equal((await join(room,K(1),{key:page(70)})).closed,0); assert.equal(here().length,2)}
// two people behind one address are two people, also without a wallet
await join(room,undefined,{key:page(80)}); await join(room,undefined,{key:page(81)}); await join(room); await join(room); assert.equal(here().length,6);
// the room slept in between, so it knows its visitors only from what each socket carries
{const kept=[...room.all]; room.all=new Map(kept.map(([w,p])=>[w,structuredClone(p)])); const w=await join(room,K(1),{key:page(90),take:true}); assert.equal(w.closed,0); assert.equal(here().length,6)}
// a private window has a wallet and a key of its own. on the same kind of device behind the same address it is still the same visitor
{const r=await open({}), G='ANGLE (NVIDIA)|1080|1920|24|Win32|8|0', M='Apple GPU|390|844|24|iPhone|6|5', at=(net,...more)=>[net,'since:1',...more], come=(n,device,tags,take=true)=>join(r,K(n%10),{key:page(200+n),take,device,tags}), n=()=>r.all.size;
  const one=await come(1,G,at('b:x','alone')), two=await come(2,G,at('b:x','alone')); assert.equal(one.closed,4006); assert.equal(two.closed,0); assert.equal(n(),1);
  assert.equal((await come(3,G,at('b:x','alone'),false)).closed,4006,'a window that comes back by itself never takes over'); assert.equal(two.closed,0);
  await come(4,M,at('b:x','alone')); await come(5,G,at('b:y','alone')); assert.equal(n(),3,'another device and another address are other people');
  await come(6,G,at('b:school')); await come(7,G,at('b:school')); assert.equal(n(),5,'the same iMacs of a school are different people');
  await come(8,undefined,at('b:x','alone')); await come(9,undefined,at('b:x','alone')); assert.equal(n(),7,'without a device the rule is out'); assert.ok(!JSON.stringify([...r.all.values()]).includes('NVIDIA')&&!JSON.stringify(two.got).includes('"device"'),'nobody hears what device it is')}
console.log('tabs: all fine'); process.exit(0);
