// node test_out.js   walks round the outside, then tries to get into the water, into the neighbours and off the site. x to the right of the 1337 front, y into the building
const {chromium}=require('playwright'), PAGE=process.env.PAGE||__dirname+'/out/walk2.html';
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
const NO={'south pool':[[17,-14.8],[17,-30],(x,y)=>y<-17],'north pool':[[34,-14.6],[33,-30],(x,y)=>y<-17.4],'water channel':[[-30,-26],[-30,-38],(x,y)=>y<-27.9],'west building':[[-60,-8],[-60,10],(x,y)=>y>2.4],'east building':[[-40,-50],[-43,-80],(x,y)=>y<-68.9],'off the site to the north':[[60,-30],[110,-30],(x,y)=>x>80],'off the site to the south':[[-120,-30],[-170,-30],(x,y)=>x<-146]};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:320,height:200}}),er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push(m.text()));
await p.goto('file://'+PAGE);await p.waitForFunction('window.T&&T.ready',null,{timeout:120000});await p.evaluate(()=>{T.pause=true});
const o=await p.evaluate(([W,NO])=>{const o=[],f=c=>c.map(x=>x.toFixed(1)).join(', ');for(const n in W){let q=[...W[n]],h=0,end=typeof q.at(-1)==='number'?q.pop():0; if(q[0][0]==='z')h=q.shift()[1]; const s=q.shift(); T.put([...s,h,0]);let bad='';for(const t of q){let i=0,last=1e9,side=0;for(;i<9000;i++){const c=T.pos(),d=Math.hypot(c[0]-t[0],c[1]-t[1]);if(d<.4)break;T.aim(t[0],t[1]);if(i%60===0){side=last-d<.3?(side||1)*-1.0:0;last=d}T.step(.01,side*.8,1,false)}if(i===9000){bad='stuck at '+f(T.pos())+' on the way to '+t;break}}const z=T.pos()[2];if(!bad&&Math.abs(z-end)>.12)bad='height '+z;o.push((bad?'FAIL ':'ok   ')+n+' '+bad)}
for(const n in NO){const [s,t,fn]=NO[n],bad=eval(fn);T.put([...s,0,0]);for(let i=0;i<2600;i++){T.aim(t[0],t[1]);T.step(.01,0,1,true)}const c=T.pos();o.push((bad(c[0],c[1])||c[2]<-.4?'FAIL ':'ok   ')+'cannot walk into: '+n+', stopped at '+f(c))}return o},[W,Object.fromEntries(Object.entries(NO).map(([k,v])=>[k,[v[0],v[1],v[2].toString()]]))]);
console.log(o.join('\n'));console.log('page errors',er);await b.close()})()
