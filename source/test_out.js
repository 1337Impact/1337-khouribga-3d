// node test_out.js   walks round the outside, jumps, gets into the water and out again, then tries to get into the neighbours and off the site. x to the right of the 1337 front, y into the building
const {startSiteServer,launchBrowser,campusUrl}=require('./test_lib'), PAGE=process.env.PAGE||'', wayOnly=process.argv[2]==='way';
const W={
 'main door to the far end of the pools':[[22.3,-3],[21.9,-14.7],[5,-14.9],[3.4,-19],[16.6,-60],[30,-61.5]],
 'between the two pools':[[29,-14.8],[29,-20],[26.2,-52]],
 'garden, from the pools to the avenue':[[2,-20],[-21,-26.6],[-44,-25],[-80,-22],[-112,-19],[-128,-20]],
 'down the two steps into the garden':[[2,-20],[-9,-26.5],[-16,-28],-.34],
 'up the steps on the west side':[['z',-.34],[-36.4,-26.5],[-37,-10.8],-.02],
 'over the water on the zigzag path and back':[['z',-.34],[-40.7,-35],[-47.6,-23.5],[-40.7,-35],-.34],
 'along the gravel beside the west building':[[-19.5,-7.5],[-60,-7.5],[-126,-7.8]],
 'along the gravel beside the east building':[[1.5,-62.5],[-50,-53.2],[-112,-42]],
 'across the gravel, between the round tables':[[8.4,-14.6],[8.4,-3.2],[1.2,-3.2],-.02],
 'round the back of the west building':[[-17,-8],[-14,8],[-20,22.5],[-60,24],[-120,24]],
 'behind the east building':[[20,-72],[17,-99],[-20,-103],[-60,-90]],
 'under the arcade of the west building':[[-20,-6],[-24,-4.2],[-35.5,-3.9]],
};
// the student residence, in the site metres of site_plan/home.py
const S=(x,y)=>[(x-12.24)*.1187+(y+23.54)*.9929,(x-12.24)*-.9929+(y+23.54)*.1187];
Object.assign(W,{
 'from the pools over the roundabout to the gate of the residence':[[21.5,-59],S(150,-2),S(174,-8),S(200,-6),S(228,40),S(247,49),S(253,57)],
 'residence, from the gate past the restaurant to the middle':[S(253,57),S(262,66),S(275,76),S(284,86),S(300,88),S(335,82),S(352,104),S(380,102),S(405,95)],
 'residence, from the middle to the containers and the courts':[S(405,95),S(440,93),S(476,78),S(492,72),S(510,48),S(540,8)],
 'residence, onto the football pitch':[S(530,64.6),S(553.6,58.7),S(556,66),S(562,76)],
 'residence, the road along the fence and in by the east gate':[S(247,46),S(300,52),S(400,30),S(470,13),S(541,-12),S(545.6,-7.6),S(549,2)],
 'residence, round the north west building':[S(262,75),S(281,100),S(285,150),S(268,172)],
});
// start, a point in the water, a point on the far side, height of the floor under water, height of the ground
const WET={'south pool':[[17,-14.8,0],[17,-22],[17,-12],-.5,-.02],'north pool':[[34,-14.6,0],[33,-22],[42,-24],-.5,-.02],'water channel':[[-30,-26,-.34],[-30,-30],[-30,-34.5],-.76,-.34]};
const NO={'west building':[[-60,-8],[-60,10],(x,y)=>y>2.4],'east building':[[-40,-50],[-43,-80],(x,y)=>y<-68.9],'off the site to the north':[[60,-30],[110,-30],(x,y)=>x>80],'off the site to the south':[[-120,-30],[-170,-30],(x,y)=>x<-146],
 'residence, the bar by the road':[S(440,85),S(430,40),(x,y)=>Math.abs((x-S(430,62)[0]))<4],'residence, the restaurant':[S(335,82),S(306,109),(x,y)=>Math.hypot(x-S(306,109)[0],y-S(306,109)[1])<9],
 'residence, over the north wall':[S(500,115),S(505,160),(x,y)=>x>S(500,128)[0]],'residence, off the end of the avenue':[S(546,-14),S(640,-60),(x,y)=>y<-575],'residence, across the avenue':[S(400,26),S(390,-60),(x,y)=>x<S(400,12)[0]]};
