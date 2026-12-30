// Sitting down at an iMac. A popup shows above the iMac in front of you. A click walks you to the chair, sits you down and brings your eyes in front of the screen.
// The login and the desktop live in mac.js, which only loads when you come close to an iMac. They are a normal page that lies exactly over the screen in the picture.
// PostHog hears that somebody sat down, logged in, opened an app, changed or ran code or went to GitHub, never what they type. mac.js itself sends nothing.
// While you use the Mac nothing in the picture moves, so app2.js draws no 3D and the graphics card rests.
import * as THREE from 'three';
import {get} from './files.js';
import * as sound from './sound.js';
import * as wallet from './wallet.js';
import {meter} from './reward.js';
import {MINUTE,IDLE,GAP,MAC_DAY} from './bank.js';
// A fixed same-origin lookup, independent of the login and address fields.
async function stars(){
  if(location.protocol==='file:')return;
  try{
    const r=await fetch('/stars',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)});
    if(r.ok)return (await r.json()).stars;
  }catch{} // offline
}
const D2R=Math.PI/180, REACH=1.9, EYE=.6, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), near=(a,to)=>to+Math.round((a-to)/(2*Math.PI))*2*Math.PI;   // near: the angle to, written so that it is less than half a turn from a
let app=null, macs=[], shape=null, target=null, state='', seat=null, box=null, desk=null, wall='', code=null, size='';
export const busy=()=>state!=='', moving=()=>state==='sit'||state==='stand', aimed=()=>target!==null, now=()=>state;
// what the others see: you walk to the chair and sit on it, turned to the screen. the chair rolls, so this follows it
export function body(){if(!state)return null; const p=app.cam.position, r=app.cam.rotation; if(seat.t<seat.walk+.35)return app.seated(seat.m.chair.x,-seat.m.chair.z,seat.floor)??{x:p.x,y:-p.z,z:seat.floor,yaw:r.y,pitch:r.x}; const [x,z,turn]=seat.chair(seat.t); return {x,y:-z,z:seat.floor,yaw:turn-Math.PI/2,pitch:-.12,sit:true,desk:true}}
export const where=()=>[app.cam.position.x,-app.cam.position.z,seat.floor];

// inst is the list of all furniture, lods draws it, model is the iMac. every iMac gets the chair that stands in front of its screen
export function setup(a){app=a; const b=new THREE.Box3(); a.model.traverse(m=>{if(m.isMesh&&m.material.name.startsWith('img:imac')){m.geometry.computeBoundingBox(); b.copy(m.geometry.boundingBox)}});
  const dx=b.max.x-b.min.x, dy=b.max.y-b.min.y; shape={x:(b.min.x+b.max.x)/2,y:(b.min.y+b.max.y)/2,w:b.max.z-b.min.z,h:Math.hypot(dx,dy),tilt:Math.atan2(dx,dy)};
  const nth={}, chairs=[]; for(const i of a.inst){const k=nth[i[0]]=(nth[i[0]]??-1)+1; if(/^(office|bluechair)$/.test(i[0]))chairs.push({g:a.lods.find(g=>g.name===i[0]),k,x:i[2],z:-i[3],y:i[4],turn:i[5]*D2R})}
  for(const [n,lv,x,y,z,r] of a.inst){if(n!=='imac')continue; const fx=Math.cos(r*D2R), fz=-Math.sin(r*D2R), at=c=>Math.hypot(c.x-x-fx*.8,c.z+y-fz*.8), chair=chairs.filter(c=>Math.abs(c.y+.77-z)<.2).sort((p,q)=>at(p)-at(q))[0];
    if(!chair||at(chair)>.45)continue;   // the front one at the reception has no chair
    macs.push({x,z:-y,y:z,fx,fz,turn:r*D2R,floor:chair.y,chair,eye:new THREE.Vector3(x+fx*shape.x,z+shape.y,-y+fz*shape.x),host:lv===1||lv===2?`e${lv}r${1+Math.floor((18.04-x)/1.68)}p${1+Math.round(y/.69)}`:'imac'})}
  const s=app.popup; s.firstChild.textContent=app.touch?'Tap to log in':'Click to log in'; s.onclick=()=>start()}

