// Every sound of the walkthrough. Most of it is recorded, see audio.py. The buttons, the chime, the gates in the hall and the machines are made with maths.
// app2.js calls setup() once and update() every frame. This file only watches the doors, the elevator and the player, it never changes them.
// Positions are plan metres: x to the right, y to the back, z up.
import {get} from './files.js'; import {now} from './sky.js';
import * as mix from './mix.js';
import * as weather from './weather.js';
// the recordings in audio/. they come over the network after the first click
const CLIPS=['stepsout','stepsrun','stepsgrass','stepsin','stepscab','dooropen','doorshut','slideopen','slideshut','cubicleopen','cubicleshut','liftopen','liftshut','bulbul','poolhit','poolcue','pooledge','pooldrop'], LOOPS=['fountain','leaves','wind','air','ride'];
const SLOT={poolhit:.25,poolcue:.25,pooledge:.35,bulbul:4,stepsin:.5,stepsout:.5,stepsrun:.5,stepsgrass:.5,stepscab:.5}; // these files hold several pieces, one every so many seconds. audio.py and cues.py must say the same
const RATE=32000, TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
let ctx=null, master, out, inn, wet, muted=false, raw=null, bufs={}, N={}, A={jets:[],trees:[],hums:[],racks:[],macs:[]}, doors=[], btn=null, last=null, acc=0, foot=1, nextBird=0, lastBit={}, moving=new WeakMap(), gust=.5, lift={door:0,dir:0,go:null,want:[],hold:0}, tick=0;
try{muted=localStorage.getItem('muted')==='1'}catch{}

// ---------------------------------------------------------------- raw material
const white=n=>{const a=new Float32Array(n); for(let i=0;i<n;i++)a[i]=Math.random()*2-1; return a};
// one pole filters, run over the whole array
function low(a,f){const k=1-Math.exp(-TAU*f/RATE); let y=0; for(let i=0;i<a.length;i++){y+=k*(a[i]-y);a[i]=y} return a}
function high(a,f){const k=1-Math.exp(-TAU*f/RATE); let y=0; for(let i=0;i<a.length;i++){y+=k*(a[i]-y);a[i]-=y} return a}
function level(a,rms){let s=0; for(const v of a)s+=v*v; const k=rms/Math.sqrt(s/a.length||1); for(let i=0;i<a.length;i++)a[i]*=k; return a}
// blend the tail into the start, so a loop has no click
function loop(a,sec=.5,rate=RATE){const m=Math.floor(sec*rate), n=a.length-m, o=a.slice(0,n); for(let i=0;i<m;i++){const t=i/m; o[i]=a[i]*Math.sqrt(t)+a[n+i]*Math.sqrt(1-t)} return o}
function build(){const L=s=>Math.floor((s+.5)*RATE), two=f=>[loop(f()),loop(f())];
  return {fan:two(()=>{const a=level(low(high(white(L(5)),350),1900),.1); for(let i=0;i<a.length;i++)a[i]+=.018*Math.sin(TAU*236*i/RATE)+.01*Math.sin(TAU*472*i/RATE); return a}),noise:[white(RATE*2)],purr:[purring()]}}
