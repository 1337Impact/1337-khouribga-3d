import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {Solid} from './solid.js';
import * as files from './files.js';
import {Capsule} from 'three/examples/jsm/math/Capsule.js';
import {Reflector} from 'three/examples/jsm/objects/Reflector.js';
import * as sound from './sound.js'; import * as sky from './sky.js';   // the time of day. it changes the shaders of three.js, so it comes before every material
import * as nature from './nature.js';
import * as weather from './weather.js';
import * as map from './map.js'; import * as way from './way.js';
import * as crowd from './crowd.js';
import * as chat from './chat.js';
import * as menu from './menu.js'; import * as guide from './guide.js';
import * as closet from './closet.js'; import * as glass from './glass.js';
import {LAYER,SELF,groove} from './people.js';
import {HZ,CX,newLift,liftCall,liftMove,between} from './lift.js';
import * as seat from './sit.js'; import * as chair from './chair.js'; import * as board from './games.js'; import * as play from './play.js'; import * as ps from './ps.js'; import * as pieces from './pieces.js'; import * as felt from './felt.js';
import * as vend from './vend.js';
import * as pong from './pong.js';
import * as greet from './greet.js'; import * as stroke from './stroke.js'; import * as fists from './fists.js';
import * as wallet from './wallet.js';
import * as reward from './reward.js';
import * as rich from './rich.js';
import * as disco from './disco.js'; import * as jukebox from './jukebox.js'; import {trail} from './trail.js'; import * as view from './view.js'; import * as mix from './mix.js';
import * as npc from './npc.js'; import * as dorm from './dorm.js'; import * as signs from './signs.js'; import * as booth from './booth.js'; import * as staff from './talk.js';
import * as newyear from './newyear.js';   // only for New Year's Eve 2026. it says how to remove it
let drive=null;   // the cars, the motorbike and the bicycle, see drive.js. they arrive after the furniture
const $=s=>document.querySelector(s), card=files.card;
// some browsers cannot show 3D, or refuse it with these wishes. ask once more without them, then say so
function screen_(){for(const o of [{antialias:true,powerPreference:'high-performance'},{}])try{return new THREE.WebGLRenderer({...o,canvas:$('#c')})}catch(e){if(!o.antialias){window.LOAD.fail('This browser cannot show 3D. Open the page in Chrome or Safari, or turn on graphics acceleration.'); throw e}}} const R=screen_();
const D2R=Math.PI/180, sc=new THREE.Scene(); sc.fog=new THREE.Fog(0,150,560);   // sky.js gives the haze the colour of the sky behind it
const cam=new THREE.PerspectiveCamera(72,1,.09,720); cam.rotation.order='YXZ';
// a bit more contrast and colour than the standard film curve
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('color = agxDefaultContrastApprox( color );','color = agxDefaultContrastApprox( color ); color = pow( max( vec3( 0. ), color ), vec3( 1.22 ) ); color = max( vec3( 0. ), mix( vec3( dot( color, vec3( .2126, .7152, .0722 ) ) ), color, 1.32 ) );');
R.toneMapping=THREE.AgXToneMapping; R.toneMappingExposure=1.5; R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFShadowMap; R.shadowMap.autoUpdate=false;
sky.dome(sc);
const sun=new THREE.DirectionalLight(new THREE.Color(1,.93,.82),5.5); sun.position.set(-18,48,52); sun.target.position.set(20,4,-6); sc.add(sun,sun.target);
sun.castShadow=true; sun.shadow.mapSize.setScalar(card.lean?2048:4096); Object.assign(sun.shadow.camera,{left:-46,right:46,top:44,bottom:-44,near:5,far:130}); sun.shadow.bias=-.0006; sun.shadow.normalBias=.04;
let ratio=Math.min(devicePixelRatio,2); const fit=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(ratio);R.setSize(w,h,false);cam.aspect=w/h;if(!seat.busy()&&!drive?.busy()&&!pong.active())cam.fov=w<h?84:72;cam.updateProjectionMatrix()}; addEventListener('resize',fit); fit();
const tree=new Solid(), H=1.7, r=.28, me=new Capsule(new THREE.Vector3(),new THREE.Vector3(),r), v=new THREE.Vector3(); let yaw=0,pitch=0,ground=false,ready=false;
// plan metres: x to the right, y to the back, z up, heading 0 looks to the back of the building
// /dormitory opens the same page at the student residence. page2.html looks at the address and sets AWAY
// a page that you load again within a minute puts you back where you were. SPOT is that place, or null
const SPOT=(()=>{try{const s=JSON.parse(localStorage.getItem('spot')); return s.away===!!window.AWAY&&performance.timeOrigin-s.t<6e4&&s.at.length===5&&s.at.every(Number.isFinite)?s.at:null}catch{return null}})();
const AWAY=window.AWAY||SPOT?.[1]<-200, START=window.AWAY?[169.9,-321.9,0,-179,4]:[21.5,-59,0,1,4];
function put([x,y,z,h,p=0]){me.start.set(x,z+r+.02,-y);me.end.set(x,z+H-r+.02,-y);v.set(0,0,0);yaw=h*D2R;pitch=p*D2R}
const keys={}, mv={x:0,y:0}, X=()=>me.start.x, Y=()=>-me.start.z, foot=()=>me.start.y-r, lift_=dz=>{me.start.y+=dz;me.end.y+=dz};
// doors
const dyn=[]; const ease=t=>t*t*(3-2*t);
// elevator
const L={...newLift(),err:0}, cabParts=[], liftDoors=[[],[],[],[],[]], cabDoors=[];
const camCab=()=>Math.abs(cam.position.x-CX)<1.25&&cam.position.z<-14.62&&cam.position.z>-17.2&&Math.abs(cam.position.y-L.z-1.5)<1;
const inCab=()=>Math.abs(X()-CX)<1.25&&Y()>14.62&&Y()<17.2&&Math.abs(foot()-L.z)<.6;
const inDoorway=()=>between(L,X(),Y(),foot())||crowd.some((x,y,z)=>between(L,x,y,z));
const nearLift=()=>{if(inCab())return -1; if(Math.abs(X()-CX)>1.9||Y()<11.7||Y()>14.7)return -1; return HZ.findIndex(h=>Math.abs(h-foot())<.5)};
function call(k){liftCall(L,k); crowd.call(k)}
function handle(d){if(d.dorm)return dorm.toggle(d); d.on=!d.on&&!d.lock; if(!d.lock)crowd.door(dyn.indexOf(d),d.on)}   // open or shut a door by hand
function liftStep(dt){
  const ride=inCab(), z0=L.z; if(L.err){const e=Math.abs(L.err)<.002?L.err:L.err*(1-Math.exp(-dt*6)); L.z+=e; L.err-=e} liftMove(L,dt,inDoorway); if(ride&&L.z!==z0)lift_(L.z-z0);   // err is what the server knows better
  const e=ease(L.door); for(const o of cabParts)o.position.y=L.z; for(const c of cabDoors){c.o.position.set(c.d[0]*e,L.z,0);c.box=[c.b[0]+c.d[0]*e,c.b[1],L.z,c.b[3]+c.d[0]*e,c.b[4],L.z+2.1]}
  liftDoors.forEach((A,k)=>{const q=k===L.at&&L.go===null?e:0; for(const c of A){c.o.position.set(c.d[0]*q,0,-c.d[1]*q);c.box=[c.b[0]+c.d[0]*q,c.b[1],c.b[2],c.b[3]+c.d[0]*q,c.b[4],c.b[5]]}})}
function doorStep(dt){const x=X(),y=Y(),z=foot(); for(const d of dyn){const q=Math.hypot(x-d.c[0],y-d.c[1]), lv=Math.abs(z-d.c[2])<1.4; if(d.man&&d.on&&(q>5||!lv)&&!crowd.near(d.c,5))d.on=false; const R_=d.r+(d.t>0?.25:0), near=d.hold||(d.man?d.on:q<R_&&lv||crowd.near(d.c,R_)||npc.near(d.c,R_)||staff.near(d.c,R_)); const t=Math.max(0,Math.min(1,d.t+(near?1:-1)*dt/(d.k==='swing'?.55:.6))); if(t===d.t)continue; d.t=t; const e=ease(t); if(d.k==='swing')d.o.rotation.y=d.a*D2R*e; else d.o.position.set(d.d[0]*e,0,-d.d[1]*e)}}
function hit(b,step=.34){const f=foot(),x=X(),y=Y(); if(f>=b[5]-.001&&f>b[5]+.03||f+H<=b[2])return; const nx=Math.max(b[0],Math.min(x,b[3])),ny=Math.max(b[1],Math.min(y,b[4])); let dx=x-nx,dy=y-ny,d=Math.hypot(dx,dy); if(d>=r)return;
  if(f>=b[5]-step){if(d<r*.8&&v.y<=0){lift_(b[5]-f);ground=true} return}
  if(d>1e-5){const k=(r-d)/d;me.translate(new THREE.Vector3(dx*k,0,-dy*k))} else {const o=[[x-b[0],-1,0],[b[3]-x,1,0],[y-b[1],0,-1],[b[4]-y,0,1]].sort((p,q)=>p[0]-q[0])[0]; me.translate(new THREE.Vector3(o[1]*(o[0]+r),0,-o[2]*(o[0]+r)))}}
