// The cars, the motorbike and the bicycle, the same for everybody online. This file runs in the page and on the server, so test both after a change. test_fleet.mjs does it without a browser.
// One page at a time works out how a vehicle moves: the page of the driver, or of whoever pushed it when nobody sits in it. All others play the news about it a moment later.
// The server keeps who sits where and where everything stands. It never works out a movement itself.
export const ROW=25, CARS=32, REST=1, LAMPS=2, BRAKE=4, CRASH=8, HOLD=700, SEND=95;   // numbers in a row of news, most vehicles, what the second number tells, how long a push counts, milliseconds between news
// A car has two seats. The driver sits on the left. Whoever rides along sits on the right and only plays the news, like everybody who stands outside.
// a row: number, flags, place x y z, turn x y z w, speed x y z, spin, lean, steering, front wheels, rear wheels, engine or pedals, gas, four slides, how fast the tyres slide, gear
const near=(v,m)=>Number.isFinite(v)&&Math.abs(v)<=m, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), car=i=>Number.isInteger(i)&&i>=0&&i<PARKED.length;
const good=r=>Array.isArray(r)&&r.length===ROW&&car(r[0])&&Number.isInteger(r[1])&&r.every(v=>near(v,2e4))&&r.slice(2,5).every(v=>near(v,2000))&&r.slice(9,13).every(v=>near(v,200))&&Math.abs(Math.hypot(r[5],r[6],r[7],r[8])-1)<.02;
// rows of the helicopter of PR #103: the same 25 numbers, but the vertical speed may be a full climb (+4) and the position goes higher than a car (the ceiling is 120 m); the row carries the yaw turn in the spin slot and the airframe tilt of the flight is not sent

// the Kestrel's rooftop helipad (plan x, y = fleet.js y, z = HELI_PAD_Z = 15.05 m on the main building roof, facing south over the pools).
// the 320 m flight square stays centred elsewhere (ride.js HELI_HOME = app start).
export const HELI_PAD_PLAN=[7.8,13.0], HELI_PAD_Z=15.05;   // [plan x, plan y] and rooftop elevation; row z = -y
export const PARKED=[['m4',0x123a86,24.05,1.6,0,42],['golf',0xc4c9ce,19.05,1.7,0,13],['getz',0x74131a,31.55,1.6,180,37],['m4',0x1b1d21,36.55,1.6,0,99],['golf',0x1d3d33,9.05,1.7,180,404],['getz',0x9aa3aa,4.05,1.7,0,21],['golf',0x20242b,3.35,17.1,0,64],['getz',0x20507a,8.35,17.1,180,7],['m4',0xb9bcc0,34.75,17.0,180,80],['moto',0x9d0b0f,27.35,16.6,180,33],['bike',0x12356e,26.2,17.3,180,0],['heli',0xf4f5f2,...HELI_PAD_PLAN,180,0]];
const RETURN_MS=120_000, two=i=>!PARKED[i]||/^(moto|bike)$/.test(PARKED[i][0]);   // nobody rides along on two wheels
// the Kestrel K2 of PR #103 (index 11) waits on the H helipad on the north-west terrace of the main building roof (7.8, 13.0, z=15.05).
export const HELI=11, heli=i=>i===HELI;   // the Kestrel K2 is vehicle 11: PARKED[HELI] and the garage entry