// one breath of a purring cat, in and out: soft little knocks, 26 a second while it breathes in and 23 while it breathes out
function purring(){const a=high(low(white(Math.floor(RATE*2.6)),420),45); let p=0; for(let i=0;i<a.length;i++){const t=i/RATE, into=t<1.2, u=into?t/1.2:(t-1.32)/1.22, e=u>0&&u<1?Math.min(1,u*5,(1-u)*4)*(into?.8:1):0; p=(p+(into?26:23)/RATE)%1; const k=Math.exp(-p*6.5)*Math.min(1,p*40); a[i]=e*(a[i]*k*3+.12*k*Math.sin(TAU*62*t))} return level(a,.09)}
// rain: original procedural loops, made on first use only, so clear weather costs no audio work or bytes.
// rain is the bright outdoor hiss and pavement crackle; rainLow is the muffled body heard under roofs and indoors.
let rainMade=false;
function makeRain(){if(rainMade||!ctx)return; rainMade=true; const sec=5.2, n=Math.floor(sec*RATE), m=Math.floor(.9*RATE);
  const make=(seed,bright)=>{const rnd=(a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(seed), ch=[];
    for(let c=0;c<2;c++){const len=n+m, a=new Float32Array(len), w=new Float32Array(len), drops=new Float32Array(len); for(let i=0;i<len;i++)w[i]=rnd()*2-1;
      const hi=high(Float32Array.from(w),bright?900:220), lo=low(Float32Array.from(w),bright?5200:700), nd=Math.floor((bright?95:22)*len/RATE);
      for(let d=0;d<nd;d++){const p=Math.floor(rnd()*(len-90)), amp=(.2+.8*rnd())*(bright?.7:.28), f=1800+rnd()*4200, l=20+Math.floor(rnd()*60); for(let j=0;j<l;j++)drops[p+j]+=amp*Math.exp(-j/(l*.28))*Math.sin(TAU*f*j/RATE)*(1-j/l)}
      for(let i=0;i<len;i++){const t=i/RATE, mod=.82+.18*Math.sin(TAU*.11*t+seed+c*1.7)+.08*Math.sin(TAU*.37*t+c); a[i]=(hi[i]*.85+lo[i]*.55+(bright?hi[i]*.35:lo[i]*.9))*mod+drops[i]*(bright?1.35:.42)}
      ch.push(level(loop(a,.9,RATE),bright?.115:.10))}
    const b=ctx.createBuffer(2,ch[0].length,RATE); ch.forEach((a,i)=>b.copyToChannel(a,i)); return b};
  bufs.rain=make(5317,true); bufs.rainLow=make(7321,false);
  N.rain=bed('rain',bus.weather.out,11000); N.rainLow=bed('rainLow',bus.weather.inn,800)}
function load(){raw??=build(); for(const k in raw){const b=bufs[k]=ctx.createBuffer(raw[k].length,raw[k][0].length,RATE); raw[k].forEach((a,i)=>b.copyToChannel(a,i))} raw=null}

// ---------------------------------------------------------------- the desk
const gain=(v,to)=>{const g=ctx.createGain(); g.gain.value=v; if(to)g.connect(to); return g};
const filt=(type,f,q,to)=>{const b=ctx.createBiquadFilter(); b.type=type; b.frequency.value=f; b.Q.value=q; if(to)b.connect(to); return b};
const ease=(p,v,t=.12)=>Number.isFinite(v)&&p.setTargetAtTime(v,ctx.currentTime,t);   // a number that is none would stop the whole page
// a stereo bed whose left and right follow where the sources stand
function bed(name,to,f=18000){const s=ctx.createBufferSource(); s.buffer=bufs[name]; s.loop=true; const sp=ctx.createChannelSplitter(2), m=ctx.createChannelMerger(2), l=gain(0), r=gain(0), q=filt('lowpass',f,.3,to); s.connect(sp); sp.connect(l,0); sp.connect(r,1); l.connect(m,0,0); r.connect(m,0,1); m.connect(q); s.start(0,rnd(4)); return {speed:s.playbackRate,l:l.gain,r:r.gain,f:q.frequency,set(a,b=a,t=.12){ease(this.l,a,t);ease(this.r,b,t)}}}
// the recordings from audio/ join in as soon as the browser has unpacked them
const unpack=(name,bytes=get('audio/'+name))=>Promise.resolve(bytes).then(b=>new Promise((ok,no)=>{const p=ctx.decodeAudioData(b.slice().buffer,ok,no); p?.catch?.(()=>{})})).catch(e=>console.warn('no '+name,e));
async function recordings(){for(const k of CLIPS)unpack(k).then(b=>{if(b)bufs[k]=b});
  for(const k of LOOPS){const b=await unpack(k); if(!b)continue; const e=Math.floor(.06*b.sampleRate), ch=[0,1].map(i=>loop(b.getChannelData(Math.min(i,b.numberOfChannels-1)).slice(e,-e),1.5,b.sampleRate)), o=bufs[k]=ctx.createBuffer(2,ch[0].length,b.sampleRate); ch.forEach((a,i)=>o.copyToChannel(a,i)); N[k]=bed(k,{fountain:bus.water.out,leaves:bus.wind.out,wind:bus.wind.out,air:bus.things.inn,ride:bus.doors.inn}[k])}}
// one channel for each slider in mix.js, with a way to the outside, into the room and into its echo. people have a channel of their own, past all of them
let bus={}, voices=null;
const faders=()=>{if(!ctx)return; ease(voices.gain,mix.level('voices'),.03); for(const k in bus)for(const g of Object.values(bus[k]))ease(g.gain,mix.level(k),.03)}; mix.on(faders);
function start(){
  const AC=window.AudioContext||window.webkitAudioContext; if(!AC)return; ctx=new AC({latencyHint:'interactive'}); load();
  const lim=ctx.createDynamicsCompressor(); lim.threshold.value=-10; lim.ratio.value=8; lim.attack.value=.004; lim.release.value=.2; lim.connect(ctx.destination);
  master=gain(muted?0:.9,lim); N.outGain=gain(1,master); out=filt('lowpass',18000,.3,N.outGain); inn=gain(1,master);
  // the echo of a hard room
  const sr=ctx.sampleRate, ir=ctx.createBuffer(2,Math.floor(1.5*sr),sr); for(let c=0;c<2;c++){const a=low(white(ir.length),3800); for(let i=0;i<a.length;i++)a[i]*=Math.exp(-i/sr*4.6)*Math.min(1,i/200); ir.copyToChannel(level(a,.05),c)} const cv=ctx.createConvolver(); cv.buffer=ir; wet=gain(0); wet.connect(cv); cv.connect(master);
  voices=gain(mix.level('voices'),master); bus=Object.fromEntries(mix.KINDS.filter(([k])=>k!=='disco'&&k!=='music').map(([k])=>[k,{out:gain(mix.level(k),out),inn:gain(mix.level(k),inn),wet:gain(mix.level(k),wet)}])); bus.chat={out:gain(mix.level('chat'),master)};   // the chat rings in your ear and not in the room
  N.fan=bed('fan',bus.things.inn); recordings();
  // compressors of fridges and vending machines: mains hum
  N.hum=gain(0,bus.things.inn); for(const [f,v] of [[50,.5],[100,.35],[150,.12],[200,.06]]){const o=ctx.createOscillator(); o.frequency.value=f; o.connect(gain(v,N.hum)); o.start()}
  nextBird=ctx.currentTime+1.5}

// ---------------------------------------------------------------- where the ear is
const NEAR=.28, FAR=.09; // how loud the water is, beside a fountain and from further away
const ear={x:0,y:0,z:0,rx:1,ry:0};
// how loud something at a place is in the left and the right ear. ref is the distance where it starts to fade
function at(x,y,z,ref){const dx=x-ear.x,dy=y-ear.y,dz=z-ear.z,d=Math.hypot(dx,dy,dz), g=1/(1+(d/ref)**2)**.75, p=d<.05?0:clamp((dx*ear.rx+dy*ear.ry)/d,-1,1)*Math.min(1,d/1.5)*.85; return [g,p,d]}
function field(list,ref,max=1){let l=0,r=0,m=1e9; for(const s of list){const [g,p,d]=at(s[0],s[1],s[2],ref), e=g*g; l+=e*(1-p)/2; r+=e*(1+p)/2; if(d<m)m=d} l=Math.sqrt(l*2); r=Math.sqrt(r*2); const k=max/Math.max(max,l,r); return [l*k,r*k,m]}
const live=()=>ctx&&ctx.state==='running'&&!muted;
// one short sound at a place. kind is the slider it belongs to. returns the node to play into, or null when nobody would hear it
function spot(x,y,z,vol,ref=2.5,outside=false,echo=.5,kind='things'){if(!live())return null; let [g,p,d]=at(x,y,z,ref); if(Math.abs(z-ear.z)>2.6&&!outside)g*=.3; g*=vol; if(g<.004)return null; const pan=ctx.createStereoPanner?ctx.createStereoPanner():gain(1); if(pan.pan)pan.pan.value=p; const q=filt('lowpass',clamp(16000-d*450,1500,16000),.3,gain(g,pan)); const to=bus[kind]; pan.connect(outside?to.out:to.inn); if(!outside)pan.connect(gain(echo,to.wet)); return q}
// building blocks: a puff of filtered noise and a tone, both with a soft start and end
function puff(to,t,dur,{type='bandpass',f=1000,f1=f,q=1,v=.5,att=.005,rel=dur*.6}){const s=ctx.createBufferSource(); s.buffer=bufs.noise; const b=filt(type,f,q,to), g=gain(0); s.connect(g); g.connect(b); b.frequency.setValueAtTime(f,t); b.frequency.exponentialRampToValueAtTime(f1,t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+att); g.gain.setValueAtTime(v,Math.max(t+att,t+dur-rel)); g.gain.exponentialRampToValueAtTime(1e-4,t+dur); s.start(t,rnd(1.5)*.6); s.stop(t+dur+.02)}
function tone(to,t,dur,{f=440,f1=f,v=.3,type='sine',att=.003,hold=0}){const o=ctx.createOscillator(), g=gain(0,to); o.type=type; o.connect(g); o.frequency.setValueAtTime(f,t); if(f1!==f)o.frequency.exponentialRampToValueAtTime(f1,t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+att); if(hold)g.gain.setValueAtTime(v,t+att+hold); g.gain.exponentialRampToValueAtTime(1e-4,t+dur); o.start(t); o.stop(t+dur+.02)}

// play a recording, or one piece of it that is not the same as last time. skip leaves out the start, so a long recording fits a quick door
function play(to,name,{v=1,rate=1,skip=0,t=ctx.currentTime}={}){const b=bufs[name]; if(!b||!to)return null; const n=SLOT[name], s=ctx.createBufferSource(), g=gain(0,to); let len=b.duration-skip; if(n){const c=Math.round(b.duration/n); let i=Math.floor(rnd(c)); if(i===lastBit[name])i=(i+1)%c; lastBit[name]=i; skip=i*n; len=n-.01}
  s.buffer=b; s.playbackRate.value=rate; s.connect(g); g.gain.setValueAtTime(skip&&!n?0:v,t); if(skip&&!n)g.gain.linearRampToValueAtTime(v,t+.07); s.start(t,skip,len); return g}
// a door that turns around half way stops its first sound
function swap(key,g){const o=moving.get(key); if(o)ease(o.gain,0,.04); if(g)moving.set(key,g)}

// ---------------------------------------------------------------- short sounds
const heard=[]; const count=k=>{S.log[k]=(S.log[k]||0)+1};
// both halves of a double door move together, one sound is enough
function twin(d,ev){const t=ctx?ctx.currentTime:0; while(heard.length&&t-heard[0][0]>.12)heard.shift(); if(heard.some(h=>h[3]===ev&&Math.hypot(h[1]-d.c[0],h[2]-d.c[1])<2.2))return true; heard.push([t,d.c[0],d.c[1],ev]); return false}
function door(d,ev){if(twin(d,ev))return; const h=d.b[5]-d.b[2], small=h<1.3, to=spot(d.c[0],d.c[1],d.c[2]+1,small?1.7:d.k==='slide'?1.5:ev==='shut'?.8:1.1,2.6,false,.5,'doors'); if(!to)return; const t=ctx.currentTime; count(ev);
  if(d.k==='slide'){
    if(small){if(ev==='open')tone(to,t,.12,{f:1870,v:.10,hold:.06}); if(ev!=='shut'){puff(to,t,.42,{f:900,f1:1500,q:2.5,v:.22,att:.03}); tone(to,t,.42,{f:210,f1:330,v:.05,type:'triangle',att:.04,hold:.2})} else tone(to,t,.07,{f:170,f1:90,v:.3}); return}
    if(ev==='shut')return; swap(d,play(to,ev==='open'?'slideopen':'slideshut',{v:.42,skip:.42})); return}
  if(small){if(ev==='open'){puff(to,t,.04,{f:2900,q:3,v:.5}); tone(to,t+.02,.3,{f:640,f1:780,v:.04,type:'triangle',att:.08})} if(ev==='shut'){puff(to,t,.05,{f:2300,q:3,v:.7}); tone(to,t,.35,{f:1240,v:.08}); tone(to,t,.25,{f:2015,v:.05})} return}
  if(ev==='close')return; play(to,(d.stall?'cubicle':'door')+ev,{v:ev==='open'?.55:.85,rate:rnd(.95,1.05)})}
const CX=22.35, CY=15.2;
export const swung=(d,ev)=>{if(ctx)door(d,ev==='shut'?'shut':'open')};   // the doors of the student residence, see dorm.js
function liftDoor(z,ev){const to=spot(CX,14.65,z+1.1,.85,3,false,.5,'doors'); if(!to)return; count('lift '+ev);
  if(ev!=='shut')swap(lift,play(to,ev==='open'?'liftopen':'liftshut',{v:.48,skip:.15}))}
function ding(z){const to=spot(CX,14.4,z+2.2,.85,4,false,.9,'doors'); if(!to)return; const t=ctx.currentTime; count('ding'); [[1318.5,0],[1046.5,.34]].forEach(([f,d])=>{tone(to,t+d,1.3,{f,v:.34}); tone(to,t+d,.8,{f:f*2.01,v:.09}); tone(to,t+d,.35,{f:f*3.98,v:.04})})}
function beep(z,near){const to=near?spot(ear.x+ear.rx*.3,ear.y+ear.ry*.3,ear.z,.4,2.5,false,.5,'doors'):spot(CX+.85,14.4,z+1.1,.5,2.5,false,.5,'doors'); if(!to)return; const t=ctx.currentTime; count('button'); puff(to,t,.018,{f:3200,q:2,v:.5}); tone(to,t+.012,.11,{f:988,v:.3,hold:.05})}
function step(kind,run,z){const t0=ctx.currentTime, side=foot*.12, v=(run?1:.68)*rnd(.8,1.12), to=spot(ear.x+ear.rx*side,ear.y+ear.ry*side,z+.9,v*(kind==='stone'||kind==='grass'?.42:.75),3,kind==='stone'||kind==='grass',.75,'steps'); foot=-foot; if(!to)return; count('step');
  const n=kind==='grass'?'stepsgrass':kind==='metal'?'stepscab':kind==='tile'?'stepsin':run?'stepsrun':'stepsout'; play(to,n,{v:{stepsin:1,stepsout:1.1,stepsrun:.85,stepsgrass:.6,stepscab:.8}[n],rate:rnd(.94,1.06)*(run&&n!=='stepsrun'?1.12:1)})}
// somebody else walks by. surface is a recording of steps, or 'out' for the ground outside
export function walker(x,y,z,run,surface){const out_=surface==='out', to=spot(x,y,z+.1,run?.85:.5,2.2,out_,.6,'steps'); if(!to)return; count('walker'); play(to,out_?run?'stepsrun':'stepsout':surface,{v:.9,rate:rnd(.92,1.08)})}
// water, made with maths: a deep thump, a rush of spray, and bubbles that ring higher while they shrink. force goes from 0 to 1
function bubbles(to,t,n,sec,v){for(let i=0;i<n;i++){const f=rnd(380,1500), d=rnd(.03,.11), s=t+.04+sec*Math.pow(Math.random(),1.5); tone(to,s,d,{f,f1:f*rnd(1.15,1.6),v:v*rnd(.3,1)*(600/(f+300)),att:.004})}}
export function splash(force){const to=spot(ear.x,ear.y,ear.z-1.4,1,3,true,0,'water'); if(!to)return; const t=ctx.currentTime, k=.35+.65*force; count('splash');
  tone(to,t,.28,{f:120,f1:55,v:.55*force}); puff(to,t,.38*k+.1,{type:'lowpass',f:1500,f1:260,q:.5,v:.95*k,att:.008}); puff(to,t+.02,.75*k+.15,{f:3400,f1:1300,q:.6,v:.50*k,att:.03}); puff(to,t+.16,.55*k+.1,{f:2300,f1:900,q:.7,v:.32*k,att:.09}); bubbles(to,t+.05,Math.round(8+22*force),.9*k,.20); puff(to,t+.42,.8*k,{type:'highpass',f:4200,f1:2600,q:.5,v:.10*k,att:.12})}
// one step through knee deep water
export function slosh(force){const side=foot*.15, to=spot(ear.x+ear.rx*side,ear.y+ear.ry*side,ear.z-1.4,1,3,true,0,'water'); foot=-foot; if(!to)return; const t=ctx.currentTime, k=(.3+.7*force)*rnd(.8,1.15); count('slosh'); puff(to,t,.30,{type:'lowpass',f:rnd(700,1000),f1:320,q:.6,v:.42*k,att:.05}); puff(to,t+.05,.34,{f:rnd(1700,2500),f1:1100,q:.8,v:.17*k,att:.08}); bubbles(to,t+.06,3+Math.round(5*force),.3,.12*k)}
// push off and come down again
let place='out'; const floor=()=>place==='out'?'stepsout':place==='cab'?'stepscab':'stepsin';
export function hop(wet){if(wet)return slosh(.8); const to=spot(ear.x,ear.y,ear.z-1.4,.4,3,place==='out',.5,'steps'); if(!to)return; count('jump'); play(to,floor(),{v:.55,rate:1.15})}
export function land(force){const to=spot(ear.x,ear.y,ear.z-1.5,.75,3,place==='out',.8,'steps'); if(!to)return; const t=ctx.currentTime; count('land'); tone(to,t,.13,{f:105,f1:48,v:.5*force}); play(to,floor(),{v:.9+.5*force,rate:.88}); play(to,floor(),{v:.6,rate:.95,t:t+.035})}
// a chair takes your weight or lets it go, and an iMac lets you in
export function sit(down){const to=spot(ear.x,ear.y,ear.z-.8,.6,3,false,.4); if(!to)return; const t=ctx.currentTime; count('sit'); puff(to,t,.3,{type:'lowpass',f:down?700:420,f1:down?240:620,q:.5,v:.5,att:.05}); tone(to,t+.05,.16,{f:down?150:190,f1:down?95:240,v:.12,type:'triangle',att:.03}); puff(to,t+.3,.5,{f:900,f1:600,q:2,v:.09,att:.12})}
export function purr(x,y,z){const to=spot(x,y,z,.55,1.1,place==='out',.15,'cats'); if(!to)return; count('purr'); play(to,'purr',{rate:rnd(.95,1.05)})}
// a piece on the board, and a small chord when a game begins or ends
// Load the original Three_Playground impact only when someone uses the table.
let pongClip;
export function loadPong(){
  if(ctx&&!pongClip)pongClip=unpack('pingpong').then(b=>{bufs.pingpong=b; if(!b)pongClip=null});
}
export function pong(kind){
  if(!live())return;
  if(!bufs.pingpong)return loadPong();
  const bat=kind==='bat', to=spot(ear.x,ear.y,ear.z-.4,bat?.55:.35,3,true,0,'things');
  count('pingpong'); play(to,'pingpong',{rate:bat?.96:1.15});
}
export function chess(kind){const to=spot(ear.x,ear.y,ear.z-.4,.4,3,false,.3); if(!to)return; const t=ctx.currentTime; count('chess'); if(kind==='start')return [392,523.3].forEach((f,i)=>tone(to,t+i*.12,.5,{f,v:.16,att:.01})); puff(to,t,.05,{f:1900,f1:900,q:1.5,v:.6,att:.002}); tone(to,t,.07,{f:330,f1:190,v:.3,type:'triangle'})}
// the pool and football tables. p is a place in plan metres, force goes from 0 to 1, and late is how many seconds to wait
export function table(kind,p,force=1,late=0){const to=spot(p[0],p[1],p[2],.6,3,false,.35); if(!to)return; const t=ctx.currentTime, v=.12+.88*force; count('table '+kind);
  if(kind==='start')return [392,523.3].forEach((f,i)=>tone(to,t+i*.12,.5,{f,v:.16,att:.01})); if(kind==='goal'){tone(to,t,.16,{f:140,f1:70,v:.8}); return [523.3,659.3,784].forEach((f,i)=>tone(to,t+.1+i*.09,.45,{f,v:.16,att:.01}))}
  // recordings of real balls. a soft touch is quiet and dull, a hard one loud and bright
  if(kind==='hit'||kind==='cue'||kind==='edge'){to.frequency.value=Math.min(to.frequency.value,1800+15000*force); if(play(to,'pool'+kind,{v:(kind==='edge'?.75:1.25)*(.05+.95*force**.8),rate:rnd(.95,1.06),t:t+late}))return}
  if(kind==='drop'&&play(to,'pooldrop',{v:.8,rate:rnd(.96,1.04),t:t+late}))return;
  // until they have arrived, noise stands in for them
  if(kind==='hit'||kind==='cue')return puff(to,t+late,.012,{f:2300,q:.6,v:.9*v,att:.0004}); if(kind==='edge')return puff(to,t+late,.06,{type:'lowpass',f:420,f1:200,q:.7,v:.6*v,att:.002}); if(kind==='drop')return puff(to,t+late,.3,{type:'lowpass',f:620,f1:260,q:.7,v:.5,att:.01});
  if(kind==='kick'){puff(to,t,.035,{f:1500,f1:800,q:1.3,v:.9,att:.001}); return tone(to,t,.07,{f:300,f1:150,v:.5,type:'triangle'})} puff(to,t,.03,{f:kind==='man'?1100:750,q:1.6,v:.45,att:.001}); tone(to,t,.05,{f:kind==='man'?420:260,f1:180,v:.2,type:'triangle'})}
// the small sounds of the games on the PlayStations, see ps/main.js. they come out of the screen
export function game(p,f,f1,sec,v,type){const to=spot(p[0],p[1],p[2],.5,3,false,.2); if(!to)return; count('game'); tone(to,ctx.currentTime,sec,{f,f1,v,type})}
export function chime(){const to=spot(ear.x,ear.y,ear.z,.3,3,false,.3); if(!to)return; const t=ctx.currentTime; count('login'); [392,587.3,784].forEach((f,i)=>tone(to,t+i*.07,.9,{f,v:.16,att:.012}))}
// somebody wrote in the chat: one low, round note. a ping is two. both start slowly, so nobody jumps, and a busy chat rings once every two seconds at most
let rang=-9; export function note(ping){if(!live())return; const t=ctx.currentTime; if(t-rang<(ping?.5:2))return; rang=t; count(ping?'ping':'message'); const to=filt('lowpass',1400,.3,bus.chat.out); (ping?[[440,0],[587.3,.16]]:[[440,0]]).forEach(([f,d])=>tone(to,t+d,.6,{f,v:ping?.04:.025,att:.03}))}
// your fist, and somebody who falls over, see npc.js
export function punch(x,y,z,kind){const to=spot(x,y,z,kind==='swing'?.5:.9,3,false,.4); if(!to)return; const t=ctx.currentTime; count('punch '+kind); if(kind==='swing')return puff(to,t,.13,{f:500,f1:1500,q:1.2,v:.5,att:.05});
  tone(to,t,.14,{f:150,f1:58,v:.8}); puff(to,t,.07,{f:1300,f1:500,q:.8,v:.9}); tone(to,t+.05,.2,{f:rnd(300,360),f1:190,v:.10,type:'sawtooth',att:.02}); if(kind==='fall'){tone(to,t+.55,.22,{f:95,f1:42,v:.9}); puff(to,t+.55,.18,{type:'lowpass',f:700,f1:200,q:.6,v:.9})}}
// the vending machines, and what you eat and drink. p is a place in plan metres, without one it happens in your hand
const by_=(p,v)=>p?spot(p[0],p[1],p[2],v,2):spot(ear.x+ear.rx*.1,ear.y+ear.ry*.1,ear.z-.15,v,2,false,.25);
const TREAT={
  coin(to,t){puff(to,t,.018,{f:3200,q:2,v:.5}); tone(to,t+.01,.1,{f:988,v:.25,hold:.05}); for(const [d,f] of [[.16,3100],[.21,4150],[.33,2750]]){tone(to,t+d,.2,{f,v:.13}); tone(to,t+d,.12,{f:f*1.47,v:.07})} puff(to,t+.42,.07,{f:900,q:1,v:.4})},
  spiral(to,t){puff(to,t,.55,{f:420,f1:520,q:3,v:.35,att:.05}); tone(to,t,.55,{f:92,f1:98,v:.12,type:'sawtooth',att:.05,hold:.4})},
  drop(to,t){tone(to,t,.16,{f:130,f1:55,v:.8}); puff(to,t,.12,{f:620,f1:300,q:.8,v:.9}); puff(to,t+.13,.08,{f:800,f1:400,q:.8,v:.4}); tone(to,t+.02,.25,{f:310,v:.08,type:'triangle'})},
  cup(to,t){puff(to,t,.05,{f:1500,q:1.2,v:.7}); puff(to,t+.09,.04,{f:1200,q:1.2,v:.35})},
  pour(to,t,sec){tone(to,t,sec,{f:112,f1:118,v:.09,type:'sawtooth',att:.1,hold:sec-.3}); puff(to,t+.25,sec-.25,{f:900,f1:1900,q:1.3,v:.32,att:.2,rel:.25}); bubbles(to,t+.3,Math.round(sec*9),sec-.5,.05)},
  // something is done, and money for it: a short bright run of bells, longer for the scholarship. then the coins that fall into the wallet, n of them in sec seconds
  award(to,t,big){(big?[523.3,659.3,784,1046.5,1318.5]:[784,1046.5,1318.5]).forEach((f,i,a)=>{const s=t+i*.085, e=i===a.length-1; tone(to,s,e?1.3:.45,{f,v:.17,att:.006}); tone(to,s,e?.7:.25,{f:f*2.01,v:.05}); if(e){tone(to,s,1.1,{f:f*.5,v:.09,type:'triangle',att:.02}); puff(to,s,.5,{type:'highpass',f:7000,q:.5,v:.05,att:.02})}})},
  purse(to,t,[n,sec,v]){for(let i=0;i<n;i++){const s=t+sec*Math.pow(i/n,.9)*.92, f=[3100,3520,4150][i%3]*(1+.012*i)*rnd(.98,1.02); tone(to,s,.16,{f,v:.11*v}); tone(to,s,.1,{f:f*1.47,v:.055*v}); puff(to,s,.02,{f:5200,q:2,v:.10*v})} tone(to,t+sec,.5,{f:1568,v:.09*v,att:.004}); tone(to,t+sec+.07,.6,{f:2093,v:.08*v,att:.004})},
  refuse(to,t){for(const d of [0,.17])tone(to,t+d,.11,{f:196,v:.16,type:'square',hold:.06})},
  ready(to,t){tone(to,t,.5,{f:1568,v:.2}); tone(to,t+.14,.6,{f:2093,v:.2})},
  wrapper(to,t){for(let i=0;i<9;i++)puff(to,t+i*.035+rnd(.02),rnd(.02,.06),{f:rnd(3200,7500),q:1.4,v:rnd(.15,.5)})},
  bite(to,t){for(let i=0;i<7;i++)puff(to,t+rnd(.12),rnd(.015,.04),{f:rnd(900,3400),q:1.8,v:rnd(.4,.9)}); for(let i=0;i<5;i++)puff(to,t+.22+i*.09,.05,{f:rnd(600,1400),q:1.2,v:.18})},
  cap(to,t){puff(to,t,.03,{f:2400,q:2,v:.7}); puff(to,t+.03,.5,{type:'highpass',f:5200,f1:3800,q:.5,v:.3,att:.01})},
  gulp(to,t){tone(to,t,.1,{f:190,f1:330,v:.4,att:.02}); puff(to,t+.02,.08,{type:'lowpass',f:700,f1:350,q:.7,v:.35}); tone(to,t+.12,.07,{f:260,f1:160,v:.2,att:.01})}};
export function treat(name,p,arg){const to=by_(p,name==='pour'?.5:.7); if(!to)return; count(name); TREAT[name](to,ctx.currentTime,arg)}
export const award=big=>treat('award',null,big), purse=(n,sec,v=1)=>treat('purse',null,[n,sec,v]);
// a bulbul, common in Khouribga
function bird(){const p=A.trees.length?A.trees[Math.floor(rnd(A.trees.length))]:null; if(!p)return; const to=spot(p[0],p[1],p[2],.5,13,true,0,'birds'); if(to&&play(to,'bulbul',{v:.3,rate:rnd(.95,1.04)}))count('bird')}

// ---------------------------------------------------------------- every frame
// how much of the outside you hear, and how much the room rings. zones come from app2.js
function room(zone){const k=zone[0], o=zone==='out'||zone==='roof'; if(o)return {open:1,cut:18000,wet:0,air:0}; if(zone==='park')return {open:.08,cut:600,wet:.75,air:.4}; if(zone==='tunnel')return {open:.45,cut:3000,wet:.8,air:.1}; if(zone==='cab')return {open:.03,cut:350,wet:.12,air:.5}; if(zone==='hall')return {open:.32,cut:1500,wet:.5,air:.3}; if(zone==='cantine'||zone==='nurse')return {open:.26,cut:1200,wet:.32,air:.35}; if(k==='s'||zone==='lobby')return {open:.07,cut:600,wet:.8,air:.16}; if(k==='w')return {open:.05,cut:500,wet:.65,air:.3}; if(zone==='deck')return {open:.12,cut:900,wet:.35,air:.35}; return {open:.14,cut:900,wet:.3,air:.4}}
export function update(dt,s){
  place=s.zone==='out'||s.zone==='roof'?'out':s.cab?'cab':'in';
  const c=s.cam.position, e=s.cam.matrixWorld.elements; ear.x=c.x; ear.y=-c.z; ear.z=c.y; {const n=Math.hypot(e[0],e[2])||1; ear.rx=e[0]/n; ear.ry=-e[2]/n}
  // doors: did one start to open, start to close or fall shut since the last frame
  const ready=live();
  for(const m of doors){const t=m.d.t, dir=Math.sign(t-m.t); if(ready){if(dir>0&&m.dir<=0)door(m.d,'open'); else if(dir<0&&m.dir>=0)door(m.d,'close'); if(t===0&&m.t>0)door(m.d,'shut')} if(dir||t===0||t===1)m.dir=t===0||t===1?0:dir; m.t=t}
  // elevator
  const L=s.L, d=Math.sign(L.door-lift.door), want=L.go===null?[...L.q]:[L.go,...L.q]; if(ready){if(d>0&&lift.dir<=0)liftDoor(L.z,'open'); else if(d<0&&lift.dir>=0)liftDoor(L.z,'close'); if(L.door===0&&lift.door>0)liftDoor(L.z,'shut'); if(L.go===null&&lift.go!==null)ding(L.z); if(want.some(k=>!lift.want.includes(k))||L.go===null&&lift.go===null&&L.hold>lift.hold+.01)beep(s.pos[2],s.cab||Math.hypot(ear.x-CX,ear.y-14)<3)}
  lift.dir=L.door===0||L.door===1?0:d||lift.dir; lift.door=L.door; lift.go=L.go; lift.want=want; lift.hold=L.hold;
  // steps: one for every stride on the ground. a jump to another room is not a walk
  const p=s.pos; if(last){const m=Math.hypot(p[0]-last[0],p[1]-last[1]), out_=s.zone==='out'||s.zone==='roof'; if(s.wet)acc=0; else if(m<1.2&&s.ground){acc+=m; if(m<.0005*dt*60)acc=.6; const run=m/Math.max(dt,.001)>4.4; if(acc>(run?1.6:.95)){acc=0; if(ready)step(s.cab?'metal':out_?(s.zone==='out'&&p[2]>.07&&p[2]<.16?'grass':'stone'):'tile',run,p[2])}} else if(m>=1.2)acc=0} last=[...p];
  tick+=dt; if(!ready||tick<.045)return; dt=tick; tick=0; // the slow part runs about 20 times a second
  const q=room(s.zone); let open=q.open, cut=q.cut; // an open front door lets the fountains in
  if(open<1&&p[2]<2)for(const m of doors)if(m.t>0&&Math.abs(m.d.c[1]-4.33)<.4&&m.d.c[2]<1){const k=m.t/(1+(Math.hypot(ear.x-m.d.c[0],ear.y-m.d.c[1])/2.5)**2); open=Math.max(open,q.open+(.85-q.open)*k); cut=Math.max(cut,q.cut+9000*k)}
  ease(N.outGain.gain,open,.18); ease(out.frequency,cut,.18); ease(wet.gain,q.wet,.2);
  // wind comes and goes, with the same gusts that bend the trees
  gust+=(s.gust-gust)*(1-Math.exp(-dt/.5));
  // water: one recording for all fountains, clear beside one and soft from further away
  if(N.fountain){const w=field(A.jets,2.6,1.1), f=field(A.jets,7,1.2); N.fountain.set(w[0]*NEAR+f[0]*FAR,w[1]*NEAR+f[1]*FAR,.15); ease(N.fountain.f,clamp(14000-w[2]*450,2500,14000))}
  const l=field(A.trees,3.4,1.5), g=.22+.95*gust; N.leaves?.set(l[0]*g*.35,l[1]*g*.35,.25);
  const high=clamp(ear.z/16,0,1), wv=(.10+.34*gust)*(.55+1.1*high); if(N.wind){N.wind.set(wv*1.6,wv*1.6*(.8+.4*gust),.4); ease(N.wind.f,700+2500*gust+800*high,.5)}
  // rain: bright outside, soft under a roof, muffled indoors. the open front door lets some brightness in, like the fountains
  const wr=Math.min(1,Math.max(0,weather.state.rain));
  if(wr>.004&&!rainMade)makeRain();
  if(N.rain){const ri=Math.pow(wr,.75), ex=wr>.004?weather.exposureAt(ear.x,ear.z,-ear.y):1, gOut=ri*(.10+.90*ex)*(.25+.75*open)*(1+.22*Math.max(0,gust-.5)), gLow=ri*(.20+.55*(1-ex))*(.55+.45*(1-open));
    N.rain.set(gOut*.9,gOut*.9,.25); ease(N.rain.f,clamp(11000*ex+(1-ex)*(1800+5000*open),700,14000),.35);
    N.rainLow.set(gLow,gLow,.3); ease(N.rainLow.f,clamp(420+900*ex,350,1800),.35)}
  if(ctx.currentTime>nextBird){nextBird=ctx.currentTime+rnd(7,20); if(open>.1&&now.e>-2)bird()}
  // machines on the same floor
  const fl=a=>a.filter(m=>Math.abs(m[2]-p[2])<2.4), r=field(fl(A.racks),1.8,1.5), h=field(fl(A.hums),1.2,1), k=field(fl(A.macs),1.1,1.2); N.fan.set(r[0]*.2+k[0]*.02,r[1]*.2+k[1]*.02); ease(N.hum.gain,Math.max(h[0],h[1])*.03); N.air?.set(q.air*.4,q.air*.4,.3);
  // the motor runs faster and louder with the cabin. through the wall you only hear the low part
  const mv=L.go===null?0:clamp(L.v/1.7,0,1), [mg]=at(CX,CY,L.z+1.2,s.cab?3:2.6); if(N.ride){const v=mv?(.12+.5*mv)*mg*(s.cab?2.2:1.5):0; N.ride.set(v,v,.1); ease(N.ride.f,s.cab?6000:420,.1); ease(N.ride.speed,.8+.25*mv,.1)}}

// ---------------------------------------------------------------- on, off and start
function show(){if(!btn)return; btn.setAttribute('aria-pressed',String(!muted)); btn.setAttribute('aria-label',muted?'Turn the sound on':'Turn the sound off'); btn.classList.toggle('off',muted)}
let sleep=0, resting=false; const quiet=()=>muted||resting||document.hidden;
function apply(){if(!ctx)return; clearTimeout(sleep); if(quiet()){ease(master.gain,0,.04); sleep=setTimeout(()=>{if(quiet())ctx.suspend().catch(()=>{})},300)} else {ctx.resume().catch(()=>{}); ease(master.gain,.9,.08)}}
export function toggle(){muted=!muted; try{localStorage.setItem('muted',muted?'1':'0')}catch{} if(!ctx&&!muted)wake(); apply(); show()}
// browsers only allow sound after a click, a key or a tap
export function rest(on){if(resting===on&&(ctx||on))return; resting=on; if(!on)wake(); apply()}   // the pause menu
function wake(){if(muted||resting)return; if(!ctx){try{start()}catch(e){console.warn('no sound',e); ctx=null; return}} if(ctx&&ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{})}
export function setup(data,dyn,button){
  const of=(re,z)=>data.inst.filter(i=>re.test(i[0])).map(i=>[i[2],i[3],i[4]+z]);
  A={jets:of(/^jet$/,.8),trees:[...of(/^(tree|o_tree|o_weep)$/,2.6),...of(/^palm$/,5)],hums:of(/^(fridge|snackc?|coffee(art)?|water)$/,1),racks:of(/^rack$/,1),macs:of(/^imac$/,1)};
  doors=dyn.map(d=>({d,t:d.t,dir:0})); btn=button; show(); btn.onclick=e=>{toggle(); if(e.detail)btn.blur()};
  for(const n of ['pointerdown','pointerup','touchend','click','keydown'])addEventListener(n,e=>{
    // Opening the closet as the first action shouldn't synchronously start campus audio.
    if(!ctx&&(e.target.closest?.('[data-t=look],#look,.dressing #in')||e.code==='KeyC'))return;
    if(!e.composedPath().includes(btn))wake()},{capture:true,passive:true});
  document.addEventListener('visibilitychange',apply);
  // M sits somewhere else on a French keyboard, so ask for the letter. other alphabets fall back to the place of the key
  addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||/^(SELECT|INPUT)$/.test(e.target.tagName))return; if(e.key.toLowerCase()==='m'||e.code==='KeyM'&&e.key.charCodeAt(0)>127)toggle()});
  setTimeout(()=>{if(!ctx)raw??=build()},400)} // ready before the first click, so the click does not stutter
// what engine.js needs to play the vehicles into the same rooms
export const kit=()=>ctx&&{ctx,inn:bus.cars.inn,wet:bus.cars.wet,puff,tone,live,bufs};
export const S={log:{},note,get muted(){return muted},get quiet(){return quiet()},get ctx(){return ctx},get master(){return master},get voices(){return voices},get bus(){return bus},get disco(){return mix.level('disco')},get music(){return mix.level('music')},get beds(){return N},get pieces(){return CLIPS.filter(k=>bufs[k]).length}};
