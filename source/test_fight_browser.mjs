// Run against the existing local server. Set PLAYWRIGHT_MODULE and CHROME_PATH if needed.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url), {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true,args:[...(process.platform==='darwin'?[]:['--use-angle=swiftshader','--enable-unsafe-swiftshader']),'--disable-background-timer-throttling','--disable-renderer-backgrounding']});
try{
  const room='fight-test-'+Date.now(), url=(process.env.TEST_URL||'http://127.0.0.1:8788')+'/?room='+room;
  const pages=[];
  for(const name of ['Punch test A','Punch test B']){
    const context=await browser.newContext({viewport:{width:480,height:320}});
    await context.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
    const p=await context.newPage(); pages.push(p); p.on('pageerror',e=>console.error('Browser error:',e.message));
    await p.addInitScript(()=>{HTMLCanvasElement.prototype.requestPointerLock=()=>Promise.reject(new Error('Pointer lock disabled in multiplayer test'));window.punchMessages=[];const WS=window.WebSocket;window.WebSocket=class extends WS{constructor(...a){super(...a);this.addEventListener('message',e=>{if(typeof e.data==='string')try{const m=JSON.parse(e.data);if(m.t==='punch')window.punchMessages.push(m)}catch{}})}}});
    await p.goto(url); console.log(name+': loading campus');await p.waitForFunction(()=>window.T?.ready,null,{timeout:120000});
    console.log(name+': campus ready');await p.evaluate(()=>{T.Q.refl=false;T.R.render=()=>{}});await p.fill('#name',name);await p.click('#go');await p.waitForFunction(()=>T.crowd.live(),null,{timeout:30000});
    await p.evaluate(()=>T.disco.mine(false));
  }
  const [a,b]=pages;
  for(const p of pages)await p.waitForFunction(()=>[...T.crowd.people()].some(p=>p.now&&p.body.mesh),null,{timeout:60000});
  const place=async()=>{
    await a.evaluate(()=>T.put([21.5,-62,0,0,-16]));await b.evaluate(()=>T.put([21.5,-60.6,0,180,-16]));
    await a.waitForFunction(()=>[...T.crowd.people()].some(p=>p.now&&Math.abs(p.now.y+60.6)<.05));
    await b.waitForFunction(()=>[...T.crowd.people()].some(p=>p.now&&Math.abs(p.now.y+62)<.05));
    await a.evaluate(()=>T.go());await b.evaluate(()=>T.go());
    await a.mouse.move(240,160);await b.mouse.move(240,160);
    try{await a.waitForFunction(()=>T.fight.aimed());await b.waitForFunction(()=>T.fight.aimed())}catch(e){console.log('Aim diagnostics',await Promise.all(pages.map(p=>p.evaluate(()=>({paused:T.paused(),wet:T.wet(),pos:T.pos(),cam:T.cam.position.toArray(),pitch:T.cam.rotation.x,peek:T.menu.peek(),others:[...T.crowd.people()].map(p=>({now:p.now,drives:p.drives,hand:!!p.body.hand,pet:!!p.body.pet}))})))));throw e}
  };
  await place();
  const start=await b.evaluate(()=>T.pos());
  await a.keyboard.press('f');await a.keyboard.press('f');
  await b.waitForFunction(()=>punchMessages.length===1);
  await b.waitForFunction(y=>T.pos()[1]>y+.04,start[1]);
  assert.equal(await a.evaluate(()=>punchMessages.length),1);
  assert.deepEqual(await a.evaluate(()=>punchMessages[0]),await b.evaluate(()=>punchMessages[0]));
  await b.keyboard.press('f');await a.waitForFunction(()=>punchMessages.length===2);
  console.log('Browser checks passed: F punches, reciprocal hit, shared event, cooldown and shove.');
  await place();await a.waitForTimeout(600);
  await a.mouse.click(240,160);await b.waitForFunction(()=>punchMessages.length===3);
  console.log('Browser check passed: clicking another player punches.');
  await place();await a.keyboard.press('e');
  await b.waitForFunction(()=>T.greet.kind()==='answer');
  assert.equal(await a.evaluate(()=>punchMessages.length),3);
  console.log('Browser check passed: E still offers a handshake.');
  await b.keyboard.press('x');
  await a.evaluate(()=>T.put([21.5,-67,0,0,-10]));
  await a.waitForFunction(()=>!T.fight.aimed());await a.keyboard.press('f');await a.waitForTimeout(650);
  assert.equal(await a.evaluate(()=>punchMessages.length),3);
  console.log('Browser check passed: no punch from outside reach.');
}finally{await browser.close()}