// ---------------------------------------------------------------- the server
export class Garage{
  constructor(saved){this.c=saved??{}; this.dirty=false}   // number: {by: who drives, side: who rides along, own: who pushed it last, t: when, r: the last row}
  at(i){return this.c[i]??={by:0,side:0,own:0,t:0,r:null}}
  owner(i,now){const c=this.c[i]; return c?c.by||(now-c.t<HOLD?c.own:0):0}
  // after a sleep only those count who are still here
  wake(ids){for(const c of Object.values(this.c)){if(!ids.has(c.by))c.by=0; if(!ids.has(c.side))c.side=0; c.own=c.t=0}}
  // Only occupancy changes the deadline. Rolling, bumps and final position reports do not.
  nextReturn(now){
    let next=Infinity;
    for(const [i,c] of Object.entries(this.c)){
      if(c.by||c.side||!PARKED[i]){delete c.due; continue}
      c.due??=now+RETURN_MS;
      next=Math.min(next,c.due)
    }
    return next
  }
  expired(now){
    const ids=[];
    for(const [i,c] of Object.entries(this.c))if(!c.by&&!c.side&&c.due<=now){
      delete this.c[i]; this.dirty=true; ids.push(+i)
    }
    return ids
  }
  list(){return Object.entries(this.c).map(([i,c])=>[+i,c.by,c.r,c.side||0])}
  // the first one gets the seat. returns [message for everybody, message only for whoever asked]
  seat(id,o,now){if(!car(o.i))return []; if(o.s===1)return this.beside(id,o); const c=this.at(o.i); if(o.on===true){if(c.by&&c.by!==id)return [null,{t:'seat',i:o.i,by:c.by}]; for(const [i,x] of Object.entries(this.c))if(x.by===id&&+i!==o.i)x.by=0; this.aside(id); c.by=id} else{if(c.by!==id)return []; c.by=0; c.own=id; c.t=now} this.dirty=true; return [{t:'seat',i:o.i,by:c.by,own:id}]}
  // the seat on the right, the same way. whoever drives cannot ride along, and taking the wheel gives this seat back
  beside(id,o){if(two(o.i))return []; const c=this.at(o.i); if(o.on===true){if(c.by===id)return []; if(c.side&&c.side!==id)return [null,{t:'beside',i:o.i,who:c.side}]; for(const x of Object.values(this.c))if(x.by===id)return []; this.aside(id); c.side=id} else{if(c.side!==id)return []; c.side=0} this.dirty=true; return [{t:'beside',i:o.i,who:c.side}]}
  aside(id){for(const c of Object.values(this.c))if(c.side===id)c.side=0}
  // does somebody sit in a car, on either side?
  sits(id){return this.where(id)!==null}
  where(id){for(const i in this.c)if(this.c[i].by===id||this.c[i].side===id)return +i; return null}
  // only the driver, or for an empty car the one who pushes it, may say where it is
  // fair: does the room believe a row? it gets the row and what we know of that vehicle
  news(id,o,now,fair=()=>true){if(!Array.isArray(o.c)||!near(o.n,2**33))return null; const c=o.c.slice(0,CARS).filter(r=>{if(!good(r))return false; const w=this.owner(r[0],now); if(w&&w!==id||!fair(r,this.c[r[0]]))return false; if(!this.c[r[0]])this.dirty=true; const x=this.at(r[0]), end=r[1]&REST; x.own=id; x.t=end&&!x.by?0:now; x.r=r; if(end)this.dirty=true; return true}); return c.length?{t:'car',by:id,n:o.n,c}:null}
  // a push against a vehicle that somebody else moves. returns [who, message]
  hit(o,now){if(!car(o.i)||!car(o.a)||!Array.isArray(o.d)||o.d.length!==3||!o.d.every(v=>near(v,1e3)))return null; const w=this.owner(o.i,now); return w?[w,{t:'hit',i:o.i,a:o.a,d:o.d.map(v=>clamp(v,-25,25))}]:null}
  noise(id,o,now){return car(o.i)&&near(o.v,100)&&this.owner(o.i,now)===id?{t:'noise',i:o.i,v:o.v}:null}
  // somebody left. gone tells the others that nobody moves this vehicle any more
  left(id,now){const out=[]; for(const [i,c] of Object.entries(this.c)){if(c.side===id){c.side=0; this.dirty=true; out.push({t:'beside',i:+i,who:0})} if(this.owner(i,now)===id){c.by=c.own=c.t=0; c.rolls=now; this.dirty=true; out.push({t:'seat',i:+i,by:0,own:0,gone:true})}} return out}
  // the last one switches off the light, and everything stands in its bay again
  empty(){this.c={}; this.dirty=true}}

