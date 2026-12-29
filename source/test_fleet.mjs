// node test_fleet.mjs   several pages share the vehicles over a slow and uneven line, without a browser and without waiting. it uses the real rules of fleet.js and the real driving of ride.js
import {createRequire} from 'module'; import {readFileSync,writeFileSync,mkdirSync} from 'fs';
const need=createRequire(import.meta.url); mkdirSync(new URL('out',import.meta.url),{recursive:true}); const load=async n=>{const o=need('esbuild').transformSync(readFileSync(new URL(n,import.meta.url),'utf8'),{format:'esm'}); const f=new URL('out/t_'+n.replace('.js','.mjs'),import.meta.url); writeFileSync(f,o.code); return import(f)};
writeFileSync(new URL('out/lift.js',import.meta.url),need('esbuild').transformSync(readFileSync(new URL('lift.js',import.meta.url),'utf8'),{format:'esm'}).code);   // fleet.js imports HZ from lift.js, and out/ is where the transformed files meet
const {Ride,World,bounce,plan,meet}=await load('ride.js'), {Fleet,Garage,ROW,PARKED}=await load('fleet.js');
const FLOOR=-3.5, BAY=i=>[PARKED[i][2],PARKED[i][3],FLOOR];   // where somebody stands in the bay of car i: [x, north, height], the floor is the parking of lift.js
const SAME=.025;   // a car on its brakes creeps a few millimetres a second, and the page tells it every 2 cm
let bad=0; const say=(ok,s)=>{if(!ok)bad++; console.log((ok?'ok   ':'FAIL ')+s)}, H=1/240, P=(x,y,z)=>({x,y,z}), far=300;
// A driver can sit still indefinitely. Only a continuous vacancy counts.
{
  const g=new Garage(), seat=(id,on,t)=>{g.seat(id,{i:0,on},t,BAY(0)); return g.nextReturn(t)};
  say(seat(1,true,0)===Infinity&&seat(1,false,500000)===620000,'a stopped driver has no timer and leaving starts two minutes');
  say(!g.expired(619999).length&&seat(2,true,619999)===Infinity&&!g.expired(700000).length,'another driver cancels the return');
  g.left(2,700000); g.nextReturn(700000);
  const restored=new Garage(structuredClone(g.c)); restored.wake(new Set());
  say(restored.nextReturn(810000)===820000&&restored.expired(820000)[0]===0&&!restored.list().length,'disconnect starts a full countdown that survives sleep and clears the car for newcomers')
}
let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const floor=[{a:P(-far,0,-far),b:P(-far,0,far),c:P(far,0,far)},{a:P(-far,0,-far),b:P(far,0,far),c:P(far,0,-far)}], solid={getCapsuleTriangles:(c,T)=>T.push(...floor)};
const SHAPE={front:1.35,rear:-1.4,track:.755,r:.33}, HOME=[['m4',0,0],['golf',6,0],['getz',12,0]];
for(const kind of ['moto','bike']){
  const i=PARKED.findIndex(([k])=>k===kind), g=new Garage();
  const all=PARKED.map(([k,,x,z,yaw])=>({r:new Ride(k,SHAPE),home:[x,0,-z,yaw*Math.PI/180]}));
  const home=v=>v.r.place(...v.home); all.forEach(home);
  const f=new Fleet(all,{id:()=>0},{mine:()=>null,home,rider(){}}), v=all[i];
  v.r.at[0]+=10; g.seat(1,{i,on:true},0,BAY(i)); g.nextReturn(0);
  g.seat(1,{i,on:false},1000); g.nextReturn(1000);
  const ids=g.expired(121000); for(const id of ids)f.park({i:id});
  say(ids[0]===i&&!f.moved(v),kind+' returns to its own bay online');
  v.r.at[0]+=10; f.give(v);
  const now=Date.now; try{
    const end=v.due; Date.now=()=>end-1; f.play(.01); const away=f.moved(v);
    Date.now=()=>end; f.play(.01); say(away&&!f.moved(v),kind+' returns after two minutes offline')
  } finally{Date.now=now}
}
// the server of one room, and a line that takes 25 to 25+shaky milliseconds each way and keeps the order
class Room{constructor(ping=25,shaky=35){this.t=1e6; this.g=new Garage(); this.pages=[]; this.q=[]; this.ping=ping; this.shaky=shaky}
  post(line,f){line.t=Math.max(line.t??0,this.t+this.ping+rnd()*this.shaky); this.q.push([line.t,f])}
  got(p,s){if(!this.pages.includes(p))return; const m=JSON.parse(s), g=this.g, all=m=>m&&this.pages.forEach(q=>this.say(q,m)), rest=m=>m&&this.pages.forEach(q=>q!==p&&this.say(q,m)); if(m.t==='car')rest(g.news(p.id,m,this.t)); else if(m.t==='seat'){const [x,up,z]=g.where(m.i), [a,b]=g.seat(p.id,m,this.t,p.pos===undefined?[x,-z,up]:p.pos,p.key); all(a); if(b)this.say(p,b)} else if(m.t==='hit'){const h=g.hit(m,this.t), to=h&&this.pages.find(q=>q.id===h[0]); if(to&&to!==p)this.say(to,h[1])} else if(m.t==='noise')rest(g.noise(p.id,m,this.t))}
  say(p,m){const s=JSON.stringify(m); this.post(p.down,()=>p.hear(JSON.parse(s)))}
  join(p){p.on=true; const cars=this.g.list(), alone=!this.pages.length; this.pages.push(p); this.say(p,{t:'welcome',cars,alone})}
  leave(p){this.pages=this.pages.filter(q=>q!==p); p.f.lost(); p.live=false; for(const m of this.g.left(p.id,this.t,p.key))this.pages.forEach(q=>this.say(q,m)); if(!this.pages.length)this.g.empty()}
  run(sec,each=()=>{}){for(const end=this.t+sec*1000;this.t<end;){this.t+=1; this.q.sort((a,b)=>a[0]-b[0]); while(this.q.length&&this.q[0][0]<=this.t)this.q.shift()[1](); for(const p of this.pages.concat(this.away??[]))if(this.t>=p.next){p.next=this.t+p.frame*(.8+rnd()*.4); p.tick(); each(p)}}}}
