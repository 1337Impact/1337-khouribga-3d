// Every sound of the walkthrough. The water is recorded, see audio.py. Everything else is made with maths when the page starts.
// app2.js calls setup() once and update() every frame. This file only watches the doors, the elevator and the player, it never changes them.
// Positions are plan metres: x to the right, y to the back, z up.
import fountain from './audio/fountain.mp3';
import fountains from './audio/fountains.mp3';
const RATE=32000, TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
let ctx=null, master, out, inn, wet, muted=false, raw=null, bufs={}, N={}, A={jets:[],trees:[],hums:[],racks:[],macs:[]}, doors=[], btn=null, last=null, acc=0, foot=1, nextBird=0, gust=.5, gustTo=.5, gustT=0, lift={door:0,dir:0,go:null,want:[],hold:0}, tick=0;
try{muted=localStorage.getItem('muted')==='1'}catch{}

// ---------------------------------------------------------------- raw material
const white=n=>{const a=new Float32Array(n); for(let i=0;i<n;i++)a[i]=Math.random()*2-1; return a};
// one pole filters, run over the whole array
function low(a,f){const k=1-Math.exp(-TAU*f/RATE); let y=0; for(let i=0;i<a.length;i++){y+=k*(a[i]-y);a[i]=y} return a}
function high(a,f){const k=1-Math.exp(-TAU*f/RATE); let y=0; for(let i=0;i<a.length;i++){y+=k*(a[i]-y);a[i]-=y} return a}
function level(a,rms){let s=0; for(const v of a)s+=v*v; const k=rms/Math.sqrt(s/a.length||1); for(let i=0;i<a.length;i++)a[i]*=k; return a}
// blend the tail into the start, so a loop has no click
function loop(a,sec=.5,rate=RATE){const m=Math.floor(sec*rate), n=a.length-m, o=a.slice(0,n); for(let i=0;i<m;i++){const t=i/m; o[i]=a[i]*Math.sqrt(t)+a[n+i]*Math.sqrt(1-t)} return o}
// thousands of short ticks, that is what leaves do in the wind
function ticks(a,perSec,amp){const n=a.length, q=new Float32Array(n); for(let k=0,c=perSec*n/RATE;k<c;k++){const s=Math.floor(rnd(n)), l=Math.floor(rnd(.002,.014)*RATE), g=amp*Math.pow(Math.random(),3); for(let i=0;i<l&&s+i<n;i++)q[s+i]+=g*(Math.random()*2-1)*(1-i/l)} for(let i=0;i<n;i++)a[i]+=q[i]; return a}
const mix=(a,b,k)=>{for(let i=0;i<a.length;i++)a[i]+=b[i]*k; return a};
function build(){const L=s=>Math.floor((s+.5)*RATE), two=f=>[loop(f()),loop(f())];
  return {leaves:two(()=>level(high(low(ticks(level(high(white(L(6)),2500),.03),2600,.5),6500),1300),.12)),
    wind:two(()=>level(low(low(high(white(L(8)),60),420),700),.14)),
    air:two(()=>level(mix(level(low(low(white(L(6)),160),260),.1),level(low(high(white(L(6)),300),1500),.025),1),.1)),
    fan:two(()=>{const a=level(low(high(white(L(5)),350),1900),.1); for(let i=0;i<a.length;i++)a[i]+=.018*Math.sin(TAU*236*i/RATE)+.01*Math.sin(TAU*472*i/RATE); return a}),
    noise:[white(RATE*2)]}}
function load(){raw??=build(); for(const k in raw){const b=bufs[k]=ctx.createBuffer(raw[k].length,raw[k][0].length,RATE); raw[k].forEach((a,i)=>b.copyToChannel(a,i))} raw=null}