function cabBoxes(){const z=L.z,t=z+2.3; return [[CX-1.2,14.6,z-.4,CX+1.2,17.09,z+.012],[CX-1.25,14.7,z,CX-1.16,17.1,t],[CX+1.16,14.7,z,CX+1.25,17.1,t],[CX-1.2,17.04,z,CX+1.2,17.14,t],[CX-1.2,14.7,z,CX-.55,14.81,t],[CX+.55,14.7,z,CX+1.2,14.81,t]]}
// jumping and water. WET is the height of the water you stand in, or null. push counts how long the edge of a pool stops you
const JUMP=4.05; let want=0, coyote=0, fall=0, WET=null, push=0, dip=0, dipV=0; const ev={splash:0,land:0,jump:0,steps:0};
function jump(){guide.stop(); if(greet.busy()||fists.down())return; if(stroke.busy())return stroke.end(); if(board.shown()||board.holds())return; if(chair.on())chair.stand(); else want=.14}
function step(dt,fx,fy,run){
  liftStep(dt); doorStep(dt);
  const wade=WET!==null?.5:1, sp=(run?6.2:3.1)*wade, s=Math.sin(yaw), c=Math.cos(yaw), [px,py]=fists.drift(), tx=(fx*c-fy*s)*sp+px, tz=(-fx*s-fy*c)*sp-py, air=!ground&&coyote<=0, k=1-Math.exp(-(air?2.5:12)*dt);
  v.x+=(tx-v.x)*k; v.z+=(tz-v.z)*k; coyote=ground?.1:coyote-dt; want-=dt;
  if(want>0&&coyote>0){v.y=JUMP; want=coyote=0; ground=false; ev.jump++; sound.hop(WET!==null)} else v.y=ground?-1.5:v.y-14*dt;
  if(WET!==null&&v.y<-1)v.y+=(-1-v.y)*(1-Math.exp(-9*dt));   // water slows a fall
  if(v.y<0&&!ground)fall=-v.y; const x0=me.start.x, z0=me.start.z, was=ground; me.translate(new THREE.Vector3(v.x*dt,v.y*dt,v.z*dt)); ground=false;
  if(Math.abs(X()-CX)<2.2&&Y()>13.8&&Y()<17.6){for(const b of cabBoxes())hit(b); for(const c of cabDoors)hit(c.box,0); for(const A of liftDoors)for(const c of A)hit(c.box,0)}
  for(const d of dyn)if(d.t<.35&&Math.abs(d.c[0]-X())<2.5&&Math.abs(d.c[1]-Y())<2.5)hit(d.b,0);
  for(let i=0;i<3;i++){const h=tree.capsuleIntersect(me); if(!h||h.depth<1e-6)break; if(h.normal.y>.45){if(v.y<=.5)ground=true; me.translate(new THREE.Vector3(0,h.depth/h.normal.y,0))} else {me.translate(h.normal.clone().multiplyScalar(h.depth)); const d=v.dot(h.normal); if(d<0)v.addScaledVector(h.normal,-d)}}
  for(const o of [drive,npc,signs,staff,dorm,newyear]){const b=o?.block(me.start.x,foot(),me.start.z,r); if(b)me.translate(new THREE.Vector3(b[0],0,b[1]))}
  if(ground&&!was&&fall>2.2){dipV-=Math.min(.9,fall*.13); if(WET===null){ev.land++; sound.land(Math.min(1,fall/6))}} if(ground)fall=0;
  const wy=foot()<.1?nature.waterAt(me.start.x,me.start.z):null, now=wy!==null&&foot()<wy-.02?wy:null, vh=Math.hypot(v.x,v.z);
  if(now!==null&&WET===null){const p=Math.max(1.1,Math.max(-v.y,fall)+vh*.25); ev.splash++; nature.splash(me.start.x,wy,me.start.z,p,v.x,v.z); sound.splash(Math.min(1,p/5))} WET=now;
  if(WET!==null){if(ground&&nature.wade(dt,me.start.x,WET,me.start.z,v.x,v.z)){ev.steps++; sound.slosh(Math.min(1,vh/2.4))}
    push=ground&&Math.hypot(fx,fy)>.5&&Math.hypot(me.start.x-x0,me.start.z-z0)<sp*dt*.35?push+dt:0; if(push>.22){push=0; v.y=JUMP; ground=false; coyote=0}} else push=0;   // walk against the edge and you climb out
  dipV+=(-dip*170-dipV*20)*dt; dip+=dipV*dt;   // the knees give a little after a landing. a spring needs the small steps, or it blows up on a slow machine
  if(me.start.y<-20)put(START);
}
// what to draw: furniture of the floor you are on, or all of it from outside and on the stairs
const furn=[[],[],[],[]], cellar=[]; let shown='';
const CELLAR=-3.5, below=z=>z<-1.2;   // the parking under the building is stop 4
function lev(z){return below(z)?4:z<4.6?0:z<8.0?1:z<11.2?2:3}
function cull(x,y,z){const deep=z<-.7&&y<34; for(const o of cellar)o.visible=deep||z<4&&(y>19||Math.abs(x-CX)<3.2&&y>9); const out=!deep&&(y<4.2&&z<4||x<-7||x>46||y>20.5||y<-3.5), core=x>19.3&&x<25.4&&y>11.4&&z>-2.6; const l=lev(z), s=out||core?'all':''+l; if(s===shown)return; shown=s; furn.forEach((A,k)=>{for(const o of A)o.visible=s==='all'||k===l})}
function stalls(x,y,z){for(const d of dyn)if(d.stall)d.o.visible=Math.abs(z-1.6-d.c[2])<1.6&&x>19.4&&x<25.3&&y<9&&(x<CX)===(d.c[0]<CX)}   // cubicle doors only cost time where you can see them
function level(z){return below(z)?'Parking':z<2?'Ground floor':z<4.6?'Upper deck level':z<8.3?'Floor 1':z<11.6?'Floor 2':z<15?'Floor 3':'Roof'}
const ic=document.createElement('canvas'); ic.width=128; ic.height=64; const ig=ic.getContext('2d'), itx=new THREE.CanvasTexture(ic); itx.colorSpace=THREE.SRGBColorSpace; let is='';
function sign(){let n=0,b=9; HZ.forEach((h,k)=>{const d=Math.abs(h-L.z);if(d<b){b=d;n=k}}); const s=(L.go===null?'':L.go>L.at||HZ[L.go]>L.z?'▲ ':'▼ ')+(n===4?'P':n||'G'); if(s===is)return; is=s; ig.fillStyle='#0a0a0a';ig.fillRect(0,0,128,64);ig.fillStyle='#ff5a3c';ig.font='bold 46px sans-serif';ig.textAlign='center';ig.textBaseline='middle';ig.fillText(s,64,35);itx.needsUpdate=true}
let eye=null,slow=0,cnt=0,hintS=''; const clk={t:performance.now()};
const nearDoor=()=>{if(aimed?.p.k==='door')return aimed.p.d; let b=null,m=1.7; for(const d of dyn)if(d.man&&Math.abs(foot()-d.c[2])<1){const q=Math.hypot(X()-d.c[0],Y()-d.c[1])*(d.stall?1.6:1); if(q<m){m=q;b=d}} return dorm.nearDoor(X(),Y(),foot(),m)??b};
function hint(){const c=inCab(), n=nearLift(), dr=(seat.aimed()||chair.aimed()||board.aimed())&&aimed?.p.k!=='door'?null:nearDoor(), shop=c?'':vend.hint(foot(),X(),Y()), car=c||dr||shop||chair.aimed()||board.aimed()?null:drive?.near(me.start.x,foot(),me.start.z), s=greet.aimed()||greet.busy()||fists.down()?'':staff.aimed()?'talk'+staff.call():stroke.hint()||stroke.busy()?stroke.hint():board.stay()?'chess'+board.stay():chair.on()?(seat.aimed()?'walk':board.hint()?'chess'+board.hint():'up'):shop&&(vend.aimed||!dr)?'shop'+shop:signs.aimed()?'sign'+signs.hint():booth.aimed()?'sign'+booth.hint():car?'car'+car.name+drive.driver(car):c?(L.used||aimed?'':'cab'):dr?(dr.lock?'locked':dr.on?'':'door'):n>=0?'call'+(L.at===n&&L.go===null&&L.door>.5?'open':L.go===n||L.q.includes(n)?'wait':''):''; if(s===hintS)return; hintS=s; const h=$('#hint'); h.hidden=!s; h.textContent=s.startsWith('talk')?(touch?'Tap here to talk to ':'Press E to talk to ')+s.slice(4):s==='petup'?(touch?'Tap here to stand up':'Press E to stand up'):s.startsWith('pet')?(touch?'Tap here to pet the ':'Press E to pet the ')+s.slice(3):s==='up'||s==='walk'?(touch?'Tap here to stand up':s==='up'?'Press E to stand up':'Walk to stand up'):s.startsWith('shop')?s.slice(4):s.startsWith('chess')?s.slice(5):s.startsWith('sign')?s.slice(4):car?(touch?'Tap here to ':'Press E to ')+(drive.driver(car)?`ride with ${drive.driver(car)} in the `:car.r.s.two?'ride the ':'drive the ')+car.name:s==='cab'?(touch?'Tap a button on the steel panel beside the door':'Click a button on the steel panel beside the door'):s==='door'?(touch?'Tap here to open the door':'Press E or click the door to open it'):s==='locked'?'This door is locked':s==='callopen'?'The elevator is here. Walk in.':s==='callwait'?'The elevator is on its way':(touch?'Tap here to call the elevator':'Press E to call the elevator')}
function act(){if(fists.down()||greet.act()||stroke.act()||pong.act()||board.act())return; if(inCab())return click(0,0); if(staff.act())return; if(vend.aimed)return vend.buy(); if(aimed?.p.k!=='door'&&(seat.click(0,0)||chair.click(0,0)))return; if(chair.on())return chair.stand(); if(signs.act()||booth.act())return; const d=nearDoor(); if(d){handle(d);return} const car=drive?.near(me.start.x,foot(),me.start.z); if(car){getIn(car);return} const n=nearLift(); if(n>=0)call(n)}
// a game controller: left stick walks, right stick looks, A jumps, X or B opens doors, a trigger or a pressed stick runs
const padWas={}; function gamepad(dt){const o={x:0,y:0,run:false}; let g=null; try{g=[...navigator.getGamepads?.()||[]].find(p=>p&&p.connected&&p.axes.length>=2)}catch{} if(!g)return o; const dz=a=>{const m=Math.abs(a||0); return m<.16?0:Math.sign(a)*(m-.16)/.84}, on=i=>!!g.buttons[i]?.pressed, tap=i=>{const p=on(i),r=p&&!padWas[i]; padWas[i]=p; return r};
  o.x=dz(g.axes[0]); o.y=-dz(g.axes[1]); if(paused()){if([0,9].map(tap).some(Boolean))go(); return o}
  if(pong.active()){pong.pad(o.x,tap(0),tap(1)); return o}
  if(seat.busy()){const [a,b]=[0,1].map(tap); seat.pad(a,b); return o}
  if(drive?.busy()&&!paused()){const val=i=>g.buttons[i]?.value??0, [cross,circle,square,tri,menu,horn]=[0,1,2,3,9,10].map(tap); const rx=dz(g.axes[2]),ry=dz(g.axes[3]); if(rx||ry)drive.look(rx*dt*3,ry*dt*2); if(menu)stop(); void circle; return {...o,x:dz(g.axes[0]),go:val(7),stop:val(6),hand:on(0)||on(5),full:on(2)||on(4),leave:tri,cam:tap(12)||tap(11),reset:tap(13),horn:horn||circle,cross,square}}   // triggers drive, A is the handbrake, X gives full power, Y gets out
  if(ps.shown()&&!paused()){ps.pad(on,o.x,o.y); return {x:0,y:0,run:false}}
  if(board.shown()&&!boxed()&&!paused()){const k=[0,1,12,13,14,15].map(tap); if(k[1])board.hide(); else if(k[0])board.press(); else for(const [i,x,y] of [[2,0,1],[3,0,-1],[4,-1,0],[5,1,0]])if(k[i])board.step(x,y); return {x:0,y:0,run:false}}
  if(staff.on()&&!paused()){const k=[0,1,2,12,13,3].map(tap); if(k[1])staff.end(); else if(k[0]||k[2])staff.press(); else if(k[5])staff.swap(); else if(k[3]||k[4])staff.step(k[3]?-1:1)}
  if(boxed()){const box=booth.on()?booth:vend, k=[0,1,3,12,13,14,15].map(tap); if(k[1]||k[2])box.close(); else if(k[0])box.pressed(); else if(k[3]||k[5])box.move(-1); else if(k[4]||k[6])box.move(1); return {x:0,y:0,run:false}} const rx=dz(g.axes[2]), ry=dz(g.axes[3]); if(rx||ry)look(rx*Math.abs(rx)*dt*2.9,ry*Math.abs(ry)*dt*2.1,1); o.run=on(6)||on(7)||on(10);
  const a=tap(0), b=tap(1), x=tap(2), y=tap(3), punch=tap(4), kick=tap(5), s=tap(9); if(!$('#in').hidden){if(a||s)go()} else {if(s){stop(); return o} if(a)jump(); if(y)return vend.open(),o; if(punch)fists.act(false); if(kick)fists.act(true); if(b&&greet.no())return o; if(b||x){if(greet.act()||stroke.act()||click(0,0))return o; act()}} if(o.x||o.y)go(); return o}
const catchUp=(raw,dt)=>{if(crowd.live()){let d=Math.min(20,raw)-dt+(L.debt??0); L.debt=0; for(;d>0;d-=.05)liftStep(Math.min(d,.05))}};   // the elevator of a slow page keeps up with the others
// a slow machine first loses the reflections, then the glass, then some sharpness
function pace(raw){if(raw<.5){slow+=raw;if(++cnt===50){if(slow/50>.036&&(ratio>.7||Q.refl)){const B=document.body.classList; if(Q.refl)Q.refl=false; else if(!B.contains('plain'))B.add('plain'); else{ratio=Math.max(.65,ratio*.82);fit()}} slow=0;cnt=0}}}
// Only the camera moves during a rally. The visitor stays where they joined.
let atTable=null;
let lastDt=0; function loop(at){requestAnimationFrame(loop); const n=at??performance.now(), raw=Math.max(0,n-clk.t)/1000, dt=lastDt=Math.min(.1,raw); clk.t=n;   // at: when the screen shows this frame. the clock itself is a few milliseconds off, and that shakes at speed
  if(!ready)return; if(dark||card.lost)return crowd.update(dt); if(!seat.moving())chores(dt); disco.update(); jukebox.update(dt); newyear.update(dt); if(disco.alive())party=true; else if(party){party=false; stale=true}
  if(paused()&&!crowd.live()){gamepad(dt); crowd.update(dt); if(stale||closet.on()||party){stale=false; draw()} return}   // a pause stops the walk, the elevator, the water and the picture. with other people around, only you stop
  if(seat.busy()){gamepad(dt); liftStep(dt); catchUp(raw,dt); doorStep(dt); crowd.update(dt); const p=seat.where(), v=vend.active(); if(v)vend.step(dt); drive?.idle(dt); npc.update(dt,{x:p[0],y:p[1],z:p[2]}); staff.update(dt,{x:p[0],y:p[1],z:p[2],f:0}); if(seat.tick(dt)||stale||v||disco.alive()){stale=false; cam.updateMatrixWorld(); vend.follow(); render()} sound.update(dt,{cam,L,zone,pos:p,ground:true,cab:false,wet:false,gust:nature.gust(cam.position.x,cam.position.z)}); return}   // sitting at an iMac, see sit.js
  if(drive?.busy()){if(window.T.pause)return; const pad=gamepad(dt); liftStep(dt); catchUp(raw,dt); doorStep(dt); drive.tick(dt,paused()?{hand:true}:chat.on()?{}:pad); vend.step(dt); if(drive.busy())follow(); {const p=window.T.pos(); staff.update(dt,{x:p[0],y:p[1],z:p[2],f:0})} crowd.update(dt); render(); sound.update(dt,{cam,L,zone,pos:window.T.pos(),ground:false,cab:false,wet:false,gust:nature.gust(cam.position.x,cam.position.z)}); pace(raw); if(begun)report(raw); return}   // at the wheel, see drive.js. with other people around a pause only brakes your car
  drive?.idle(dt);
  if(pong.active()){
    if(window.T.pause)return;
    gamepad(dt);
    if(fists.down())pong.leave();
    if(!pong.active())return;
    liftStep(dt); catchUp(raw,dt); doorStep(dt); crowd.update(dt);
    npc.update(dt,atTable); staff.update(dt,atTable);
    pong.tick(dt); render(); pace(raw);
    atTable.zone=zone; atTable.gust=nature.gust(cam.position.x,cam.position.z);
    sound.update(dt,atTable);
    return;
  }
  if(!window.T.pause){const pad=gamepad(dt); if(pong.active())return; let fx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+mv.x+pad.x, fy=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)+mv.y+pad.y; if(paused()||boxed()||chat.on()||board.shown()||fists.down())fx=fy=0; if(Math.hypot(fx,fy)>.2||chair.seated()||greet.busy()||stroke.busy()||staff.on()||board.shown()||fists.down())guide.stop(); guide.update(dt); {const e=staff.pull(yaw,pitch,dt); if(e)[yaw,pitch]=e; const g=greet.pull(yaw,pitch,dt)??stroke.pull(yaw,pitch,dt,Math.hypot(fx,fy)>.4); if(g)({x:fx,y:fy,yaw,pitch}=g)} const m=Math.hypot(fx,fy); if(m>1){fx/=m;fy/=m}
    const k=Math.max(1,Math.ceil(dt/.012)); if(chair.on()){liftStep(dt); doorStep(dt); chair.tick(dt,m>.4&&!board.holds()&&!ps.shown())} else for(let i=0;i<k;i++){const g=guide.steer(dt/k); if(g)step(dt/k,g[0],g[1],g[2]); else step(dt/k,fx,fy,keys.ShiftLeft||keys.ShiftRight||pad.run)} catchUp(raw,dt); {const free=!paused()&&ground&&WET===null&&!inCab()&&!boxed()&&!chat.on()&&!stroke.busy()&&!fists.down(); npc.update(dt,{x:X(),y:Y(),z:foot()}); staff.update(dt,{x:X(),y:Y(),z:foot(),f:0}); fists.look(!paused()&&WET===null&&!boxed()&&!chat.on()&&!stroke.busy()&&!chair.on()&&!greet.busy()&&!board.shown()&&!play.on()&&!staff.on()); staff.look(free&&!chair.on()&&!greet.busy(),!!aimed||!!vend.aimed); const human=staff.aimed()||staff.on(); chair.look(free&&!human); board.look(free&&!chair.on()&&!human&&!aimed&&!greet.busy()); if(board.aimed())chair.drop(); seat.look(free&&!human&&(!chair.on()||chair.still()),chair.aim()); greet.look(free&&!chair.on()&&!board.shown(),!!aimed||!!vend.aimed||seat.aimed()||human||board.table()); stroke.look(free&&!chair.on()&&!board.shown()&&!greet.busy()&&!greet.aimed(),!!aimed||!!vend.aimed||seat.aimed()||human||board.table()); if(seat.aimed()||greet.aimed()||stroke.aimed())chair.drop(); if(seat.aimed()||greet.aimed()||stroke.aimed())board.look(false); chair.paint(); board.point(); pong.look(free&&!board.shown()&&!play.on()&&!vend.active()&&!chair.on()&&!human&&!aimed&&!greet.busy()&&!greet.aimed()&&!stroke.aimed()&&!chair.aimed()&&!board.aimed()&&!seat.aimed()); {const lk=touch||document.pointerLockElement===cv||!mouse; const spare=free&&!chair.on()&&!greet.busy()&&!board.shown()&&!aimed&&!vend.aimed&&!seat.aimed()&&!chair.aimed()&&!board.aimed()&&!pong.aimed()&&!greet.aimed()&&!staff.aimed()&&!staff.on()&&!stroke.aimed(), nx=lk?0:hov[0], ny=lk?0:hov[1]; signs.look(spare,nx,ny,sky.now.lamps,dt); booth.look(spare&&!signs.aimed(),nx,ny)}} vend.step(dt); glow(); hint(); sound.update(dt,{cam,L,zone,pos:window.T.pos(),ground,cab:inCab(),wet:WET!==null,gust:nature.gust(cam.position.x,cam.position.z)}); crowd.update(dt);
    pace(raw); if(begun)report(raw)}
  ps.tick(dt,paused()); if(!ps.rests()||stale||party){stale=false; draw()}}   // while you play on a PlayStation the 3D picture rests