class Page{constructor(room,id,frame=16){this.room=room; this.id=id; this.frame=frame; this.key='k'+id; this.next=0; this.clk=room.t; this.up={}; this.down={}; this.me=null; this.input={}; this.log=[]; this.off=rnd()*1e5; this.felt=0; this.all=HOME.map(([k,x,z])=>{const v={kind:k,r:new Ride(k,SHAPE),home:[x,0,z,0],w:new World({solid})}; v.r.place(x,0,z,0); return v}); this.skew=room.ping;
    const o=this; this.f=new Fleet(this.all,{id:()=>o.live?id:0,ids:()=>room.pages.filter(p=>p!==o).map(p=>p.id),time:()=>o.clk-o.skew,now:()=>room.t-o.skew,send:m=>{const s=JSON.stringify(m); room.post(o.up,()=>room.got(o,s))}},{mine:()=>o.me,home:v=>v.r.place(...v.home),side:()=>o.guest??null,out(){o.guest=null; o.kicked=true},joined(v,who){o.with=who},rider(){},kick(){o.me=null; o.kicked=true},noise(v,x){o.heard=x},felt(){o.felt++}}); for(const v of this.all){v.w.gather(v.r,3); for(let i=0;i<200;i++)v.r.step(H,{park:true},v.w); v.r.v=[0,0,0]; v.r.w=[0,0,0]; v.home=[...v.r.point(0,0,0),0]}}
  hear(m){if(m.t==='welcome'){this.live=true; this.f.sync(m.cars,m.alone)} else this.f[{car:'news'}[m.t]??m.t](m)}
  ride(i){this.guest=this.all[i]; this.f.hop(this.guest)} hop(){const v=this.guest; this.guest=null; this.f.off(v)}
  sit(i){this.guest=null; this.me=this.all[i]; this.f.take(this.me)} out(){const v=this.me; this.me=null; this.f.give(v)}
  tick(){const dt=Math.min(.1,(this.room.t-this.clk)/1000); this.clk=this.room.t; const f=this.f; f.play(dt); const act=this.all.filter(v=>v===this.me||v.r.awake&&!f.theirs(v)), n=Math.max(1,Math.ceil(dt/H)), h=dt/n; for(let i=0;i<n;i++){for(const v of act){if(i%6===0)v.w.gather(v.r,3); v.r.step(h,v===this.me?this.input:{park:true},v.w)} if(i%2===0)for(const a of act)for(const b of this.all){if(a===b||b.r.awake&&act.includes(b)&&this.all.indexOf(b)<this.all.indexOf(a))continue; const c=meet(plan(a.r),plan(b.r)); if(!c)continue; f.touch(a,b,()=>bounce(a.r,b.r,c.p,c.n,c.deep,h)); if(!act.includes(b)&&!f.theirs(b))act.push(b)}}
    for(const v of act)if(v!==this.me&&v.r.still>.6){v.r.awake=false; v.r.v=[0,0,0]; v.r.w=[0,0,0]} f.tell()}
  at(i){return this.all[i].r.at}}