// ---------------------------------------------------------------- the page
const round=(v,n)=>Math.round(v*n)/n, mix=(a,b,k)=>a+(b-a)*k;
// where a vehicle is between two rows. the speeds at both ends shape the way, so a corner stays round
function between(a,b,t){const T=(b.t-a.t)/1000, k=clamp((t-a.t)/(b.t-a.t||1),0,1), A=a.r, B=b.r, far=Math.hypot(B[2]-A[2],B[3]-A[3],B[4]-A[4]); if(far>4+1.5*T*Math.max(Math.hypot(A[9],A[10],A[11]),Math.hypot(B[9],B[10],B[11])))return k<1?A:B;   // somebody pressed Reset
  const R=A.map((v,i)=>mix(v,B[i],k)), h=k*k*(3-2*k), p=k*(1-k)*(1-k)*T, q=k*k*(k-1)*T; for(let i=2;i<5;i++)R[i]=mix(A[i],B[i],h)+p*A[i+7]+q*B[i+7]; const s=A[5]*B[5]+A[6]*B[6]+A[7]*B[7]+A[8]*B[8]<0?-1:1; for(let i=5;i<9;i++)R[i]=mix(A[i],B[i]*s,k); R[1]=(k>.5?B:A)[1]; return R}
// no news yet: on it goes for a quarter of a second
function onward(a,t){const e=clamp((t-a.t)/1000,0,.25), R=[...a.r]; if(!e||R[1]&REST)return R; for(let i=2;i<5;i++)R[i]+=R[i+7]*e; const s=R[12]*e/2, [x,y,z,w]=R.slice(5,9); R[5]=x+s*z; R[6]=y+s*w; R[7]=z-s*x; R[8]=w-s*y; return R}