// ---------------------------------------------------------------- the desk
const gain=(v,to)=>{const g=ctx.createGain(); g.gain.value=v; if(to)g.connect(to); return g};
const filt=(type,f,q,to)=>{const b=ctx.createBiquadFilter(); b.type=type; b.frequency.value=f; b.Q.value=q; if(to)b.connect(to); return b};
const ease=(p,v,t=.12)=>p.setTargetAtTime(v,ctx.currentTime,t);
// a stereo bed whose left and right follow where the sources stand
function bed(name,to,f=18000){const s=ctx.createBufferSource(); s.buffer=bufs[name]; s.loop=true; const sp=ctx.createChannelSplitter(2), m=ctx.createChannelMerger(2), l=gain(0), r=gain(0), q=filt('lowpass',f,.3,to); s.connect(sp); sp.connect(l,0); sp.connect(r,1); l.connect(m,0,0); r.connect(m,0,1); m.connect(q); s.start(0,rnd(4)); return {l:l.gain,r:r.gain,f:q.frequency,set(a,b=a,t=.12){ease(this.l,a,t);ease(this.r,b,t)}}}
// a recording from audio/. it joins in as soon as the browser has unpacked it
function recording(name,bytes){const c=ctx; return new Promise((ok,no)=>{const p=c.decodeAudioData(bytes.slice().buffer,ok,no); p?.catch?.(()=>{})}).then(b=>{const ch=[0,1].map(i=>loop(b.getChannelData(Math.min(i,b.numberOfChannels-1)).slice(Math.floor(.06*b.sampleRate),-Math.floor(.06*b.sampleRate)),1.5,b.sampleRate)), o=bufs[name]=c.createBuffer(2,ch[0].length,b.sampleRate); ch.forEach((a,i)=>o.copyToChannel(a,i)); N[name]=bed(name,out,9000)}).catch(e=>console.warn('no '+name,e))}
function start(){
  const AC=window.AudioContext||window.webkitAudioContext; if(!AC)return; ctx=new AC({latencyHint:'interactive'}); load();
  const lim=ctx.createDynamicsCompressor(); lim.threshold.value=-10; lim.ratio.value=8; lim.attack.value=.004; lim.release.value=.2; lim.connect(ctx.destination);
  master=gain(muted?0:.9,lim); N.outGain=gain(1,master); out=filt('lowpass',18000,.3,N.outGain); inn=gain(1,master);
  // the echo of a hard room
  const sr=ctx.sampleRate, ir=ctx.createBuffer(2,Math.floor(1.5*sr),sr); for(let c=0;c<2;c++){const a=low(white(ir.length),3800); for(let i=0;i<a.length;i++)a[i]*=Math.exp(-i/sr*4.6)*Math.min(1,i/200); ir.copyToChannel(level(a,.05),c)} const cv=ctx.createConvolver(); cv.buffer=ir; wet=gain(0); wet.connect(cv); cv.connect(master);
  recording('fountain',fountain); recording('fountains',fountains); N.leaves=bed('leaves',out); N.wind=bed('wind',out); N.air=bed('air',inn); N.fan=bed('fan',inn);
  // elevator: a motor, its gear and the rush of air in the shaft
  const lf=N.lf=filt('lowpass',900,.4,inn), g=N.lg=gain(0,lf); N.osc=[[1,'sawtooth',.10],[2.01,'triangle',.16],[5.03,'sine',.035]].map(([k,t,v])=>{const o=ctx.createOscillator(); o.type=t; o.connect(gain(v,g)); o.start(); return [o,k]}); const ns=ctx.createBufferSource(); ns.buffer=bufs.air; ns.loop=true; ns.connect(gain(1.1,g)); ns.start();
  // compressors of fridges and vending machines: mains hum
  N.hum=gain(0,inn); for(const [f,v] of [[50,.5],[100,.35],[150,.12],[200,.06]]){const o=ctx.createOscillator(); o.frequency.value=f; o.connect(gain(v,N.hum)); o.start()}
  nextBird=ctx.currentTime+1.5}

