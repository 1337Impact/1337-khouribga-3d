// node test_door.mjs   one address cannot open lines for ever, and a whole school still gets in
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {writeFileSync,mkdirSync} from 'fs';
const esbuild=createRequire(import.meta.url)('esbuild'), at=f=>new URL(f,import.meta.url), load=async(from,to)=>{const o=await esbuild.build({entryPoints:[fileURLToPath(at(from))],bundle:true,write:false,format:'esm',plugins:[{name:'cf',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'})); b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}'}))}}]}); writeFileSync(at(to),o.outputFiles[0].text); return import(at(to))};
mkdirSync(at('out'),{recursive:true}); globalThis.WebSocketRequestResponsePair??=class{}; const {Door}=await load('server.js','out/t_door.mjs'), {onRequest}=await load('../functions/ws.js','out/t_ws.mjs'), {line,alone,FULL,RATE}=await load('door.js','out/t_door2.mjs');
const real=Date.now; let clock=1e12, asked=0, down=false; Date.now=()=>clock; const err=console.error;
// the objects of Cloudflare: one for each name, and they forget everything but their storage when they fall asleep
const kept=new Map(), doors=new Map(), DOOR={idFromName:n=>n,get:n=>({knock:async()=>{asked++; if(down)throw new Error('down'); if(!doors.has(n)){const m=kept.get(n)??new Map(); kept.set(n,m); let ready; const d=new Door({storage:{get:async k=>m.get(k),put:async(k,v)=>{m.set(k,v)},getAlarm:async()=>m.alarm??null,setAlarm:async t=>{m.alarm=t},deleteAll:async()=>m.clear()},blockConcurrencyWhile:f=>ready=f()},{}); await ready; doors.set(n,d)} return doors.get(n).knock()}})};
let inside=[]; const CAMPUS={idFromName:n=>n,get:n=>({fetch:async r=>{inside.push(r.headers.get('X-Campus-Test')); return {status:101}}})}, come=async(ip,room='campus')=>(await onRequest({env:{DOOR,CAMPUS},request:new Request('https://x.test/ws?room='+room,{headers:{Upgrade:'websocket',Origin:'https://x.test','CF-Connecting-IP':ip,'X-Campus-Test':'1'}})})).status, many=async(n,ip,room)=>{let ok=0; for(let i=0;i<n;i++)if(await come(ip,room?.(i))===101)ok++; return ok};
assert.equal(await many(200,'1.1.1.1'),200,'a whole school at once');
assert.equal(await many(1000,'2.2.2.2',i=>'room-'+i),FULL,'other rooms do not help a script'); assert.ok(asked<200+FULL+5,'and it costs nothing after that'); assert.equal(await come('3.3.3.3'),101,'nobody else notices');
clock+=60e3; const more=await many(1000,'2.2.2.2'); assert.equal(more,60*RATE,'later it goes on slowly');
clock+=1e3; doors.clear(); clock+=6e3; assert.ok(await many(100,'2.2.2.2')<20,'the address is remembered while the object sleeps');
clock+=600e3; assert.equal(await many(FULL,'2.2.2.2'),FULL,'and after ten minutes all is forgiven');
// a home has a whole range of the long addresses
let ok=0; for(let i=0;i<FULL+50;i++)if(await come('2001:db8:0:7::'+i.toString(16))===101)ok++; assert.equal(ok,FULL); assert.equal(await come('2001:db8:0:8::1'),101); assert.equal(line('::ffff:9.8.7.6'),'9.8.7.6'); assert.equal(line('2001:DB8::1'),line('2001:db8:0:0:5:6:7:8'));
// where many people share an address, the same device is not the same visitor. without the setting nowhere
for(const [ip,list,yes] of [['1.2.3.4',undefined,false],['1.2.3.4','',false],['1.2.3.4','none',true],['1.2.3.4','9.9.9.9, 1.2.3.4',false],['1.2.3.5','1.2.3.4',true],['1.2.3.77','1.2.3.*',false],['1.2.30.7','1.2.3.*',true],['2001:db8:0:7::5','2001:db8:0:7::1',false],['2001:db8:0:8::5','2001:db8:0:7::1',true],['unknown','none',false]])assert.equal(alone(line(ip),list),yes,ip+' '+list);
// when the door itself is broken, people still come in
console.error=()=>{}; down=true; assert.equal(await come('4.4.4.4'),101); console.error=err;
assert.ok(inside.every(v=>v==='0'),'and nobody switches off the check of the steps from outside');
Date.now=real; console.log('door: all fine'); process.exit(0);