export class Fleet{
  // all: the vehicles of drive.js, each with r from ride.js. net: send, id, ids, time (of this frame), now. on: mine() your vehicle, side() the car you ride along in, out when somebody else had that seat, joined when somebody rides along, kick, home, rider, noise, felt
  constructor(all,net,on){this.all=all; this.net=net; this.on=on; this.sent=0; all.forEach((v,i)=>{v.i=i; this.fresh(v)})}
  fresh(v){v.n={by:0,side:0,own:0,buf:[],lag:0,show:0,heard:0,f:0,add:[0,0,0],push:null,flushed:0,felt:{},given:{},key:'',told:0,stow:false}; if(v.r.s.heli)v.floor=v.home[1]}
  // does the page of somebody else move this one?
  theirs(v){const id=this.net.id(), n=v.n; return !!id&&(n.by?n.by!==id:!!n.own&&n.own!==id)}
  driven(v){const id=this.net.id(); return !!id&&!!v.n.by&&v.n.by!==id}
  of(id){return this.all.find(v=>v.n.by===id)??null}
  // the car in which somebody rides along, and whether the right seat of a car is free for you
  aside(id){return this.all.find(v=>v.n.side===id)??null}
  room(v){return !v.r.s.two&&(!v.n.side||v.n.side===this.net.id())}
  hop(v){v.n.side=this.net.id(); if(v.n.side)this.net.send({t:'seat',i:v.i,on:true,s:1})}
  off(v){v.n.side=0; if(this.net.id())this.net.send({t:'seat',i:v.i,on:false,s:1})}
  take(v){delete v.due; const n=v.n; n.by=n.own=this.net.id(); if(n.side===n.by)n.side=0; n.buf=[]; n.add=[0,0,0]; n.push=null; n.told=1; n.key=''; n.stow=false; if(n.by)this.net.send({t:'seat',i:v.i,on:true})}
  give(v){v.due=Date.now()+RETURN_MS; const n=v.n, id=this.net.id(); n.by=0; n.own=id; n.told=1; v.r.awake=true; if(id)this.net.send({t:'seat',i:v.i,on:false})}
  // A Kestrel's engine is switched off when its pilot gets out on the ground. While we still hold the pilot seat (so the
  // room accepts the row) tell it the rotor is at 0 and the engine switch off: the room's stored row and the other pages
  // then see the engine off and the next pilot starts it with one press of I, while our own rotor finishes its spin-down here.
  stow(v){const r=v.r; if(!r.s.heli)return; v.n.stow=true; const e=r.engine, on=r.on, load=r.load; r.engine=0; r.on=false; r.load=0; const R=this.row(v,0); r.engine=e; r.on=on; r.load=load; const id=this.net.id(); if(id)this.net.send({t:'car',n:Math.round(this.net.time()),c:[R]});}
  row(v,f){const r=v.r, W=r.wheels, hc=r.s.heli, two=W.length===2, F=two?[W[0]]:[W[0],W[1]], B=two?[W[1]]:[W[2],W[3]], avg=(A,k)=>hc?0:A.reduce((s,w)=>s+w[k],0)/A.length, skid=i=>round(clamp(W[i]?.skid||0,0,2),50), q=r.q.map(x=>round(x,1e4));
    return [v.i,f|(hc&&r.crashed?CRASH:0),...r.at.map(x=>round(x,1e3)),...q,...r.v.map(x=>round(clamp(x,-200,200),100)),round(clamp(r.w[1],-200,200),100),round(hc?r.bank||0:r.lean,1e3),round(hc?r.pitch||0:r.steer,1e3),round(clamp(avg(F,'spin'),-2e3,2e3),10),round(clamp(avg(B,'spin'),-2e3,2e3),10),Math.round(r.s.legs?(r.cadence||0)*100:r.engine),round(r.load,50),skid(0),skid(1),skid(2),skid(3),hc?0:round(clamp(Math.max(0,...W.map(w=>w.slide||0)),0,99),10),r.gear||0]}
  apply(v,R,dt){const r=v.r, n=v.n, W=r.wheels, h=W.length/2; n.f=R[1]; r.at=R.slice(2,5); const l=Math.hypot(R[5],R[6],R[7],R[8])||1; r.q=R.slice(5,9).map(x=>x/l); r.matrix(); const k=Math.exp(-dt*3.5); n.add=n.add.map(x=>x*k); r.v=[R[9]+n.add[0],R[10],R[11]+n.add[1]]; r.w=[0,R[12]+n.add[2],0]; if(r.s.heli){r.bank=clamp(R[13],-.8,.8); r.pitch=clamp(R[14],-.8,.8); r.lean=r.steer=0; const cr=!!(R[1]&CRASH); r.crashed=cr?(R[1]&REST?2:1):0} else{r.lean=R[13]; r.steer=R[14]} if(r.s.legs){r.cadence=R[17]/100; r.pedal+=r.cadence*dt} else r.engine=R[17]; r.load=R[18]; if(R[24])r.gear=Math.round(R[24])||1; r.awake=false; r.still=0;
    W.forEach((w,i)=>{w.spin=R[i<h?15:16]; w.turn+=w.spin*dt; w.skid=R[19+i]; w.slide=R[23]}); if(r.s.heli){r.rotor=clamp(R[17]/r.s.red,0,1); r.on=!r.crashed&&R[18]>.5}   // the Kestrel's engine slot is its rotor turns: 480 at full speed; load carries the engine switch
    }
  halt(v){const n=v.n, r=v.r; n.own=0; n.buf=[]; n.add=[0,0,0]; r.v=[0,0,0]; r.w=[0,0,0]; for(const w of r.wheels){w.spin=w.skid=0} r.awake=false}

