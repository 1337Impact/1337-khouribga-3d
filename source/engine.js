// What the vehicles sound like. The engines are recordings of real ones, see engines.py. The squeal of the tyres is a recording too. The wind, the horns and the bumps are made with maths.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Each file holds loops of LEN seconds, one after the other, that go on for PAD seconds at both ends. First idle and four speeds with the foot on the gas, then three speeds without, then the start of the engine.
// on, off: turns per minute of the loops. idle serves both. v: loudness
export const LEN=2.4, PAD=.1, ENGINE={m4:{on:[660,1900,3300,4900,6700],off:[660,1900,3300,5000],v:.30},golf:{on:[740,1700,2700,3900,5600],off:[740,1700,3000,4800],v:.27},getz:{on:[1000,2000,2900,4200,5900],off:[1000,1900,3000,4800],v:.24},moto:{on:[1500,3900,5100,6600,8600],off:[1500,3500,5000,7500],v:.26},heli:{on:[60,140,260,380,480],off:[60,260,420,480],v:.34}};   // Kestrel K2 rotor (engine_heli.mp3, engines_heli.py): 60 to 480 rpm, top = red line
// how loud each loop is at a speed. two neighbours share, so the sound changes without a step
export function mix(at,rpm){const w=at.map(()=>0); if(rpm<=at[0])w[0]=1; else if(rpm>=at[at.length-1])w[at.length-1]=1; else{let i=0; while(rpm>at[i+1])i++; const q=Math.log(rpm/at[i])/Math.log(at[i+1]/at[i])*Math.PI/2; w[i]=Math.cos(q); w[i+1]=Math.sin(q)} return w}

