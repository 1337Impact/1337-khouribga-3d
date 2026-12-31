// node test_typing.mjs   the typing indicator: the sender's pace, the receivers' expiry, the opt-out setting, and the room that passes only a boolean start or stop on
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {fileURLToPath} from 'url';
import {writeFileSync,mkdirSync} from 'fs';
import {KEEP,IDLE,EXPIRE,REACH,Typer,Peers} from './typing.js';
import * as presence from './presence.js';
assert.deepEqual([KEEP,IDLE,EXPIRE,REACH],[2000,2500,5000,12],'the proposed defaults');
// the sender: no message per keystroke, one start every two seconds, a stop when the box empties
{const t=new Typer(); assert.equal(t.off(0),null,'nothing to stop'); assert.equal(t.edit(false,0),null,'empty and silent never starts');
 assert.equal(t.edit(true,0),'on'); for(let i=100;i<KEEP;i+=100)assert.equal(t.edit(true,i),null,'typing fast sends nothing more'); assert.equal(t.on,true);
 assert.equal(t.edit(true,KEEP),'on','a refresh after two seconds'); assert.equal(t.edit(true,KEEP+400),null);
 assert.equal(t.edit(false,KEEP+500),'off','the box went empty'); assert.equal(t.edit(false,KEEP+600),null); assert.equal(t.off(KEEP+700),null);
 assert.equal(t.edit(true,KEEP+800),'on','typing again after a stop starts a new one'); assert.equal(t.off(KEEP+900),'off'); t.reset(); assert.equal(t.off(KEEP+1000),null); assert.equal(t.on,false)}
// the receivers: forget a writer five seconds after the last start, even when the stop was lost
{const p=new Peers(); assert.equal(p.typing(7,0),false); p.hear(7,true,0); assert.equal(p.typing(7,EXPIRE-1),true); assert.equal(p.typing(7,EXPIRE),false,'expired'); assert.equal(p.typing(7,EXPIRE+100),false);
 p.hear(7,true,10000); p.hear(8,true,10000); p.hear(7,false,10100); assert.equal(p.typing(7,10200),false,'a stop clears at once'); assert.equal(p.typing(8,10200),true,'and leaves the others'); p.drop(8); assert.equal(p.typing(8,10200),false); p.hear(9,true,1); p.clear(); assert.equal(p.m.size,0,'a new room starts with nobody typing')}
// the opt-out lives in this browser only
{let n=0; const stop=presence.watch(()=>n++); assert.equal(presence.on('dots'),true,'on by default'); presence.set('dots',false); assert.equal(presence.on('dots'),false); assert.equal(n,1,'listeners hear the change'); presence.set('dots',true); assert.equal(presence.on('dots'),true); assert.equal(n,2); assert.ok(presence.keys().includes('dots'))}
// the room: passes on only {t:'typing', id, on}, never words, limited and cleared when somebody leaves
const esbuild=createRequire(import.meta.url)('esbuild'); mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({entryPoints:[fileURLToPath(new URL('server.js',import.meta.url))],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]});
const out=new URL('out/t_typing.mjs',import.meta.url); writeFileSync(out,built.outputFiles[0].text); globalThis.WebSocketRequestResponsePair??=class{}; const {Campus}=await import(out);
const kept=new Map(); let done; const make=async()=>{let d; const r=new Campus({storage:{get:async k=>kept.get(k),put:async(k,v)=>{kept.set(k,structuredClone(v))},delete:async k=>{kept.delete(k)},setAlarm(){},deleteAlarm(){},sql:{exec:()=>[]}},getWebSockets:()=>[],setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>d=f()},{}); await d; r.checkText=async()=>'allow'; return r};
const room=await make(), nap=(ms=30)=>new Promise(ok=>setTimeout(ok,ms));
const join=async r=>{const got=[], w={got,send:m=>{if(typeof m==='string')got.push(JSON.parse(m))},serializeAttachment(){},close(){},say:o=>r.webSocketMessage(w,JSON.stringify(o)),typing:()=>got.filter(m=>m.t==='typing')}; await w.say({t:'hello'}); await nap(); w.id=got[0].id; return w};
const real=Date.now; let now=real(); Date.now=()=>now;
try{
  const a=await join(room), b=await join(room), c=await join(room);
  const last=w=>w.typing().at(-1), count=w=>w.typing().length;
  let nb=count(b), nc=count(c);
  await a.say({t:'typing',on:true}); assert.equal(count(a),0,'the writer hears nothing back'); assert.deepEqual(last(b),{t:'typing',id:a.id,on:true},'everyone else hears who started'); assert.equal(count(c),nb+1);
  for(const bad of [{t:'typing'},{t:'typing',on:1},{t:'typing',on:'true'},{t:'typing',on:null},{t:'typing',on:[true]}])await c.say(bad);
  assert.equal(count(b),nb+1,'bad payloads pass nothing on'); assert.equal(count(a),0);
  await b.say({t:'typing',on:true,id:a.id,text:'draft words',q:4}); assert.deepEqual(last(c),{t:'typing',id:b.id,on:true},'the id is the connection, not what the page sent'); assert.deepEqual(Object.keys(last(c)).sort(),['id','on','t']); assert.ok(!JSON.stringify(b.got).includes('draft words'),'no draft text leaves the page');
  const afterB=count(c); await b.say({t:'typing',on:true}); assert.equal(count(c),afterB,'a repeat right after is folded'); now+=1500; await b.say({t:'typing',on:true}); assert.equal(count(c),afterB+1,'a refresh a second and a half later goes out'); now+=100; await b.say({t:'typing',on:true}); assert.equal(count(c),afterB+1,'another one right after is folded');
  now+=50; await b.say({t:'typing',on:false}); assert.deepEqual(last(c),{t:'typing',id:b.id,on:false},'a stop goes out promptly'); await b.say({t:'typing',on:false}); assert.equal(count(c),afterB+2,'a second stop is quiet');
  // a flood of changes: only a small burst passes, then the socket is quiet until the bucket fills
  const f=await join(room); const before=count(a); for(let i=0;i<40;i++)await f.say({t:'typing',on:i%2===0}); const passed=count(a)-before; assert.ok(passed>0&&passed<=6,`forty flips pass ${passed} times at most a burst`); now+=20000; await f.say({t:'typing',on:false}); await f.say({t:'typing',on:true}); assert.equal(count(a),before+passed+1,'after the bucket has filled it speaks again');
  // leaving while typing tells the room at once
  const fId=f.id; await f.say({t:'typing',on:false}); await f.say({t:'typing',on:true}); room.webSocketClose(f,1000); assert.deepEqual(last(a),{t:'typing',id:fId,on:false},'disconnect clears the dots'); assert.ok(!room.typing.has(f));
  // another room hears nothing of this one
  const other=await make(), g=await join(other); const na=count(a); await g.say({t:'typing',on:true}); assert.equal(count(a),na,'rooms are separate'); assert.equal(g.typing().length,0,'and nothing comes back');
  // storage holds no typing state
  assert.ok(!kept.has('typing'),'nothing about typing is kept');
}finally{Date.now=real}
console.log('typing: all fine'); process.exit(0);