  // ---- what the server says
  // on joining: all that stands somewhere else than in the morning. alone: nobody was here, so your own vehicles count
  sync(cars,alone){const C=new Map(cars.map(([i,by,r,side])=>[i,{by,r,side}])), id=this.net.id(), mine=this.on.mine(), ride=this.on.side?.()??null; for(const v of this.all){const c=C.get(v.i); delete v.due; this.fresh(v); if(v===mine){if(c?.by&&c.by!==id)this.lose(v,c.by); else this.take(v); continue}
      v.r.awake=false; if(c?.r){this.apply(v,c.r,0); if(c.by)v.n.buf=[{t:this.net.now(),r:c.r}]; else this.halt(v); v.n.by=c.by} else if(this.moved(v)){if(alone&&!cars.length)v.n.told=1; else this.on.home(v)} if(c?.by)v.n.by=c.by; v.n.side=c?.side||0; if(v===ride){if(this.room(v))this.hop(v); else this.on.out(v)} this.on.rider(v)}}
  moved(v){const p=v.r.point(0,0,0); return Math.hypot(p[0]-v.home[0],p[1]-v.home[1],p[2]-v.home[2])>.08}
  lose(v,by){v.n.by=v.n.own=by; v.n.buf=[]; if(this.net.id())this.net.send({t:'seat',i:v.i,on:false,s:1}); this.on.kick(v)}   // whoever reached for the wheel from the right seat gets out too
  // the line is gone. everything stays where it is, and you can go on alone
  lost(){const mine=this.on.mine(); for(const v of this.all){const run=v.n.own&&v!==mine&&!v.r.awake; if(run)this.halt(v); this.fresh(v); this.on.rider(v)}}
  park({i}){
    const v=this.all[i]; if(!v||v===this.on.mine()||v===this.on.side?.())return;
    delete v.due; this.fresh(v); this.on.home(v); this.on.rider(v)
  }
  beside(m){const v=this.all[m.i], id=this.net.id(), ride=this.on.side?.()??null; if(!v)return; if(m.no){v.n.side=m.who; if(v===ride)this.on.out(v); return} if(m.who===id){if(v===ride)v.n.side=id; return} if(v===ride){if(m.who){v.n.side=m.who; this.on.out(v)} return}
    if(m.who)for(const q of this.all)if(q.n.side===m.who)q.n.side=0; const was=v.n.side; v.n.side=m.who; this.on.joined?.(v,m.who,was)}
  // no: the room says that you are too far away to get in
  seat(m){const v=this.all[m.i], id=this.net.id(); if(!v)return; const n=v.n, mine=this.on.mine(); if(m.no&&v===mine)return this.lose(v,m.by); if(m.by)for(const q of this.all)if(q.n.side===m.by)q.n.side=0; if(m.by===id){if(v===mine)n.by=id; return}
    if(m.by){if(v===mine)return this.lose(v,m.by); if(!this.theirs(v))this.begin(v); n.by=n.own=m.by; n.told=0; v.r.awake=false; n.heard=this.net.now()}
    else if(v===mine)return; else if(m.gone){const last=n.buf.at(-1), first=Math.min(id,...this.net.ids()); if(!this.theirs(v))return; if(last)this.apply(v,last.r,0); n.by=0; n.buf=[]; n.own=first; n.heard=this.net.now(); if(first===id){v.r.awake=true; n.told=1}}   // the driver vanished. the page with the lowest number lets the car roll out
    else{n.by=0; if(m.own!==id)n.own=m.own} this.on.rider(v)}
  // a vehicle that stood here starts from where you see it now
  begin(v,t=this.net.now()){v.n.buf=[{t,r:this.row(v,REST)}]}
  news(m){const now=this.net.now(), mine=this.on.mine(), id=this.net.id(); if(m.by===id)return; for(const r of m.c){const v=this.all[r[0]]; if(!v||v===mine)continue; const n=v.n; if(!this.theirs(v)){v.r.awake=false; n.told=0; this.begin(v,m.n-SEND)} n.own=m.by; n.heard=now; const l=n.buf.at(-1); if(l&&l.t>=m.n){if(!(l.r[1]&REST))continue; l.t=m.n-SEND} else if(l&&l.r[1]&REST&&m.n-l.t>SEND*1.6)n.buf.push({t:m.n-SEND,r:l.r}); n.buf.push({t:m.n,r}); if(n.buf.length>40)n.buf.shift();
      const want=clamp(now-m.n+SEND+20,110,650); n.lag=n.lag?Math.max(want,n.lag-(n.lag-want)*.03):want}}   // how far behind we play. as little as this line allows
  hit(m){const v=this.all[m.i]; if(!v||this.theirs(v)||v.r.s.heli)return; const now=this.net.now(), n=v.n; if(now-(n.felt[m.a]??-1e9)<500)return; n.given[m.a]=now; const r=v.r; r.v[0]+=m.d[0]; r.v[2]+=m.d[1]; r.w[1]+=m.d[2]; r.awake=true; r.still=0; r.free=0; n.told=1; this.on.felt(v,Math.hypot(m.d[0],m.d[1]))}
  // the room did not believe where your vehicle went
  back(m){const v=this.all[m.i]; if(!v||this.theirs(v))return; this.apply(v,m.r,0); v.r.v=[0,0,0]; v.r.w=[0,0,0]; v.r.awake=true; v.n.told=1}
  noise(m){const v=this.all[m.i]; if(v&&this.theirs(v))this.on.noise(v,m.v)}
  loud(v,x){if(this.net.id()&&!this.theirs(v))this.net.send({t:'noise',i:v.i,v:x})}