// ---------------------------------------------------------------- where the ear is
const NEAR=.8, FAR=.62; // how loud the water is
const ear={x:0,y:0,z:0,rx:1,ry:0};
// how loud something at a place is in the left and the right ear. ref is the distance where it starts to fade
function at(x,y,z,ref){const dx=x-ear.x,dy=y-ear.y,dz=z-ear.z,d=Math.hypot(dx,dy,dz), g=1/(1+(d/ref)**2)**.75, p=d<.05?0:clamp((dx*ear.rx+dy*ear.ry)/d,-1,1)*Math.min(1,d/1.5)*.85; return [g,p,d]}
function field(list,ref,max=1){let l=0,r=0,m=1e9; for(const s of list){const [g,p,d]=at(s[0],s[1],s[2],ref), e=g*g; l+=e*(1-p)/2; r+=e*(1+p)/2; if(d<m)m=d} l=Math.sqrt(l*2); r=Math.sqrt(r*2); const k=max/Math.max(max,l,r); return [l*k,r*k,m]}
const live=()=>ctx&&ctx.state==='running'&&!muted;
// one short sound at a place. returns the node to play into, or null when nobody would hear it
function spot(x,y,z,vol,ref=2.5,outside=false,echo=.5){if(!live())return null; let [g,p,d]=at(x,y,z,ref); if(Math.abs(z-ear.z)>2.6&&!outside)g*=.3; g*=vol; if(g<.004)return null; const pan=ctx.createStereoPanner?ctx.createStereoPanner():gain(1); if(pan.pan)pan.pan.value=p; const q=filt('lowpass',clamp(16000-d*450,1500,16000),.3,gain(g,pan)); pan.connect(outside?out:inn); if(!outside)pan.connect(gain(echo,wet)); return q}
// building blocks: a puff of filtered noise and a tone, both with a soft start and end
function puff(to,t,dur,{type='bandpass',f=1000,f1=f,q=1,v=.5,att=.005,rel=dur*.6}){const s=ctx.createBufferSource(); s.buffer=bufs.noise; const b=filt(type,f,q,to), g=gain(0); s.connect(g); g.connect(b); b.frequency.setValueAtTime(f,t); b.frequency.exponentialRampToValueAtTime(f1,t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+att); g.gain.setValueAtTime(v,Math.max(t+att,t+dur-rel)); g.gain.exponentialRampToValueAtTime(1e-4,t+dur); s.start(t,rnd(1.5)*.6); s.stop(t+dur+.02)}
function tone(to,t,dur,{f=440,f1=f,v=.3,type='sine',att=.003,hold=0}){const o=ctx.createOscillator(), g=gain(0,to); o.type=type; o.connect(g); o.frequency.setValueAtTime(f,t); if(f1!==f)o.frequency.exponentialRampToValueAtTime(f1,t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+att); if(hold)g.gain.setValueAtTime(v,t+att+hold); g.gain.exponentialRampToValueAtTime(1e-4,t+dur); o.start(t); o.stop(t+dur+.02)}

