// node test_chat.mjs   checks the server chat rate limiter with a fake clock, which calls between browsers the server passes on, and whom an @ in the chat pings
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {writeFileSync,mkdirSync} from 'fs';
import {marks,calls,typing,fits} from './ping.js';

const esbuild=createRequire(import.meta.url)('esbuild');
mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({
  entryPoints:[fileURLToPath(new URL('server.js',import.meta.url))],
  bundle:true, write:false, format:'esm',
  plugins:[{name:'cf',setup(b){
    b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'}));
    b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}));
  }}]
});
const out=new URL('out/t_server.mjs',import.meta.url);
writeFileSync(out,built.outputFiles[0].text);
const {Campus}=await import(out);

// the server introduces two browsers only when they are near each other and one of them has the microphone on
{
  const at=(x,z=0,f=1)=>[x,0,z,0,0,f], sockets=[1,2].map(()=>({got:[],send(m){this.got.push(JSON.parse(m))}})), [a,b]=sockets;
  const A={id:1,mic:false,at:at(0)}, B={id:2,mic:false,at:at(0)}, room=Object.assign(Object.create(Campus.prototype),{all:new Map([[a,A],[b,B]]),lift:{z:0}});
  const send=(kind,to=2)=>{for(const s of sockets)s.got.length=0; room.rtc(a,A,{t:'rtc',to,n:7,kind,data:'x'}); return [b.got[0]?.kind??null,a.got[0]?.kind??null]};
  const pass=k=>[k,null], refuse=[null,'no'], silent=[null,null];
  assert.deepEqual(send('offer'),refuse,'both microphones off');
  B.mic=true; assert.deepEqual(send('offer'),pass('offer'),'side by side'); assert.deepEqual(b.got[0],{t:'rtc',from:1,n:7,kind:'offer',data:'x'});
  B.at=at(90); assert.deepEqual(send('offer'),pass('offer'),'the furthest a slider allows');
  B.at=at(3360); assert.deepEqual(send('offer'),refuse,'far away'); assert.deepEqual(a.got[0],{t:'rtc',from:2,n:7,kind:'no'}); for(const k of ['answer','ice','want','come'])assert.deepEqual(send(k),silent,k+' from far away');
  for(const k of ['bye','no'])assert.deepEqual(send(k),pass(k),'hanging up works from anywhere');
  B.at=at(0,-60); assert.deepEqual(send('offer'),refuse,'far below');
  A.at=null; B.at=at(0); assert.deepEqual(send('offer'),refuse,'somebody without a place');
  A.at=at(0); assert.deepEqual(send('offer',99),refuse,'nobody has this number');
  room.lift.z=50; A.at=at(0,0,5); assert.deepEqual(send('offer'),refuse,'the height of the cabin counts');
}

// pings: whom an @ calls, and which names the list offers while you type
{
  const all=['ali','ali baba','user_kdmt','Zoé','<b>Bilal</b>'], who=t=>marks(t,all).map(m=>m[2]);
  assert.deepEqual(marks('hi @ali, hi',all),[[3,7,'ali']]); assert.deepEqual(who('@ALI @Ali Baba!'),['ali','ali baba'],'the longest name wins, capitals do not matter');
  for(const t of ['ali','me@ali.ma','@alia','@ali2','@ali_b','@ali-b','@ali.b','@','@ ali','@nobody'])assert.deepEqual(who(t),[],t);
  for(const t of ['@ali','(@ali)','@ali?','@ali.','@ali - yes','@@ali'])assert.deepEqual(who(t),['ali'],t);
  assert.deepEqual(who('@user_kdmt @zoé @<b>bilal</b>'),['user_kdmt','Zoé','<b>Bilal</b>']);
  assert.equal(calls('@ali baba',all,'ali'),false,'a longer name is somebody else'); assert.equal(calls('@ali baba',['bob'],'ali'),true,'unless nobody has it'); assert.equal(calls('@ali',all,''),false); assert.equal(calls('hey @Me',all,'me'),true);
  assert.deepEqual(typing('hi @al',6),{at:3,q:'al'}); assert.deepEqual(typing('hi @al',4),{at:3,q:''}); assert.deepEqual(typing('@ali ba',7),{at:0,q:'ali ba'}); for(const t of ['hi','a@b','at @ 5','@'+'x'.repeat(30)])assert.equal(typing(t,t.length),null,t);
  assert.deepEqual(fits('ali',all),['ali','ali baba']); assert.deepEqual(fits('ali ',all),[],'a complete name with a space is done'); assert.deepEqual(fits('ali b',all),['ali baba']); assert.deepEqual(fits('KD',all),['user_kdmt']); assert.deepEqual(fits('hello there',all),[]); assert.equal(fits('',[...all,...all,'x','y']).length,5);
  console.log('Ping checks passed');
}