  // ---- every frame. first the others move, then your page works out its own, then it tells
  play(dt){const id=this.net.id(); if(!id){
      const now=Date.now(), mine=this.on.mine(), ride=this.on.side?.();
      for(const v of this.all)if(v!==mine&&v!==ride){
        if(v.due==null&&(v.r.awake||this.moved(v)))v.due=now+RETURN_MS;
        if(v.due<=now)this.park(v)
      }
      return
    } const now=this.net.time(); for(const v of this.all){const n=v.n; if(!this.theirs(v)||!n.buf.length){if(this.theirs(v)&&!n.by&&now-n.heard>2500)this.halt(v); continue} n.show=n.show?n.show+clamp(n.lag-n.show,-dt*100,dt*100):n.lag; const t=now-n.show, B=n.buf;   // the clock of the picture runs up to a tenth faster or slower, but never jumps
      while(B.length>1&&B[1].t<=t)B.shift(); this.apply(v,B.length>1?between(B[0],B[1],t):onward(B[0],t),dt);
      if(!n.by&&B.length===1&&(B[0].r[1]&REST&&t>=B[0].t||now-n.heard>2500))this.halt(v)}}
  // a: yours, b: perhaps not. run() is the hit itself. what b gets goes to the page that moves it
  touch(a,b,run){if(!this.theirs(b)){const {awake,still}=b.r, v=run(); if(Math.hypot(b.r.v[0],b.r.v[2])<.06&&Math.abs(b.r.w[1])<.05){b.r.awake=awake; b.r.still=still} return v}   // leaning on a car that stands does not wake it
    const now=this.net.now(), r=b.r, at=[...r.at], x=r.v[0], z=r.v[2], w=r.w[1], A=a.r; let v=0;
    if(now-(a.n.given[b.i]??-1e9)<400){const s=[...A.v], q=[...A.w]; run(); A.v=s; A.w=q; r.v[0]=x; r.v[2]=z; r.w[1]=w}   // they told us about this hit already, so it only keeps the two apart
    else{v=run(); const d=[r.v[0]-x,r.v[2]-z,r.w[1]-w]; if(Math.hypot(d[0],d[1])>.01){a.n.felt[b.i]=now; const n=b.n; n.add=n.add.map((y,i)=>y+d[i]); n.push??={a:a.i,d:[0,0,0]}; n.push.a=a.i; n.push.d=n.push.d.map((y,i)=>y+d[i])}}
    r.at=at; r.awake=false; return v}
  tell(lamps=0){const id=this.net.id(); if(!id)return; const now=this.net.time(), mine=this.on.mine(); for(const v of this.all){const n=v.n; if(n.push&&Math.abs(now-n.flushed)>=60){n.flushed=now; this.net.send({t:'hit',i:v.i,a:n.push.a,d:n.push.d.map(x=>round(x,1e3))}); n.push=null}}
    if(Math.abs(now-this.sent)<SEND-4)return; this.sent=now; const c=[]; for(const v of this.all){const n=v.n, me=v===mine; if(this.theirs(v)||!me&&!v.r.awake&&!n.told)continue; const R=this.row(v,me?lamps:0); if(n.stow&&!me&&v.r.s.heli)R[17]=0; const key=R.slice(1).map(x=>Math.round(x*50)).join(), end=me?key===n.key:!v.r.awake; if(me&&end&&n.told===2)continue; n.key=key; n.told=me?end?2:1:end?0:1; if(!me)n.own=end?0:id; if(end){R[1]|=REST; if(!me){R[9]=R[10]=R[11]=R[12]=0}} c.push(R)}
    if(c.length)this.net.send({t:'car',n:Math.round(now),c})}
}