// ---------------------------------------------------------------- short sounds
const heard=[]; const count=k=>{S.log[k]=(S.log[k]||0)+1};
// both halves of a double door move together, one sound is enough
function twin(d,ev){const t=ctx?ctx.currentTime:0; while(heard.length&&t-heard[0][0]>.12)heard.shift(); if(heard.some(h=>h[3]===ev&&Math.hypot(h[1]-d.c[0],h[2]-d.c[1])<2.2))return true; heard.push([t,d.c[0],d.c[1],ev]); return false}
function door(d,ev){if(twin(d,ev))return; const h=d.b[5]-d.b[2], small=h<1.3, to=spot(d.c[0],d.c[1],d.c[2]+1,small?1.7:d.k==='slide'?1.5:ev==='shut'?.8:1.1,2.6); if(!to)return; const t=ctx.currentTime; count(ev);
  if(d.k==='slide'){
    if(small){if(ev==='open')tone(to,t,.12,{f:1870,v:.10,hold:.06}); if(ev!=='shut'){puff(to,t,.42,{f:900,f1:1500,q:2.5,v:.22,att:.03}); tone(to,t,.42,{f:210,f1:330,v:.05,type:'triangle',att:.04,hold:.2})} else tone(to,t,.07,{f:170,f1:90,v:.3}); return}
    if(ev==='shut'){tone(to,t,.12,{f:120,f1:62,v:.5}); puff(to,t,.07,{f:1500,q:.7,v:.22}); return}
    puff(to,t,.72,{f:480,f1:1250,q:.9,v:.34,att:.09,rel:.4}); tone(to,t,.7,{f:128,f1:176,v:.09,type:'sawtooth',att:.08,hold:.35}); puff(to,t,.05,{f:2600,q:1.4,v:.18}); if(ev==='open'){tone(to,t+.6,.1,{f:130,f1:70,v:.3})} return}
  if(small){if(ev==='open'){puff(to,t,.04,{f:2900,q:3,v:.5}); tone(to,t+.02,.3,{f:640,f1:780,v:.04,type:'triangle',att:.08})} if(ev==='shut'){puff(to,t,.05,{f:2300,q:3,v:.7}); tone(to,t,.35,{f:1240,v:.08}); tone(to,t,.25,{f:2015,v:.05})} return}
  const k=d.stall?.6:1; // light cubicle doors
  if(ev==='open'){puff(to,t,.03,{f:2400,q:2.2,v:.7*k}); puff(to,t+.055,.045,{f:1300,q:2,v:.6*k}); tone(to,t+.05,.09,{f:240,f1:150,v:.28*k}); puff(to,t+.1,.45,{f:330,f1:620,q:.8,v:.2*k,att:.12}); creak(to,t+.12,.34,k)}
  else if(ev==='close'){puff(to,t,.45,{f:620,f1:320,q:.8,v:.18*k,att:.12}); creak(to,t+.04,.26,k*.7)}
  else {tone(to,t,.2,{f:105*(d.stall?1.7:1),f1:52,v:.9*k}); puff(to,t,.09,{type:'lowpass',f:900,f1:250,q:.6,v:.8*k}); puff(to,t+.028,.03,{f:2700,q:2.5,v:.5*k})}}
// hinge: a fast row of tiny clicks with a wandering pitch
function creak(to,t,dur,k){if(Math.random()<.45)return; const f=rnd(520,820), o=ctx.createOscillator(), g=gain(0), b=filt('bandpass',f*2.1,5,to); o.type='sawtooth'; o.frequency.setValueAtTime(rnd(46,60),t); o.frequency.linearRampToValueAtTime(rnd(78,120),t+dur*.6); o.frequency.linearRampToValueAtTime(rnd(50,70),t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.10*k,t+dur*.3); g.gain.linearRampToValueAtTime(0,t+dur); o.connect(g); g.connect(b); o.start(t); o.stop(t+dur+.02)}
const CX=22.35, CY=15.2;
function liftDoor(z,ev){const to=spot(CX,14.65,z+1.1,.85,3); if(!to)return; const t=ctx.currentTime; count('lift '+ev);
  if(ev==='shut'){tone(to,t,.16,{f:95,f1:48,v:.8}); puff(to,t,.07,{f:1100,q:.8,v:.4}); return}
  puff(to,t,.06,{f:1700,q:1.5,v:.35}); puff(to,t+.03,.85,{f:ev==='open'?380:700,f1:ev==='open'?800:360,q:.8,v:.42,att:.1,rel:.35}); tone(to,t+.03,.85,{f:ev==='open'?88:112,f1:ev==='open'?116:84,v:.13,type:'sawtooth',att:.1,hold:.45}); for(let i=0;i<5;i++)puff(to,t+.14+i*.15+rnd(.03),.02,{f:rnd(1400,2400),q:3,v:.12}); if(ev==='open')tone(to,t+.88,.12,{f:100,f1:58,v:.4})}