// you sit in the car, so your place is the place of the car. the map, the doors and the water look at it
function follow(){NEAR.value=drive.view===2?1.5:5.4; const [x,y,z]=drive.where(); me.start.set(x,z+r+.02,-y); me.end.set(x,z+H-r+.02,-y); v.set(0,0,0); yaw=drive.yaw(); pitch=0; ground=true; WET=null}
function getIn(car){if(vend.using())return vend.say(`Finish your ${vend.ITEMS[vend.using()].name} first`); if(!drive.enter(car))return; calm(); $('#hint').hidden=true; hintS='-'; for(const r of rings)r.visible=false}
function getOut([x,y,z],a){NEAR.value=0; put([x,-z,y,a/D2R,-6]); cam.fov=innerWidth<innerHeight?84:72; cam.updateProjectionMatrix(); eye=null; hintS='-'; ground=true; calm()}
// a road sign takes you to another place, see signs.js. if somebody stands there, step aside
function travel([x,y,z,h,p]){guide.stop(); for(let k=0;k<11;k++){const w=(k+1>>1)*(k%2?1:-1)*1.2, a=x+w*Math.cos(h*D2R), b=y+w*Math.sin(h*D2R); if(k<10&&crowd.some((q,s)=>Math.hypot(q-a,s-b)<1))continue; put(k<10?[a,b,z,h,p]:[x,y,z,h,p]); break} eye=null; hintS='-'; want=fall=0; ground=true; WET=null; stopMove()}
// closed doors as boxes for the cars, and the elevator, which no car may enter
const shut=(x,z)=>[...dyn.filter(d=>d.t<.6&&Math.abs(d.c[0]-x)<6&&Math.abs(d.c[1]+z)<6).map(d=>[d.b[0],-d.b[4],d.b[2],d.b[3],-d.b[1],d.b[5]]),...(Math.abs(x-CX)<6&&z<-9&&z>-20?[[CX-1.2,-14.8,-4,CX+1.2,-14.45,16]]:[]),...signs.boxes(x,z),...newyear.boxes(x,z)];
async function vehicles(){const [code,bytes]=await Promise.all([files.get('drive'),files.get('rides').then(files.unzip)]), u=URL.createObjectURL(new Blob([code],{type:'text/javascript'})), mod=await import(u).finally(()=>URL.revokeObjectURL(u)); const soft=[]; sc.traverse(o=>{const m=/(o_soil|o_hearth|o_turf|lawn|o_gravel)/.exec(o.material?.name||''), top=/^0_Yard/.test(o.name); if((m||top)&&o.isMesh&&!o.isInstancedMesh)soft.push([o,m?{o_soil:1,o_hearth:1,o_gravel:3}[m[1]]??2:0,top])}); soft.sort((a,b)=>a[2]-b[2]||a[1]-b[1]);   // the ground of the residence lies on top of the old one, so its roads count too
  const free=(x,y,z,ox,oy,oz)=>{const c=new Capsule(new THREE.Vector3(x,y+r+.06,z),new THREE.Vector3(x,y+H-r,z),r), h=tree.capsuleIntersect(c); return (!h||h.depth<.03||h.normal.y>.7)&&!tree.blocked(new THREE.Vector3(ox,oy+1,oz),new THREE.Vector3(x,y+1,z))};
  const root=new THREE.Group(), d=await mod.open({net:crowd.net,X:{BufferAttribute:THREE.BufferAttribute,BufferGeometry:THREE.BufferGeometry,CanvasTexture:THREE.CanvasTexture,Color:THREE.Color,Group:THREE.Group,Matrix4:THREE.Matrix4,Mesh:THREE.Mesh,MeshBasicMaterial:THREE.MeshBasicMaterial,MeshStandardMaterial:THREE.MeshStandardMaterial,PlaneGeometry:THREE.PlaneGeometry,Points:THREE.Points,Quaternion:THREE.Quaternion,ShaderMaterial:THREE.ShaderMaterial,Vector2:THREE.Vector2,Vector3:THREE.Vector3,SRGBColorSpace:THREE.SRGBColorSpace,AdditiveBlending:THREE.AdditiveBlending},bytes,clip:n=>files.get('audio/'+n),sound,sc:root,cam,R,solid:tree,soft,keys,mv,free,out:getOut,floor:CELLAR,water:nature.waterAt,boxes:shut,zone:()=>zone,dark:()=>sky.now.lamps>.5,darkForAll:()=>sky.lampsForAll()>.5,air:()=>.12+.88*sky.now.sun,deep:()=>!!cellar[0]?.visible,calm_:matchMedia('(prefers-reduced-motion: reduce)').matches,told:(n,a)=>once(n,a,n+a.vehicle),splash:(x,z,p,vx,vz)=>{const y=nature.waterAt(x,z); if(y===null)return; nature.splash(x,y,z,p,vx,vz); sound.splash(Math.min(1,p/6))}});
  await breathe(); await warm(root); sc.add(root); drive=d; fresh(['park'])}
// is there room for you at a place on this floor, and a free way to it
const fits=(x,y,z)=>{if(dorm.closed(x,y))return false; const h=tree.capsuleIntersect(new Capsule(new THREE.Vector3(x,z+r+.06,-y),new THREE.Vector3(x,z+H-r,-y),r)); return (!h||h.depth<.04||h.normal.y>.7)&&!tree.blocked(new THREE.Vector3(X(),foot()+.7,-Y()),new THREE.Vector3(x,z+.7,-y))};
// the cats, see cats.js. they load last. near: who they look at and step aside for: x, y, z, the room it needs and how fast they get out of the way
let cats=null; async function pets(){const code=await files.get('cats'), u=URL.createObjectURL(new Blob([code],{type:'text/javascript'})), mod=await import(u).finally(()=>URL.revokeObjectURL(u));
  const near=()=>{const o=drive?.busy()?[]:[[X(),Y(),foot(),.62,1.3,stroke.busy()?.95:1.55]]; if(crowd.live())for(const p of crowd.people())if(p.now)o.push([p.now.x,p.now.y,p.now.z,.62,1.3,p.body.pet?.95:1.55]); for(const v of drive?.all??[])if(v===drive.me||v===drive.side||drive.fleet.driven(v)){const [x,y,z]=v.r.at; o.push([x,-z,y,2.6,4])} return o};
  const c=await mod.open({X:{Bone:THREE.Bone,BufferAttribute:THREE.BufferAttribute,BufferGeometry:THREE.BufferGeometry,CanvasTexture:THREE.CanvasTexture,Group:THREE.Group,Matrix4:THREE.Matrix4,Mesh:THREE.Mesh,MeshBasicMaterial:THREE.MeshBasicMaterial,MeshStandardMaterial:THREE.MeshStandardMaterial,PlaneGeometry:THREE.PlaneGeometry,Quaternion:THREE.Quaternion,Skeleton:THREE.Skeleton,SkinnedMesh:THREE.SkinnedMesh,Sphere:THREE.Sphere,Texture:THREE.Texture,Vector3:THREE.Vector3,SRGBColorSpace:THREE.SRGBColorSpace},R,files,cam,solid:tree,near,breathe}); await warm(c.root); sc.add(c.root); cats=c}
// what PostHog hears about the walk, see posthog.js. each thing counts once per visit
const {watch,watchError}=window, told=new Set(), once=(name,about,id=name)=>{if(!told.has(id)){told.add(id);watch(name,about)}}; let secs=0, frames=0, walked=0; const levels=new Set();
const gpu=()=>{try{const g=R.getContext(), x=g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER)}catch{return 'unknown'}};
function report(raw){walked+=Math.min(raw,1); const ride=L.go!==null&&inCab(); if(ride)once('elevator_ridden'); else{const l=dorm.name(X(),Y(),foot())??level(foot()); levels.add(l); once('level_reached',{level:l},l)} if(WET!==null)once('pool_entered');
  if(raw<.5&&secs<30){secs+=raw; frames++; if(secs>=30)watch('frame_rate',{fps:Math.round(frames/secs),sharpness:ratio,reflections:Q.refl})}}
addEventListener('pagehide',()=>{if(begun&&!told.has('walk_ended')){told.add('walk_ended'); watch('walk_ended',{seconds_walked:Math.round(walked),levels:levels.size},{transport:'sendBeacon',send_instantly:true})}});   // seconds_walked leaves out the menu and the time at an iMac
// for SPOT. the elevator moves on without you, so a place inside it does not count
addEventListener('pagehide',()=>{if(ready)try{localStorage.setItem('spot',JSON.stringify(inCab()?null:{t:Date.now(),away:!!window.AWAY,at:[X(),Y(),foot(),yaw/D2R,pitch/D2R]}))}catch{}});
// where you spend your time, see trail.js. a menu and a hidden page do not count. both send what is there, because many people never come back from them
const steps=trail(watch); let asked=0; setInterval(()=>{const now=performance.now(), sec=(now-asked)/1000; asked=now; if(!begun||!ready||document.hidden)return; if(paused())return steps.out(); steps.add(sec,seat.busy()?seat.where():[X(),Y(),foot()],seat.busy()?'m':drive?.busy()?'d':chair.on()?'s':'w')},1000);
for(const n of ['keydown','pointerdown','pointermove'])addEventListener(n,()=>steps.awake(),{capture:true,passive:true});
const parting=()=>steps.out({transport:'sendBeacon',send_instantly:true}); addEventListener('pagehide',parting); document.addEventListener('visibilitychange',()=>{if(document.hidden)parting()});
$('#about a[href*="github.com"]').addEventListener('click',()=>watch('github_clicked',{from:'menu'}));
// quality switches. reflections are the first thing to go on a slow machine
const Q={refl:true}; let aimed=null;
// one light picture and one set of surroundings per area
const ZONES=[['cab',22.35,15.7,1.5,(x,y,z)=>camCab()],['park',21,8.6,-1.8,(x,y,z)=>z<-.35&&y<20.6],['tunnel',16,27,-1.8,(x,y,z)=>z<-.2&&y>=20.6&&y<33],['out',28.6,-34,2.6,(x,y,z)=>y<4.2&&z<4.6||x<-7||x>46||y>20.6],['hall',21.5,8.9,1.9,(x,y,z)=>z<4.6&&x>14.7&&x<30.2&&y<11.2],['lobby',22.3,12.6,1.5,(x,y,z)=>z<4.6&&x>19.4&&x<25.3],['cantine',4,9.6,1.9,(x,y,z)=>z<4.6&&x<=14.7&&!(z>2.4&&y>12.7)],['deck',0,16.2,4.4,(x,y,z)=>z<4.6&&x<=14.7],['nurse',38,8.5,1.9,(x,y,z)=>z<4.6],
 ...[5.3,8.55,11.8].flatMap((h,i)=>[['w'+i,20.4,1.4,h+1.7,(x,y,z)=>z<h+2.4&&x>19.4&&x<25.3&&y<4.5],['l'+i,22.35,7.6,h+1.6,(x,y,z)=>z<h+2.4&&x>19.4&&x<25.3&&y<12],['s'+i,22.35,13.2,h+1.6,(x,y,z)=>z<h+2.4&&x>19.4&&x<25.3],['a'+i,i<2?9:8,i<2?5.6:14.6,h+1.7,(x,y,z)=>z<h+2.4&&x<=19.5&&!(i===2&&y<12.4)],['c'+i,9,8.8,h+1.7,(x,y,z)=>z<h+2.4&&x<=19.5],['b'+i,35.5,i<2?10.6:12.4,h+1.7,(x,y,z)=>z<h+2.4]]),['s3',22.35,13.2,16.6,(x,y,z)=>x>19.4&&x<25.3&&y>11.85&&z<17.8],['roof',22,-20,20,()=>true]];
const envs={}, PM=new THREE.PMREMGenerator(R); let zone='', expo=1.5; const EXPO={park:1.35,tunnel:1.25,out:.85,b2:.85,s3:1.3};
const fill=new THREE.HemisphereLight('#fff','#bdb6aa',1.3); fill.visible=false; sc.add(fill);
// a picture of everything around one point. shiny things mirror it
function capture(q){disco.shade(0); const k=q[0], f=sc.fog, near=f.near, far=f.far, was=sc.environment, sk=sc.userData.sky.material.color, op=k==='out'||k==='roof', d=sky.now.sun; sky.plain(true); nature.dark(); const sv_=op?false:nature.setSpray(false), svW=weather.setVisible(false);   // no coloured lamps or weather particles in it, because they change all the time
  f.near=1e7; f.far=2e7; sc.environment=null; fill.visible=true; fill.intensity=op?0:k[0]==='w'?2.3:1.3; if(op)sk.setRGB(1,1-.18*d,1-.37*d); mirror&&(mirror.visible=false); dorm.hush(true); U.on.value=0;
  furn.forEach((A,i)=>{for(const o of A)o.visible=op||i===lev(q[3]-1.6)}); lod(R.shadowMap.needsUpdate?'all':'far');
  // capture the room reflections with clear-weather light and sun, so a map made in rain or under cloud matches the clear one
  envs[k]=sky.clearWeather(()=>{ sky.shine(sun,k==='out'||k==='roof'||k==='tunnel'?8:5.5); return PM.fromScene(sc,0,.1,800,{size:256,position:new THREE.Vector3(q[1],q[3]+(k==='cab'?L.z:0),-q[2])}); }); sky.shine(sun,k==='out'||k==='roof'||k==='tunnel'?8:5.5); fill.visible=false; sky.plain(false); if(!op)nature.setSpray(sv_); weather.setVisible(svW); sk.set('#fff'); f.near=near; f.far=far; sc.environment=was; shown='x'; dorm.hush(false);
  if(k.startsWith('dorm')){const old=Object.keys(envs).filter(n=>n!==k&&n!==zone&&n.startsWith('dorm')); while(old.length>5)drop(old.shift())}   // the five bars have many rooms
  // each of them fills 6 MB. a phone keeps the one you are in and the four next to it
  if(card.lean){const c=cam.position, far_=k=>{const z=ZONES.find(z=>z[0]===k)??dorm.spot(k); return Math.hypot(z[1]-c.x,(z[3]-c.y)*2,z[2]+c.z)}, old=Object.keys(envs).filter(n=>n!==k&&n!==zone).sort((a,b)=>far_(b)-far_(a)); while(old.length>4)drop(old.shift())}}