// ---------------------------------------------------------------- the popup
const dir=new THREE.Vector3(), tip=new THREE.Vector3(), ray=new THREE.Raycaster(), ball=new THREE.Sphere(new THREE.Vector3(),.36);
// the iMac you stand in front of and look at, or null. rival says how exactly you look at a chair, see chair.js
export function look(free=true,rival=0){if(!app)return; const e=app.cam.position, was=target; app.cam.getWorldDirection(dir); const dl=Math.hypot(dir.x,dir.z)||1; let best=1e9; target=null;
  if(free)for(const m of macs){const x=m.eye.x-e.x, y=m.eye.y-e.y, z=m.eye.z-e.z; if(Math.abs(y+.52)>.5)continue; const d=Math.hypot(x,z); if(d>REACH||d<.3||-(x*m.fx+z*m.fz)<d*.3)continue; const aim=(x*dir.x+z*dir.z)/d/dl; if(aim<.84||Math.abs(Math.atan2(y,d)-Math.asin(dir.y))>.85)continue; const v=(1-aim)*4+d*.3; if(v<best&&!app.taken(m.chair.x,-m.chair.z,m.floor)){best=v;target=m}}
  if(target&&rival&&tip.copy(target.eye).sub(e).normalize().dot(dir)<rival)target=null;
  if(target&&app.solid.blocked(e,tip.copy(target.eye).setY(target.eye.y+.17)))target=null;   // a wall between you. the top counts, because the block you bump into at the reception is as high as the middle
  if(target&&!code)load();
  const p=app.popup; if(!!target!==!!was)p.classList.toggle('on',!!target); if(!target)return;
  tip.set(target.x,target.y+.57,target.z).project(app.cam); p.style.transform=`translate(${clamp((tip.x+1)/2*innerWidth,90,innerWidth-90).toFixed(1)}px,${clamp((1-tip.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`}
// a click on the picture. the middle is where a locked mouse and a game controller aim
export function click(nx,ny){if(!target||state)return false; if(nx||ny){ray.setFromCamera(new THREE.Vector2(nx,ny),app.cam); ball.center.copy(target.eye); if(!ray.ray.intersectsSphere(ball))return false} start(); return true}
// the program of the Mac and the picture its screen already shows. a failed load may try again
function load(){return code=Promise.all([get('mac').then(b=>{const u=URL.createObjectURL(new Blob([b],{type:'text/javascript'})); return import(u).finally(()=>URL.revokeObjectURL(u))}),get('imac')]).catch(e=>{code=null; throw e}), code.catch(()=>{}), code}

// ---------------------------------------------------------------- the way to the chair and back
// a smooth curve through keys of [time, values], which never swings past a key
function curve(K){const n=K[0].length, S=K.map((k,i)=>k.map((v,c)=>{if(!i||i===K.length-1||!c)return 0; const a=k[0]-K[i-1][0], b=K[i+1][0]-k[0], p=(v-K[i-1][c])/a, q=(K[i+1][c]-v)/b; return p*q>0?3*(a+b)/((2*b+a)/p+(b+2*a)/q):0}));
  return t=>{let i=0; while(i<K.length-2&&t>K[i+1][0])i++; const A=K[i],B=K[i+1],h=B[0]-A[0],u=clamp((t-A[0])/h,0,1),w=u*u,q=w*u, o=[]; for(let c=1;c<n;c++)o.push((2*q-3*w+1)*A[c]+(q-2*w+u)*h*S[i][c]+(3*w-2*q)*B[c]+(q-w)*h*S[i+1][c]); return o}}
// how the screen lies in the window. a small window gets the whole of it, because letters on a small iMac would be too small to read
function frame(){const W=innerWidth,H=innerHeight,k=shape.w/shape.h, small=W<760||H<480, h=small?Math.max(H,W/k):Math.min(H*.84,W*.94/k); return {small,w:h*k,h,fov:2*Math.atan(shape.h*H/h/2/EYE)/D2R}}
function plan(){const m=seat.m, [px,py,pz,yaw,pitch,fov]=seat.from, c=m.chair, t=seat.walk, on=d=>[m.x+m.fx*d,m.z+m.fz*d], [ax,az]=on(.82), [bx,bz]=on(.86), to=near(yaw,Math.atan2(m.fx,m.fz)), mid=(a,b,k)=>a+(b-a)*k, C=Math.cos(shape.tilt)*EYE, y=Math.sin(shape.tilt)*EYE;
  seat.cam=curve([[0,px,py,pz,yaw,pitch,fov],[t*.5,mid(px,ax,.5),py,mid(pz,az,.5),mid(yaw,to,.4),mid(pitch,-.45,.75),fov],[t,ax,py,az,mid(yaw,to,.93),-.45,fov],[t+.3,ax,py-.02,az,to,-.47,fov],[t+1.1,bx,m.floor+1.17,bz,to,-.2,fov],[t+2,m.eye.x+m.fx*C,m.eye.y+y,m.eye.z+m.fz*C,to,-shape.tilt,seat.frame.fov]]);
  // the chair rolls back, turns to you, and rolls in with you
  const face=near(c.turn,m.turn+Math.PI), side=Math.sign((px-m.x)*m.fz-(pz-m.z)*m.fx)||1, [qx,qz]=on(1.02), [rx,rz]=on(.94), [sx,sz]=on(.76); seat.end=t+2;
  seat.chair=curve([[0,c.x,c.z,c.turn],[t*.35,c.x,c.z,c.turn],[t+.1,qx,qz,face+side*.8],[t+.35,qx,qz,face+side*.75],[t+1.1,rx,rz,face],[t+2,sx,sz,face]])}
