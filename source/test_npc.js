// node test_npc.js after bash pack2.sh --page. Checks the member of staff in the bocal: when he loads, his height, his round, your punches and how he falls. pictures go to out/npc_*.png
const {chromium}=require('playwright'), path=require('node:path'); let bad=0; const ok=(what,yes,more='')=>{console.log(`${yes?'ok   ':'FAIL '}${what} ${more}`); if(!yes)bad++};
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}), p=await b.newPage({viewport:{width:560,height:360}}), er=[], asked=new Set(); p.on('pageerror',e=>er.push(e.message));
  try{
  await p.route('http://localhost/**',r=>{const f=new URL(r.request().url()).pathname; asked.add(path.basename(f).split('.')[0]); return r.fulfill({path:path.join(__dirname,'out/site',f==='/'?'index.html':f)})});
  await p.goto('http://localhost/'); await p.waitForFunction('T.ready',null,{timeout:120000}); await p.click('#go'); await p.evaluate(()=>{T.Q.refl=false}); const n=k=>p.evaluate(k=>T.npc.debug.s[k],k), frames=n=>p.evaluate(n=>new Promise(r=>{const f=()=>n--?requestAnimationFrame(f):r();f()}),n);
  ok('he does not load on the ground floor',!await p.evaluate('!!T.npc.debug.man')&&!asked.has('people_tops_hoodie'));
  // the way he walks: no walls and no furniture on it
  await p.evaluate(()=>T.put([10,7,11.8,0])); await p.waitForFunction('T.npc.debug.ready',null,{timeout:120000});
  const way=await p.evaluate(()=>{const R=T.npc.debug.ROUND, o=[]; for(let i=0;i<R.length;i++){const a=R[i], b=R[(i+1)%R.length], m=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.1); for(let k=0;k<=m;k++){const x=a[0]+(b[0]-a[0])*k/m, y=a[1]+(b[1]-a[1])*k/m; if(!T.npc.free(x,y))o.push([x.toFixed(1),y.toFixed(1)].join())}} return o}); ok('his round is free',!way.length,way.slice(0,8).join(' '));
  const tall=await p.evaluate(()=>T.npc.debug.man.height*T.npc.debug.man.root.scale.y); ok('he is 1.50 m tall',Math.abs(tall-1.5)<.005,tall.toFixed(3));
  const start=[await n('x'),await n('y')]; await p.evaluate(()=>T.put([16.5,4.5,11.8,0])); await p.waitForFunction(([x,y])=>Math.hypot(T.npc.debug.s.x-x,T.npc.debug.s.y-y)>.8,start,{timeout:60000}); ok('he walks his round',true);
  // stand d metres in front of him and look at him, or away from him
  const stand=(d,away)=>p.evaluate(([d,away])=>{const s=T.npc.debug.s; Object.assign(s,{x:10.6,y:9.2,mode:'meet',wait:0,push:[0,0]}); T.put([10.6+d,9.2,11.8,away?-90:90,-8])},[d,away]);
  const shot=async(name)=>{await p.evaluate(()=>{for(const q of ['#in','#side','#tip'])document.querySelector(q)?.style.setProperty('visibility','hidden')}); await p.screenshot({path:`out/npc_${name}.png`})};
  await stand(1.3); await frames(12); ok('you can aim at him',await p.evaluate('T.npc.aimed()')); ok('the hint says so',/punch/.test(await p.textContent('#hint')),await p.textContent('#hint')); await p.waitForTimeout(1200); await shot('talk'); await p.evaluate(()=>{T.npc.debug.s.said=0}); await p.waitForTimeout(4500); await shot('cross');
  await stand(1.3,true); await frames(4); ok('not when you look away',!await p.evaluate('T.npc.aimed()')); await stand(2.6); await frames(4); ok('not from far away',!await p.evaluate('T.npc.aimed()')); const none=await p.evaluate(()=>{T.act(); return T.npc.debug.s.hits}); ok('no punch from there',none===0);
  // through a click and through E
  await stand(1.2); await frames(6); await p.mouse.click(280,180); await p.waitForFunction('T.npc.debug.s.hits===1',null,{timeout:20000}); ok('a click punches',true); await shot('hit');
  await stand(1.2); await p.waitForTimeout(600); await frames(4); await p.keyboard.press('e'); await p.waitForFunction('T.npc.debug.s.hits===2',null,{timeout:20000}); ok('E punches',true);
  await stand(1.2); await p.waitForTimeout(600); await frames(4); await p.evaluate(()=>{T.act(); T.act(); T.act()}); await p.waitForFunction('T.npc.debug.s.hits>=3',null,{timeout:20000}); await p.waitForTimeout(900); await frames(4); ok('three quick clicks are one punch',await n('hits')===3,await n('hits'));
  for(let i=3;i<6;i++){await stand(1.2); await p.waitForTimeout(600); await frames(4); await p.evaluate('T.act()'); await p.waitForFunction(i=>T.npc.debug.s.hits>i||T.npc.debug.s.mode==='down',i,{timeout:20000})}
  ok('he falls after six',await n('mode')==='down'); await p.waitForFunction('T.npc.debug.s.wait>1.5',null,{timeout:30000}); await p.evaluate(()=>{const s=T.npc.debug.s; T.lookAt(s.x-.6,12.1,-s.y)}); await frames(3); await shot('down'); ok('nobody hits him on the floor',!await p.evaluate('T.npc.aimed()'));
  await p.waitForFunction("T.npc.debug.s.mode!=='down'",null,{timeout:60000}); ok('he gets up again',await n('hits')===0); await frames(3); await shot('up');
  // the fist, and the wall behind him
  await stand(1.2); await p.waitForTimeout(500); await frames(4); await p.evaluate(()=>{T.act()}); await p.waitForFunction('T.npc.debug.fist.visible',null,{timeout:20000}); ok('your fist shows',true);
  const inside=await p.evaluate(()=>T.npc.free(T.npc.debug.s.x,T.npc.debug.s.y)); ok('he stands in the open',inside);
  // you cannot walk through him, and chairs still work beside him
  const pass=await p.evaluate(()=>{T.pause=true; T.npc.debug.s.mode='meet'; Object.assign(T.npc.debug.s,{x:10.6,y:9.2}); T.put([11.7,9.2,11.8,90]); for(let i=0;i<150;i++)T.step(.01,0,1,false); T.pause=false; const q=T.pos(); return Math.hypot(q[0]-10.6,q[1]-9.2)}); ok('he is solid',pass>.4,pass.toFixed(2));
  await p.evaluate(()=>{Object.assign(T.npc.debug.s,{x:12.1,y:11.2,mode:'walk'}); const c=T.chair.all().filter(q=>Math.abs(q.z-11.8)<.1&&q.x<9&&q.x>5&&q.y<10&&q.y>7)[0]; T.put([c.x+1,c.y,11.8,90]); T.draw(); T.lookAt(c.x,c.z+c.h,-c.y)}); await p.waitForFunction('T.chair.aimed()',null,{timeout:20000}); await p.keyboard.press('e'); await p.waitForFunction('T.chair.on()',null,{timeout:20000}); ok('a chair still works',true);
  const log=await p.evaluate('T.sound.log'); ok('sounds',log['punch swing']>0&&log['punch hit']>0&&log['punch fall']>0,JSON.stringify(log))
  }catch(e){ok('ran to the end',false,e.message.split('\n')[0])} ok('no errors',!er.length,er.join(' | ')); await b.close(); process.exit(bad?1:0)})()