const drop=k=>{envs[k]?.dispose(); delete envs[k]};   // the whole target, not only its picture, or the memory never comes back
function env(){const x=cam.position.x,y=-cam.position.z,z=cam.position.y, q=dorm.zone(x,y,z+fists.low())??ZONES.find(a=>a[4](x,y,z)); const open=1+(sky.now.open-1)*(1-disco.S.on), e=EXPO[q[0]]??(q[0]==='roof'?.85:/^s\d/.test(q[0])?2.5:1.5); {const wx=(q[0]==='out'||q[0]==='roof'?1+.12*sky.WU.cloud.value+.08*sky.WU.rain.value:1), g=(q[0]==='out'||q[0]==='roof'?e*(y>-2.4&&z<4.6&&x>-2&&x<44&&y<4.3?1+(open-1)*.12:open):q[0]==='tunnel'?e*(1+open)/2:e)*wx; expo+=(g-expo)*(T.pause?1:.05)}   // eyes open wide at night, but not under the bright lamps of the arcade
  R.toneMappingExposure=expo;
  sky.shine(sun,q[0]==='out'||q[0]==='roof'||q[0]==='tunnel'?8:5.5);   // outside pictures are baked with the same strong sun
  sc.environmentIntensity=(q[0]==='out'||q[0]==='roof'?1-.65*(1-sky.now.sun)*Math.min(1,Math.max(0,-sky.now.e/11)):1)*(q[0]==='out'||q[0]==='roof'?1+.30*sky.WU.cloud.value:1);   // at night most of what shines is close to the pools, and the rest of the campus must not get that light
  if(q[0]===zone)return; zone=q[0]; if(!simple&&!envs[zone])capture(q);
  sc.environment=(simple?plainEnv:envs[zone]).texture}
// polished floors mirror the room
const U={on:{value:0},tex:{value:null},mat:{value:new THREE.Matrix4()},y:{value:0}}, rt=new THREE.WebGLRenderTarget(512,512,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}); U.tex.value=rt.texture; const blank=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1); blank.needsUpdate=true;
const rc=new THREE.PerspectiveCamera(), pl=new THREE.Plane(), cp=new THREE.Vector4(), qv=new THREE.Vector4(), v3=new THREE.Vector3(), rS=new THREE.Matrix4(), rF=new THREE.Matrix4().makeScale(1,-1,1);
const FLOORS=[CELLAR,0,2.75,5.3,8.55,11.8];
// from outside the pools show the building, not the chairs behind its windows
let inside_=null; const indoors=()=>inside_?.n===furn.flat().length?inside_.A:(inside_={A:[...furn.flat(),...dyn.map(d=>d.o),...liftDoors.flat().map(d=>d.o),...cabDoors.map(d=>d.o),...cabParts],n:furn.flat().length}).A;
const waters=[]; function reflect(){U.on.value=0; const out=zone==='out'||zone==='roof'; if(!Q.refl||simple||zone[0]==='s'||zone.startsWith('dorm')||!ready)return; let h=-9; if(out){aimAt(cam); let near=1e9; for(const w of waters){const d=w.b.distanceToPoint(cam.position); if(d<near&&cam.position.y>w.y+.1&&fr.intersectsBox(w.b)){near=d;h=w.y-.004}} if(near===1e9)return} else for(const f of FLOORS)if(cam.position.y>f+.4)h=f; if(h<-8)return;
  const w=Math.min(1024,R.domElement.width>>1), k=Math.min(1024,R.domElement.height>>1); if(rt.width!==w||rt.height!==k)rt.setSize(w,k); h+=.004;
  rc.copy(cam); rc.matrixAutoUpdate=false; rS.set(1,0,0,0, 0,-1,0,2*h, 0,0,1,0, 0,0,0,1); cam.updateMatrixWorld(); rc.matrixWorld.multiplyMatrices(rS,cam.matrixWorld).multiply(rF); rc.matrixWorldInverse.copy(rc.matrixWorld).invert(); rc.matrixWorld.decompose(rc.position,rc.quaternion,rc.scale); rc.matrix.copy(rc.matrixWorld); rc.matrixWorldAutoUpdate=false; rc.projectionMatrix.copy(cam.projectionMatrix);
  U.mat.value.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1).multiply(cam.projectionMatrix).multiply(rc.matrixWorldInverse);
  pl.setComponents(0,1,0,-h).applyMatrix4(rc.matrixWorldInverse); cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant); const p=rc.projectionMatrix.elements; qv.set((Math.sign(cp.x)+p[8])/p[0],(Math.sign(cp.y)+p[9])/p[5],-1,(1+p[10])/p[14]); cp.multiplyScalar(2/cp.dot(qv)); p[2]=cp.x;p[6]=cp.y;p[10]=cp.z+1-.003;p[14]=cp.w; rc.projectionMatrixInverse.copy(rc.projectionMatrix).invert();
  const mv_=mirror&&mirror.visible; if(mirror)mirror.visible=false; const sv_=out?false:nature.setSpray(false), svW=weather.setVisible(false); U.tex.value=blank; const seen=out?indoors().filter(o=>o.visible):[]; for(const o of seen)o.visible=false; R.setRenderTarget(rt); R.clear(); R.render(sc,rc); R.setRenderTarget(null); for(const o of seen)o.visible=true; U.tex.value=rt.texture; if(!out)nature.setSpray(sv_); weather.setVisible(svW); if(mirror)mirror.visible=mv_; U.y.value=h; U.on.value=1}
nature.init(R,sc,cam); nature.materials(U);   // water, fountains, wind and moving trees live in nature.js
// leaves: light shines through them, and both sides look alike. nature.js moves them
const matte=m=>{m.roughness=1; m.onBeforeCompile=s=>{s.uniforms.uWet=sky.WU.wet; s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uWet;').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n float ww=clamp(uWet,0.,1.); reflectedLight.indirectSpecular*=mix(.08,.26,ww); reflectedLight.directSpecular*=mix(.2,.42,ww); reflectedLight.indirectDiffuse*=vec3(1.75,1.55,1.3)*mix(1.,.86,ww); reflectedLight.directDiffuse*=mix(1.,.86,ww);')}; m.customProgramCacheKey=()=>'matte'};
const NEAR={value:0};   // leaves closer than this are left out while you drive, so a crown never hides the car
function leafy(m){m.onBeforeCompile=s=>{ s.uniforms.uNear=NEAR; s.uniforms.uWet=sky.WU.wet;
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uWet;').replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;')).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
   #if NUM_DIR_LIGHTS > 0
   {vec3 L=directionalLights[0].direction; float b=pow(clamp(dot(-geometryViewDir,L)*.5+.5,0.,1.),3.); float sh=clamp(length(reflectedLight.directDiffuse)*2.,.35,1.), ww=clamp(uWet,0.,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*directionalLights[0].color*(.03+.13*b)*sh*vColorK; reflectedLight.directDiffuse*=.5*mix(1.,.84,ww); reflectedLight.indirectDiffuse*=vec3(1.3,1.25,1.05)*mix(1.,.88,ww); reflectedLight.indirectSpecular*=mix(.06,.20,ww)*vColorK; reflectedLight.directSpecular*=mix(.12,.30,ww); }
   #endif`).replace('void main() {','uniform float uNear;\nvoid main() {\n if(uNear>0.&&length(vViewPosition)<uNear*(.7+.3*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.0058))))))discard;\n float vColorK=1.;\n #ifdef USE_COLOR\n vColorK=vColor.r;\n #endif\n')}; m.customProgramCacheKey=()=>'leaf'}
// light picture instead of lamps, floor mirror instead of the blurry surroundings
const NOSUN=THREE.ShaderChunk.lights_fragment_begin.replace('NUM_DIR_LIGHTS > 0','0 > 0').replace('NUM_HEMI_LIGHTS > 0','0 > 0').replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_DIR_LIGHTS[\s\S]*?#pragma unroll_loop_end/,'').replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_HEMI_LIGHTS[\s\S]*?#pragma unroll_loop_end/,'');
// weather on baked surfaces: cover-mask exposure, gradual wetness darkening and roughness, puddles and rain rings. All neutral when uWet is 0
const WX_HEAD=`
uniform float uWet,uPuddle,uWxTime,uRain,uLean,uWetKind,uPudK;
uniform sampler2D uCover; uniform vec4 uCoverBox; uniform vec2 uCoverRange;
float wxH(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
float wxN(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(wxH(i),wxH(i+vec2(1,0)),f.x),mix(wxH(i+vec2(0,1)),wxH(i+vec2(1,1)),f.x),f.y);}
float wxFbm(vec2 p){float a=.55,s=0.; for(int i=0;i<3;i++){s+=a*wxN(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.7; a*=.5;} return s;}
vec2 wxRings(vec2 p,float t,float amt,float lean,out float hi){vec2 g=vec2(0.); hi=0.; float cell=.42; for(int k=0;k<2;k++){if(k==1&&lean>.5)break; vec2 q=p/cell+vec2(float(k)*11.3,float(k)*7.9); vec2 i=floor(q),f=fract(q); float s1=wxH(i+float(k)*2.7),s2=wxH(i+vec2(4.1,1.7)+float(k)*2.7),s3=wxH(i+vec2(8.3,3.1)+float(k)*2.7),s4=wxH(i+vec2(1.9,9.2)+float(k)*2.7); float ph=fract(t*(1.7+.9*s3)+s1); vec2 c=vec2(.2+.6*s2,.2+.6*s4); vec2 d=f-c; float dist=length(d),rad=ph*.55; float w=exp(-abs(dist-rad)*34.)*(1.-ph)*(1.-ph); g+=d/max(dist,.02)*w*cos((dist-rad)*70.)*(.7+amt); hi+=w*.5; cell*=.78;} return g*amt;}
`;
const WX_ROUGH=`
float wxW=0.,wxP=0.,wxExp=1.,wxHi=0.; vec2 wxG=vec2(0.);
if(uWet>.001 && uWetKind>.5){
  vec3 wxNw=normalize((vec4(normal,0.)*viewMatrix).xyz);
  vec2 wxOff=abs(wxNw.y)<.6?wxNw.xz*.9:vec2(0.);
  vec2 cuv=(vW.xz+wxOff-uCoverBox.xy)*uCoverBox.zw; float H=-10.;
  if(all(greaterThanEqual(cuv,vec2(0.)))&&all(lessThanEqual(cuv,vec2(1.)))){vec4 c=texture2D(uCover,cuv); H=uCoverRange.x+(c.r+c.g/255.)*uCoverRange.y;}
  wxExp=smoothstep(H-.55,H-.15,vW.y);
  wxW=clamp(uWet*wxExp,0.,1.)*(uWetKind>2.5?.72:1.);
  float slope=smoothstep(.35,.75,wxNw.y);
  if(uWetKind<1.5 && uPuddle>.001 && slope>.5 && vW.y<6.5){
    float pm=wxFbm(vW.xz*.42+vec2(17.3,9.1))*.72+wxFbm(vW.xz*1.35+vec2(3.7,21.4))*.28;
    float thr=mix(.82,.56,uPuddle);
    wxP=smoothstep(thr,thr+.06,pm)*smoothstep(.05,.35,uPuddle)*uPudK*wxExp;
  }
  if(wxW>.002){
    if(wxP>.01)diffuseColor.rgb=diffuseColor.rgb*(1.-wxP*.82);
    diffuseColor.rgb=diffuseColor.rgb*(1.-wxW*.22);
    roughnessFactor=mix(roughnessFactor,mix(.62,.24,wxP),wxW);
    if(uRain>.005 && slope>.4 && wxExp>.2){wxG=wxRings(vW.xz,uWxTime,uRain,uLean,wxHi); wxHi*=uRain*wxExp*(.25+.75*wxP)*slope;}
  }
}
`;
const WX_NORMAL=`
if(wxW>.002 && (abs(wxG.x)+abs(wxG.y))>.0001){normal=normalize(normal+(viewMatrix*vec4(wxG.x,0.,wxG.y,0.)).xyz*(wxP*.55+wxW*.05));}
`;
const WX_LIGHTEND=`
if(wxW>.002){
  vec3 wxWN=normalize((vec4(normal,0.)*viewMatrix).xyz), wxV=normalize(cameraPosition-vW);
  float wxFr=pow(1.-clamp(dot(wxV,wxWN),0.,1.),4.);
  vec3 wxR=reflect(-wxV,wxWN); wxR.y=abs(wxR.y)+.04;
  vec3 wxSky=skyAt(wxR)*skyDim();
  reflectedLight.indirectSpecular+=wxSky*(wxP*.14+wxW*.03)*(.12+.88*wxFr)*(.55+.45*wxHi);
  if(wxHi>.001){vec3 wxGlt=skyAt(reflect(-wxV,normalize(wxWN+vec3(wxG.x,0.,wxG.y)*.6)))*skyDim(); reflectedLight.indirectSpecular+=wxGlt*wxHi*.16;}
}
`;
const ZERO_U={value:0};
// at is the part of the campus. there is a picture for the day and one for the night, see sky.js
function baked(m,at,r,shiny){m=m.clone(); m.lightMap=files.pic('light:'+at); m.lightMapIntensity=r[0]*Math.PI; const G=at==='park'?sky.L.park:/^([0-3]|room|dorm)$/.test(at)?sky.L.inside:sky.L.outside, dark=files.pic('night:'+at), range=new THREE.Vector3(...r[1]).multiplyScalar(Math.PI), extra=m.name==='o_rusth'&&at==='site'?[sky.TOWER,sky.TOWER.code]:/^img:o_win/.test(m.name)?[sky.WINDOWS,sky.WINDOWS.strip]:m.name==='o_pane'?[sky.WINDOWS,sky.WINDOWS.pane]:null, dug=()=>m.defines.DIG!==undefined, wi=weather.wetInfo(m.name||''), wet=wi.kind>0, fill=['around','site','town','home','yard'].includes(at); m.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
    let f=THREE.ShaderChunk.lights_fragment_maps.replace('irradiance += getIBLIrradiance( geometryNormal );','if(uDay.r>0.)irradiance+=uDay*getIBLIrradiance(geometryNormal);').replace('lightMapTexel.rgb * lightMapIntensity;','vec3(0.); if(uDay.r>0.)lightMapIrradiance=lightMapTexel.rgb*lightMapIntensity*uDay; if(uDay.r<1.){vec3 n=texture2D(uNight,vLightMapUv).rgb*uRange; lightMapIrradiance+=n.r*uWarm+n.g*uWhite+n.b*uAir;}'); f+=`
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance*=smoothstep(0.,.55,dot(lightMapIrradiance,vec3(.33))*uGain);
  ${shiny?`if(uOn>.5&&abs(vW.y-uY)<.03){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w+(normal.xy-nonPerturbedNormal.xy)*.05; float d=length(vW-cameraPosition), l=1.2+${shiny.toFixed(2)}*3.; vec3 c=textureLod(uR,u,l).rgb*.4; float e=.0035*(1.+${shiny.toFixed(2)}*6.); c+=.15*(textureLod(uR,u+vec2(e,0.),l).rgb+textureLod(uR,u-vec2(e,0.),l).rgb+textureLod(uR,u+vec2(0.,e*1.6),l).rgb+textureLod(uR,u-vec2(0.,e*1.6),l).rgb); radiance=min(c,vec3(6.)); djKeep=1.;}`:''}
#endif`;
    f+='\nirradiance+=vec3(.50,.56,.66)*uWxAmb;';
    let fs=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW; uniform float uOn,uY,uGain,uWxAmb; uniform mat4 uM; uniform sampler2D uR,uNight; uniform vec3 uDay,uWarm,uWhite,uAir,uRange;\n'+(extra?extra[0].head:'')+(dug()?dorm.DIG.head:'')+(wet?WX_HEAD:'')).replace('#include <map_fragment>',(dug()?'\n'+dorm.DIG.cut:'')+'#include <map_fragment>').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+(extra?extra[1]:'')).replace('#include <lights_fragment_begin>',NOSUN).replace('#include <lights_fragment_maps>',f);
    if(wet)fs=fs.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>'+WX_ROUGH+WX_NORMAL).replace('#include <lights_fragment_end>','#include <lights_fragment_end>'+WX_LIGHTEND);
    s.fragmentShader=fs;
    const u={uOn:U.on,uY:U.y,uM:U.mat,uR:U.tex,uNight:{value:dark},uRange:{value:range},uDay:G.day,uWarm:G.warm,uWhite:G.white,uAir:G.air,uGain:sky.L.gain,uWxAmb:fill?sky.WU.amb:ZERO_U};
    if(wet)Object.assign(u,{uWet:sky.WU.wet,uPuddle:sky.WU.puddle,uWxTime:sky.WU.time,uRain:sky.WU.rain,uLean:sky.WU.lean,uCover:sky.WU.cover,uCoverBox:sky.WU.coverBox,uCoverRange:sky.WU.coverRange,uWetKind:{value:wi.kind},uPudK:{value:wi.puddle},uSky:sky.L.sky});
    Object.assign(s.uniforms,u,extra?.[0].uniforms,dug()&&dorm.HOLES)}; m.customProgramCacheKey=()=>'b'+(shiny||0)+(extra?extra[1].length:'')+(wet?'w'+wi.kind:'')+(fill?'f':'')+(dug()?'g':''); if(at==='yard'||at==='around')dorm.ground.push(m); return m}   // the ground shares its program with the rest until dorm.js digs