const mt=new THREE.Matrix4(), qt=new THREE.Quaternion(), up=new THREE.Vector3(0,1,0), one=new THREE.Vector3(1,1,1);
export function place(c,x,z,turn){c.g.m[c.k].compose(tip.set(x,c.y,z),qt.setFromAxisAngle(up,turn),one); for(const w of c.g.want)for(let i=0;i<w.length;i++)if(w[i]===c.k)w[i]=-1}   // -1 sends it to the graphics card again
function pose(t){const [x,y,z,yaw,pitch,fov]=seat.cam(t), c=app.cam, step=clamp(Math.min(t,seat.walk-t)*4,0,1), drop=t-seat.walk-1.05;
  c.position.set(x,y+(app.still?0:-.022*step*Math.abs(Math.sin(t*5.2))-(drop>0?.028*Math.exp(-drop*6)*Math.sin(drop*15):0)),z); c.rotation.set(pitch,yaw,0); if(c.fov!==fov){c.fov=fov;c.updateProjectionMatrix()} place(seat.m.chair,...seat.chair(t))}

export function start(){if(!target||state)return; const m=target, e=app.cam.position, r=app.cam.rotation; app.calm(); state='sit'; size=innerWidth+'x'+innerHeight;
  seat={m,floor:m.floor,from:[e.x,e.y,e.z,r.y,r.x,app.cam.fov],walk:clamp(Math.hypot(m.x+m.fx*.82-e.x,m.z+m.fz*.82-e.z)/1.4,.5,1.2),t:0,sat:false,frame:frame()}; plan();
  target=null; app.popup.classList.remove('on'); document.body.classList.add('seated'); box=document.createElement('div'); box.id='mac'; box.className='ph-no-capture'; box.tabIndex=-1; document.body.append(box); box.focus({preventScroll:true}); if(document.pointerLockElement)document.exitPointerLock(); window.watch('computer_opened');
  if(app.still){seat.t=seat.end}}
// the screen wakes up. a press on Stand up while the program is still on its way wins
async function wake(){const mine=seat, run=code??load(); let r; try{r=await run}catch(e){console.warn('no Mac',e); if(seat===mine)stand(); return} if(seat!==mine||state!=='use')return;
  wall=URL.createObjectURL(new Blob([r[1]],{type:'image/avif'})); desk=r[0].open(box,{host:seat.m.host,stars,wall,touch:app.touch,sound:{off:()=>sound.S.muted,toggle:sound.toggle},chime:()=>{sound.chime(); window.watch('computer_login'); clockIn()},did:(what,about)=>window.watch(what,about),leave:stand}); fit(); visualViewport?.addEventListener('resize',fit)}
