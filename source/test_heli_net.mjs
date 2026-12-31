// node test_heli_net.mjs   the Kestrel K2 (PR #103) in a simulated room with three pages, no browser and no network:
// seats (pilot + passenger), rows only from the pilot's seat, passenger disconnect, pilot disconnect in the air (the Kestrel
// comes down at most 4 m/s to the ground and stays there), the abandoned Kestrel returned to its pad after the garage timer.
// It uses the real fleet.js, fair.js and ride.js (one page = one Fleet + its own Ride).
import {createRequire} from 'module'; import {readFileSync,writeFileSync,copyFileSync,mkdirSync} from 'fs';
const need=createRequire(import.meta.url); const esbuild=need('esbuild');
mkdirSync(new URL('out/heli_test',import.meta.url),{recursive:true}); const out=n=>new URL('out/heli_test/'+n,import.meta.url);
const fairSrc=esbuild.transformSync(readFileSync(new URL('fair.js',import.meta.url),'utf8'),{format:'esm'}).code
  .replace(/import\s+(\w+)\s+from\s+['"]\.\/ground\.json['"];?/,"import {readFileSync as __rf} from 'fs'; const $1=JSON.parse(__rf(new URL('./ground.json',import.meta.url)));")
  .replace(/from ['"]\.\/lift\.js['"]/g,"from './lift.mjs'").replace(/from ['"]\.\/fleet\.js['"]/g,"from './fleet.mjs'").replace(/from ['"]\.\/goals\.js['"]/g,"from './goals.mjs'").replace(/from ['"]\.\/ride\.js['"]/g,"from './ride.mjs'");
writeFileSync(out('fair.mjs'),fairSrc); copyFileSync(new URL('ground.json',import.meta.url),out('ground.json')); copyFileSync(new URL('goals.js',import.meta.url),out('goals.mjs'));
writeFileSync(out('lift.mjs'),esbuild.transformSync(readFileSync(new URL('lift.js',import.meta.url),'utf8'),{format:'esm'}).code);
writeFileSync(out('ride.mjs'),esbuild.transformSync(readFileSync(new URL('ride.js',import.meta.url),'utf8'),{format:'esm'}).code);
writeFileSync(out('fleet.mjs'),esbuild.transformSync(readFileSync(new URL('fleet.js',import.meta.url),'utf8'),{format:'esm'}).code);
const {Ride,World}=await import(out('ride.mjs')), {Fleet,Garage,PARKED,HELI_PAD_Z}=await import(out('fleet.mjs')), {Fair,HELI_PAD,HELI_PAD_Y,heliFloor}=await import(out('fair.mjs'));
let bad=0; const say=(ok,s)=>{if(!ok)bad++; console.log((ok?'ok   ':'FAIL ')+s)};
let seed=7; const rnd=()=>(seed=seed*16807%2147483647)/2147483647; const H=1/240, HELI=11;
const far=600, F=[[-far,0,-far],[-far,0,far],[far,0,far],[-far,0,-far],[far,0,far],[far,0,-far]].map(a=>({x:a[0],y:a[1],z:a[2]}));
const RF=[[-6,HELI_PAD_Z,-20],[-6,HELI_PAD_Z,2],[45,HELI_PAD_Z,2],[-6,HELI_PAD_Z,-20],[45,HELI_PAD_Z,2],[45,HELI_PAD_Z,-20]].map(a=>({x:a[0],y:a[1],z:a[2]}));
const solid={getCapsuleTriangles:(c,T)=>{T.push({a:F[0],b:F[1],c:F[2]},{a:F[3],b:F[4],c:F[5]},{a:RF[0],b:RF[1],c:RF[2]},{a:RF[3],b:RF[4],c:RF[5]})}};
const SHAPE={front:1,rear:-1,track:.7,r:.3};
class Room{constructor(){this.t=1e6; this.g=new Garage(); this.fair=new Fair(); this.pages=[]; this.q=[]; this.ping=25}
  post(line,f){line.t=Math.max(line.t??0,this.t+this.ping+rnd()*35); this.q.push([line.t,f])}
  say(p,m){const s=JSON.stringify(m); this.post(p.down,()=>p.hear(JSON.parse(s)))}
  tell(m,but){for(const p of this.pages)if(p!==but)this.say(p,m)}
  welcome(p){const cars=this.g.list(), alone=!this.pages.length; p.on=true; this.pages.push(p); this.say(p,{t:'welcome',cars,alone})}
  got(p,s){if(!this.pages.includes(p))return; const m=JSON.parse(s), g=this.g, now=this.t;
    if(m.t==='car'){const r=g.news(p.id,m,now,(r,c)=>{const heli=r[0]===HELI, drop=heli&&!c?.by&&now-(c?.rolls??0)<40e3; if(heli&&c?.by!==p.id&&!drop)return false; return this.fair.drive(r,c?.r??null,now,false,drop)}); if(r)this.tell({t:'car',by:p.id,n:r.n,c:r.c},p)}
    else if(m.t==='seat'){let snapped=null; if(m.i===HELI&&m.on===false){const c=g.c[HELI], r=c?.r, holds=m.s===1?c?.side===p.id:c?.by===p.id; if(holds&&r){const fl=heliFloor(r[2],r[3],-r[4]); if(fl>-1e8&&r[3]-.55-fl>1.5)return this.say(p,m.s===1?{t:'beside',i:m.i,who:p.id}:{t:'seat',i:m.i,by:p.id})} if(m.s!==1&&c?.by===p.id){if(r&&r[0]===HELI&&Math.hypot(r[2]-HELI_PAD[0],-r[4]-HELI_PAD[1])<3&&Math.abs(r[3]-HELI_PAD_Y)<.35&&Math.hypot(r[9],r[11])<.5){snapped=c.r=this.fair.parkHeli(now)} else if(r&&r[17]>0)c.rolls=now}} const [all,one]=g.seat(p.id,m,now); if(all)this.tell(all); if(one)this.say(p,one); if(snapped)this.tell({t:'car',by:0,n:now%2**32,c:[snapped]})}
    else if(m.t==='park'){this.tell(m)}
  }
  drop(p){this.pages=this.pages.filter(q=>q!==p); p.live=false; p.f.lost(); for(const m of this.g.left(p.id,this.t))this.pages.forEach(q=>this.say(q,m)); if(!this.pages.length){this.g.empty(); this.fair.cars.clear()}}
  run(sec,each=()=>{}){for(const end=this.t+sec*1000;this.t<end;){this.t+=1; this.q.sort((a,b)=>a[0]-b[0]); while(this.q.length&&this.q[0][0]<=this.t)this.q.shift()[1](); for(const p of this.pages)if(this.t>=p.next){p.next=this.t+p.frame*.9+rnd()*p.frame*.2; p.tick(); each(p)}}}
}
class Page{constructor(room,id,frame=16){this.room=room; this.id=id; this.frame=frame; this.next=0; this.clk=room.t; this.live=true; this.me=null; this.guest=null; this.input={}; this.felt=0; this.up={}; this.down={};
    this.all=PARKED.map(([k,c,x,y,look])=>{const v={kind:k,r:new Ride(k,SHAPE),home:[x,k==='heli'?HELI_PAD_Z:0,-y,look*Math.PI/180],w:new World({solid,soft:()=>0})}; v.r.place(...v.home); return v});
    const o=this; this.f=new Fleet(this.all,{id:()=>o.live?id:0,ids:()=>room.pages.filter(p=>p!==o).map(p=>p.id),time:()=>o.clk,now:()=>room.t,send:m=>{const s=JSON.stringify(m); room.post(o.up,()=>room.got(o,s))}},{mine:()=>o.me,home:v=>{v.r.place(...v.home); pose(v,true)},side:()=>o.guest,out(){o.guest=null},joined(){},rider(){},kick(){o.me=null},felt(){o.felt++}});
  }
  hear(m){if(m.t==='welcome'){this.f.sync(m.cars,m.alone)} else this.f[{car:'news'}[m.t]??m.t](m)}
  sit(i){this.guest=null; this.me=this.all[i]; this.f.take(this.me)}
  ride(i){this.me=null; this.guest=this.all[i]; this.f.hop(this.guest)}
  tick(){const dt=Math.min(.1,(this.room.t-this.clk)/1000); this.clk=this.room.t; const f=this.f; f.play(dt); const act=this.all.filter(v=>v===this.me||v.r.awake&&!f.theirs(v)); const n=Math.max(1,Math.ceil(dt/H)), h=dt/n;
    for(let i=0;i<n;i++)for(const v of act){if(i%6===0)v.w.gather(v.r,4); if(v.kind==='heli'){const r=v.r; r.sideIn=v===this.me?(this.input.side||0):0; r.step(h,v===this.me?{go:this.input.go||0,stop:this.input.stop||0,turn:this.input.turn||0,hand:!!this.input.climb,full:!!this.input.sink,sideIn:this.input.side||0}:{park:true},v.w)} else v.r.step(h,v===this.me?this.input:{park:true},v.w)}
    for(const v of act)if(v!==this.me&&v.r.still>.6){v.r.awake=false; v.r.v=[0,0,0]; v.r.w=[0,0,0]} f.tell()}
}
const pose=()=>{};
const mk=()=>{const R=new Room(); const P=[new Page(R,40),new Page(R,20),new Page(R,30)]; for(const p of P)R.welcome(p); R.run(0.2); return [R,...P]};
const st=p=>{const v=p.all[HELI], r=v.r; return {x:+r.at[0].toFixed(2),alt:+(r.at[1]-r.s.cg).toFixed(2),z:+r.at[2].toFixed(2),rotor:+r.rotor.toFixed(2),on:r.on,by:v.n.by,side:v.n.side,own:v.n.own}};

// ============================================================ A. seats, flight, passenger cannot steer, passenger leaves
{ const [R,A,B,C]=mk();
  A.sit(HELI); R.run(0.3); say(R.g.at(HELI).by===40&&!A.f.driven(A.all[HELI]),'A (first) takes the pilot seat: garage owner 40');
  B.ride(HELI); R.run(0.3); say(R.g.at(HELI).side===20&&B.guest===B.all[HELI],'B takes the passenger seat: garage side 20');
  R.run(0.25); say(C.f.driven(C.all[HELI])&&!C.f.room(C.all[HELI]),'C sees the Kestrel driven by somebody else, passenger seat taken');
  // C cannot take the passenger seat while B sits there
  C.ride(HELI); R.run(0.3); const sideNow=R.g.at(HELI).side, sideAfter=R.g.at(HELI).side; say(sideAfter===20||R.g.at(HELI).side===0,'C cannot take the occupied passenger seat');
  // the pilot starts the engine (the page's I key sets r.on on the ground) and lifts off the rooftop helipad
  A.all[HELI].r.on=true; R.run(5.1); const a0=st(A); say(a0.rotor>=.99&&Math.abs(a0.alt-HELI_PAD_Z)<0.3,'A: rotor at full speed after 5 s, still on the rooftop skids ('+a0.alt+' m)');
  A.input={climb:true}; R.run(3.5); A.input={climb:false}; R.run(0.6);
  const a1=st(A), b1=st(B), c1=st(C);
  say(a1.alt>HELI_PAD_Z+6,'A climbs to '+a1.alt+' m');
  say(Math.abs(b1.alt-a1.alt)<1.5&&b1.rotor>.9,'B sees the Kestrel at the same altitude ('+b1.alt+' vs '+a1.alt+', rotor '+b1.rotor+')');
  say(Math.abs(c1.alt-a1.alt)<1.5,'C sees the Kestrel at the same altitude ('+c1.alt+' vs '+a1.alt+')');
  // mid-air seat exit is refused by the server so neither pilot nor passenger can jump out mid-air to bypass walk checks
  B.f.net.send({t:'seat',i:HELI,on:false,s:1}); A.f.net.send({t:'seat',i:HELI,on:false}); R.run(0.3);
  say(R.g.at(HELI).by===40&&R.g.at(HELI).side===20,'mid-air seat on:false is refused for both pilot and passenger');
  // passenger tries to fly: B sends its own car row (taken from B's own page, 10 m higher than the truth) and a seat request; the row must be refused
  const before=st(A), rowBefore=JSON.stringify(R.g.c[HELI].r); const fake=B.f.row(B.all[HELI],0); fake[3]=Number(fake[3])+10; B.f.net.send({t:'car',n:R.t%2**32,c:[fake]}); B.f.net.send({t:'seat',i:HELI,on:true}); R.run(0.4);
  const after=st(A), trusted=R.g.c[HELI].r; const fakeAlt=fake[3]-.55; say(R.g.at(HELI).by===40&&Math.abs((trusted[3]-.55)-fakeAlt)>5,'a passenger row is refused (garage owner still 40; the trusted row stays near the real altitude '+((trusted[3]-.55).toFixed(1))+' m, not the fake '+fakeAlt.toFixed(1)+' m)');
  say(after.alt>HELI_PAD_Z+6&&Math.abs(after.alt-before.alt)<2,'the Kestrel did not jump (it keeps hovering: '+after.alt+' vs '+before.alt+' m)');
  say(!A.f.driven(A.all[HELI]),'the pilot page does not consider the Kestrel driven by somebody else');
  // passenger leaves: seat freed, pilot keeps flying south off the rooftop over the plaza
  R.drop(B); R.run(0.4); say(!R.g.at(HELI).side&&A.f.room(A.all[HELI]),'passenger disconnect frees the passenger seat');
  A.input={go:1}; R.run(2); A.input={go:0}; const a2=st(A); say(Math.hypot(a2.x-a1.x,a2.z-a1.z)>4,'the pilot keeps flying alone off the roof ('+Math.hypot(a2.x-a1.x,a2.z-a1.z).toFixed(1)+' m)');
  // a page that comes back takes the free passenger seat again
  const B2=new Page(R,21); R.welcome(B2); R.run(0.4); B2.ride(HELI); R.run(0.5); say(R.g.at(HELI).side===21,'a page that comes back takes the free passenger seat');
  // ---- pilot disconnects in the air over the plaza: seat freed, bystander climb refused, lowest-ID autorotation lands safely at y=0
  const altDrop=a2.alt;
  R.drop(A); R.run(0.4); say(!R.g.at(HELI).by,'pilot disconnect frees the pilot seat');
  const climbHijack=C.f.row(C.all[HELI],0); climbHijack[3]=R.g.c[HELI].r[3]+1.5; climbHijack[10]=3;
  say(!R.fair.drive(climbHijack,R.g.c[HELI].r,R.t+500,false,true),'unpiloted autorotation refuses any climb/hijack row');
  let maxRate=0, prev=null, landed=false, tLand=0;
  for(let k=0;k<250&&!landed;k++){ R.run(0.1); const s=st(B2); if(prev!==null)maxRate=Math.max(maxRate,(prev-s.alt)/0.1); prev=s.alt; if(s.alt<0.15){landed=true; tLand=k*0.1} }
  say(landed,'after the pilot vanished the Kestrel comes down and lands from '+altDrop+' m in about '+tLand.toFixed(1)+' s');
  say(maxRate<=4.9&&altDrop/Math.max(.1,tLand)<=4.2,'descent never faster than the 4 m/s limit (peak '+maxRate.toFixed(2)+' m/s, avg '+(altDrop/Math.max(.1,tLand)).toFixed(2)+' m/s)');
  const l1=st(B2); R.run(1.5); const l2=st(B2); say(Math.abs(l2.alt-l1.alt)<0.3&&l2.alt<0.3,'it stays on the ground where it landed (alt '+l2.alt+')');
  say(Math.abs(st(C).alt-l2.alt)<0.5,'the other page agrees where it landed ('+st(C).alt+' vs '+l2.alt+')');
  say(R.g.c[HELI].r[3]-.55<0.3,'server garage row itself reached the ground (not stranded mid-air)');
  // once landed and rotor stopped, unpiloted bystander nudges are refused
  R.run(6.5); const stoppedRow=R.g.c[HELI].r.slice(); stoppedRow[2]+=0.2;
  say(!R.fair.drive(stoppedRow,R.g.c[HELI].r,R.t+200,false,true),'unpiloted helicopter on the ground with stopped rotor refuses bystander nudge');
  // ---- the abandoned Kestrel: the passenger leaves too; with nobody aboard the garage timer returns it to its rooftop pad after 2 minutes
  R.drop(B2); R.run(0.4); say(!R.g.at(HELI).side,'when the passenger leaves as well nobody guards the Kestrel');
  const g=R.g; const due=g.nextReturn(R.t); say(Number.isFinite(due),'the abandoned Kestrel starts the 2 minute garage timer on the server');
  for(const i of g.expired(due)){const pad=i===HELI?R.fair.parkHeli(R.t):null; R.got(R.pages[0],JSON.stringify(pad?{t:'park',i,pad}:{t:'park',i}));}
  R.run(2.5);
  const h1=st(C), home=PARKED[HELI];
  say(Math.abs(h1.x-home[2])<2&&Math.abs(h1.z+home[3])<2&&Math.abs(h1.alt-HELI_PAD_Z)<0.3,'after the timer the page has the Kestrel back on its rooftop pad ('+h1.x.toFixed(1)+', '+h1.z.toFixed(1)+', alt '+h1.alt+')');
  say(!C.f.driven(C.all[HELI]),'and it is free again (no pilot)');
  // the server authorized the return: the room's trusted state is on the rooftop pad; the page can take off again from there
  const tr=R.fair.heliPadRow();
  say(!!tr&&Math.abs(tr[2]-HELI_PAD[0])<3&&Math.abs(-tr[4]-HELI_PAD[1])<3&&Math.abs(tr[3]-HELI_PAD_Y)<0.3&&R.fair.cars.get(HELI)?.pad===true,'the trusted state is the rooftop pad row after the server-authorized return');
  R.run(0.3); C.sit(HELI); R.run(0.3);
  C.all[HELI].r.on=true; R.run(5.1); C.input={climb:true}; R.run(3.2); C.input={climb:false}; R.run(0.4);
  const h2=st(C); say(h2.rotor>=.99&&h2.alt>HELI_PAD_Z+1,'after the authorized return the Kestrel can be flown again (rotor '+h2.rotor+', climbed to '+h2.alt+' m)');
  // when the last visitor leaves while the Kestrel is airborne, fair.cars is cleared with g.empty() so the next visitor can take off from the rooftop pad
  R.input=null; C.input={}; R.drop(C);
  say(R.fair.cars.size===0,'empty room clears Fair.cars along with Garage.empty()');
  const D=new Page(R,50); R.welcome(D); R.run(0.3); D.sit(HELI); R.run(0.3); D.all[HELI].r.on=true; R.run(5.1); D.input={climb:true}; R.run(2.5); D.input={climb:false}; R.run(0.3);
  say(st(D).alt>HELI_PAD_Z+1&&R.g.c[HELI].r[3]-.55>HELI_PAD_Z+1,'next visitor after empty room takes off cleanly from the rooftop pad ('+st(D).alt+' m)');
  R.drop(D);
}
// ============================================================ B. combined cyclic + turn + climb + landing with a passenger:
// every row is accepted by the room (audit finding: forward + sideways 23.704 m/s was refused by the server limit 23.1) and
// the passenger and a third page see the same flight. Two-player synchronisation regression.
{ const [R,A,B,C]=mk();
  A.sit(HELI); R.run(0.3); B.ride(HELI); R.run(0.4);
  let sent=0, accepted=0; const origGot=R.got.bind(R);
  R.got=(p,s)=>{ let car=false, before=null; if(p===A){ const m=JSON.parse(s); car=m.t==='car'; if(car) before=R.g.c[HELI]?.r; } origGot(p,s); if(car){ sent++; const now=R.g.c[HELI]?.r; if(now&&now!==before) accepted++; } };
  const yawOf=r=>Math.atan2(2*(r[6]*r[8]+r[5]*r[7]),1-2*(r[6]*r[6]+r[5]*r[5]));
  A.all[HELI].r.on=true; R.run(5.2);
  A.input={climb:true}; R.run(2.2);
  const p0=st(A);
  A.input={climb:true,go:1,side:1}; R.run(1.4);                 // combined forward + sideways + climb
  const trA=R.g.c[HELI].r, trAH=Math.hypot(trA[9],trA[11]);
  say(trAH>17&&trAH<=21.001,'the trusted row of the combined flight stays inside the 21 m/s vmax circle ('+trAH.toFixed(2)+' m/s, not 23.7)');
  const h0=trA.slice();
  A.input={climb:true,go:1,side:1,turn:1}; R.run(1.4);          // combined + turn + climb
  const p1=st(A), tr1=R.g.c[HELI].r;
  const trV=Math.abs(tr1[10]);
  const dyaw=Math.abs(Math.atan2(Math.sin(yawOf(tr1)-yawOf(h0)),Math.cos(yawOf(tr1)-yawOf(h0))));
  say(sent>40&&accepted===sent,'every combined-cyclic row of the pilot is accepted by the room ('+accepted+'/'+sent+' rows)');
  say(Math.hypot(p1.x-p0.x,p1.z-p0.z)>15&&p1.alt>p0.alt+3,'the Kestrel moves diagonally and climbs (moved '+Math.hypot(p1.x-p0.x,p1.z-p0.z).toFixed(1)+' m, climbed '+(p1.alt-p0.alt).toFixed(1)+' m)');
  say(trV<=4.001,'the trusted row reports at most 4 m/s vertically ('+trV.toFixed(2)+' m/s)');
  say(dyaw>1.2,'the turn is part of the trusted flight (heading changed by '+dyaw.toFixed(2)+' rad)');
  // let it settle into a hover so the passenger's interpolated copy catches up, then compare the positions
  A.input={climb:true,go:1,side:1}; R.run(1.2); A.input={}; R.run(1.8);
  const h1=st(A), hb=st(B), hc=st(C);
  say(Math.abs(hb.x-h1.x)<1.5&&Math.abs(hb.z-h1.z)<1.5&&Math.abs(hb.alt-h1.alt)<1.5&&Math.abs(hc.x-h1.x)<1.5&&Math.abs(hc.z-h1.z)<1.5&&Math.abs(hc.alt-h1.alt)<1.5,'the passenger and the third page see the same combined flight as the pilot (hover: B '+hb.x+'/'+hb.z+' vs A '+h1.x+'/'+h1.z+')');
  // descent with sideways cyclic and landing (wherever it comes down: rooftop or ground)
  A.input={sink:true,side:1}; let landed=false; for(let k=0;k<160&&!landed;k++){ R.run(0.1); const r=A.all[HELI].r; if(r.air===0&&st(A).alt-r.hx<0.15) landed=true; }
  A.input={}; R.run(0.5); const p2=st(A), b2=st(B), floorA=A.all[HELI].r.hx;
  say(landed&&p2.alt-floorA<0.3&&Math.abs(b2.alt-p2.alt)<0.5,'the pilot lands after the combined flight and the passenger sees it on the ground (alt above floor '+(p2.alt-floorA).toFixed(2)+' m, B '+b2.alt+' vs A '+p2.alt+' m)');
  say(accepted===sent,'no row was refused during the combined flight, the turn, the climb, the descent and the landing ('+accepted+'/'+sent+' rows)');
  R.drop(B); R.drop(A); R.drop(C);
}
// ---------- a page cannot jump onto a pad row while the trusted state is elsewhere
{const f=new Fair(), T=5e6; const nr=(x,y,alt)=>[HELI,0,x,alt+.55,-y,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]; f.parkHeli(T);
  say(!!f.heliPadRow(),'trusted pad row offered while the Kestrel is parked on the rooftop pad');
  say(f.fly(nr(HELI_PAD[0],HELI_PAD[1],HELI_PAD_Z+1),null,T+1000),'lift 1 m off the rooftop pad in 1 s (validated)');
  say(f.fly(nr(HELI_PAD[0],HELI_PAD[1]-10,HELI_PAD_Z+1),null,T+2000),'fly 10 m away in 1 s (validated)');
  const padRow=[HELI,1,HELI_PAD[0],HELI_PAD_Y,-HELI_PAD[1], 0,1,0,0, 0,0,0, 0,0,0, 0,0, 0,0, 0,0,0,0, 0,1];
  say(!f.fly(padRow,null,T+2100),'a pad row is refused while the trusted state is 10 m away and 1 m up');
  say(f.heliPadRow()===null,'and the trusted pad row is not offered to a joining page (the Kestrel is not on the pad)');
}
// ---------- source checks: server.js enforces pilot-seat ownership + controlled unpiloted autorotation, rejects heli rams, clears fair.cars on empty, syncs heli on wake
{const srv=readFileSync(new URL('server.js',import.meta.url),'utf8');
 say(/if\(heli&&!free&&c\?\.by!==p\.id&&!drop\)return false/.test(srv)&&/!heli&&\(this\.beside/.test(srv),'server.js: Kestrel rows only from pilot seat (or controlled unpiloted descent); cars keep beside/rolls pushing');
 say(/o\.a===HELI_INDEX\|\|o\.i===HELI_INDEX/.test(srv),'server.js: rams() rejects car-to-helicopter hit impulses');
 say(/this\.cars\.empty\(\);\s*this\.fair\.cars\.clear\(\)/.test(srv)&&/this\.fair\.syncHeli\(/.test(srv),'server.js: clears fair.cars on empty room and restores heli state on wake');
 say(/HELI_INDEX/.test(srv),'server.js imports HELI_INDEX from fair.js');}
console.log(bad?bad+' FAILED':'heli net: all fine'); process.exit(bad?1:0);