const SHINY={p_floor:.34,floor:.25,floorB:.3,tile:.45,terrazzo:.22,tealfl:.25,yline:.25,navyline:.25,yellow:0,black:0};
// near pieces get the detailed model, far ones a light one, and pieces out of view are skipped
const TREES={palm:[4.5,48,24,6],tree:[2,34,40,2.4],o_tree:[3.6,42,34,6],o_weep:[3.6,42,20,6],hbush:[.4,16,120,1.4],hrose:[.3,16,80,1.2],hgrass:[.4,14,120,1.4]}; // height of the middle, metres where the light model takes over, most detailed ones at once, size
const lods=[], fr=new THREE.Frustum(), pm4=new THREE.Matrix4(), sp=new THREE.Sphere();
// every kind of furniture and plant is one group with up to three models: near, light and far. each frame it lists which pieces to draw with which model.
// all is 'all' for every piece (shadows), 'far' for every piece in its lightest model (the surroundings) or 'mirror' for a floor or a pool, where the picture is small and soft
const TINY=.7, FARPX=13;   // pixels from the middle to the edge. smaller than TINY is not drawn, smaller than FARPX gets the far model
const aimAt=c=>fr.setFromProjectionMatrix(pm4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse.copy(c.matrixWorld).invert()));
// the mirror in the elevator also shows what stands behind you, so those pieces have to be in the list too
const GLASS=-17.035, shines=(p,c)=>{const t=(GLASS-c.z)/(2*GLASS-p[2]-c.z); return t>0&&t<1&&Math.abs(c.x+(p[0]-c.x)*t-CX)<1.1+p[3]*t&&Math.abs(c.y+(p[1]-c.y)*t-L.z-1.61)<.61+p[3]*t};
// you see it from inside, and from outside through the gap between the doors
const seesMirror=()=>{if(camCab())return true; const c=cam.position, t=(GLASS-c.z)/(-14.72-c.z), gap=.56*L.door; return L.door>0&&c.z<0&&c.z>-14.65&&Math.abs(c.y-L.z-1.6)<1.4&&Math.abs(c.x+(CX-c.x)*t-CX)<1.1+gap*t};
// back is the space a mirror over a basin shows. both are listed at once, so a still picture sends nothing to the graphics card
function lod(all,cam_=cam,back=null){aimAt(cam_); const cab=!all&&cam_===cam&&mirror?.visible, c=cam_.position, soft=all==='mirror', px=cam_.isPerspectiveCamera?R.domElement.height*cam_.projectionMatrix.elements[5]/(soft?4:2):1e6; if(soft)all=false;
  for(const g of lods){const n=g.now; n[0]=n[1]=n[2]=0; for(let i=0;i<g.m.length;i++){if(!g.on[i].visible)continue; const p=g.p[i]; let k;
      if(all)k=all==='far'&&g.tier[2]?2:g.tier[1]?1:0;
      else{sp.center.set(p[0],p[1],p[2]); sp.radius=p[3]; let z=p[2]; if(!fr.intersectsSphere(sp)&&!back?.intersectsSphere(sp)){if(!cab||!shines(p,c))continue; z=2*GLASS-z} const d=Math.hypot(p[0]-c.x,p[1]-c.y,z-c.z), s=p[3]*px/Math.max(d,.01); if(p[4]&&s<TINY)continue; k=g.tier[2]&&s<FARPX?2:g.tier[1]&&(soft||d>=g.d||n[0]>=g.cap)?1:0}
      const w=g.want[k]; if(w[n[k]]!==i){w[n[k]]=i; g.dirty[k]=Math.min(g.dirty[k],n[k])} n[k]++}
    for(let k=0;k<3;k++){const T=g.tier[k]; if(!T)continue; const from=g.dirty[k], to=n[k]; for(const o of T){o.visible=to>0; o.count=to}   // only pieces that changed go to the graphics card
      if(from<to){for(const o of T)for(const [A,src,w] of [[o.instanceMatrix,g.m,16],[o.instanceColor,g.c,3]])if(A){for(let j=from;j<to;j++)src[g.want[k][j]].toArray(A.array,j*w); A.addUpdateRange(from*w,(to-from)*w); A.needsUpdate=true}} g.dirty[k]=1e9}}}
let mirror=null; const standing=[0,0,0];
function render(){if(dark||card.gone(R))return; disco.shade(0); if(closet.on())return closet.draw(R,lastDt); cam.updateMatrixWorld(); sc.userData.sky.position.copy(cam.position); stalls(cam.position.x,-cam.position.z,cam.position.y); if(ready){standing[0]=me.start.x; standing[1]=-me.start.z; standing[2]=foot(); dorm.tick(window.T.pause?0:lastDt,standing,guide.on(),fists.low()); env()} cull(cam.position.x,-cam.position.z,cam.position.y-1.6+fists.low()); if(ready){sky.tick(performance.now()/1000%7200,relight); weather.tick(lastDt,zone); if(!busy)map.paint(); disco.shade(1); jukebox.aim(); const noWater=zone==='park'||zone==='tunnel'||zone==='cab'; nature.tick(performance.now()/1000,me.start.x,foot(),me.start.z,noWater); cats?.tick(window.T.pause?0:lastDt,crowd.live()?crowd.net.time()/1000:null,groove,stroke.held()); if(mirror)mirror.visible=seesMirror(); pieces.tick(); felt.tick(); const back=glass.look(cam,!simple&&Q.refl); lod(false,cam,back); U.on.value=0; glass.draw(R,sc,cam); reflect(); glass.show()} sign(); R.render(sc,cam); glass.hide(); if(ready){map.show(X(),Y(),foot(),yaw); way.show(X(),Y(),yaw); drawn=true}}
function draw(){const y=me.end.y+r-.1; eye=eye===null||Math.abs(eye-y)>.6||L.go!==null&&inCab()?y:eye+(y-eye)*.35; if(chair.on()){chair.eye(cam.position); eye=null} else cam.position.set(me.start.x,eye+Math.max(-.22,Math.min(.05,dip)),me.start.z); stroke.view(cam.position,yaw,pitch,lastDt); cam.rotation.set(pitch,yaw,0); play.view(cam,lastDt); ps.view(cam,lastDt); fists.view(cam,foot()); cam.updateMatrixWorld(); vend.follow(); render()}
// the menu. it is the start, and later the pause. begun is true after the first start
let begun=false, stale=false, party=false, held=false; const paused=()=>begun&&!$('#in').hidden;
const go=()=>{if(ready&&!$('#in').hidden){$('#in').hidden=true; once('walk_started',{touch}); if(!begun)closet.clear(); begun=true; menu.walk(); document.body.classList.add('walking'); document.activeElement?.blur?.(); sound.rest(false); crowd.enter(); newyear.enter()}};
const stopMove=()=>{for(const k in keys)keys[k]=false; for(const k in pts)delete pts[k]; sid=null; mv.x=mv.y=0; nb.style.transform=''; v.set(0,0,0)};
const calm=()=>{guide.stop(); menu.hide(false); chat.close(false); stopMove()};
const stop=()=>{if(!begun||paused()||seat.busy())return; vend.close(); booth.close(); calm(); document.body.classList.remove('walking'); greet.leave(); staff.end(); if(stroke.busy())stroke.end(); menu.pause(); $('#in').hidden=false; $('#go').focus({preventScroll:true}); sound.rest(!crowd.live()); if(document.pointerLockElement)document.exitPointerLock()};
addEventListener('resize',()=>stale=true);
const look=(dx,dy,k)=>{if(drive?.busy())return drive.look(dx*k,dy*k); if(dx||dy)guide.looked(); yaw-=dx*k; pitch=Math.max(-1.45,Math.min(1.45,pitch-dy*k))};
addEventListener('keydown',e=>{if(pong.active())return pong.key(e); if(booth.key(e)||vend.key(e)||!paused()&&!boxed()&&(board.key(e)||staff.key(e))||chat.key(e))return; if(e.target.tagName==='INPUT'){if(e.key==='Enter')$('#go').click(); else if(e.key==='Escape'){if($('#in').hidden)menu.hide(); e.target.blur()} return} if(e.code==='Space'&&e.target.tagName==='BUTTON'&&!$('#in').hidden)return; keys[e.code]=true; if(/Arrow|Space/.test(e.code))e.preventDefault(); if(e.repeat||!ready)return; if(e.code==='Escape'){if(!menu.esc())stop(); return} if(!paused()&&drive?.busy()&&drive.key(e.code))return; if(paused()&&/^(KeyE|KeyG|KeyP|Digit|Numpad)/.test(e.code))return; if(e.code==='Space'){if($('#in').hidden)jump(); else start()} if(!$('#in').hidden&&/^(Key[WASD]|Arrow)/.test(e.code))start(); if(e.code==='KeyE'){act(); if(booth.on())e.preventDefault()} if(e.code==='KeyX'&&!paused())greet.no(); if(/^Key[FR]$/.test(e.code)&&!e.ctrlKey&&!e.metaKey&&!e.altKey)fists.act(e.code==='KeyR'); if(!e.ctrlKey&&!e.metaKey&&!e.altKey)view.key(e.code); if(e.code==='KeyI')vend.open(); if(e.code==='KeyC'&&!e.ctrlKey&&!e.metaKey&&!seat.busy()&&document.body.classList.contains('online')){if(closet.on())start(); else{stop(); menu.panel('look')}} const d=/^(?:Digit|Numpad)([0-3])$/.exec(e.code); if(d&&inCab()){L.used=true;call(+d[1])} if(/^Key[GP]$/.test(e.code)&&inCab()){L.used=true;call(e.code==='KeyP'?4:0)}}); addEventListener('keyup',e=>{if(pong.active())pong.key(e); keys[e.code]=false}); addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cv=R.domElement, pts={}; const touch=matchMedia('(pointer:coarse)').matches; document.body.classList.toggle('touch',touch);
// press the real buttons on the wall and in the cabin
const ray=new THREE.Raycaster(), press=[]; function pick(nx,ny){ray.setFromCamera(new THREE.Vector2(nx,ny),cam); ray.far=2.6; const h=ray.intersectObjects(press.map(p=>p.o),true)[0]; {const d=dorm.pick(ray.ray,h?.distance??ray.far); if(d)return {p:{k:'door',d},f:0}} if(!h)return null; let p=null,o=h.object; while(o&&!p){p=press.find(q=>q.o===o);o=o.parent} return {p,f:p.k==='panel'?PANEL[Math.max(0,Math.min(4,Math.floor((L.z+1.86-h.point.y)/.216)))]:0}}
const shop=(nx,ny)=>{ray.setFromCamera(new THREE.Vector2(nx,ny),cam); return vend.find(ray.ray.origin,ray.ray.direction,foot())};
const PANEL=[3,2,1,0,4];   // the buttons from top to bottom
function click(nx,ny){if(drive?.busy()||stroke.busy()||board.shown()||fists.down())return false; const h=pick(nx,ny); if(!h)return staff.click(nx,ny)||vend.buy(shop(nx,ny))||seat.click(nx,ny)||stroke.click(nx,ny)||pong.click(nx,ny)||board.click(nx,ny)||chair.click(nx,ny)||!chair.on()&&(signs.click(nx,ny)||booth.click(nx,ny)); if(h.p.k==='call')call(h.p.fl); else if(h.p.k==='door')handle(h.p.d); else {L.used=true;call(h.f)} return true}
const rings=[]; function glow(){const h=touch?null:pick(document.pointerLockElement===cv?0:hov[0],document.pointerLockElement===cv?0:hov[1]); aimed=h; const lk=touch||document.pointerLockElement===cv||!mouse; vend.aim(h||boxed()?null:shop(lk?0:hov[0],lk?0:hov[1])); $('#x').classList.toggle('on',!!h||!!vend.aimed||seat.aimed()||chair.aimed()||board.aimed()||pong.aimed()||stroke.aimed()||!!signs.aimed()||booth.aimed()||staff.aimed()); rings.forEach((r,k)=>{const lit=L.go===k||L.q.includes(k)||L.at===k&&L.go===null&&L.door>.05, over=h&&h.p.k==='panel'&&h.f===k; r.visible=lit||over; r.material.color.set(lit?'#ffb020':'#ffffff'); r.position.y=L.z+1.86-.108-.216*PANEL.indexOf(k)})}
const hov=[0,0]; let mouse=false;   // mouse is true once a free mouse has moved, until then you aim with the middle of the screen
cv.addEventListener('pointerdown',e=>{if(seat.busy()||chat.close()||menu.done()||menu.esc())return; go(); if(board.shown()&&e.pointerType==='mouse')return; if(e.pointerType!=='mouse')try{cv.setPointerCapture(e.pointerId)}catch{} pts[e.pointerId]=[e.clientX,e.clientY,e.clientX,e.clientY]; if(e.pointerType==='mouse'){if(document.pointerLockElement===cv)click(0,0); else if(!click(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2))grab()}});
cv.addEventListener('pointermove',e=>{mouse=e.pointerType==='mouse'; hov[0]=e.clientX/innerWidth*2-1;hov[1]=1-e.clientY/innerHeight*2; if(seat.busy())return; if(document.pointerLockElement===cv)return held&&look(e.movementX,e.movementY,.0022); const p=pts[e.pointerId]; if(p){look(e.clientX-p[0],e.clientY-p[1],.0045); p[0]=e.clientX;p[1]=e.clientY}});
cv.addEventListener('pointerup',e=>{const p=pts[e.pointerId]; if(p&&e.pointerType!=='mouse'&&Math.hypot(e.clientX-p[2],e.clientY-p[3])<8)click(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2); delete pts[e.pointerId]}); cv.addEventListener('pointercancel',e=>delete pts[e.pointerId]);
const st=$('#st'),nb=$('#nb'); let sid=null; const sm=e=>{const b=st.getBoundingClientRect(); let x=(e.clientX-b.left-b.width/2)/(b.width/2), y=(e.clientY-b.top-b.height/2)/(b.height/2); const m=Math.hypot(x,y); if(m>1){x/=m;y/=m} mv.x=x;mv.y=-y;nb.style.transform=`translate(${x*32}px,${y*32}px)`};
st.addEventListener('pointerdown',e=>{go();sid=e.pointerId;st.setPointerCapture(sid);sm(e)}); st.addEventListener('pointermove',e=>{if(e.pointerId===sid)sm(e)}); for(const t of['pointerup','pointercancel'])st.addEventListener(t,()=>{sid=null;mv.x=mv.y=0;nb.style.transform=''});
$('#hint').onclick=()=>{if(!chair.on())act(); else if(!board.act())chair.stand()};
// the bag needs a free mouse. a freed mouse normally means pause, so say that this one is on purpose
const boxed=()=>vend.shown||booth.on(), bagHooks={open(){if(!ready||seat.busy()||drive?.busy())return false; go(); calm(); held=false; if(document.pointerLockElement)document.exitPointerLock(); return true}, close(){if(relock)grab()}};
// the chess window needs one too. it opens by itself when somebody sits down across from you, also while you look at the menu
const chessHooks={open(){if(paused())return; menu.hide(false); stopMove(); held=false; if(document.pointerLockElement)document.exitPointerLock()}, close(){if(relock)grab()}};
// the round buttons of a phone. they work when the finger comes down, and a click without a finger comes from a screen reader
for(const [n,f] of [['jump',jump],['punch',()=>fists.act(false)],['kick',()=>fists.act(true)]]){const b=$('#'+n); b.addEventListener('pointerdown',e=>{e.preventDefault();go();f();b.classList.add('on')}); b.onclick=e=>{if(!e.detail)f()}; for(const n of['pointerup','pointercancel','pointerleave'])b.addEventListener(n,()=>b.classList.remove('on')); b.addEventListener('contextmenu',e=>e.preventDefault())}
// a browser keeps the Esc key for itself while the mouse is locked, so a freed mouse means pause too
document.addEventListener('pointerlockchange',()=>{const on=document.pointerLockElement===cv; if(on&&!roams()){letGo=++frees; held=true; document.exitPointerLock(); return} if(!on){const ours=letGo; letGo=0; if(held&&!ours)stop()} held=on;
  if(on)relock=true}); let relock=false;