const realNow=Date.now;
let now=0;
Date.now=()=>now;
try{
  const room={chat:new Map()}, ws={id:'a'}, other={id:'b'};
  const ok=s=>Campus.prototype.chatOk.call(room,s);

  // Consume the full 5-message burst at 0 ms; a 6th attempt at 0 ms is rejected.
  for(let i=0;i<5;i++)assert.equal(ok(ws),true,`burst #${i+1} should pass`);
  assert.equal(ok(ws),false,'6th message at 0 ms should be rejected');

  // Repeated rejected attempts every 100 ms must not double-credit elapsed time:
  // no 6th message before 700 ms, and only 1 additional success through 1000 ms.
  let before700=0, through1000=0;
  for(let t=100;t<=1000;t+=100){
    now=t;
    for(let k=0;k<6;k++){
      if(ok(ws)){
        if(t<700)before700++;
        through1000++;
      }
    }
  }
  assert.equal(before700,0,'no sixth message before 700 ms');
  assert.equal(through1000,1,'only one additional success through 1000 ms');

  // Another socket has its own independent bucket.
  assert.equal(ok(other),true,'other socket still has its own burst');

  // Idle period refills up to the 5-token cap, no higher.
  now=10000;
  for(let i=0;i<5;i++)assert.equal(ok(ws),true,`refilled burst #${i+1} should pass`);
  assert.equal(ok(ws),false,'refill must cap at 5 tokens');

  console.log('Chat rate limit checks passed');
}finally{
  Date.now=realNow;
}

// text that is an object with a broken toString must not throw in webSocketMessage (hello, name, chat)
{
  const nap=(ms=30)=>new Promise(ok=>setTimeout(ok,ms));
  globalThis.WebSocketRequestResponsePair??=class{};
  let done; const room=new Campus({storage:{get:async()=>undefined,put:async()=>{},delete:async()=>{},setAlarm(){},deleteAlarm(){},sql:{exec:()=>[]}},getWebSockets:()=>[],setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()},{}); await done; room.checkText=async()=>'allow';
  const join=async name=>{const got=[], w={got,send:m=>{if(typeof m==='string')got.push(JSON.parse(m))},serializeAttachment(){},close(){},say:o=>room.webSocketMessage(w,JSON.stringify(o)),all:t=>got.filter(m=>m.t===t)}; await w.say({t:'hello',name}); await nap(); return w};
  const u=await join({toString:'x'});
  assert.equal(u.all('welcome').length,1,'a hello with an object for a name still comes in'); assert.match(u.all('welcome')[0].name,/^user_[a-z]{4}$/);
  const a=await join('amal'), b=await join('badr');
  for(const m of [{t:'name',name:{toString:'x'}},{t:'name',name:{toString:null}},{t:'chat',text:{toString:'x'}},{t:'chat',text:['x',{toString:'x'}]}])await assert.doesNotReject(()=>a.say(m),JSON.stringify(m));
  const names=b.all('name').map(m=>m.name).filter(n=>n!=='badr'); assert.equal(names.length,1,'an object for a name clears the name like an empty one'); assert.match(names[0],/^user_[a-z]{4}$/,'never [object Object]'); assert.equal(b.all('chat').filter(m=>m.id!==0).length,0,'an object is no chat message');
  await a.say({t:'name',name:'amina'}); await a.say({t:'chat',text:'salam'}); await nap();
  assert.equal(b.all('name').at(-1).name,'amina','a real name still works'); assert.equal(b.all('chat').at(-1).text,'salam','and a real message');
  console.log('Broken toString checks passed');
}
