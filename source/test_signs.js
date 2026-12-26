// node test_signs.js after bash pack2.sh --page. Checks the road signs: where they stand, that a click and E take you to the other place, that they wait for the dormitory, and that nobody walks through a post. SHOTS=1 also takes pictures, out/signs_*.png
const {chromium}=require('playwright'), path=require('node:path'); let bad=0; const ok=(what,yes,more='')=>{console.log(`${yes?'ok   ':'FAIL '}${what} ${more}`); if(!yes)bad++};
const LAUNCH={args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']};
async function visit(b,o){const c=await b.newContext(o), p=await c.newPage(); p.er=[]; p.on('pageerror',e=>p.er.push(e.message));
  await p.route('http://localhost/**',r=>{const f=new URL(r.request().url()).pathname; return r.fulfill({path:path.join(__dirname,'out/site',f==='/'?'index.html':f)}).catch(()=>r.abort())});
  await p.goto('http://localhost/?time=12:00'); await p.waitForFunction('window.T&&T.ready',null,{timeout:120000}); await p.evaluate(()=>{T.Q.refl=false; T.go()}); return p}
const tools=p=>({frames:n=>p.evaluate(n=>new Promise(r=>{const f=()=>n--?requestAnimationFrame(f):r(); f()}),n), pos:()=>p.evaluate('T.pos()'),
  // look at an arrow of a sign, at the middle of its word
  aim:(goal,k)=>p.evaluate(([goal,k])=>{const o=T.signs.all()[k].o.children.find(q=>q.userData.goal===goal), v=o.children[1].geometry.boundingBox??(o.children[1].geometry.computeBoundingBox(),o.children[1].geometry.boundingBox), c=v.getCenter(new T.cam.position.constructor()); o.children[1].localToWorld(c); T.lookAt(c.x,c.y,c.z)},[goal,k]),
  there:(goal,ms=60000)=>p.waitForFunction(g=>{const a=T.signs.GOALS[g].to, q=T.pos(); return Math.hypot(q[0]-a[0],q[1]-a[1])<.3&&!T.signs.busy()},goal,{timeout:ms}).then(()=>true,()=>false),
  shot:async n=>{if(process.env.SHOTS==='1')await p.screenshot({path:`out/signs_${n}.png`})}});
(async()=>{const b=await chromium.launch(LAUNCH); try{
  const p=await visit(b,{viewport:{width:640,height:400}}), {frames,pos,aim,there,shot}=tools(p), hint=()=>p.evaluate(()=>{const h=document.querySelector('#hint'); return h.hidden?'':h.textContent});
  // the places
  const on=await p.evaluate(()=>{const s=T.signs.all()[0], [x,y]=T.START; return [s.x-x,s.y-y,T.nature.waterAt(s.x,-s.y)]}); ok('the first sign stands left of the start, beside the pool',on[0]<-2&&on[0]>-5&&Math.abs(on[1])<2&&on[2]===null,on.join());
  // before the dormitory is there
  const early=await p.evaluate(()=>{const was=T.furnished; T.furnished=false; const o=T.signs.all()[0].o.children.find(q=>q.userData.goal==='dorms'), c=o.position.clone().applyMatrix4(T.signs.all()[0].o.matrixWorld); T.lookAt(c.x,c.y,c.z); T.draw(); T.signs.click(0,0); const r=[T.signs.busy(),document.querySelector('#note').textContent]; T.furnished=was; return r}); ok('it waits until the dormitory has loaded',!early[0]&&/loading/.test(early[1]),early.join());
  await p.waitForFunction('T.furnished',null,{timeout:120000});
  // to the dormitory with a click, back with E
  await p.evaluate(()=>T.put(T.START)); await frames(4); ok('no hint until you look at an arrow',!/school|dormitory/.test(await hint()),await hint());
  await aim('dorms',0); await frames(4); ok('the hint names the dormitory',await hint()==='Press E or click to go to the dormitory',await hint()); await shot('start');
  await p.mouse.click(320,200); ok('a click on Dormitory takes you there',await there('dorms'),(await pos()).map(x=>x.toFixed(1)).join()); await frames(6);
  ok('E works at once at the sign there',await hint()==='Press E or click to go to the school',await hint()); await shot('dorms');
  await p.keyboard.press('e'); ok('E takes you to the front of the school',await there('school'),(await pos()).map(x=>x.toFixed(1)).join()); await frames(4); ok('and the hint is gone',!/go to/.test(await hint())); await shot('school');
  // School at the start
  await p.evaluate(()=>T.put(T.START)); await frames(3); await aim('school',0); await frames(4); await p.mouse.click(320,200); ok('a click on School takes you to the front of the school',await there('school'));
  // you land on free ground and can walk on in every direction
  const free=await p.evaluate(()=>{T.pause=true; const o=[]; for(const g in T.signs.GOALS){const a=T.signs.GOALS[g].to; for(let h=0;h<360;h+=45){T.put([a[0],a[1],a[2],h]); for(let i=0;i<60;i++)T.step(.01,0,1,false); const q=T.pos(), d=Math.hypot(q[0]-a[0],q[1]-a[1]); if(d<1.2||Math.abs(q[2])>.1)o.push(g+' '+h+' '+d.toFixed(2)+' '+q[2].toFixed(2))}} return o}); ok('there is room where you land',!free.length,free.join(' | '));
  const post=await p.evaluate(()=>T.signs.all().map(s=>{T.put([s.x+1.5,s.y+.02,0,0]); T.aim(s.x,s.y); let m=9; for(let i=0;i<150;i++){T.step(.01,0,1,false); const q=T.pos(); m=Math.min(m,Math.hypot(q[0]-s.x,q[1]-s.y))} return m})); ok('nobody walks through a post',post.every(m=>m>.3),post.map(m=>m.toFixed(2)).join());
  const away=await p.evaluate(()=>{T.pause=false; const s=T.signs.all()[1]; T.put([s.x+2,s.y,0,-90]); return 0}); void away; await frames(4); ok('not with your back to the sign',!/go to/.test(await hint()),await hint()); const q0=await pos(); await p.keyboard.press('e'); await p.waitForTimeout(500); const q1=await pos(); ok('and E does nothing then',Math.hypot(q1[0]-q0[0],q1[1]-q0[1])<.3);
  ok('no errors',!p.er.length,p.er.join(' | ')); await p.context().close();
  // a finger
  const f=await visit(b,{viewport:{width:390,height:780},hasTouch:true,isMobile:true}), t=tools(f); await f.waitForFunction('T.furnished',null,{timeout:120000}); await t.shot('phone'); await t.aim('dorms',0); await t.frames(4); ok('a phone says tap',/^Tap here to go to the dormitory/.test(await f.textContent('#hint')),await f.textContent('#hint')); await f.touchscreen.tap(195,390); ok('a tap on Dormitory takes you there',await t.there('dorms')); await t.frames(4); await t.shot('phone_dorms'); await f.tap('#hint'); ok('a tap on the hint takes you back to the school',await t.there('school')); ok('no errors on a phone',!f.er.length,f.er.join(' | '));
  }catch(e){ok('the test ran to its end',false,e.message.slice(0,300))} await b.close(); process.exit(bad?1:0)})();