// the mouse looks around from the first moment. right after Esc a browser refuses it for about a second, so ask again until it agrees
let asks=0; const roams=()=>begun&&!paused()&&!pong.active()&&!seat.busy()&&!menu.peek()&&!boxed()&&!chat.on()&&!board.shown(), ask=()=>{if(roams()&&document.pointerLockElement!==cv)try{const n=letGo; cv.requestPointerLock()?.then?.(()=>{if(letGo===n)letGo=0},()=>{})}catch{}}, grab=()=>{if(touch)return; asks=6; ask()}, start=()=>{go(); grab()};
document.addEventListener('pointerlockerror',()=>{if(asks-->0)setTimeout(ask,300)});
$('#go').onclick=()=>{if(!menu.done())start()}; $('#pause').onclick=stop;
let letGo=0, frees=0;   // the menu frees the mouse for a moment while you walk. that is no pause. after a quick Tab the mouse is locked again before we hear that it was free, so a new lock forgets it too
const free=()=>{const on=document.pointerLockElement===cv; if(on){letGo=++frees; document.exitPointerLock()} return on};
mix.panel($('#mixer')); menu.init({walking:()=>begun&&!paused()&&!pong.active()&&!seat.busy()&&!boxed()&&!chat.on()&&!board.shown(),free,lock:grab,rest:stop,shows:k=>{closet.panel(k==='look'); chat.panel(k==='mchat'); stale=true}});
chat.init({can:()=>begun&&!paused()&&!seat.busy()&&!boxed()&&!menu.peek()&&!menu.side()&&document.body.classList.contains('online'),stop:stopMove,free,lock:grab,esc:menu.esc,send:crowd.chat,live:crowd.live,who:crowd.who,hushed:crowd.hushed,tell:crowd.tell,ring:sound.note}); closet.init(()=>menu.panel('look'));
// loading. LOAD is the drawing in page2.html. every stage lets the browser breathe, so the drawing keeps moving
const LOAD=window.LOAD, breathe=()=>new Promise(ok=>{let d=0; const f=()=>{if(!d++)ok()}; requestAnimationFrame(()=>setTimeout(f,0)); setTimeout(f,60)}), stage=async(p,s)=>{LOAD.set(p,s); await breathe(); await back()};
const oops=e=>{LOAD.fail('The campus did not load. Reload the page, or update your browser.'); watchError(e); console.error(e)};
const model=b=>new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
const parts=(o,f)=>o.traverse(m=>m.isMesh&&f(m)), aniso=Math.min(8,R.capabilities.getMaxAnisotropy()), dressed=new Set();
// give the materials of a model their pictures and their manners
function dress(root){root.traverse(o=>{if(!o.isMesh||dressed.has(o.material))return; const m=o.material, p=m.userData.pic; dressed.add(m);
    if(p){if(p.map){m.map=files.pic(p.map);m.map.anisotropy=aniso} if(p.emissive)m.emissiveMap=files.pic(p.emissive); if(p.normal){m.normalMap=files.pic(p.normal,true);const k=p.bump??1;m.normalScale.set(k,-k)}}
    if(m.transparent){m.depthWrite=false; if(m.map){m.polygonOffset=true;m.polygonOffsetFactor=-2}} m.side=m.transparent?THREE.DoubleSide:THREE.FrontSide; if(/^(img|leaf)/.test(m.name))m.side=THREE.DoubleSide; if(/^(steelD|tealfl|yline|navyline|lgrey|black|lblue|sofab|teal|grey|p_(line|yel|teal|dark))$/.test(m.name)){m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-4} if(m.name==='lamp')m.emissiveIntensity=5; if(m.name==='frost'){m.opacity=.2;m.roughness=.12} if(m.name==='lawn')m.color.set('#b9ad8c'); if(m.name==='glow')m.emissiveIntensity=2.2; if(m.name.startsWith('img:imac'))m.emissiveIntensity=.75; if(/^(leaf|img:yleaf)/.test(m.name)){m.side=THREE.DoubleSide} if(/^img:o_win/.test(m.name)){m.roughness=.14} if(/^(img:o_(bark|palm):|bark$|o_(boot|core|white|cream|cream2|sand)$)/.test(m.name))matte(m); if(/^img:(foli|fan|fandry|o_frond|o_leaf|o_shade|o_weep):/.test(m.name)){leafy(m); m.transparent=false;m.depthWrite=true;m.alphaTest=.38;m.alphaToCoverage=true;m.side=THREE.DoubleSide;m.roughness=.75} if(/^img:spray/.test(m.name)){m.side=THREE.DoubleSide;m.depthWrite=false;m.emissive.set('#fff');m.emissiveIntensity=.35}
    if(m.name==='o_pane'){const {pane,house,head,uniforms}=sky.WINDOWS; m.onBeforeCompile=s=>{Object.assign(s.uniforms,uniforms); s.fragmentShader=s.fragmentShader.replace('#include <fog_pars_fragment>','#include <fog_pars_fragment>\n'+head).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+house+pane)}; m.customProgramCacheKey=()=>'house'}})}
// the light picture of a part of the campus goes on its walls
const bk=new Map(); function lit(o,light){const at=o.userData.atlas; if(at&&light[at])parts(o,m=>{if(!m.geometry.attributes.uv1)return; const q=m.material.name, k=at+q; if(!bk.has(k))bk.set(k,baked(m.material,at,light[at],SHINY[q])); m.material=bk.get(k)})}
// one piece of the buildings: its shadows, its floor and its light picture
function raise(n,o,light){parts(o,m=>{const t=m.material.transparent; m.castShadow=!t; m.receiveShadow=!t});
    const s=/^(\d)_(\w+)\|/.exec(n); if(s&&s[2]==='Stuff')furn[+s[1]].push(o); if(/^5_/.test(n))cellar.push(o);
    if(/\|(o_)?water$/.test(n)||/^(o_)?water$/.test(o.material?.name))parts(o,m=>{m.material=/o_water/.test(n+m.material.name)?nature.rillMat:nature.waterMat; const b=new THREE.Box3().setFromObject(m); waters.push({b,y:b.max.y}); nature.addWater(m,b.max.y)});
    lit(o,light)}