function ding(z){const to=spot(CX,14.4,z+2.2,.85,4,false,.9); if(!to)return; const t=ctx.currentTime; count('ding'); [[1318.5,0],[1046.5,.34]].forEach(([f,d])=>{tone(to,t+d,1.3,{f,v:.34}); tone(to,t+d,.8,{f:f*2.01,v:.09}); tone(to,t+d,.35,{f:f*3.98,v:.04})})}
function beep(z,near){const to=near?spot(ear.x+ear.rx*.3,ear.y+ear.ry*.3,ear.z,.4):spot(CX+.85,14.4,z+1.1,.5); if(!to)return; const t=ctx.currentTime; count('button'); puff(to,t,.018,{f:3200,q:2,v:.5}); tone(to,t+.012,.11,{f:988,v:.3,hold:.05})}
function step(kind,run,z){const t0=ctx.currentTime, side=foot*.12, v=(run?1:.68)*rnd(.8,1.12), to=spot(ear.x+ear.rx*side,ear.y+ear.ry*side,z+.9,v*(kind==='stone'||kind==='grass'?.42:.75),3,kind==='stone'||kind==='grass',.75); foot=-foot; if(!to)return; count('step');
  const heel=(t,k)=>{if(kind==='grass'){puff(to,t,.12,{type:'lowpass',f:1500,f1:500,q:.5,v:.55*k,att:.015}); puff(to,t+.02,.09,{f:3800,q:.7,v:.3*k,att:.02}); return}
    tone(to,t,.075,{f:rnd(125,155),f1:62,v:.75*k}); puff(to,t,.035,{f:rnd(kind==='stone'?1100:1500,kind==='stone'?1700:2300),q:1.1,v:.62*k}); if(kind==='stone')puff(to,t+.012,.085,{f:rnd(2600,3600),q:.6,v:.26*k,att:.012}); if(kind==='metal')tone(to,t,.18,{f:rnd(300,340),v:.12*k})};
  heel(t0,1); heel(t0+(run?.045:.085),.45)}
// sparrows, a bulbul and a dove, all common in Khouribga
function bird(){const p=A.trees.length?A.trees[Math.floor(rnd(A.trees.length))]:null; if(!p)return; const to=spot(p[0],p[1],p[2],.5,13,true); if(!to)return; count('bird'); let t=ctx.currentTime+.02; const q=Math.random();
  if(q<.62){const f=rnd(3300,4400); for(let i=0,n=Math.floor(rnd(3,9));i<n;i++){const g=f*rnd(.92,1.1); tone(to,t,.05,{f:g*.86,f1:g*1.22,v:.22,att:.008}); tone(to,t+.045,.06,{f:g*1.22,f1:g*.8,v:.2,att:.006}); t+=rnd(.12,.3)}}
  else if(q<.88){const f=rnd(1750,2250); for(const [k,d] of [[1,.12],[1.28,.1],[1.12,.14],[1.42,.1],[1.05,.2]].slice(0,Math.floor(rnd(3,6)))){tone(to,t,d+.05,{f:f*k,f1:f*k*rnd(.86,1.12),v:.24,att:.02,hold:d*.5}); t+=d+rnd(.02,.06)}}
  else {const f=rnd(520,590); for(const [k,d] of [[1,.13],[1.12,.16],[1.16,.2],[1.02,.15],[.95,.22]]){tone(to,t,d+.06,{f:f*k,f1:f*k*.94,v:.3,att:.035,hold:d*.4}); t+=d+.07}}}

