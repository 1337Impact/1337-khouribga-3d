// node test_emote.mjs   checks the emote and social interaction rules and the real room, without a network
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {writeFileSync,mkdirSync} from 'fs';
import {fileURLToPath} from 'url';
import {EMOTES,SOCIAL,ASK,REST,WAIT,isEmote,isSocial,stands,gapFor,near,facingFor,Social} from './emote_core.js';
const P=(x,y,deg,f=1,z=0)=>({x,y,z,yaw:deg*Math.PI/180,f}), A=P(0,0,0), T=1e12;   // 0 looks along +y, 180 back
// individual emote table
for(const k of ['wave','salute','applause','laugh','shrug','thumbsup','point','celebrate','facepalm','dance'])assert.ok(isEmote(k),k);
assert.ok(!isEmote('highfive')&&!isEmote('stop')&&!isEmote('__proto__')&&!isEmote(''));
for(const k of ['highfive','fistbump','hug','cheer'])assert.ok(isSocial(k),k);
assert.ok(!isSocial('wave')&&!isSocial('toString'));
assert.ok(EMOTES.dance.loop&&EMOTES.dance.dur>EMOTES.wave.dur&&SOCIAL.hug.dur>SOCIAL.fistbump.dur);
// distance, floor, facing and flags
assert.ok(facingFor(A,P(0,1.9,180),'highfive')); assert.ok(!facingFor(A,P(0,2.05,180),'highfive'),'reach of a high-five');
assert.ok(!facingFor(A,P(0,1.5,0),'highfive'),'B looks away'); assert.ok(!facingFor(P(0,0,180),P(0,1.5,180),'highfive'),'A looks away');
assert.ok(!facingFor(A,P(1.5,.2,180),'highfive'),'side by side'); assert.ok(!facingFor(A,P(0,1.5,180,1|16),'hug'),'nobody hugs from a chair');
assert.ok(!facingFor(A,P(0,1.5,180,2),'hug'),'or in the pool'); assert.ok(!facingFor(A,P(0,1.5,180,1,3.2),'hug'),'or through a floor');
assert.ok(facingFor(A,P(0,.5,180),'hug'),'hug at half a metre'); assert.ok(!near(A,null,2));
assert.ok(gapFor('highfive',1.75,1.75)===SOCIAL.highfive.gap&&gapFor('hug',1.5,1.5)<gapFor('hug',1.9,1.9),'gap follows height');
{const at=id=>({1:A,2:P(0,1.6,180),3:P(.6,1.3,170),4:P(0,8,180)})[id], busy=()=>false, s=m=>m.map(x=>x.s+(x.a===1?'a':x.a===2?'b':'c')+(x.b===1?'a':x.b===2?'b':'c')).join(); let h=new Social();
  assert.equal(s(h.want(1,2,'highfive',at,busy,T)),'askab'); assert.equal(s(h.want(1,2,'highfive',at,busy,T+1)),'','once is enough');
  assert.equal(s(h.want(2,1,'highfive',at,busy,T+WAIT+2)),'yesab','asking back accepts'); assert.ok(h.busy(1,T+WAIT+3)&&h.busy(2,T+WAIT+3));
  assert.equal(s(h.want(3,1,'fistbump',at,busy,T+WAIT+4)),'','busy');
  h=new Social(); assert.equal(s(h.want(1,2,'highfive',at,busy,T)),'askab'); assert.equal(s(h.decline(2,1,T+5)),'noab');
  assert.equal(s(h.want(1,2,'highfive',at,busy,T+WAIT+6)),'','a decline lasts'); assert.equal(s(h.want(2,1,'highfive',at,busy,T+WAIT+7)),'askba','whoever declined can still ask');
  assert.equal(s(h.decline(1,2,T+WAIT+8)),'noba');
  h=new Social(); assert.equal(s(h.want(1,2,'highfive',at,busy,T)),'askab'); assert.equal(s(h.want(1,3,'fistbump',at,busy,T+WAIT+1)),'offab,askac','one invitation at a time');
  assert.equal(s(h.decline(3,1,T+WAIT+2)),'noac'); assert.equal(s(h.want(1,2,'highfive',at,busy,T+ASK+WAIT+3)),'askab','an old invitation expires');
  h=new Social(); assert.equal(s(h.want(1,2,'highfive',at,busy,T)),'askab'); assert.equal(s(h.want(4,2,'hug',at,busy,T+1)),'','far away cannot ask');
  assert.equal(s(h.accept(2,1,'highfive',at,busy,T+2)),'yesab'); assert.ok(h.busy(1,T+3)); assert.equal(s(h.accept(2,1,'highfive',at,busy,T+3)),'');
  assert.equal(s(h.moved(id=>id===2?P(0,5,180):at(id),T+4)),'offab','walking away ends a running action'); assert.ok(!h.busy(1,T+5));
  h=new Social(); h.want(1,2,'highfive',at,busy=>false,T); assert.equal(s(h.moved(id=>id===2?P(0,5,180):at(id),T+1)),'offab','walking away ends an invitation');
  h=new Social(); h.want(1,2,'hug',at,busy,T); assert.equal(s(h.accept(2,1,'hug',at,busy,T+2)),'yesab'); assert.equal(s(h.left(2,T+3)),'offab','somebody who leaves takes the action along');
  h=new Social(); h.want(1,2,'highfive',at,busy,T); assert.equal(s(h.stop(1,2,T+3)),'offab','taken back');
  h=new Social(); assert.equal(s(h.want(1,2,'highfive',at,id=>id===2,T)),'','busy people cannot be invited');
  h=new Social(); h.want(1,2,'highfive',at,busy,T); h.decline(2,1,T+1); assert.equal(s(h.want(1,2,'highfive',at,busy,T+WAIT+2)),'','declined'); assert.equal(s(h.want(1,2,'highfive',at,busy,T+REST+WAIT+3)),'askab','after the rest it is fine again');
  h=new Social(); h.want(1,2,'highfive',at,busy,T); assert.equal(s(h.want(1,2,'highfive',at,busy,T+WAIT+1)),'','no repeated invitations');
  h=new Social(); h.want(1,2,'highfive',at,busy,T); h.want(3,2,'fistbump',at,busy,T+1); h.want(4,2,'hug',at,busy,T+2); assert.equal(s(h.want(4,2,'hug',at,busy,T+WAIT+3)),'','an old duplicate expires');
}
// the real room
const esbuild=createRequire(import.meta.url)('esbuild'); mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({entryPoints:[fileURLToPath(new URL('server.js',import.meta.url))],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]});
const out=new URL('out/t_emote.mjs',import.meta.url); writeFileSync(out,built.outputFiles[0].text); globalThis.WebSocketRequestResponsePair??=class{}; const {Campus}=await import(out);
let done; const room=new Campus({storage:{get:async()=>undefined,put:async()=>{},setAlarm(){},deleteAlarm(){}},getWebSockets:()=>[],setWebSocketAutoResponse(){},blockConcurrencyWhile:f=>done=f()},{}); await done; room.tested=()=>true;   // people jump from place to place here, see fair.js
const nap=ms=>new Promise(ok=>setTimeout(ok,ms));
const join=async at=>{const got=[], w={got,send:m=>{if(typeof m==='string')got.push(JSON.parse(m))},serializeAttachment(){},close(){},say:o=>room.webSocketMessage(w,JSON.stringify(o)),go:(x,y,yaw,f=1)=>{const d=new DataView(new ArrayBuffer(16)); d.setFloat32(0,x,true); d.setFloat32(4,y,true); d.setInt16(12,yaw*1e4,true); d.setUint8(15,f); return room.webSocketMessage(w,d.buffer)},last:t=>{const m=got.filter(m=>m.t===t).at(-1); return m?[m.s||'',m.a,m.b,m.k,m.no?'no':''].join(':'):''}}; await w.say({t:'hello'}); w.id=got[0].id; if(at)await w.go(...at); return w};
const a=await join([0,0,0]), b=await join([0,1.6,Math.PI]), c=await join([5,5,0]);
// individual emote goes to the whole room with a shared start time; stop ends it
await a.say({t:'emote',k:'wave'}); let m=a.last('emote'); assert.ok(m&&m.includes('wave')&&a.got.filter(x=>x.t==='emote').every(x=>typeof x.at==='number'&&typeof x.n==='number'));
await b.say({t:'emote',k:'dance'}); assert.ok(c.last('emote').includes('dance'));
await a.say({t:'emote',k:'nope'}); await a.say({t:'emote',k:'wave'}); await a.say({t:'emote',k:'salute'});   // unknown and spam are dropped
assert.equal(c.got.filter(x=>x.t==='emote'&&x.a===a.id).length,1,'cooldown stops emote spam');
await a.say({t:'emote',k:'stop'}); assert.ok(c.last('emote').includes('stop')); await b.say({t:'emote',k:'stop'});
// social request, decline, accept, timing, expiry and walking away
const reset=()=>{room.social.open=[];room.social.on=[];room.social.no.clear();room.social.rest.clear();room.emo.clear();room.eb.clear()};
await a.say({t:'social',to:b.id,k:'highfive'}); for(const w of [a,b,c])assert.equal(w.last('social'),'ask:'+a.id+':'+b.id+':highfive:');
await b.say({t:'social',to:a.id,k:'highfive',no:true}); for(const w of [a,b,c])assert.equal(w.last('social'),'no:'+a.id+':'+b.id+':highfive:');
await a.say({t:'social',to:b.id,k:'highfive'}); assert.equal(c.got.filter(x=>x.t==='social'&&x.s==='ask').length,1,'a decline is respected');
await b.say({t:'social',to:a.id,k:'highfive',yes:true});   // no pending offer, ignored
reset();
await b.say({t:'social',to:a.id,k:'hug'}); assert.equal(c.last('social'),'ask:'+b.id+':'+a.id+':hug:');
await a.say({t:'social',to:b.id,k:'hug',yes:true});
const yes=c.got.filter(x=>x.t==='social'&&x.s==='yes').at(-1); assert.ok(yes&&yes.a===b.id&&yes.b===a.id&&yes.k==='hug'&&Number.isFinite(yes.at)&&Number.isFinite(yes.n));
await nap(20); await c.say({t:'social',to:a.id,k:'fistbump'}); assert.equal(a.got.filter(x=>x.t==='social'&&x.s==='ask'&&x.a===c.id).length,0,'busy');
reset();
await a.say({t:'social',to:b.id,k:'fistbump'}); assert.equal(c.last('social'),'ask:'+a.id+':'+b.id+':fistbump:');
await b.go(0,6,0); await nap(60); assert.equal(c.last('social'),'off:'+a.id+':'+b.id+':fistbump:','walking away ends the invitation');
// seated and driving visitors are unavailable; nonsense does nothing
reset(); await b.go(0,1.6,Math.PI); await b.say({t:'seat',i:0,on:true}); const q=a.got.length; await a.say({t:'social',to:b.id,k:'highfive'}); assert.equal(a.got.length,q,'nobody invites a driver');
for(const to of [null,'x',{},-1,a.id,9999])await c.say({t:'social',to,k:'highfive'});
reset(); await b.say({t:'seat',i:0,on:false}); await b.go(0,1.6,Math.PI);
await a.say({t:'social',to:b.id,k:'highfive'}); await b.say({t:'social',to:a.id,k:'highfive',yes:true}); assert.ok(c.last('social').startsWith('yes:')); assert.ok(room.social.busy(a.id,Date.now()));
const n0=c.got.filter(x=>x.t==='emote'&&x.a===a.id).length; await a.say({t:'emote',k:'wave'}); assert.equal(c.got.filter(x=>x.t==='emote'&&x.a===a.id).length,n0,'busy in a paired action: individual emote is dropped');
await b.say({t:'social',to:a.id,s:'off'}); assert.ok(c.last('social').startsWith('off:'),'cancelled');
reset(); {const n1=a.got.filter(x=>x.t==='social'&&x.s==='ask'&&x.a===a.id).length; await a.say({t:'social',to:b.id,k:'nope'}); assert.equal(a.got.filter(x=>x.t==='social'&&x.s==='ask'&&x.a===a.id).length,n1,'unknown action id dropped');}
// the busy rule for tables keeps its own meaning: a seated visitor may change tables, but cannot emote or be invited there
reset(); await c.say({t:'play',do:'sit',i:0,s:0}); assert.deepEqual(room.tables.seat(c.id),[0,0],'sits at the pool table');
await c.say({t:'play',do:'sit',i:2,s:0}); assert.deepEqual(room.tables.seat(c.id),[2,0],'changes to the football table while seated');
{const e0=c.got.filter(x=>x.t==='emote'&&x.a===c.id).length; await c.say({t:'emote',k:'wave'}); assert.equal(c.got.filter(x=>x.t==='emote'&&x.a===c.id).length,e0,'no emote while playing at a table');}
await c.say({t:'play',do:'up'}); await nap(60); reset();
console.log('emote: all fine'); process.exit(0);