// the parking is not in the first pack, because nobody starts there. you already bump into its walls before you see them
async function basement(head){const g=await model(await files.unzip(await files.get('park'))); dress(g.scene); for(const o of g.scene.children)raise(o.name,o,head.light); g.scene.updateMatrixWorld(true); still(g.scene); const list=head.park.filter(due); await files.stream(R,list); for(const n of list)got.add(n); await warm(g.scene); sc.add(g.scene); cull(cam.position.x,-cam.position.z,cam.position.y-1.6); fresh(['park','tunnel'])}
// the light of the day and the light of the night are two sets of pictures, and at noon nobody needs the second one. got holds what is here. a phone gives a set back 20 seconds after nobody needs it, because both together fill a lot of memory
const got=new Set(), due=n=>n.startsWith('night:')?sky.needsNight():!n.startsWith('light:')||sky.needsDay();
async function evening(b){const n=new DataView(b.buffer,b.byteOffset).getUint32(0,true), list=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))); await Promise.all(Object.entries(list).map(([k,[at,size]])=>got.has(k)||files.standIn(k,b.subarray(4+n+at,4+n+at+size))))}
let head_=null, turning=false, idle=0; async function lights(){if(!head_||turning||card.lost)return; const old=card.lean?[...got].filter(n=>/^(light|night):/.test(n)&&!due(n)):[]; idle=old.length?idle+1:0; if(idle>10){idle=0; for(const n of old)got.delete(n); await files.giveBack(old)} const list=Object.keys(head_.light).flatMap(k=>['light:'+k,'night:'+k]).filter(n=>dorm.wants(n)&&due(n)&&!got.has(n)); if(!list.length)return; turning=true; try{if(list.some(n=>n[0]==='n'))await evening(await files.get('dusk')); await files.stream(R,list); for(const n of list)got.add(n); jobs.push(()=>{map.again(); relight()})}finally{turning=false}}
setInterval(()=>lights().catch(watchError),2000);
view.init($('#view'),async()=>{while(!head_||turning)await new Promise(r=>setTimeout(r,100)); try{await lights()}catch(e){watchError(e)} stale=true; for(const ms of [1200,3000])setTimeout(()=>stale=true,ms)});   // the buttons for the night and the disco of one visitor
async function boot(){
  if(window.FILES&&location.protocol==='file:')return LOAD.fail('This page needs a server. Run npx wrangler dev and open the address it prints.');
  const dusk=sky.needsNight()&&files.get('dusk').then(evening).catch(watchError), pack=await files.get('core',x=>LOAD.set(.6*x,'Bringing in the campus')); await stage(.62,'Opening the model'); const bin=await files.unzip(pack), size=new DataView(bin.buffer).getUint32(0,true), head=JSON.parse(new TextDecoder().decode(bin.subarray(4,4+size))), piece=([at,n])=>bin.subarray(4+size+at,4+size+at+n), data=head.data; files.more(head.files);
  await stage(.69,'Reading the walls and rooms'); const [g]=await Promise.all([model(piece(head.shell)),...Object.entries(head.small).map(([n,q])=>files.standIn(n,piece(q))),dusk]); await stage(.79,'Raising the building');
  const by={}; for(const o of g.scene.children)by[o.name]=o; dress(g.scene);
  const col=by.COLLIDER; col.removeFromParent(); const cg=new THREE.Group(); cg.add(col); tree.fromGraphNode(cg); await stage(.84,sky.now.sun?'Letting the daylight in':'Switching on the lamps');
  for(const n in by){const o=by[n]; if(n==='COLLIDER')continue;
    if(n.startsWith('T|')){o.removeFromParent();continue}
    raise(n,o,head.light)}
  for(const d of data.dyn){const o=by[d.n]; if(!o)continue; const e={...d,o,t:0}; parts(o,m=>{m.castShadow=false});
    if(d.k==='cab')cabParts.push(o); else if(d.k==='cabpanel'){cabParts.push(o);press.push({o,k:'panel'})} else if(d.k==='mirror'){o.visible=false; const m=new Reflector(new THREE.PlaneGeometry(2.2,1.22),{textureWidth:1024,textureHeight:568,clipBias:0,color:0xe9eeee}); {const q=m.getReflectionCamera(cam).layers; q.enable(LAYER); q.enable(SELF)} {const show=m.onBeforeRender; m.onBeforeRender=(...a)=>{const on=U.on.value; U.on.value=0; show.call(m,...a); U.on.value=on}} m.position.set(CX,1.61,GLASS); const g=new THREE.Group(); g.add(m); sc.add(g); mirror=m; cabParts.push(g)} else if(d.k==='cabind'||d.k==='ind'){if(d.k==='cabind')cabParts.push(o); parts(o,m=>{m.material=new THREE.MeshBasicMaterial({map:itx,side:THREE.DoubleSide,toneMapped:false}); const u=m.geometry.attributes.uv; for(let i=0;i<u.count;i++)u.setY(i,1-u.getY(i))})}
    else if(d.k==='cabdoor')cabDoors.push(e); else if(d.k==='call')press.push({o,k:'call',fl:d.fl}); else if(d.g)liftDoors[+d.g.slice(4)].push(e); else {dyn.push(e); if(d.man)press.push({o,k:'door',d:e})}}
  // leaves catch light like one round crown, and the inside of the crown is darker
  for(const [n,z,R0] of [['tree',2.3,1.35],['palm',6.3,1.7],['o_tree',4.4,2.9],['o_weep',4.2,2.8],['o_orch',1.8,1.3],['o_shrub',.1,.75],['o_hedge',.3,.9],['o_bush',.2,.85],['o_bushf',.2,.8],['o_bushg',.5,1.05],['o_thuja',.4,.5]].flatMap(a=>[a,[a[0]+'~lo',a[1],a[2]]]).filter(a=>by['T|'+a[0]]))parts(by['T|'+n],m=>{if(!/^img:(o_|fan)/.test(m.material.name))return; const g=m.geometry,p=g.attributes.position,N=new Float32Array(p.count*3),C=new Float32Array(p.count*3),v=new THREE.Vector3(); for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.y-=z; const r=v.length(); v.normalize(); if(n.startsWith('palm'))v.set(v.x*.6,Math.max(v.y,0)+.5,v.z*.6).normalize(); if(!n.startsWith('palm')){const gn=g.attributes.normal,k=gn.getX(i)*v.x+gn.getY(i)*v.y+gn.getZ(i)*v.z<0?-.55:.55; v.set(v.x+gn.getX(i)*k,v.y+gn.getY(i)*k+.3,v.z+gn.getZ(i)*k).normalize()} N.set([v.x,v.y,v.z],i*3); const c=n.startsWith('palm')?.45+.55*Math.min(1,r/1.7):(.42+.58*Math.min(1,Math.max(0,(r/R0-.35)/.6)))*(.8+.2*v.y); C.set([c,c,c],i*3)} g.setAttribute('normal',new THREE.BufferAttribute(N,3)); g.setAttribute('color',new THREE.BufferAttribute(C,3)); m.material.vertexColors=true});
  for(const n of nature.plants)for(const k of [n,n+'~lo'])parts(by['T|'+k]??new THREE.Group(),m=>nature.windy(m,k));
  await stage(.89,'Planting the trees'); sc.add(plant(by,data.inst));
  sound.setup(data,dyn,$('#snd')); glass.setup({sc,inst:data.inst,tree}); wallet.show($('#wallet')); reward.init({can:()=>begun&&!seat.busy()&&!boxed()&&!menu.peek()&&!menu.side()&&!closet.on()&&!rich.on(),note:vend.say}); rich.init(crowd.net.send); vend.setup({sc,cam,touch,inst:data.inst,hooks:bagHooks}); booth.setup({cam,touch,pos:()=>[X(),Y(),foot()],live:crowd.live,send:crowd.net.send,...bagHooks});
  {const body=new Capsule(new THREE.Vector3(),new THREE.Vector3(),.24), down=new THREE.Ray(new THREE.Vector3(),new THREE.Vector3(0,-1,0)), a=new THREE.Vector3(), b=new THREE.Vector3(); const floor=(x,y,z)=>{down.origin.set(x,z+.5,-y); const T=[]; tree.getCapsuleTriangles({start:down.origin,end:b.set(x,z-.3,-y),radius:0},T); let m=null; for(const t of T)if(down.intersectTriangle(t.a,t.b,t.c,false,a)&&a.y>z-.3)m=Math.max(m??-1e9,a.y); return m}; signs.setup({sc,cam,touch,aniso,solid:tree,floor:(x,y)=>floor(x,y,0)??0,can:goal=>goal!=='dorms'||!!window.T.furnished,ready:()=>!paused()&&!chair.on()&&!seat.busy()&&!drive?.busy()&&!greet.busy()&&!stroke.busy()&&!inCab(),go:travel,say:vend.say,told:to=>watch('sign_used',{to})}); newyear.setup({sc,cam,disco,aniso,lean:card.lean,lods,floor:(x,y)=>floor(x,y,0)??0,net:crowd.net,live:crowd.live,sound:sound.S,say:vend.say,out:()=>!zone||zone==='out'||zone==='roof',under:()=>/^(park|tunnel|cab)$/.test(zone),busy:()=>seat.busy()||ps.shown()||closet.on(),changed:()=>{R.shadowMap.needsUpdate=true; stale=true}}); const hooks={sc,cam,warm,stalls:dyn.filter(d=>d.man).map(d=>d.b),floor,blocked:(x,y,z,X,Y,Z)=>tree.blocked(a.set(x,z,-y),b.set(X,Z,-Y)),free:(x,y,z)=>{body.start.set(x,z+.34,-y); body.end.set(x,z+1.26,-y); const h=tree.capsuleIntersect(body); return !h||h.depth<.02||h.normal.y>.7}}; npc.setup(hooks); staff.setup(hooks)}
  for(let k=0;k<5;k++){const r=new THREE.Mesh(new THREE.RingGeometry(.073,.084,40),new THREE.MeshBasicMaterial({color:'#ffb020',side:THREE.DoubleSide,toneMapped:false})); r.position.set(CX+.86,0,-14.822); r.rotation.y=Math.PI; r.visible=false; sc.add(r); rings.push(r)}
  dorm.setup({sc,cam,tree,data:data.dorm,files,model,dress,crowd,warm,warmGround:list=>{const g=new THREE.Group(); sc.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&list.includes(o.material)){const m=new THREE.Mesh(o.geometry,o.material); m.receiveShadow=o.receiveShadow; m.castShadow=o.castShadow; g.add(m)}}); return warm(g)},raise:o=>raise(o.name,o,head.light),stream:async()=>{const list=head.dorm.filter(n=>due(n)&&!got.has(n)); if(!list.length)return; await files.stream(R,list); for(const n of list)got.add(n)},seats:chair.extra,sound:sound.swung,go:()=>!!window.T.furnished&&!simple&&!card.lost,mirrors:!card.lean,refl:()=>Q.refl&&!simple,calmly:f=>{const on=U.on.value, sv_=nature.setSpray(false); U.on.value=0; for(const g of lods)for(const T of g.tier)if(T)for(const o of T){o.userData.was=o.visible; o.visible=false} try{f()}finally{for(const g of lods)for(const T of g.tier)if(T)for(const o of T)o.visible=o.userData.was; nature.setSpray(sv_); U.on.value=on}},fail:e=>{watchError(e); console.error(e)},done:()=>{fresh(['out']); stale=true}});
  sky.lamps(data.lamps,sc); await stage(.93,'Filling the pools'); sc.add(g.scene); sc.updateMatrixWorld(true); still(g.scene); weather.init({scene:sc,camera:cam,renderer:R,sunElevation:()=>sky.now.e,lean:card.lean,send:o=>crowd.net.send(o),live:()=>crowd.live(),meId:()=>crowd.net.id(),netTime:()=>crowd.net.time(),onChange:()=>view.sync?.(),onWeatherSettled:k=>{if(k==='clear'&&weather.state.wet<=.02)fresh()},onDry:()=>fresh()}); try{nature.start(AWAY)}catch(e){if(!card.gone(R))throw e; R.autoClear=true; R.setRenderTarget(null)} await stage(.95,'Drawing the first picture');
  if(AWAY)try{await arrive(data,head,x=>LOAD.set(.95+.03*x,'Walking over to the student residence'))}catch(e){watchError(e); console.error(e)}   // here you start in front of it, so it has to stand first
  nature.dance(disco); disco.init({sc,cam,R,net:crowd.net,sound:sound.S}); jukebox.init({sc,cam,R,net:crowd.net,sound:sound.S}); await warm(sc); lod('all'); R.shadowMap.needsUpdate=true; put(START); if(SPOT){put(SPOT); if(!fits(X(),Y(),foot()))put(START)} cull(0,-30,0); crowd.init({sc,cam,L,dyn,warm,up:()=>{if(ps.shown())return; seat.stand(); chair.stand()}, me:()=>{const s=seat.body()??chair.body(yaw,pitch), open=zone==='out'||zone==='roof'; return s?{...s,ground:true,wet:false,cab:false,open}:{x:X(),y:Y(),z:foot(),yaw:stroke.facing()??yaw,pitch:stroke.busy()?-.3:pitch,ground,wet:WET!==null,cab:inCab(),mirror:(seesMirror()||glass.on()||dorm.mirror())&&!drive?.busy(),glass:glass.on()||dorm.mirror(),open}},place,ride:()=>drive?.seat()??null,go:visit,last:()=>clk.t,change:()=>{if(paused())sound.rest(!crowd.live())},stop,device:()=>[gpu(),...[screen.width,screen.height].sort((a,b)=>a-b),screen.colorDepth,navigator.platform,navigator.hardwareConcurrency,navigator.maxTouchPoints].join('|'),back:at=>{if(drive?.busy()||seat.busy()||ps.shown())return; chair.stand(); guide.stop(); put([at[0],at[1],at[5]&4?L.z+at[2]:at[2],yaw/D2R,pitch/D2R]); eye=null},chat:chat.push,disco:(s,fresh)=>{disco.news(s); booth.show(s,fresh)},dj:booth.news,weather:(s,host)=>{if(s)weather.news(host!==undefined?{...s,host}:s)},mac:seat.heard,rich:rich.news,say:vend.say,touch,wall:(a,b)=>tree.blocked(a,b),pet:{cats:()=>cats,dance:()=>groove.for!==null||groove.on>.05,fits,blocked:(a,b)=>tree.blocked(a,b),purr:sound.purr,still:matchMedia('(prefers-reduced-motion: reduce)').matches},fight:{still:matchMedia('(prefers-reduced-motion: reduce)').matches}}); map.init({R,sc,dots:crowd.dots,lod,U,level:z=>dorm.name(X(),Y(),z)??level(z),home:()=>zone.startsWith('dorm'),day:f=>sky.noon(()=>{const i=sun.intensity, c=sun.color.clone(); sky.shine(sun,zone==='out'||zone==='roof'?8:5.5); try{f()}finally{sun.intensity=i; sun.color.copy(c)}}),sky:sc.userData.sky,canvas:$('#map'),outside:()=>zone==='out'||zone==='roof'||!zone||zone.startsWith('dorm')}); way.init($('#way'),{people:()=>crowd.live()?[...crowd.people()].filter(p=>p.now):[],reach:map.reach}); guide.init({solid:tree,dyn,water:nature.waterAt,block:(...a)=>drive?.block(...a)||signs.block(...a)||newyear.block(...a)||dorm.block(...a,true),indoors:dorm.inside,stairs:dorm.stairs,me:()=>[X(),Y(),foot()],yaw:()=>yaw,pitch:()=>pitch,turn:(a,b)=>{yaw+=a; pitch+=b},who:crowd.whereIs,open:handle,say:crowd.tell,touch}); ready=true; while(!drawn){await back(); try{draw()}catch(e){if(!card.gone(R))throw e} await breathe()} LOAD.done(); $('#go').disabled=false; window.T.ready=true; closet.prime(); watch('campus_loaded',{seconds:Math.round(performance.now()/100)/10,...LOAD.times(),touch,gpu:gpu()});
  rest(data,head).catch(e=>{watchError(e); console.error(e)})}
