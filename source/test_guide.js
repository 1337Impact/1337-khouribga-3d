// node test_guide.js   the button Go: walks from many places to somebody and says if you got there. PART=0/3 runs a third of the routes. PAGE= tests another file
const {chromium}=require('playwright'), [PA,PN]=(process.env.PART||'0/1').split('/').map(Number), PAGE=process.env.PAGE||__dirname+'/out/walk2.html';
// from, to, and what is special. positions are plan metres
const W={
 'start to the hall':[[21.5,-59,0],[21.6,8.6,0]], 'start to floor 1':[[21.5,-59,0],[36,9.3,5.3]], 'start to the bocal on floor 3':[[21.5,-59,0],[10,7,11.8]], 'start to the roof':[[21.5,-59,0],[3,17,15.05]],
 'floor 3 to the parking':[[1.9,8,11.8],[20.3,11.5,-3.5]], 'start to the back of the parking':[[21.5,-59,0],[10,9,-3.5]], 'parking to floor 2':[[10,9,-3.5],[36,9.3,8.55]],
 'start to the student residence':[[21.5,-59,0],[169.9,-321.9,0]], 'student residence to floor 1':[[169.9,-321.9,0],[36,9.3,5.3]], 'hall to the deck':[[21.6,8.6,0],[11.9,15.4,2.75]], 'hall to the prayer room':[[21.6,8.6,0],[40,16,2.75]],
 'a server room with a shut door':[[18.5,11.9,5.3],[-.05,9.4,5.3]], 'a cubicle':[[22.35,8,5.3],[21.35,1.66,5.3]], 'into the pool':[[21.5,-59,0],[17,-20,-.5]], 'out of the pool':[[17,-20,-.5],[21.6,8.6,0]], 'in the elevator on floor 2':[[21.6,8.6,0],[22.35,15.9,8.55]],
 'somebody who walks away':[[21.5,-59,0],[21.5,-40,0],'walks'], 'somebody in a locked room':[[36,9.3,5.3],[42.3,10,5.3],'locked'], 'somebody who leaves':[[21.5,-59,0],[21.6,8.6,0],'leaves'], 'next to you':[[27,-13,0],[27,-11.9,0]]};
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}), p=await b.newPage({viewport:{width:400,height:300}}), er=[]; let bad=0; p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+PAGE); await p.waitForFunction('window.T&&T.ready',null,{timeout:120000}); await p.evaluate(()=>{T.pause=true});
for(const [n,[from,to,how]] of Object.entries(W).filter((_,i)=>i%PN===PA)){const r=await p.evaluate(([from,to,how])=>{const G=T.guide, h=G.now().h; let him={x:to[0],y:to[1],z:to[2],car:false}, said='', met=false, t=0, work=0, slow=0; h.who=()=>him; h.say=s=>said=s; h.open=d=>{d.on=true};
  for(const d of T.dyn)if(d.man)d.on=false; T.put([...from,0]); for(let i=0;i<100;i++)T.step(.01,0,0,false); G.go(1,'Amina'); const D=1/30;
  for(;t<240&&G.on();t+=D){const a=performance.now(); G.update(D); const c=performance.now()-a; work+=c; slow=Math.max(slow,c); if(G.now().state==='greet')met=true; for(let i=0;i<3;i++){const s=G.steer(D/3); T.step(D/3,...(s??[0,0,false]))} if(how==='walks'&&t<25)him.y+=1.4*D; if(how==='leaves'&&t>3)him=undefined}
  const m=T.pos(), q=him??{x:to[0],y:to[1],z:to[2]}; return {met,said,t,work,slow,on:G.on(),line:!document.querySelector('#to').hidden,d:Math.hypot(q.x-m[0],q.y-m[1]),dz:Math.abs(q.z-m[2]),m}},[from,to,how]);
 const ok=!r.on&&!r.line&&(how==='locked'?!r.met&&/close as you can|no way/.test(r.said):how==='leaves'?!r.met&&r.t<4:r.met&&r.d<2.8&&r.dz<1.2); if(!ok)bad++;
 console.log((ok?'ok   ':'FAIL ')+n,`${r.t.toFixed(0)} s, ends ${r.d.toFixed(1)} m away at ${r.m.map(v=>v.toFixed(1))}, search ${r.work.toFixed(0)} ms, at most ${r.slow.toFixed(0)} in a frame`,r.said)}
if(er.length)bad++; console.log('page errors',er,bad?bad+' failed':'all ok'); await b.close(); process.exit(bad?1:0)})()