// ---------------------------------------------------------------- every frame
// how much of the outside you hear, and how much the room rings. zones come from app2.js
function room(zone){const k=zone[0], o=zone==='out'||zone==='roof'; if(o)return {open:1,cut:18000,wet:0,air:0}; if(zone==='cab')return {open:.03,cut:350,wet:.12,air:.5}; if(zone==='hall')return {open:.32,cut:1500,wet:.5,air:.3}; if(zone==='cantine'||zone==='nurse')return {open:.26,cut:1200,wet:.32,air:.35}; if(k==='s'||zone==='lobby')return {open:.07,cut:600,wet:.8,air:.16}; if(k==='w')return {open:.05,cut:500,wet:.65,air:.3}; if(zone==='deck')return {open:.12,cut:900,wet:.35,air:.35}; return {open:.14,cut:900,wet:.3,air:.4}}
export function update(dt,s){
  const c=s.cam.position, e=s.cam.matrixWorld.elements; ear.x=c.x; ear.y=-c.z; ear.z=c.y; {const n=Math.hypot(e[0],e[2])||1; ear.rx=e[0]/n; ear.ry=-e[2]/n}
  // doors: did one start to open, start to close or fall shut since the last frame
  const ready=live();
  for(const m of doors){const t=m.d.t, dir=Math.sign(t-m.t); if(ready){if(dir>0&&m.dir<=0)door(m.d,'open'); else if(dir<0&&m.dir>=0)door(m.d,'close'); if(t===0&&m.t>0)door(m.d,'shut')} if(dir||t===0||t===1)m.dir=t===0||t===1?0:dir; m.t=t}
  // elevator
  const L=s.L, d=Math.sign(L.door-lift.door), want=L.go===null?[...L.q]:[L.go,...L.q]; if(ready){if(d>0&&lift.dir<=0)liftDoor(L.z,'open'); else if(d<0&&lift.dir>=0)liftDoor(L.z,'close'); if(L.door===0&&lift.door>0)liftDoor(L.z,'shut'); if(L.go===null&&lift.go!==null)ding(L.z); if(want.some(k=>!lift.want.includes(k))||L.go===null&&lift.go===null&&L.hold>lift.hold+.01)beep(s.pos[2],s.cab||Math.hypot(ear.x-CX,ear.y-14)<3)}
  lift.dir=L.door===0||L.door===1?0:d||lift.dir; lift.door=L.door; lift.go=L.go; lift.want=want; lift.hold=L.hold;
  // steps: one for every stride on the ground. a jump to another room is not a walk
  const p=s.pos; if(last){const m=Math.hypot(p[0]-last[0],p[1]-last[1]), out_=s.zone==='out'||s.zone==='roof'; if(m<1.2&&s.ground){acc+=m; if(m<.0005*dt*60)acc=.6; const run=m/Math.max(dt,.001)>4.4; if(acc>(run?1.6:.95)){acc=0; if(ready)step(s.cab?'metal':out_?(s.zone==='out'&&p[2]>.07&&p[2]<.16?'grass':'stone'):'tile',run,p[2])}} else if(m>=1.2)acc=0} last=[...p];
  tick+=dt; if(!ready||tick<.045)return; dt=tick; tick=0; // the slow part runs about 20 times a second
  const q=room(s.zone); let open=q.open, cut=q.cut; // an open front door lets the fountains in
  if(open<1&&p[2]<2)for(const m of doors)if(m.t>0&&Math.abs(m.d.c[1]-4.33)<.4&&m.d.c[2]<1){const k=m.t/(1+(Math.hypot(ear.x-m.d.c[0],ear.y-m.d.c[1])/2.5)**2); open=Math.max(open,q.open+(.85-q.open)*k); cut=Math.max(cut,q.cut+9000*k)}
  ease(N.outGain.gain,open,.18); ease(out.frequency,cut,.18); ease(wet.gain,q.wet,.2);
  // wind comes and goes
  gustT-=dt; if(gustT<0){gustT=rnd(2.5,7); gustTo=Math.pow(Math.random(),1.4)} gust+=(gustTo-gust)*(1-Math.exp(-dt/1.8));
  // water: single splashes beside a fountain, a soft wash of all of them from further away
  if(N.fountain){const w=field(A.jets,2.6,1.1); N.fountain.set(w[0]*NEAR,w[1]*NEAR); ease(N.fountain.f,clamp(14000-w[2]*600,3000,14000))}
  if(N.fountains){const w=field(A.jets,7,1.2); N.fountains.set(w[0]*FAR,w[1]*FAR,.2); ease(N.fountains.f,clamp(7000-w[2]*90,2200,7000))}
  const l=field(A.trees,3.4,1.5), g=.22+.95*gust; N.leaves.set(l[0]*g*.5,l[1]*g*.5,.25);
  const high=clamp(ear.z/16,0,1), wv=(.10+.34*gust)*(.55+1.1*high); N.wind.set(wv,wv*(.8+.4*gust),.4); ease(N.wind.f,350+900*gust+500*high,.5);
  if(ctx.currentTime>nextBird){nextBird=ctx.currentTime+(Math.random()<.35?rnd(.4,1.4):rnd(2.5,8)); if(open>.1)bird()}
  // machines on the same floor
  const fl=a=>a.filter(m=>Math.abs(m[2]-p[2])<2.4), r=field(fl(A.racks),1.8,1.5), h=field(fl(A.hums),1.2,1), k=field(fl(A.macs),1.1,1.2); N.fan.set(r[0]*.5+k[0]*.05,r[1]*.5+k[1]*.05); ease(N.hum.gain,Math.max(h[0],h[1])*.075); N.air.set(q.air*.42,q.air*.42,.3);
  // the motor runs faster and louder with the cabin. through the wall you only hear the low part
  const mv=L.go===null?0:clamp(L.v/1.7,0,1), [mg]=at(CX,CY,L.z+1.2,s.cab?3:2.6); ease(N.lg.gain,mv?(.12+.5*mv)*mg*(s.cab?.75:.5):0,.1); ease(N.lf.frequency,s.cab?1300:420,.1); for(const [o,m] of N.osc)ease(o.frequency,(38+46*mv)*m,.1)}

