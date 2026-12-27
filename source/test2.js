// node test2.js [view,view] [nowalk]   PART=0/3 runs a third of the routes, so three can run side by side. PAGE= tests another file
const {chromium}=require('playwright'); const [PA,PN]=(process.env.PART||'0/1').split('/').map(Number), PAGE=process.env.PAGE||__dirname+'/out/walk2.html';
const VIEWS={cab:[22.35,16.9,1.65,180,-4],letters:[36,11.6,13.3,-100,-4],roof:[-22,-34,20,-42,-12],front:[14,-46,7,-10,2],arcade:[13,-6,1.7,-20,8],hall:[22.3,2,1.7,0,8],hall2:[20.5,9.8,1.7,90,6],hall3:[21,6,1.7,-75,4],lounge:[19.2,6.2,1.65,60,6],cantine:[13.6,6,1.65,66,8],cantine2:[1.5,8.6,1.65,-70,8],deckunder:[3.8,13.0,1.65,40,2],deckup:[4.2,14.4,4.4,75,-2],nurse:[36,6.2,1.65,-28,2],prayer:[42.5,13.5,4.35,50,-6],kitchen:[13.4,14.8,1.65,60,0],lobby:[22.35,11.6,1.65,10,2],mid:[24.4,14.2,4.25,160,2],
f1land:[22.35,11,6.95,180,0],f1a:[18.8,11.2,6.95,108,-4],f1b:[3.2,12,6.95,-100,-2],f1c:[5.6,11.6,6.95,75,-2],f1p:[31,8.2,6.95,-90,-2],f1p2:[37.5,11,6.95,75,0],f1m:[29.7,2.2,6.95,40,8],f2land:[22.35,11,10.2,180,0],f2a:[4,11.8,10.2,-105,-2],f2p:[31,8.6,10.2,-90,-6],f2q:[36,3.6,10.2,65,0],stair:[24.45,13.6,10.2,0,-14],f3land:[22.35,11,13.45,180,0],f3b:[18.8,14.2,13.45,70,-3],f3c:[2,14.4,13.45,-80,-2],f3l:[12.3,6.4,13.45,68,-6],roofroom:[30.9,18,16.7,180,-6],roofview:[34.5,-1.2,16.7,170,-14],f3e:[31,12.4,13.45,-118,-3],f3g:[39,5,13.45,62,-3],f3cor:[12.6,3.2,13.45,85,-2],wc:[20.3,2.4,6.95,170,-10]};
// walking routes in plan metres, each ends with the expected floor height
const W={
 'main door to hall':[[22.35,-3],[22.35,5.9],[21.65,6.4],[21.6,8.6],[22.3,10],0],
 'hall to core door':[[22.35,9.4],[22.35,12.8],0],
 'stairs ground to floor 1':[[22.35,12.8],[20.2,13.4],[20.2,18.6],[24.5,18.6],[24.5,13.6],[20.2,13.4],[20.2,18.6],[24.5,18.6],[24.5,13.6],[22.4,13.4],5.3],
 'stairs floor 1 to 2':[['z',5.3],[22.4,13.4],[20.2,13.4],[20.2,18.6],[24.5,18.6],[24.5,13.6],[22.4,13.4],8.55],
 'stairs floor 2 to 3':[['z',8.55],[22.4,13.4],[20.2,13.4],[20.2,18.6],[24.5,18.6],[24.5,13.6],[22.4,13.4],11.8],
 'back down 1 to ground':[['z',5.3],[22.4,13.4],[24.5,13.4],[24.5,18.6],[20.2,18.6],[20.2,13.4],[24.5,13.4],[24.5,18.6],[20.2,18.6],[20.2,13.4],[22.35,12.8],0],
 'floor 1 landing to both sides':[['z',5.3],[22.4,13.4],[22.35,8],[18.2,7.7],[22.3,7.7],[28,7.7],[32,9.3],[36,9.3],5.3],
 'floor 1 server room, opened by hand':[['z',5.3],[18.5,11.9],[2.2,12.4],[-.05,12.4],'door',[-.05,10.4],5.3],
 'floor 2 server room, opened by hand':[['z',8.55],[18.5,11.9],[2.2,12.4],[-.05,12.4],'door',[-.05,10.4],8.55],
 'wheelchair gate':[[22.35,3.2],[22.35,5.4],[20.9,5.67],[18.7,5.67],0],
 'straight cantine stairs up, then the second room':[[6.2,10.4],[6.2,12.1],[11.75,12.1],[11.75,13.3],[11.9,15.4],2.75],
 'straight cantine stairs down':[['z',2.75],[11.9,15.4],[11.75,13.3],[11.75,12.1],[6.2,12.1],0],
 'along the whole deck':[['z',2.75],[2.05,13.4],[13.8,13.4],[11.9,15.4],2.75],
 'floor 2 both sides':[['z',8.55],[22.4,13.4],[22.35,8],[18.2,7.7],[22.3,7.7],[28,7.7],[32,9.3],[36,9.3],8.55],
 'floor 2 blue window box':[['z',8.55],[11.4,5.3],[11.05,4.6],[11.05,-1],[11.4,-2.4],8.55],
 'floor 3 both sides':[['z',11.8],[22.4,13.4],[22.35,8],[28,7.7],[32,9.3],[36,9.3],11.8],
 'floor 3 into the open office':[['z',11.8],[22.35,8],[18,7.7],[16.7,11],[16.7,12.9],11.8],
 'floor 3 bocal':[['z',11.8],[18.5,7.7],[16.7,8.9],[12.2,8.9],[12.2,6.8],[10,7],11.8],
 'floor 3 front corridor':[['z',11.8],[18.5,7.7],[18.3,3.6],[13.2,2.75],[10,2.75],[1.9,2.75],[1.9,8],11.8],
 'hall to cantine sliding door':[[18.8,6],[12,6],0],
 'outside to cantine':[[7.1,1.5],[7.1,7],0],
 'under the deck':[[3.3,9],[3.3,12.6],[2.05,13.6],[2.05,17],0],
 'spiral stairs up':[[2.9,10.4],[-1.2,10.9],[-1.9,11.0],[-2.25,10.85],[-2.7,10.75],[-3.15,11.0],[-3.33,11.5],[-3.15,12.0],[-2.7,12.25],[-2.6,13.5],[2.05,13.7],[2.05,16.6],2.75],
 'spiral stairs down':[['z',2.75],[2.05,16.6],[2.05,13.7],[-2.6,13.5],[-2.7,12.25],[-3.15,12.0],[-3.33,11.5],[-3.15,11.0],[-2.7,10.75],[-2.25,10.85],[-1.9,11.0],[-1.2,10.9],[2.9,10.4],0],
 'ground toilets':[[18.6,7],[18.1,10.4],[17.6,13],0],
 'kitchen':[[13.2,12],[13.2,15.4],0],
 'floor 1 toilet':[['z',5.3],[22.35,6],[20.35,4.2],[20.35,1],5.3],
 'floor 1 meeting room':[['z',5.3],[31.3,7.7],[31.3,2.85],[29.4,2.85],5.3],
 'floor 2 rear meeting room':[['z',8.55],[31.4,8],[31.4,14.05],[29.4,14.05],8.55],
 'floor 1 last meeting room':[['z',5.3],[31.4,8],[31.4,16.55],[29.4,16.55],5.3],
 'floor 2 last meeting room':[['z',8.55],[31.4,8],[31.4,16.55],[29.4,16.55],8.55],
 'behind the reception desk':[[22.3,9.9],[26.8,9.3],[26.8,6],0],
 'floor 3 events area is open, no glass rooms':[['z',11.8],[27,7.7],[27,2],[29,3],[29,12],[27,14],11.8],
 'floor 1 toilets, into a cubicle':[['z',5.3],[20.35,7],[20.35,3.7],[20.48,1.66],'door',[21.35,1.66],5.3],
 'floor 2 toilets, other side':[['z',8.55],[24.35,7],[24.35,3.7],[24.22,-.2],'door',[23.35,-.2],8.55],
 'floor 3 showers':[['z',11.8],[20.35,7],[20.35,3.7],[20.48,.74],'door',[21.6,.74],11.8],
 'stairs from floor 3 to the roof and out of the door':[['z',11.8],[22.4,13.4],[20.2,13.4],[20.2,18.6],[24.5,18.6],[24.5,13.6],[22.4,13.4],[22.35,12.6],[22.35,8],[3,8],[3,17],15.05],
 'from the roof back down to floor 3':[['z',15.05],[22.35,10],[22.35,13.2],[24.5,13.4],[24.5,18.6],[20.2,18.6],[20.2,13.4],[22.4,13.4],11.8],
 'over the roof into the glass room, round its sofa and to the edge':[['z',15.05],[22.35,11],[22.35,8.6],[31.8,9.4],[31.8,13],[33.2,13.8],[33.2,17.4],[31,18.1],[30.2,17.4],[33.2,17.4],[33.2,13.8],[31.8,13],[31.8,9.4],[33,8.6],[33,1.6],[31.2,-1.2],15.05],
 'stairs down to the parking':[[22.35,12.8],[24.4,13.6],[24.4,18.7],[20.3,18.7],[20.3,13.7],[20.3,11.5],-3.5],
 'stairs from the parking up to the hall':[['z',-3.5],[20.3,11.5],[20.3,18.7],[24.4,18.7],[24.4,13.4],[22.35,12.8],0],
 'passage front to back':[[32.4,1],[32.4,19],[32.4,24],0],
 'nurse room':[[38.85,1.5],[38.85,7],[38.6,12],[37.5,15],0],
 'prayer room stairs':[[46.5,6.5],[42.5,6.6],[42.6,7.7],[43.35,13.3],[40,16],2.75],
};
const only=(process.argv[2]||'').split(',').filter(Boolean), wantShots=!only.length||only.some(n=>VIEWS[n]);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}); const p=await b.newPage({viewport:wantShots?{width:960,height:600}:{width:320,height:200}}); const er=[]; p.on('pageerror',e=>er.push(e.message)); p.on('console',m=>m.type()=='error'&&er.push(m.text()));
await p.goto('file://'+PAGE); await p.waitForFunction('window.T&&T.ready',null,{timeout:120000}); await p.evaluate(()=>{T.Q.refl=false; T.pause=true});
if(process.argv[3]!=='nowalk'){const res=await p.evaluate(([W,first])=>{const o=[];for(const [n,r] of Object.entries(W)){let q=r.slice(),z=0; const want=q.pop(); if(q[0][0]==='z')z=q.shift()[1]; const s=q.shift(); T.put([s[0],s[1],z,0]); let fail=''; for(const t of q){ if(t==='door'){T.act();for(let i=0;i<120;i++)T.step(.01,0,0,false);continue}let i=0,ok=false; for(;i<4000;i++){const c=T.pos(); if(Math.hypot(c[0]-t[0],c[1]-t[1])<.14){ok=true;break} T.aim(t[0],t[1]); T.step(.01,0,.7,false)} if(!ok){fail=`stuck going to ${t} at ${T.pos().map(x=>x.toFixed(2))}`;break}} for(let i=0;i<60&&!fail;i++)T.step(.01,0,0,false); const c=T.pos(); if(!fail&&Math.abs(c[2]-want)>.12)fail=`height ${c[2].toFixed(2)} wanted ${want}`; o.push((fail?'FAIL ':'ok   ')+n+' '+fail)} 
 if(!first)return o;
 const blocked=(n,s,to,bad)=>{T.put([...s,0]);T.aim(...to);for(let i=0;i<700;i++)T.step(.01,0,1,false);const c=T.pos();o.push((bad(c)?'FAIL ':'ok   ')+n+' '+c.map(x=>x.toFixed(2)))};
 blocked('server room door stays shut until opened',[-.05,12.6,5.3],[-.05,9],c=>c[1]<11.7); blocked('dark room door on the deck stays shut',[5.6,13.3,2.75],[5.6,17],c=>c[1]>14); for(const y of [4.8,5.6,6.3])blocked('no way through the reception desk at '+y,[24.1,y,0],[29,y],c=>c[0]>24.75); for(const [f,z] of [[1,5.3],[2,8.55]]){T.put([42.3,13.6,z,0]);T.aim(42.3,10);T.act();blocked(`locked room on floor ${f} stays shut, even after pressing E`,[42.3,13.6,z],[42.3,10],c=>c[1]<12.5);blocked(`locked room on floor ${f}, no way in from the front`,[41.5,4.6,z],[41.5,9],c=>c[1]>5.2)}
 // the wall around the roof is low, but nobody gets over it, not even with a jump
 for(const [x,y,a,b] of [[16,0,16,-9],[8,18,8,28],[-2,8,-12,8],[42.5,12,54,12]]){T.put([x,y,15.05,0]); T.aim(a,b); for(let i=0;i<500;i++){if(i%60===0)T.jump(); T.step(.01,0,1,true)} const c=T.pos(); o.push((c[2]>14.9&&c[2]<16.1?'ok   ':'FAIL ')+`the edge of the roof holds towards ${a},${b}: ${c.map(q=>q.toFixed(2))}`)}
 // elevator: call it, ride to every floor and back, walk out each time
 const run=(n,f=()=>{})=>{for(let i=0;i<n;i++){f();T.step(.01,0,0,false)}}, to=(x,y,n=900)=>{for(let i=0;i<n;i++){const c=T.pos();if(Math.hypot(c[0]-x,c[1]-y)<.12)return true;T.aim(x,y);T.step(.01,0,.7,false)}return false};
 T.put([22.35,13.6,0,0]); run(60); let bad=''; {T.aim(22.35,16);for(let i=0;i<150;i++)T.step(.01,0,1,false); if(T.pos()[1]>14.5)bad+='walked through closed doors;'} to(22.35,13.6);
 let cur=0; T.call(0); run(130); for(const f of [2,1,3,0]){ if(!to(22.35,15.9))bad+=`cannot enter at ${cur};`; T.call(f); let n=0; const H=[0,5.3,8.55,11.8]; while((Math.abs(T.L.z-H[f])>.001||T.L.door<1)&&n++<3000)T.step(.01,0,0,false); if(Math.abs(T.pos()[2]-H[f])>.08)bad+=`floor ${f} height ${T.pos()[2].toFixed(2)};`; if(!to(22.35,13.4))bad+=`cannot leave at ${f};`; run(520); cur=f; T.call(f); run(130)}
 o.push((bad?'FAIL ':'ok   ')+'elevator to floors 2, 1, 3 and ground '+bad); T.put([22.35,13.4,11.8,0]); run(30); T.call(3); let n=0; while(T.L.z<11.79&&n++<3000)T.step(.01,0,0,false); o.push((n<3000?'ok   ':'FAIL ')+`call from floor 3 arrives after ${(n/100).toFixed(1)} s`);
 T.put([32.4,18,0,0]); T.aim(28,18); for(let i=0;i<400;i++)T.step(.01,0,1,false); o.push((T.pos()[0]>30?'ok   ':'FAIL ')+'dark room door stays closed'); return o},[Object.fromEntries(Object.entries(W).filter((_,i)=>i%PN===PA)),PA===0]); console.log(res.join('\n')); if(res.some(s=>s.startsWith('FAIL ')))process.exitCode=1}
if(wantShots){await p.addStyleTag({content:'#ui,#load,#map,#pads,#st,#sit,#tip,#who,#x{display:none!important}'});
await p.waitForFunction('T.full',null,{timeout:120000});   // the pictures arrive after the start
for(const [n,v] of Object.entries(VIEWS)){if(only.length&&!only.includes(n))continue; await p.evaluate(v=>{T.pause=true;window.__v=v;const f=T.view;f(...v);if(!window.__h){window.__h=1;const raf=()=>{T.view(...window.__v);requestAnimationFrame(raf)};raf()}},v); await p.waitForTimeout(350); await p.screenshot({path:`out/f_${n}.png`})}}
if(er.length)process.exitCode=1; console.log('page errors',er); await b.close()})()