const off=(p,q,i)=>Math.hypot(...p.at(i).map((x,k)=>x-q.at(i)[k])), three=(...a)=>{const R=new Room(...a), L=[new Page(R,40),new Page(R,20,33),new Page(R,30)]; for(const p of L)R.join(p); R.run(.3); return [R,...L]};

{
  const [R,A,B,C]=three(); A.sit(0); A.input={go:1}; R.run(2); A.out(); R.run(.5);
  const pages=[A,B,C], away=p=>p.f.moved(p.all[0]);
  say(pages.every(away),'all pages see the displaced car');
  const due=R.g.nextReturn(R.t);
  for(const i of R.g.expired(due))for(const p of pages)p.hear({t:'park',i});
  R.run(.3); say(pages.every(p=>!away(p)),'all pages return to the original bay without replaying old movement');
  R.leave(A); A.sit(0); A.at(0)[0]+=20; A.out();
  const now=Date.now; try{
    const end=A.all[0].due; Date.now=()=>end-1; A.f.play(.01); const before=away(A);
    Date.now=()=>end; A.f.play(.01); say(before&&!away(A),'offline return at exactly two minutes')
  } finally{Date.now=now}
}

{ // a drive with corners, seen from two other pages
  const [R,A,B,C]=three(); A.sit(0); R.run(.4); say(B.f.driven(B.all[0])&&C.f.of(40)===C.all[0],'the others know who sits in the car'); A.input={go:1}; const T=[], S=[]; let last=null, worst=0, jump=0; const see=p=>{if(p===A)T.push([R.t,...A.at(0)]); if(p===C){const at=[...C.at(0)], v=C.all[0].r.v; if(last){const dt=(R.t-last.t)/1000, e=Math.hypot(...at.map((x,i)=>x-last.at[i]-last.v[i]*dt)); worst=Math.max(worst,e); jump=Math.max(jump,Math.hypot(...at.map((x,i)=>x-last.at[i]))/dt)} last={t:R.t,at,v:[...v]}; S.push([R.t,...at])}};
  R.run(3,see); A.input={go:1,turn:1}; R.run(1.5,see); A.input={go:.6,turn:-1}; R.run(2,see); A.input={go:1,turn:1,hand:true}; R.run(1.2,see); A.input={hand:true}; const top=Math.max(...T.map((p,i)=>i?Math.hypot(p[1]-T[i-1][1],p[3]-T[i-1][3])/(p[0]-T[i-1][0])*1000:0)); R.run(4,see);
  // every place C saw lies on the way that A really drove
  let away=0; for(const s of S){let m=9; for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i],d=[b[1]-a[1],b[3]-a[3]],l=d[0]**2+d[1]**2||1,k=Math.max(0,Math.min(1,((s[1]-a[1])*d[0]+(s[3]-a[3])*d[1])/l)); m=Math.min(m,Math.hypot(s[1]-a[1]-d[0]*k,s[3]-a[3]-d[1]*k))} away=Math.max(away,m)}
  say(away<.12,`the way the others see is at most ${(away*100).toFixed(1)} cm beside the real one, at up to ${(top*3.6).toFixed(0)} km/h`); say(worst<.12&&jump<top*1.5,`and smooth: no frame is more than ${(worst*100).toFixed(1)} cm from where the speed leads`); say(C.all[0].n.lag<260,`they see it ${C.all[0].n.lag.toFixed(0)} ms late`); say(off(A,B,0)<SAME&&off(A,C,0)<SAME,'standing, it is at the same place for everybody');
  let rows=0; const news=R.g.news; R.g.news=function(...a){rows++; return news.apply(this,a)}; R.run(4); say(rows<8,`a car that stands sends ${rows} rows of news in 4 seconds, not 40`);
  const D=new Page(R,50); R.join(D); R.run(.3); say(off(A,D,0)<SAME&&D.f.driven(D.all[0]),'somebody who comes later finds it there, with its driver');
  A.out(); R.run(2.5); say(!B.f.driven(B.all[0])&&off(A,B,0)<SAME&&off(A,D,0)<SAME,'after getting out it is free, at one place for all'); B.sit(0); R.run(.3); B.input={go:1}; R.run(2); B.input={hand:true}; R.run(3); say(off(A,B,0)<SAME&&Math.hypot(...A.at(0).map((x,i)=>x-T.at(-1)[i+1]))>5,'and somebody else drives it away')}
{ // two want the same seat
  const [R,A,B,C]=three(); A.sit(1); B.sit(1); R.run(.5); const in_=[A,B].filter(p=>p.me), out=[A,B].filter(p=>p.kicked); say(in_.length===1&&out.length===1&&C.all[1].n.by===in_[0].id,'two people take one seat at once: one drives, the other one stands beside it'); const w=in_[0]; w.input={go:1}; R.run(1.5); w.input={hand:true}; R.run(3); say(off(A,B,1)<SAME&&off(A,C,1)<SAME,'and all still agree where it is')}
{ // two people in one car
  const [R,A,B,C]=three(), v=p=>p.all[0]; A.sit(0); R.run(.4); say(B.f.room(v(B)),'the seat beside the driver is free'); B.ride(0); R.run(.4); say(A.with===20&&C.f.aside(20)===v(C)&&C.f.of(40)===v(C)&&!C.f.room(v(C)),'somebody rides along, and all others know both'); C.ride(0); R.run(.4); say(C.kicked&&!C.guest&&R.g.at(0).side===20&&C.f.aside(20)===v(C),'a third one finds no seat');
  A.input={go:1}; R.run(1.6); A.input={hand:true}; R.run(5); say(off(A,B,0)<SAME&&Math.hypot(...B.at(0))>5&&B.f.theirs(v(B)),`the car takes both of them along, ${Math.hypot(...B.at(0)).toFixed(1)} m, ${(off(A,B,0)*100).toFixed(1)} cm apart`); A.out(); R.run(2.5); say(B.guest===v(B)&&!B.f.driven(v(B))&&R.g.nextReturn(R.t)===Infinity,'the driver gets out, and the car waits as long as somebody still sits in it');
  B.sit(0); R.run(.3); say(R.g.at(0).by===20&&!R.g.at(0).side&&!A.f.aside(20)&&A.f.of(20)===v(A),'then the other one takes the wheel'); A.ride(0); R.run(.3); const s=[...A.at(0)]; B.input={go:1}; R.run(2); B.input={hand:true}; R.run(3); say(Math.hypot(...A.at(0).map((x,i)=>x-s[i]))>4&&off(A,B,0)<SAME,'and they changed places');
  R.leave(A); R.run(.3); say(!R.g.at(0).side&&B.f.room(v(B)),'whoever loses the line frees the seat'); R.join(A); R.run(.5); say(R.g.at(0).side===40&&A.guest===v(A),'and has it again after coming back'); A.hop(); R.run(.3); say(!R.g.at(0).side&&B.f.room(v(B)),'getting out frees it for everybody');
  const g=new Garage(), i=PARKED.findIndex(([k])=>k==='moto'); g.seat(1,{i:0,on:true},0,BAY(0)); g.seat(2,{i:1,on:true},0,BAY(1)); say(!g.seat(1,{i:0,on:true,s:1},0,BAY(0)).length&&!g.seat(1,{i:1,on:true,s:1},0,BAY(1)).length&&!g.seat(3,{i,on:true,s:1},0,BAY(i)).length&&!g.seat(3,{i:31,on:true,s:1},0,BAY(0)).length,'a driver does not ride along at the same time, and nobody does on two wheels'); g.seat(3,{i:0,on:true,s:1},0,BAY(0)); g.seat(3,{i:1,on:true,s:1},0,BAY(1)); say(!g.at(0).side&&g.at(1).side===3&&g.sits(3)&&!g.sits(4),'nobody sits in two cars')}
{ // pushing a parked car
  const [R,A,B,C]=three(); A.sit(0); A.me.r.place(6,.02,14,0); A.input={go:1}; R.run(2.2); A.input={hand:true}; R.run(4); const p=[A,B,C].map(q=>q.at(1)); say(Math.hypot(p[0][0]-6,p[0][2])>.8,`a parked car rolls ${Math.hypot(p[0][0]-6,p[0][2]).toFixed(1)} m after a hit`); say(off(A,B,1)<SAME&&off(A,C,1)<SAME&&!A.all[1].r.awake&&!R.g.owner(1,R.t),'to the same place on every page, and then it is free'); B.sit(1); R.run(.3); say(!!B.me&&R.g.at(1).by===20,'and somebody can get in')}
{ // hitting somebody who stands with a car, from behind
  const [R,A,B,C]=three(); B.sit(1); A.sit(0); A.me.r.place(6,.02,12,0); R.run(.5); A.input={go:1}; let va=0, vb=0; R.run(3.2,()=>{va=Math.max(va,-A.all[0].r.v[2]); vb=Math.max(vb,-B.all[1].r.v[2]); if(B.felt)A.input={hand:true}}); B.input={hand:true}; R.run(5); const m=[A.all[0].r.s.mass,B.all[1].r.s.mass]; say(B.felt&&vb>va*.3&&vb<va*1.15,`a car at ${(va*3.6).toFixed(0)} km/h pushes a standing driver to ${(vb*3.6).toFixed(0)} km/h`); void m; say(off(A,B,0)<SAME&&off(A,B,1)<SAME&&off(C,B,1)<SAME,'and all agree where both end'); const c=meet(plan(A.all[0].r),plan(A.all[1].r)); say(!c||c.deep<.06,'not inside each other')}
{ // head on
  const [R,A,B,C]=three(); A.sit(0); B.sit(1); A.me.r.place(40,.02,22,0); B.me.r.place(40.2,.02,-22,Math.PI); A.input=B.input={go:1}; let a=0,b=0,hit=0,deep=0; R.run(6,()=>{const x=A.all[0].r.v[2],y=B.all[1].r.v[2]; if(!hit&&(Math.abs(x)<Math.abs(a)*.6||Math.abs(y)<Math.abs(b)*.6)){hit=R.t; A.input=B.input={hand:true}} if(!hit){a=x;b=y} else if(R.t-hit>900){const c=meet(plan(C.all[0].r),plan(C.all[1].r)); deep=Math.max(deep,c?.deep??0)}}); R.run(4); say(hit&&deep<.4,`head on with ${(-a*3.6).toFixed(0)} and ${(b*3.6).toFixed(0)} km/h: both feel it, and nobody drives through the other`); say([0,1].every(i=>off(A,B,i)<SAME&&off(A,C,i)<SAME),'and all agree where both end')}
{ // the driver vanishes at speed
  const [R,A,B,C]=three(); A.sit(0); A.input={go:1}; R.run(3); const v=Math.hypot(...A.all[0].r.v); R.leave(A); const s=[...B.at(0)]; R.run(6); say(off(B,C,0)<SAME&&Math.hypot(...B.at(0).map((x,i)=>x-s[i]))>3&&!B.f.driven(B.all[0])&&!C.f.driven(C.all[0]),`the driver loses the line at ${(v*3.6).toFixed(0)} km/h: the car rolls out and is free, the same for both`);
  A.input={hand:true}; R.away=[A]; R.run(2); say(A.me===A.all[0],'who lost the line drives on alone'); R.away=[]; R.join(A); R.run(4); say(R.g.at(0).by===40&&B.f.driven(B.all[0])&&off(A,B,0)<SAME,'and has the seat again after coming back')
  R.leave(A); R.leave(B); R.leave(C); say(R.g.list().length===1&&!R.g.at(0).by&&R.g.at(0).back===A.key,'an empty campus puts every car back, but the one whose driver just left waits for them'); for(const i of R.g.expired(R.g.nextReturn(R.t)))void i; say(!R.g.list().length,'and when its two minutes are up that one goes home too'); C.me=null; R.join(C); R.run(.5); say(R.g.list().length>=1&&R.g.at(0).by===0,'but the first one who comes back brings the cars as they were')}
{ // nonsense
  const g=new Garage(), r=Array(ROW).fill(0); r[8]=1; const n=c=>g.news(5,{n:1,c:[c]},1000); say(!!n(r)&&!n(r.slice(1))&&!n(Object.assign([...r],{2:NaN}))&&!n(Object.assign([...r],{2:'1'}))&&!n(Object.assign([...r],{0:99}))&&!n(Object.assign([...r],{0:PARKED.length}))&&!n(Object.assign([...r],{8:3}))&&!g.news(5,{c:'x'},1)&&!g.news(6,{n:1,c:[r]},1100),'the server refuses nonsense, and news from somebody who does not drive'); const h=g.hit({i:0,a:1,d:[999,0,0]},1100); say(h[0]===5&&h[1].d[0]===25&&!g.hit({i:0,a:1,d:[1,2]},1100)&&!g.seat(5,{i:-1,on:true},1).length&&!g.seat(5,{i:PARKED.length,on:true},1).length,'and hits like from a rocket')}
{ // a seat is only for somebody standing beside the car; a page that lost the line gets it back with its key until the car goes home
  const g=new Garage(), wheel={i:0,on:true}, far=BAY(0).map((v,i)=>i? v : v+40), above=[BAY(0)[0],BAY(0)[1],0], one=r=>{const [all,m]=r; return !all&&m?.no===true&&m.i===0};
  say(one(g.seat(1,wheel,0))&&one(g.seat(1,wheel,0,far))&&one(g.seat(1,wheel,0,above)),'the wheel is refused, with a word to the page, far away and from the floor above the parking');
  say(one(g.seat(1,{i:0,on:true,s:1},0,far))&&one(g.seat(1,{i:0,on:true,s:1},0)),'and so is the seat beside the driver');
  say(g.seat(1,wheel,0,BAY(0)).length===1,'standing in its bay opens the door');
  g.left(1,1000,'key'); say(!g.at(0).by&&one(g.seat(2,wheel,3000,null,'other'))&&one(g.seat(2,wheel,3000,far)),'the seat is free again, and nobody without its key takes it from afar');
  say(g.seat(1,wheel,3000,null,'key').length===1&&g.at(0).by===1,'the page that lost the line takes the wheel back with its key');
  g.left(1,4000,'key'); say(g.seat(1,wheel,94000,null,'key').length===1&&g.at(0).by===1,'also a minute and a half later, while the car has not gone back to its bay');
  const h=new Garage(); h.seat(1,wheel,0,BAY(0)); h.seat(2,{i:0,on:true,s:1},0,BAY(0)); h.left(2,1000,'r'); say(!h.at(0).side&&one(h.seat(2,{i:0,on:true,s:1},1500,far))&&h.seat(2,{i:0,on:true,s:1},1500,null,'r').length===1,'a rider who lost the line gets the same seat back the same way');
  const w=new Garage(); w.seat(1,wheel,0,BAY(0)); const moved=Array(ROW).fill(0); moved[0]=0; moved[1]=1; moved[2]=15; moved[3]=-3.0; moved[4]=-1.6; moved[8]=1; w.news(1,{n:1,c:[moved]},2000); w.seat(1,{i:0,on:false},2100);
  say(one(w.seat(2,wheel,3000,BAY(0)))&&w.seat(2,wheel,3000,[15,1.6,-3.5]).length===1,'the car is reached where it stands now, not where it was parked');
  const p=new Garage(); p.seat(1,wheel,0,BAY(0)); p.seat(2,{i:0,on:true,s:1},0,BAY(0)); p.left(1,50,'k1'); say(!p.at(0).by&&p.at(0).side===2&&p.seat(2,wheel,100,null).length===1&&p.at(0).by===2&&!p.at(0).side,'a passenger takes the wheel at speed, without being near the last row');
  const f=new Garage(); f.seat(1,wheel,0,BAY(0)); f.left(1,1000,'key'); say(one(f.seat(1,wheel,2000,null))&&f.seat(1,wheel,2000,null,'key').length===1,'a claim before the first position frame needs the key');
}
{ // the only driver in the room loses the line and comes back: the car waits for their key
  const R=new Room(), A=new Page(R,40); R.join(A); R.run(.3); A.sit(0); A.input={go:1}; R.run(1.5); say(R.g.at(0).by===40&&R.g.at(0).back===A.key,'a lone driver, and the car knows the key of the page');
  R.leave(A); R.run(.5); say(!R.pages.length&&R.g.list().length===1&&!R.g.at(0).by,'the room is empty, and the car waits where it was for its two minutes');
  A.pos=null; R.join(A); R.run(.5); say(!A.kicked&&A.me===A.all[0]&&R.g.at(0).by===40,'the page comes back with its key before any position frame, and drives on');
  R.leave(A); R.run(40); A.pos=null; R.join(A); R.run(.5); say(!A.kicked&&A.me===A.all[0]&&R.g.at(0).by===40,'also forty seconds later, still before the two minutes');
}
{ // the car went back to its bay while the page was away: the seat is refused and the page is put out of the car
  const R=new Room(), A=new Page(R,40); R.join(A); R.run(.3); A.sit(0); A.input={go:1}; R.run(1);
  R.leave(A); R.run(.5); const due=R.g.nextReturn(R.t); say(R.g.expired(due).includes(0),'two minutes on, the car goes home');
  A.pos=null; R.join(A); R.run(.5); say(A.kicked&&A.me===null&&!R.g.at(0).by,'the page that came back gets a no and is out of the car');
}
{ // a claim from across the campus is refused, and the page that made it is out of the car
  const [R,A,B,C]=three(); A.pos=[0,0,0]; A.sit(0); R.run(.5); say(A.kicked&&A.me===null&&!R.g.at(0).by,'a claim from far away is refused, and the page gets out');
}

for(const q of [5,60,120]){ // other lines and a slow page
  const [R,A,B]=three(q,q); B.frame=q===120?60:16; A.sit(0); A.input={go:1,turn:.4}; let last=null, worst=0; R.run(4,p=>{if(p!==B)return; const at=[...B.at(0)], v=B.all[0].r.v; if(last)worst=Math.max(worst,Math.hypot(...at.map((x,i)=>x-last.at[i]-(last.v[i]+v[i])/2*(R.t-last.t)/1000))); last={t:R.t,at,v:[...v]}}); say(worst<(q===120?.35:.12),`smooth with ${q} to ${q*2} ms each way: ${(worst*100).toFixed(1)} cm`)}
console.log(bad?bad+' FAILED':'all fine'); process.exit(bad?1:0);