function fit(){if(!desk)return; const f=seat.frame, v=window.visualViewport, H=f.small&&v?v.height:innerHeight; desk.fit(f.small?{small:true,x:0,y:v?v.offsetTop:0,w:innerWidth,h:H}:{small:false,x:(innerWidth-f.w)/2,y:(innerHeight-f.h)/2,w:f.w,h:f.h})}
// the counter. from the login on every minute pays, see bank.js. the page only says that you still work, right after every minute, and the clock of the server counts. nobody hears what you do or type
// the seconds run here, but the money is what the server answered, so nobody sees money that is not there. beat: the last minute the page spoke about, asked: since when it waits for an answer, more: the server knew this sitting before the line broke
// owed: when you stood up, until the server has heard it. on a broken line the page says it again when the line is back
let job=null, owed=null;
const ago=j=>j.rest?Math.round(performance.now()-j.since):0;
function clockIn(){const t=performance.now(); clockOut(); owed=null; job={ms:0,n:0,left:MAC_DAY,beat:0,ok:false,more:false,at:-1e9,asked:0,hand:t,t,rest:false,since:0,timer:setInterval(count,250)}; count()}
function clockOut(){if(!job)return; const j=job; clearInterval(j.timer); job=null; meter(false); if(j.ok||j.more){owed={t:performance.now()-ago(j),at:-1e9,until:performance.now()+2*GAP}; remind()}}
function remind(){const o=owed, t=performance.now(); if(!o)return; if(t>o.until){owed=null; return} if(wallet.ready()&&t-o.at>3e3){o.at=t; app.send?.({t:'mac',more:true,ago:Math.round(t-o.t)})} setTimeout(()=>{if(owed===o)remind()},500)}
function say(){const j=job, t=performance.now(); j.at=t; j.asked||=t; app.send?.({t:'mac',on:true,...(j.rest&&{idle:true,ago:ago(j)}),...(!j.ok&&j.more&&{more:true})})}
function count(){const j=job, t=performance.now(), dt=t-j.t; j.t=t; if(!j.rest&&t-j.hand>IDLE){j.rest=true; j.since=t; if(j.ok)say()}
  if(!wallet.ready()){j.ok=false; j.at=-1e9; j.asked=0} else if(!j.ok){if(t-j.at>3e3)say()} else if(!j.rest){j.ms+=dt; const k=Math.floor((j.ms-500)/MINUTE); if(k>j.beat){j.beat=k; say()}}
  meter(j.ok||j.more,{...j,wait:!j.ok||j.asked>0&&t-j.asked>6e3})}
export function heard(m){if(m.end){if(job?.ok){job.ok=job.more=false; job.ms=job.n=job.beat=0} else owed=null; return} if(!job)return; Object.assign(job,{ok:true,more:true,asked:0,ms:m.ms,n:m.n,left:m.left,beat:Math.max(0,Math.floor((m.ms-500)/MINUTE))}); count()}
for(const n of ['keydown','pointerdown','pointermove','wheel'])addEventListener(n,()=>{if(!job)return; job.hand=performance.now(); if(job.rest){job.rest=false; job.t=job.hand; if(job.ok)say()}},{capture:true,passive:true});
export function stand(){if(state!=='sit'&&state!=='use')return; state='stand'; clockOut(); visualViewport?.removeEventListener('resize',fit); desk?.close(); desk=null; if(wall)URL.revokeObjectURL(wall); wall=''; const b=box; box=null; b.style.pointerEvents='none'; b.style.opacity=0; setTimeout(()=>b.remove(),260); if(seat.sat)sound.sit(false); app.lock(); if(app.still)seat.t=0}
// one frame. says if the picture changed
export function tick(dt){const s=innerWidth+'x'+innerHeight, turned=s!==size; if(turned){size=s; seat.frame=frame(); plan(); fit()}
  if(state==='use'){if(turned)pose(seat.end); return turned}
  if(state==='sit'){seat.t=Math.min(seat.end,seat.t+dt); if(!seat.sat&&seat.t>seat.walk+1){seat.sat=true; sound.sit(true)} pose(seat.t); if(seat.t===seat.end){state='use'; wake()}}
  else{seat.t=Math.max(0,seat.t-dt*1.35); pose(seat.t); if(!seat.t){const c=seat.m.chair; place(c,c.x,c.z,c.turn); state=''; app.cam.fov=innerWidth<innerHeight?84:72; app.cam.updateProjectionMatrix(); document.body.classList.remove('seated'); app.lock()}}   // the stand is over: take the mouse back (it could not be taken while still seated)
  return true}
export function pad(a,b){if(b)stand(); else if(a)desk?.guest()}
// everything you type belongs to the Mac. nothing of it may walk, jump or mute the campus
for(const n of ['keydown','keyup'])addEventListener(n,e=>{if(!state)return; if(!box||!box.contains(e.target)){e.stopPropagation(); if(/^(Tab|Space|Arrow)/.test(e.code)&&state!=='use')e.preventDefault(); if(e.code==='Escape'&&n==='keydown'&&!desk)stand(); else box?.focus({preventScroll:true})}else if(state==='sit'||!desk){e.stopPropagation(); if(e.code==='Escape'&&n==='keydown')stand()}},true);
