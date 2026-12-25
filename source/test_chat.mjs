// node test_chat.mjs   checks the server chat rate limiter with a fake clock
import assert from 'node:assert/strict';
import {createRequire} from 'module';
import {writeFileSync,mkdirSync} from 'fs';

const esbuild=createRequire(import.meta.url)('esbuild');
mkdirSync(new URL('out',import.meta.url),{recursive:true});
const built=await esbuild.build({
  entryPoints:[new URL('server.js',import.meta.url).pathname],
  bundle:true, write:false, format:'esm',
  plugins:[{name:'cf',setup(b){
    b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'cf',namespace:'cf'}));
    b.onLoad({filter:/.*/,namespace:'cf'},()=>({contents:'export class DurableObject{}'}));
  }}]
});
const out=new URL('out/t_server.mjs',import.meta.url);
writeFileSync(out,built.outputFiles[0].text);
const {Campus}=await import(out);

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