// ---------------------------------------------------------------- on, off and start
function show(){if(!btn)return; btn.setAttribute('aria-pressed',String(!muted)); btn.setAttribute('aria-label',muted?'Turn the sound on':'Turn the sound off'); btn.title=(muted?'Turn the sound on':'Turn the sound off')+' (M)'; btn.classList.toggle('off',muted)}
let sleep=0; function apply(){if(!ctx)return; clearTimeout(sleep); if(muted||document.hidden){ease(master.gain,0,.04); sleep=setTimeout(()=>{if(muted||document.hidden)ctx.suspend().catch(()=>{})},300)} else {ctx.resume().catch(()=>{}); ease(master.gain,.9,.08)}}
export function toggle(){muted=!muted; try{localStorage.setItem('muted',muted?'1':'0')}catch{} if(!ctx&&!muted)wake(); apply(); show()}
// browsers only allow sound after a click, a key or a tap
function wake(){if(muted)return; if(!ctx){try{start()}catch(e){console.warn('no sound',e); ctx=null; return}} if(ctx&&ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{})}
export function setup(data,dyn,button){
  const of=(re,z)=>data.inst.filter(i=>re.test(i[0])).map(i=>[i[2],i[3],i[4]+z]);
  A={jets:of(/^jet$/,.8),trees:[...of(/^(tree|o_tree|o_weep)$/,2.6),...of(/^palm$/,5)],hums:of(/^(fridge|snack|water)$/,1),racks:of(/^rack$/,1),macs:of(/^imac$/,1)};
  doors=dyn.map(d=>({d,t:d.t,dir:0})); btn=button; show(); btn.onclick=e=>{toggle(); if(e.detail)btn.blur()};
  for(const n of ['pointerdown','pointerup','touchend','click','keydown'])addEventListener(n,e=>{if(!e.composedPath().includes(btn))wake()},{capture:true,passive:true});
  document.addEventListener('visibilitychange',apply);
  // M sits somewhere else on a French keyboard, so ask for the letter. other alphabets fall back to the place of the key
  addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='SELECT')return; if(e.key.toLowerCase()==='m'||e.code==='KeyM'&&e.key.charCodeAt(0)>127)toggle()});
  setTimeout(()=>{if(!ctx)raw??=build()},400)} // ready before the first click, so the click does not stutter
export const S={log:{},get muted(){return muted},get ctx(){return ctx},get master(){return master},get beds(){return N}};