(async()=>{const sv=PAGE?null:await startSiteServer(), b=await launchBrowser(), p=await b.newPage({viewport:{width:320,height:200}}), er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push(m.text()));
const baseUrl=PAGE?'file://'+PAGE:campusUrl(sv.url);
await p.goto(baseUrl);await p.waitForFunction('window.T&&T.ready',null,{timeout:120000});await p.evaluate(()=>{T.pause=true});
const o=wayOnly?[]:await p.evaluate(([W,NO,WET,at])=>{const S=eval(at);const o=[],f=c=>c.map(x=>x.toFixed(1)).join(', ');for(const n in W){let q=[...W[n]],h=0,end=typeof q.at(-1)==='number'?q.pop():0; if(q[0][0]==='z')h=q.shift()[1]; const s=q.shift(); T.put([...s,h,0]);let bad='';for(const t of q){let i=0,last=1e9,side=0;for(;i<9000;i++){const c=T.pos(),d=Math.hypot(c[0]-t[0],c[1]-t[1]);if(d<.4)break;T.aim(t[0],t[1]);if(i%60===0){side=last-d<.3?(side||1)*-1.0:0;last=d}T.step(.01,side*.8,1,false)}if(i===9000){bad='stuck at '+f(T.pos())+' on the way to '+t;break}}const z=T.pos()[2];if(!bad&&Math.abs(z-end)>.12)bad='height '+z;o.push((bad?'FAIL ':'ok   ')+n+' '+bad)}
const run=(n,fx,fy,r)=>{for(let i=0;i<n;i++)T.step(.01,fx,fy,r)};
for(const n in WET){const [s,a,b,deep,dry]=WET[n];let bad='';T.put([...s,0]);run(30,0,0,false);const k=T.ev.splash,w=T.ev.steps;for(let i=0;i<900&&Math.hypot(T.pos()[0]-a[0],T.pos()[1]-a[1])>.4;i++){T.aim(...a);T.step(.01,0,1,false)}let c=T.pos();if(T.wet()===null||Math.abs(c[2]-deep)>.06)bad+='not in the water at '+f(c)+';';if(T.ev.splash!==k+1)bad+=(T.ev.splash-k)+' splashes instead of 1;';if(T.ev.steps<=w)bad+='no wading;';for(let i=0;i<2500&&Math.hypot(T.pos()[0]-b[0],T.pos()[1]-b[1])>.4;i++){T.aim(...b);T.step(.01,0,1,false)}run(60,0,0,false);c=T.pos();if(T.wet()!==null||Math.abs(c[2]-dry)>.06)bad+='did not climb out, at '+f(c);o.push((bad?'FAIL ':'ok   ')+'into the '+n+' and out on foot '+bad)}
{T.put([21.5,-59,0,0]);run(60,0,0,false);const z=T.pos()[2];T.jump();let m=0,n=0;for(;n<200;n++){T.step(.01,0,0,false);m=Math.max(m,T.pos()[2]-z);if(n>10&&Math.abs(T.pos()[2]-z)<.005)break}o.push((m>.5&&m<.65&&n<75?'ok   ':'FAIL ')+`a jump is ${m.toFixed(2)} m high and takes ${(n/100).toFixed(2)} s`);
 T.jump();run(12,0,0,false);T.jump();let q=0;for(let i=0;i<40;i++){T.step(.01,0,0,false);q=Math.max(q,T.pos()[2]-z)}o.push((q<.65?'ok   ':'FAIL ')+'no second jump in the air');
 T.put([17,-16,0,180]);run(40,0,0,false);const s=T.ev.splash;T.aim(17,-30);run(12,0,1,true);T.jump();let far=0;for(let i=0;i<150;i++){T.step(.01,0,1,true);if(T.wet()!==null){far=-16-T.pos()[1];break}}o.push((far>1&&T.ev.splash===s+1?'ok   ':'FAIL ')+`a running jump lands in the pool after ${far.toFixed(1)} m`);
 const g=T.nature.debug.bits;o.push((g>100?'ok   ':'FAIL ')+g+' drops in the air after it')}
for(const n in NO){const [s,t,fn]=NO[n],bad=eval(fn);T.put([...s,0,0]);for(let i=0;i<2600;i++){T.aim(t[0],t[1]);T.step(.01,0,1,true)}const c=T.pos();o.push((bad(c[0],c[1])||c[2]<-.4?'FAIL ':'ok   ')+'cannot walk into: '+n+', stopped at '+f(c))}return o},[W,Object.fromEntries(Object.entries(NO).map(([k,v])=>[k,[v[0],v[1],v[2].toString()]])),WET,S.toString()]);
// the pointer on the map: at the school it shows the residence, there it shows the school, and it lies at the top when you look that way
o.push(...await p.evaluate(()=>{const e=document.querySelector('#way'),m=document.querySelector('#map').getBoundingClientRect(),o=[];const look=(what,put,to,at,h=0)=>{T.pause=true;if(put)T.put([...put,h,0]);T.aim(...at);T.draw();const [x,y]=T.pos(),pn=performance.now;let t=pn.call(performance);performance.now=()=>t+=100;try{for(let i=0;i<20;i++)T.way.show(x,y,Math.atan2(x-at[0],at[1]-y))}finally{performance.now=pn}
const r=e.querySelector('.drop').getBoundingClientRect(),dx=r.x+r.width/2-m.x-m.width/2,dy=r.y+r.height/2-m.y-m.height/2,shown=[...e.querySelectorAll('.school,.dorms')].filter(g=>getComputedStyle(g).display!=='none').map(g=>g.classList[0]).join();
o.push((e.dataset.to===to&&shown===to&&Math.abs(dx)<3&&dy<-40?'ok   ':'FAIL ')+'pointer '+what+' shows '+shown+', '+dx.toFixed(0)+' '+dy.toFixed(0)+' px from the middle')};
const D=[165,-345],S=[22,-3];look('at the pools',[21.5,-59,0],'dorms',D);look('inside the school',[20,8,0],'dorms',D);look('on the way there',[90,-150,0],'dorms',D);look('in the residence',[169.9,-321.9,0],'school',S);look('on the way back',[90,-150,0],'school',S);look('at the front door again',[22,-6,0],'dorms',D);return o}));
// everybody online beyond the map gets an arrow in the colour of their dot. it points at them, even when it moves aside for another one
o.push(...await p.evaluate(()=>{const o=[],e=document.querySelector('#way'),reach=T.map.reach,P=(id,x,y)=>({id,look:id,now:{x,y,z:0}}),A=()=>[...e.querySelectorAll('.others>g')];let who=[];const say=(ok,what)=>o.push((ok?'ok   ':'FAIL ')+what);T.way.init(e,{people:()=>who,reach});
const draw=(x,y,h=0)=>{T.put([x,y,0,h,0]);T.draw();const pn=performance.now;let t=pn.call(performance);performance.now=()=>t+=100;try{for(let i=0;i<20;i++)T.way.show(x,y,h*Math.PI/180)}finally{performance.now=pn}},aim=g=>{const m=g.querySelector('path').getScreenCTM();return Math.atan2(-m.c,m.d)*180/Math.PI},mid=g=>{const m=g.getCTM();return [m.e,m.f]},dir=(q,h)=>Math.atan2(q.now.x-T.pos()[0],q.now.y-T.pos()[1])*180/Math.PI+h,off=(a,b)=>Math.abs(((a-b)%360+540)%360-180);
who=[P(1,21.5,-49),P(2,170,-330),P(3,166,-345),P(4,-100,-20),P(5,20,200)];
for(const h of [0,130]){draw(21.5,-59,h);const g=A(),far=[who[3],who[4],P(9,168,-337.5)],num=g.map(a=>a.textContent).join(''),miss=Math.max(...far.map(q=>Math.min(...g.map(a=>off(aim(a),dir(q,h)))))),M=[...g.map(mid),mid(e.querySelector('.pin'))],gap=Math.min(...g.flatMap((_,i)=>M.slice(i+1).map(b=>Math.hypot(M[i][0]-b[0],M[i][1]-b[1]))));
say(g.length===3&&num==='2'&&miss<1,'two people far apart get an arrow each, two in one direction share one with a '+num+', '+miss.toFixed(1)+' degrees off');say(gap>8,'no arrow covers another, '+gap.toFixed(0)+' px apart')}
who=[P(1,21.5,-49)];draw(21.5,-59);say(!A().length,'nobody beyond the map, no arrow');who=Array.from({length:31},(_,i)=>P(i,165+i,-340));draw(21.5,-59);say(A().length===1&&A()[0].textContent==='31','31 people in one place share one arrow with a '+A()[0].textContent);who=who.map((p,i)=>P(i,21.5+300*Math.sin(i/31*6.283),-59+300*Math.cos(i/31*6.283)));draw(21.5,-59);say(A().length===31&&!A().some(a=>a.textContent),'31 people all around get '+A().length+' arrows');T.way.init(e,{people:()=>[],reach});draw(21.5,-59);say(!A().length,'and they go when everybody leaves');return o}));
// /dormitory, here #dormitory: you start in front of the student residence, it already stands there, and you can walk off
await p.goto('about:blank');await p.goto(PAGE?'file://'+PAGE+'#dormitory':campusUrl(sv.url,{hash:'dormitory'}));await p.waitForFunction('window.T&&T.ready',null,{timeout:120000});o.push(await p.evaluate(()=>{T.pause=true;let home=false;T.sc.traverse(m=>{if(/^0.Home/.test(m.name))home=true});const a=T.pos();for(let i=0;i<300;i++)T.step(.01,0,1,false);const b=T.pos(),d=Math.hypot(b[0]-a[0],b[1]-a[1]);return(home&&Math.hypot(a[0]-169.9,a[1]+321.9)<.1&&d>3&&Math.abs(b[2])<.1?'ok   ':'FAIL ')+'/dormitory starts at the student residence, 3 seconds of walking make '+d.toFixed(1)+' m'}));
if(o.some(s=>s.startsWith('FAIL '))||er.length)process.exitCode=1;console.log(o.join('\n'));console.log('page errors',er);await b.close();sv?.close()})()