export class Voice{
  constructor(sound,clip){this.s=sound; this.clip=clip; this.on=null; this.log={}; this.bag={}; this.raw={}}
  count(k){this.log[k]=(this.log[k]||0)+1}
  get k(){return this.s.kit()}
  // the file of an engine comes when you first stand beside it
  fetch(name){return this.raw[name]??=Promise.resolve(this.clip(name)).catch(e=>{console.warn('no sound '+name,e); return null})}
  ready(kind){if(ENGINE[kind])this.fetch('engine_'+kind); this.fetch('tyres')}
  async decode(name){const raw=await this.fetch(name); return raw&&new Promise((ok,no)=>{const p=this.k.ctx.decodeAudioData(raw.slice().buffer,ok,no); p?.catch?.(()=>{})})}
  async motor(kind){if(this.bag[kind]!==undefined)return; this.bag[kind]=null; try{const b=await this.decode('engine_'+kind); if(!b)return; const c=this.k.ctx, R=b.sampleRate, a=b.getChannelData(0), cut=(s,n)=>{const o=c.createBuffer(1,Math.round(n*R),R); o.copyToChannel(a.subarray(Math.round(s*R),Math.round(s*R)+o.length),0); return o}, one=LEN+2*PAD; this.bag[kind]={loops:Array.from({length:8},(_,i)=>cut(i*one+PAD/2,LEN)),start:cut(8*one,Math.min(1.5,b.duration-8*one))}}catch(e){console.warn('no engine sound',e)} if(this.on&&this.kind===kind)this.run()}
  // one loop with its own loudness, tone and speed
  loop(buf,to,f=18000,at){const c=this.k.ctx, s=c.createBufferSource(), q=c.createBiquadFilter(), g=c.createGain(); q.frequency.value=f; q.Q.value=.4; g.gain.value=0; s.buffer=buf; s.loop=true; s.connect(q); q.connect(g); g.connect(to); s.start(0,at??Math.random()*buf.duration); this.live.push(s); return {v:g.gain,r:s.playbackRate,f:q.frequency}}
  // the recording is short and dips in the middle. this evens it out and closes it to a loop
  async tyres(){if(this.squeal||this.asked)return; this.asked=true; const c=this.k.ctx; try{const b=await this.decode('tyres'); if(!b)return; const R=b.sampleRate, a=b.getChannelData(0).slice(Math.floor(.05*R),Math.floor(.8*R)); const w=Math.floor(.03*R), E=new Float32Array(a.length); let e=0; for(let i=0;i<a.length;i++){e+=(a[i]*a[i]-e)/w; E[i]=e} let top=0; for(const v of E)if(v>top)top=v; for(let i=0;i<a.length;i++)a[i]*=.22/Math.sqrt(Math.max(E[Math.min(a.length-1,i+(w>>1))],top*.02));
      const m=Math.floor(.16*R), n=a.length-m, o=c.createBuffer(1,n,R), d=o.getChannelData(0); for(let i=0;i<n;i++)d[i]=clamp(i<m?a[i]*Math.sqrt(i/m)+a[n+i]*Math.sqrt(1-i/m):a[i],-.9,.9); this.squeal=o; if(this.on)this.rubber()}catch(e){console.warn('no tyre sound',e)}}
  rubber(){if(!this.squeal||this.N.t1)return; this.N.t1=this.loop(this.squeal,this.out,7000); this.N.t2=this.loop(this.squeal,this.out,5200)}
  start(kind,s){this.kind=kind; this.spec=s; this.on=true; this.begin()}
  // the browser may allow sound only later, so this can run again
  begin(){const k=this.k; if(!k||this.N||!this.on)return; const c=k.ctx, E=ENGINE[this.kind]; this.live=[]; this.e=0; this.L=0; this.out=c.createGain(); this.out.gain.value=0; this.out.gain.setTargetAtTime(1,c.currentTime+.05,.15); this.out.connect(this.door(k)); this.send=c.createGain(); this.send.gain.value=.55; this.out.connect(this.send); this.send.connect(this.echo(k)); const N=this.N={}; this.rubber(); this.tyres();
    if(E){if(this.bag[this.kind])this.run(); else this.motor(this.kind)}
    const noise=k.bufs.noise; N.wind=this.loop(noise,this.out,500); N.road=this.loop(noise,this.out,300); N.grit=this.loop(noise,this.out,2600); N.skid=this.loop(noise,this.out,1800);
    this.doorBang(false); this.count('start')}
  // the starter turns, and the loops take over as it fades. all loops begin together, so they stay in step
  run(){const N=this.N, k=this.k, M=this.bag[this.kind], E=ENGINE[this.kind]; if(!N||N.on||!M)return; const c=k.ctx, t=c.currentTime; this.box(); this.body=c.createGain(); this.body.gain.value=0; this.body.gain.setTargetAtTime(1,t+(this.spec?.heli?.05:.95),.16); this.muffle.connect(this.body); this.body.connect(this.out);
    if(!this.spec?.heli){const s=c.createBufferSource(), g=c.createGain(); g.gain.value=E.v*.28; s.buffer=M.start; s.connect(g); g.connect(this.out); s.start(t+.25); this.live.push(s)} this.wasOn=false; const L=M.loops.map(b=>this.loop(b,this.muffle,18000,0)); N.on=L.slice(0,5); N.off=[L[0],...L.slice(5)]; this.count('engine')}
  box(){const c=this.k.ctx; this.muffle=c.createBiquadFilter(); this.muffle.frequency.value=2500; this.muffle.Q.value=.5; return this.muffle}
  // where the sound goes: right to your ears
  door(k){return k.inn}
  echo(k){return k.wet}
  // a place right beside the ear, for short sounds
  near(v=1){const c=this.k.ctx,g=c.createGain(); g.gain.value=v; g.connect(this.door(this.k)); const w=c.createGain(); w.gain.value=.6; g.connect(w); w.connect(this.echo(this.k)); return g}
  doorBang(out){const k=this.k; if(!k||!k.live())return; const t=k.ctx.currentTime, two=this.spec.two; if(two){k.puff(this.near(.35),t,.1,{type:'lowpass',f:900,f1:300,v:.6}); return} const to=this.near(out?.36:.42); k.puff(to,t,.05,{f:1900,q:2,v:.35}); k.tone(to,t+.22,.16,{f:115,f1:58,v:.7}); k.puff(to,t+.22,.12,{type:'lowpass',f:1400,f1:260,v:.7})}
  stop(){this.on=null; if(!this.N)return; const c=this.k.ctx, t=c.currentTime; this.out.gain.setTargetAtTime(0,t,.09); for(const s of this.live)s.stop(t+.6); this.N=null; this.doorBang(true)}
  rest(){}
  // bend: how much the sound of somebody who drives past you goes up or down
  tick(dt,r,ride,zone,bend=1){if(!this.k)return; this.begin(); const N=this.N, c=this.k.ctx, t=c.currentTime, set=(p,v,s=.05)=>p.setTargetAtTime(v,t,s), sp=Math.hypot(r.v[0],r.v[2]), E=ENGINE[this.kind]; if(!N)return; const air=this.far?0:1;
    if(E&&!N.on&&this.bag[this.kind])this.run();   // the recording came for another one of the same kind
    if(E){if(N.on){   // an engine has weight, so what you hear follows a moment later. it breathes out while the gears change
      if(r.s.heli){const M=this.bag[this.kind]; if(r.on&&!this.wasOn&&M?.start&&r.rotor<.5){const s=c.createBufferSource(), g=c.createGain(); g.gain.value=E.v*.28; s.buffer=M.start; s.connect(g); g.connect(this.out); s.start(t); this.live.push(s)} this.wasOn=!!r.on}
      const want=r.engine; this.e=this.e?this.e+(want-this.e)*(1-Math.exp(-dt/(want>this.e?.07:.11))):want; const l=clamp(r.load,0,1)*(r.shift>0?.1:1); this.L+=(l-this.L)*(1-Math.exp(-dt/.06)); const e=this.e, L=this.L, a=mix(E.on,e), b=mix(E.off,e), top=E.on[4], spin=r.s.heli?Math.min(1,r.rotor*4):1, v=E.v*(.40+.60*L)*(.55+.45*Math.min(1.1,e/top))*spin, up=Math.sqrt(L), down=Math.sqrt(1-L)*.8;
      N.on.forEach((n,i)=>{set(n.r,clamp(e/E.on[i],.3,2.5)*bend,.03); set(n.v,i?v*a[i]*up:v*Math.hypot(a[0]*up,b[0]*down))}); N.off.forEach((n,i)=>{if(i){set(n.r,clamp(e/E.off[i],.3,2.5)*bend,.03); set(n.v,v*b[i]*down)}}); set(this.muffle.frequency,ride.inside?900+1500*L:3200+8000*L,.08)}}
    else{   // the bicycle: the free wheel ticks while you roll, the chain runs while you pedal
      this.tk=(this.tk||0)+Math.abs(r.wheels[1].spin)*dt*(ride.go>.1?0:4.4); if(this.tk>1){this.tk%=1; const d=this.near(.07); this.k.puff(d,t,.012,{f:4200,q:4,v:.7,att:.001})} if(ride.go>.1&&r.cadence){this.ch=(this.ch||0)+r.cadence*dt; if(this.ch>.8){this.ch=0; this.k.puff(this.near(.10),t,.09,{f:2400,f1:1900,q:1.5,v:.25,att:.03})}}}
    let hard=0,soft=0,slide=0; for(const w of r.wheels)if(w.N>0){if(w.soft)soft=Math.max(soft,w.skid+(sp>1?Math.min(.5,sp/22):0)); else if(w.skid>hard){hard=w.skid;slide=w.slide}} hard=clamp(hard,0,1); const thin=r.s.two?.55:1, pitch=clamp(.82+slide*.018,.8,1.18)*(r.s.two?1.25:1);
    if(N.t1){set(N.t1.v,hard**.8*.15*thin,.04); set(N.t2.v,hard**1.4*.10*thin,.05); set(N.t1.r,pitch,.08); set(N.t2.r,pitch*.83,.1)} set(N.skid.v,hard*.05*thin,.04); set(N.grit.v,clamp(soft,0,1)*.07,.06); set(N.grit.f,1200+sp*90);
    set(N.road.v,r.s.heli?0:Math.min(.09,sp*.0036),.1); set(N.road.f,160+sp*14,.1); set(N.wind.v,air*Math.min(.13,sp*sp*.0002)*(r.s.two?1.7:1),.15); set(N.wind.f,350+sp*22,.15); set(this.send.gain,zone==='park'||zone==='tunnel'?.8:.15,.2);
    const brake=r.gear>0?ride.stop:ride.go; if(brake>.4&&sp>.6&&sp<3&&this.was>3&&!E)this.k.tone(this.near(.05),t,.35,{f:1950,f1:1820,v:.6,att:.05}); this.was=sp>3?sp:Math.max(0,(this.was||0)-dt*8); if(E&&r.shift>0&&!this.sh)this.k.puff(this.near(.08),t,.05,{type:'lowpass',f:700,f1:300,v:.6}); this.sh=r.shift>0}
  horn(kind){const k=this.k; if(!k||!k.live())return; const t=k.ctx.currentTime; this.count('horn'); if(kind==='bike'){for(const d of [0,.16]){const to=this.near(.3); k.puff(to,t+d,.01,{f:5000,q:1,v:.4}); for(const [f,v] of [[2350,.5],[3580,.22],[5210,.12]])k.tone(to,t+d,.75,{f,v,att:.002})} return}
    const to=this.near(.13); for(const f of kind==='moto'?[465]:kind==='getz'?[430,520]:[392,494])for(const [m,v] of [[1,.5],[2,.32],[3,.24],[4,.14],[5,.1]])k.tone(to,t,.46,{f:f*m,v:v*(kind==='moto'?.9:.55),type:'triangle',att:.012,hold:.38})}
  // v: how hard, in metres per second. car: against another vehicle, which rings more
  crash(v,p,car,small){const k=this.k; this.count('crash'); if(!k||!k.live())return; const t=k.ctx.currentTime, f=clamp(v/9,.12,1), to=this.near(Math.min(.6,.12+.6*f)*(small?.55:1)); k.tone(to,t,.12+.2*f,{f:95+40*(1-f),f1:42,v:.9*f+.15,att:.002}); k.puff(to,t,.09+.2*f,{type:'lowpass',f:900+2600*f,f1:240,v:.9,att:.002}); k.puff(to,t+.01,.16+.34*f,{f:1700,f1:800,q:1.4,v:.55*f+.08,att:.004});
    for(const [q,d] of car?[[310,.5],[547,.36],[890,.3],[1460,.2]]:[[230,.35],[415,.26],[700,.2]])k.tone(to,t+.004,d*(.4+f),{f:q*(.95+Math.random()*.1),v:.13*f,att:.002}); if(v>6.5&&!small)for(let i=0;i<14;i++)k.tone(to,t+.05+Math.random()*.5,.05+Math.random()*.08,{f:2600+Math.random()*4200,v:.05,att:.001})}
  // dramatic multi-layered helicopter crash: structural boom, metallic crunch, rotor blade snap, wood crackle (tree), turbine failure whine, and cockpit alarm
  heliCrash(v,kind='wall',first=true){const k=this.k; this.count('crash'); if(!k||!k.live())return; const t=k.ctx.currentTime, f=clamp(v/10,.35,1), to=this.near(Math.min(.88,.35+.53*f));
    // heavy structural boom & crunch
    k.tone(to,t,.42+.22*f,{f:kind==='ground'?72:90,f1:24,v:1.15,att:.002});
    k.puff(to,t,.28+.32*f,{type:'lowpass',f:2800+1400*f,f1:160,v:1.0,att:.002});
    k.puff(to,t+.02,.32+.38*f,{f:1350,f1:380,q:1.3,v:.65*f,att:.004});
    for(const [q,d] of [[185,.65],[342,.52],[615,.38],[1090,.28]])k.tone(to,t+.005,d*(.6+f*.5),{f:q*(.94+Math.random()*.12),v:.18*f,att:.002});
    // rotor blade snap / rapid metallic whacks
    if(kind==='rotor'||kind==='wall'||first)for(let i=0;i<5;i++){const d=i*.055+Math.random()*.02; k.puff(to,t+d,.06,{f:2400+Math.random()*1200,q:2.2,v:.55*(1-i*.15),att:.001}); k.tone(to,t+d,.11,{f:520-i*55,f1:160,v:.28*(1-i*.15),att:.001})}
    // tree wood snap + branch crackle
    if(kind==='tree')for(let i=0;i<7;i++){const d=i*.045+Math.random()*.03; k.puff(to,t+d,.09,{f:1400+Math.random()*1800,q:1.8,v:.48,att:.002}); k.tone(to,t+d,.06,{f:260+Math.random()*180,f1:90,v:.25,att:.001})}
    // glass canopy shatter + debris scatter
    for(let i=0;i<16;i++)k.tone(to,t+.04+Math.random()*.65,.04+Math.random()*.09,{f:2800+Math.random()*4400,v:.06*f,att:.001});
    // turbine spool-down failure whine + cockpit warning alarm on initial mid-air impact
    if(first){k.tone(to,t+.06,1.15,{f:940,f1:185,v:.22,type:'sawtooth',att:.02}); if(!this.far)for(let i=0;i<4;i++)k.tone(to,t+.18+i*.28,.12,{f:i%2?1180:880,v:.20,type:'square',att:.005})}}
  // gentle leaf/branch brush when skimming a tree canopy
  foliage(strength=.5){const k=this.k; if(!k||!k.live())return; const t=k.ctx.currentTime, to=this.near(clamp(strength*.28,.06,.32));
    k.puff(to,t,.18,{f:2200+Math.random()*900,f1:1100,q:1.2,v:.75,att:.015}); k.puff(to,t+.05,.12,{f:3100,q:1.6,v:.45,att:.01})}
}
// the vehicle of somebody else. it sounds from where it is, and shares the recordings
export class Far extends Voice{
  constructor(v){super(v.s,v.clip); this.bag=v.bag; this.raw=v.raw; this.far=true; this.p={g:0,pan:0,tone:9000}}
  spot(k){if(this.S)return this.S; const c=k.ctx, low=c.createBiquadFilter(), g=c.createGain(), wet=c.createGain(), pan=c.createStereoPanner?c.createStereoPanner():c.createGain(); low.Q.value=.3; low.connect(g); g.connect(pan); pan.connect(k.inn); wet.connect(k.wet); this.S={low,g,wet,pan}; this.set(0); return this.S}
  door(k){return this.spot(k).low}
  echo(k){return this.spot(k).wet}
  set(s){const {low,g,wet,pan}=this.S, t=this.k.ctx.currentTime, to=(p,v)=>s?p.setTargetAtTime(v,t,s):p.setValueAtTime(v,t); to(low.frequency,this.p.tone); to(g.gain,this.p.g*1.5); to(wet.gain,this.p.g*.9); if(pan.pan)to(pan.pan,this.p.pan)}
  put(p){this.p=p; if(this.S)this.set(.06)}
}