// the button Go in the list of people. at the wheel you get out first, and a car that still rolls says so itself. a game of chess goes on, everything else you do ends
function visit(id,name){vend.close(); booth.close(); if(!menu.done())start(); if(board.holds())return crowd.tell('Finish your game of chess first'); if(greet.busy())return crowd.tell('Finish the handshake first'); if(drive?.busy()&&!drive.leave())return; board.hide(); staff.end(); if(stroke.busy())stroke.end(); chair.stand(); guide.go(id,name)}
// everybody starts at the same spot. if somebody stands there, step aside
function place(taken){const x=X(), y=Y(); if(Math.hypot(x-START[0],y-START[1])>1)return; for(let k=0;k<33;k++){const i=k%11, w=(i+1>>1)*(i%2?1:-1)*1.2, b=Math.floor(k/11)*1.2; if(taken(START[0]+w,START[1]-b))continue; if(k){me.start.x+=START[0]+w-x; me.end.x=me.start.x; me.start.z=me.end.z=b-START[1]} return}}
// things that never move do not need a new position in every frame
const still=root=>{const go=new Set([...dyn,...cabDoors,...liftDoors.flat()].map(d=>d.o).concat(cabParts)); root.traverse(o=>{if(!go.has(o)&&o!==root)o.matrixAutoUpdate=false})};
// the graphics card prepares all shaders at the same time, before anything needs them: for the surroundings, the screen and the mirror in the floor
// the first picture only needs the shaders for the screen. while simple is true, shiny things mirror a plain sky and ground, and the floors, the pools and the map wait. that is a third of the work before you can walk
let simple=true, few=true, busy=0, dark=false, drawn=false, plainEnv; function plain(){plainEnv?.dispose(); const s=new THREE.Scene(), k=sc.userData.sky.clone(), g=new THREE.Mesh(new THREE.CircleGeometry(600,24),new THREE.MeshBasicMaterial({color:'#8d8474'})); k.material=k.material.clone(); const d=sky.now.sun; k.material.uniforms.uTint.value.setRGB(1,1-.18*d,1-.37*d); k.material.uniforms.uPlain.value=1; g.material.color.multiplyScalar(.04+.96*d); k.position.set(0,0,0); g.rotation.x=-Math.PI/2; g.position.y=-3; s.add(k,g); plainEnv=PM.fromScene(s,0,.1,800,{size:256}); k.material.dispose(); g.material.dispose(); g.geometry.dispose()} try{plain()}catch(e){if(!card.gone(R))throw e}
// it comes after the furniture, because the surroundings would have to be drawn again then
async function finish(){await warm(sc); jobs.push(()=>{simple=false; zone=''; busy++; setTimeout(()=>files.drained(R).then(()=>busy--),200)})}   // few: warm prepares only the shaders for the screen. busy: the map waits, because it copies its picture from the card
// one after the other, with a moment for the card in between. all at once would stop the page for seconds
let turn=Promise.resolve(); function warm(o){busy++; const mine=turn.then(()=>heat(o)); turn=mine.catch(()=>{}).then(()=>files.drained(R,3000)).finally(()=>busy--); return mine}
async function heat(o){await back(); const e=sc.environment, tone=R.toneMapping; let done; try{if(!few){sc.environment=null; fill.visible=true; R.toneMapping=THREE.NoToneMapping; R.setRenderTarget(rt); R.compile(o,cam,sc)} sc.environment=e??plainEnv.texture; fill.visible=false; if(!few){R.toneMapping=tone; R.compile(o,cam,sc); R.setRenderTarget(null)} done=R.compileAsync(o,cam,sc)}catch(x){if(!card.gone(R))throw x}finally{sc.environment=e; fill.visible=false; R.toneMapping=tone; R.setRenderTarget(null)}
  if(done)await Promise.race([done,new Promise(ok=>setTimeout(ok,8000))]); if(card.gone(R))return heat(o)}   // the browser took the graphics card away meanwhile, so do it again
// ---------------------------------------------------------------- when the browser throws the 3D picture away
// phones do that when the memory is full, or while you look at another app. mostly they give the graphics card back a moment later, but empty. three.js brings the shapes back. the pictures and everything we drew ourselves come back here
let losses=0, waiting=[]; const back=async()=>{while(card.gone(R))await new Promise(ok=>{waiting.push(ok); setTimeout(ok,500)})}, lostNote=$('#lost');
R.domElement.addEventListener('webglcontextlost',()=>{card.lost=dark=true; losses++; const n=losses, t=performance.now(); watch('graphics_lost',{seconds:Math.round(t/1000),step:ready?window.T.full?'walking':'pictures':LOAD.step,hidden:document.hidden,times:n}); if(!ready)return; stopMove(); lostNote.hidden=false; lostNote.classList.remove('late'); setTimeout(()=>{if(card.lost&&losses===n)lostNote.classList.add('late')},6000)});
$('#lost button').onclick=()=>location.reload();
// each time a bit less goes back on the card: first no mirrors and a softer picture, then only the tiny pictures
R.domElement.addEventListener('webglcontextrestored',async()=>{const n=losses, t=performance.now(), same=()=>n===losses; try{
  if(touch||n>1){card.lean=true; document.body.classList.add('plain'); Q.refl=false; ratio=Math.min(ratio,1.5); sun.shadow.mapSize.setScalar(2048); fit()} card.spare=n>(touch?1:2);
  sun.shadow.map?.dispose(); sun.shadow.map=null; const names=await files.forget(); if(!same())return; plain(); fresh(); nature.debug.centre.set(1e4,1e4);
  card.lost=false; for(const ok of waiting.splice(0))ok(); if(!ready){dark=false; return}
  await warm(sc); if(!same())return; dark=false; lostNote.hidden=true; stale=true; watch('graphics_back',{seconds:Math.round((performance.now()-t)/100)/10,times:n});
  await files.stream(R,names); if(same())jobs.push(()=>fresh())}catch(e){if(same()&&!card.gone(R)){card.lost=dark=false; lostNote.classList.add('late'); watchError(e)} console.error(e)}});

// one group for every kind of furniture or plant. by holds the models. floors says which floors are shown, piece by piece
const floors=[0,1,2,3].map(k=>{const f={visible:true}; furn[k].push(f); return f}), always={visible:true};
function plant(by,inst){const all=new THREE.Group(), gr={}; for(const i of inst)if(by['T|'+i[0]])(gr[i[0]]??=[]).push(i); const q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),one=new THREE.Vector3(1,1,1),box=new THREE.Box3(),ball=new THREE.Sphere();
  for(const n in gr){const A=gr[n], tr=TREES[n], ms=A.map(a=>new THREE.Matrix4().compose(new THREE.Vector3(a[2],a[4],-a[3]),q.setFromAxisAngle(up,a[5]*D2R),one.setScalar(a[6]??1)));
    const make=(src,cap,shade)=>{if(!src)return null; const made=[]; parts(src,m=>{if(/^o?_?jet$/.test(n)&&/spray/.test(m.material.name))return; const im=new THREE.InstancedMesh(m.geometry,m.material,cap), t=m.material.transparent; im.castShadow=shade&&!t&&!/^(o_house|tube|disc|ring|sqlamp|spot|boxbaf|baf|star|framelamp)/.test(n); im.receiveShadow=!t; im.frustumCulled=im.matrixAutoUpdate=false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if(tr)im.setColorAt(0,one); all.add(im); made.push(im)}); return made};
    const lo=by['T|'+n+'~lo'], cap=lo?Math.min(A.length,tr?tr[2]:70):A.length, tier=[make(by['T|'+n],lo?cap:A.length,!lo),make(lo,A.length,true),make(by['T|'+n+'~far'],A.length,false)]; box.makeEmpty(); parts(by['T|'+n],m=>{m.geometry.computeBoundingBox(); box.union(m.geometry.boundingBox)}); box.getBoundingSphere(ball);
    const sway=/^(o_|tree|palm)/.test(n)?1.25:1, big=/^(o_|tree|palm|jet)/.test(n), g={name:n,tier,on:A.map(a=>floors[a[1]]??always),cap,m:ms,d:tr?tr[1]:n==='imac'?4.2:5,now:[0,0,0],dirty:[1e9,1e9,1e9],want:[0,1,2].map(()=>new Int32Array(A.length).fill(-1)),
      p:ms.map((m,i)=>{const s=A[i][6]??1; if(tr)return [A[i][2],A[i][4]+tr[0]*s+.5,-A[i][3],tr[3]]; const c=ball.center.clone().applyMatrix4(m); return [c.x,c.y,c.z,ball.radius*s*sway,!big&&A[i][1]<5]}),
      c:tr&&A.map((a,i)=>{const u=(i*.618)%1,w=(i*.755)%1;return new THREE.Color(.84+.3*u,.9+.2*w,.82+.25*u*w)})}; lods.push(g);
    if(n==='jet'||n==='o_jet')n==='jet'?nature.fountains(A,'pool',.95,1.9,nature.DROPS,.1):nature.fountains(A,'rill',.35,.25,Math.round(nature.DROPS*.22),.05)}
  return all}
// what arrives while you already walk: the furniture, then the full pictures. after that the shadows, the surroundings and the map are drawn once more
async function arrive(data,head,tell){
  const g=await model(await files.unzip(await files.get('furn',tell))), by={}; dress(g.scene); for(const o of g.scene.children)by[o.name]=o;
  // the lamps in the machine light the products. what you hold in your hand keeps the plain material
  for(const n of ['T|snack','T|snackc'])parts(by[n],m=>{if(!/^img:items/.test(m.material.name))return; m.material=m.material.clone(); m.material.emissive.set('#fff'); m.material.emissiveMap=m.material.map; m.material.emissiveIntensity=.85});
  // the student residence, 200 m behind the start
  const home=new THREE.Group(); for(const n in by)if(!n.startsWith('T|')){const o=by[n]; parts(o,m=>{m.castShadow=false; m.receiveShadow=!m.material.transparent}); lit(o,head.light); if(o.userData.atlas==='yard')parts(o,m=>Object.assign(m.material,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-8})); home.add(o)}   // the yard lies on the edge of the school ground
  home.updateMatrixWorld(true); still(home); await warm(home); sc.add(home);
  const all=plant(by,data.inst); for(const g of lods)for(const T of g.tier)if(T)for(const o of T)o.visible=false; all.add(pieces.setup({cam,lod:lods.find(g=>g.name==='chess'),model:by['T|chess'],still:matchMedia('(prefers-reduced-motion: reduce)').matches})); all.add(felt.setup({cam,lods,lean:card.lean||touch})); await warm(all); sc.add(all); vend.models(by); shown='x'; fresh();
  const motion=matchMedia('(prefers-reduced-motion: reduce)').matches; chair.setup({cam,lods,inst:data.inst,solid:tree,popup:$('#perch'),touch,still:motion,taken:s=>crowd.sits(s)||board.taken(s),sound:sound.sit,calm:()=>{want=0; v.set(0,0,0)},turn:(y,p)=>{yaw=y;pitch=p},free:()=>{want=0; v.set(0,0,0); eye=null}}); board.setup({cam,inst:data.inst,solid:tree,popup:$('#match'),touch,taken:crowd.sits,say:vend.say,tone:sound.chess,...chessHooks}); play.setup({cam,solid:tree,popup:$('#cue'),touch,still:motion,say:vend.say,sound:sound.table,...chessHooks}); ps.setup({cam,sc,inst:data.inst,solid:tree,popup:$('#duo'),touch,still:motion,say:vend.say,sound:sound.game,...chessHooks});
  pong.setup({sc,cam,lod:lods.find(g=>g.name==='pingpong'),solid:tree,hit:sound.pong,
    can:()=>roams()&&ground&&!drive?.busy()&&!vend.active()&&!chair.on()&&!staff.on()&&!greet.busy()&&!stroke.busy()&&!fists.down(),
    open(){
      calm(); want=0; fists.look(false); sound.loadPong();
      atTable={x:X(),y:Y(),z:foot(),f:0,cam,L,zone,pos:window.T.pos(),ground,cab:false,wet:false,gust:0};
      return free();
    },
    close(lock){atTable=null; stopMove(); fit(); draw(); if(lock)grab()}});
  seat.setup({cam,lods,inst:data.inst,model:by['T|imac'],solid:tree,popup:$('#sit'),send:crowd.net.send,touch,calm,still:motion,seated:(x,y,z)=>chair.still()&&chair.current()===chair.at(x,y,z)?chair.body(yaw,pitch):null,taken:(x,y,z)=>{const s=chair.at(x,y,z); return !!s&&crowd.sits(s)},lock:()=>{if(relock)grab()}}); window.T.furnished=true}
async function rest(data,head){ few=false;
  const deep=basement(head).catch(e=>{watchError(e); console.error(e)});
  if(!window.T.furnished)await arrive(data,head); await finish();
  deep.then(vehicles).catch(e=>{watchError(e); console.error(e)}).finally(()=>window.T.garage=true).then(pets).catch(e=>{watchError(e); console.error(e)});
  const near=['light:yard','light:home'], list=(AWAY?[...near,...head.order.filter(n=>!near.includes(n))]:head.order).flatMap(n=>n.startsWith('light:')?[n,n.replace('light','night')]:[n]).filter(due); await files.stream(R,list); for(const n of list)got.add(n); deep.then(()=>head_=head); jobs.push(()=>{map.again(); fresh()},()=>{window.T.full=true})}
// the sun moved on, so the surroundings look different. they are taken again when you come near, and the ones you see now at once
function relight(){for(const k in envs)if(k!==zone)drop(k); jobs.push(()=>{drop(zone); zone=''})}

function fresh(only){for(const k in envs)if(!only||only.includes(k)){drop(k)} if(!only||only.includes(zone))zone=''; if(!only)R.shadowMap.needsUpdate=true}   // only: names of the areas that changed
// work that would make a frame late waits until you stand still or look at the menu, but never longer than some seconds
const jobs=[]; let since=0, last=[0,0,0,0]; function chores(dt){const at=[X(),Y(),yaw,pitch], moved=!paused()&&at.some((a,i)=>Math.abs(a-last[i])>.002); last=at; since=moved?Math.min(since,0)-dt:Math.max(since,0)+dt; if(jobs.length){if(since>.4||since<-6){since=0; jobs.shift()()} return}
  // the rooms next to you get their surroundings now, so walking in does not stutter
  if(since<.6||!window.T.full||window.T.pause)return; const c=cam.position, q=ZONES.filter(z=>z[0]!=='cab').map(z=>[Math.hypot(z[1]-c.x,(z[3]-c.y)*2,z[2]+c.z),z]).sort((a,b)=>a[0]-b[0]).slice(0,4).find(([d,z])=>d<30&&!envs[z[0]]); if(q){since=0; capture(q[1])}}
const wait=()=>document.readyState==='loading'?new Promise(ok=>addEventListener('DOMContentLoaded',ok,{once:true})):Promise.resolve();
wait().then(boot).catch(oops);
window.T={jukebox,dorm,newyear,signs,booth,board,play,ps,pieces,pong,pic:files.pic,clock:h=>{sky.go(h); return lights()},sky,weather,get turning(){return turning},get drive(){return drive},get cats(){return cats},greet,stroke,fists,wallAt:(a,b)=>tree.blocked(a,b),getIn,follow,render,seat,chair,sound:sound.S,lookAt:(x,y,z)=>{const c=cam.position; yaw=Math.atan2(-(x-c.x),-(z-c.z)); pitch=Math.atan2(y-c.y,Math.hypot(x-c.x,z-c.z))},sc,cam,press,Q,U,ZONES,envs,pick,click,act,put,step,draw,jump,ev,nature,map,way,guide,crowd,chat,closet,glass,menu,vend,wallet,reward,rich,disco,view,mix,npc,staff,wet:()=>WET,level:()=>dorm.name(X(),Y(),foot())??level(foot()),START,L,call,dyn,R,pause:false,go,stop,paused,aim:(x,y)=>{yaw=Math.atan2(-(x-me.start.x),(y+me.start.z))},pos:()=>[me.start.x,-me.start.z,me.start.y-r],view:(x,y,z,h,p)=>{cam.position.set(x,z,-y);cam.rotation.set(p*D2R,h*D2R,0);render()}};
loop();
