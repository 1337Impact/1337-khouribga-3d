import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {Octree} from 'three/examples/jsm/math/Octree.js';
import {Capsule} from 'three/examples/jsm/math/Capsule.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const $=s=>document.querySelector(s), R=new THREE.WebGLRenderer({antialias:true,canvas:$('#c'),powerPreference:'high-performance'});
const D2R=Math.PI/180, sc=new THREE.Scene(); sc.fog=new THREE.Fog('#c4dcee',80,230);
const cam=new THREE.PerspectiveCamera(72,1,.05,400); cam.rotation.order='YXZ';
R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=1.02; R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFShadowMap; R.shadowMap.autoUpdate=false;
{const pm=new THREE.PMREMGenerator(R); sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture; sc.environmentIntensity=.07;
 const g=new THREE.SphereGeometry(320,24,16), c=[], a=new THREE.Color('#5b9bd8'), b=new THREE.Color('#cfe3f1'), p=g.attributes.position; for(let i=0;i<p.count;i++){const k=b.clone().lerp(a,Math.pow(Math.max(0,p.getY(i)/320),.6)); c.push(k.r,k.g,k.b)} g.setAttribute('color',new THREE.Float32BufferAttribute(c,3)); const sky=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false,toneMapped:false})); sky.renderOrder=-1; sky.frustumCulled=false; sc.add(sky); sc.userData.sky=sky}
sc.add(new THREE.HemisphereLight('#ffffff','#cfc9bf',1.7)); const sun=new THREE.DirectionalLight('#fff0d8',2.3); sun.position.set(-18,48,52); sun.target.position.set(20,4,-6); sc.add(sun,sun.target);
for(const [x,z,i] of [[60,-25,.5],[-50,-40,.22]]){const d=new THREE.DirectionalLight('#fff',i);d.position.set(x,18,z);sc.add(d)}
sun.castShadow=true; sun.shadow.mapSize.set(4096,4096); Object.assign(sun.shadow.camera,{left:-46,right:46,top:44,bottom:-44,near:5,far:130}); sun.shadow.bias=-.0006; sun.shadow.normalBias=.04;
window.createImageBitmap=undefined; // load pictures as <img>, some hosts block fetch on blobs
let ratio=Math.min(devicePixelRatio,2); const fit=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(ratio);R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?84:72;cam.updateProjectionMatrix()}; addEventListener('resize',fit); fit();
const tree=new Octree(), H=1.7, r=.28, me=new Capsule(new THREE.Vector3(),new THREE.Vector3(),r), v=new THREE.Vector3(); let yaw=0,pitch=0,ground=false,ready=false;
// plan metres: x to the right, y to the back, z up, heading 0 looks to the back of the building
const PL={'Outside':[13,-13.2,0,-14,8],'Entrance hall':[22.3,5.6,0,0],'Lounge with the number wall':[19.2,6.2,0,62],'Cantine':[13.6,6.5,0,66],'Cantine deck':[3.2,14.2,2.75,75],'Under the deck':[3.6,13.2,0,25],'Nurse room':[37.4,6.2,0,-30],'Prayer room':[39,13.6,2.75,-20],'Elevator, ground floor':[22.35,12.2,0,0],'Floor 1, landing':[22.35,10.6,5.3,180],'Floor 1, cluster':[18.6,10.9,5.3,108],'Floor 1, playground':[31.4,8.2,5.3,-90],'Floor 2, landing':[22.35,10.6,8.55,180],'Floor 2, cluster':[18.6,10.9,8.55,108],'Floor 2, playground':[31.4,8.2,8.55,-90],'Floor 3, landing':[22.35,10.6,11.8,180],'Floor 3, bocal':[18.6,14.0,11.8,75],'Floor 3, lounge room':[11.9,8.2,11.8,90],'Floor 3, events area':[31,12.2,11.8,-118]};
function put([x,y,z,h,p=0]){me.start.set(x,z+r+.02,-y);me.end.set(x,z+H-r+.02,-y);v.set(0,0,0);yaw=h*D2R;pitch=p*D2R}
const keys={}, mv={x:0,y:0}, X=()=>me.start.x, Y=()=>-me.start.z, foot=()=>me.start.y-r, lift_=dz=>{me.start.y+=dz;me.end.y+=dz};
// doors
const dyn=[]; let jets=null; const ease=t=>t*t*(3-2*t);
// elevator
const HZ=[0,5.3,8.55,11.8], CX=22.35, L={z:0,at:0,v:0,door:0,hold:0,go:null,q:[]}, cabParts=[], liftDoors=[[],[],[],[]], cabDoors=[];
const inCab=()=>Math.abs(X()-CX)<1.25&&Y()>14.62&&Y()<17.2&&Math.abs(foot()-L.z)<.6;
const inDoorway=()=>Math.abs(X()-CX)<.95&&Y()>14.15&&Y()<15.12&&Math.abs(foot()-L.z)<.6;
const nearLift=()=>{if(inCab())return -1; if(Math.abs(X()-CX)>1.9||Y()<11.7||Y()>14.7)return -1; return HZ.findIndex(h=>Math.abs(h-foot())<.5)};
function call(k){if(L.go===null&&L.at===k){L.hold=3.2;return} if(!L.q.includes(k)&&L.go!==k)L.q.push(k)}
function liftStep(dt){
  if(L.go!==null){const d=HZ[L.go]-L.z, s=Math.sign(d), a=Math.abs(d); L.v=Math.min(1.7,L.v+1.1*dt,Math.sqrt(2*1.0*a)+.04); let m=Math.min(a,L.v*dt)*s; const ride=inCab(); L.z+=m; if(ride)lift_(m); if(a-Math.abs(m)<1e-4){L.z=HZ[L.go];L.at=L.go;L.go=null;L.v=0;L.hold=3.2}}
  else{L.hold=Math.max(0,L.hold-dt); const open=L.hold>0||(L.door>0&&inDoorway()); L.door=Math.max(0,Math.min(1,L.door+(open?1:-1)*dt/.9)); if(!open&&L.door===0&&L.q.length){const n=L.q.shift(); if(n===L.at)L.hold=3.2; else L.go=n}}
  const e=ease(L.door); for(const o of cabParts)o.position.y=L.z; for(const c of cabDoors){c.o.position.set(c.d[0]*e,L.z,0);c.box=[c.b[0]+c.d[0]*e,c.b[1],L.z,c.b[3]+c.d[0]*e,c.b[4],L.z+2.1]}
  liftDoors.forEach((A,k)=>{const q=k===L.at&&L.go===null?e:0; for(const c of A){c.o.position.set(c.d[0]*q,0,-c.d[1]*q);c.box=[c.b[0]+c.d[0]*q,c.b[1],c.b[2],c.b[3]+c.d[0]*q,c.b[4],c.b[5]]}})}
function doorStep(dt){const x=X(),y=Y(),z=foot(); for(const d of dyn){const near=Math.hypot(x-d.c[0],y-d.c[1])<d.r+(d.t>0?.25:0)&&Math.abs(z-d.c[2])<1.4; const t=Math.max(0,Math.min(1,d.t+(near?1:-1)*dt/(d.k==='swing'?.55:.6))); if(t===d.t)continue; d.t=t; const e=ease(t); if(d.k==='swing')d.o.rotation.y=d.a*D2R*e; else d.o.position.set(d.d[0]*e,0,-d.d[1]*e)}}
function hit(b,step=.34){const f=foot(),x=X(),y=Y(); if(f>=b[5]-.001&&f>b[5]+.03||f+H<=b[2])return; const nx=Math.max(b[0],Math.min(x,b[3])),ny=Math.max(b[1],Math.min(y,b[4])); let dx=x-nx,dy=y-ny,d=Math.hypot(dx,dy); if(d>=r)return;
  if(f>=b[5]-step){if(d<r*.8&&v.y<=0){lift_(b[5]-f);ground=true} return}
  if(d>1e-5){const k=(r-d)/d;me.translate(new THREE.Vector3(dx*k,0,-dy*k))} else {const o=[[x-b[0],-1,0],[b[3]-x,1,0],[y-b[1],0,-1],[b[4]-y,0,1]].sort((p,q)=>p[0]-q[0])[0]; me.translate(new THREE.Vector3(o[1]*(o[0]+r),0,-o[2]*(o[0]+r)))}}
function cabBoxes(){const z=L.z,t=z+2.3; return [[CX-1.2,14.6,z-.4,CX+1.2,17.09,z+.012],[CX-1.25,14.7,z,CX-1.16,17.1,t],[CX+1.16,14.7,z,CX+1.25,17.1,t],[CX-1.2,17.04,z,CX+1.2,17.14,t],[CX-1.2,14.7,z,CX-.55,14.81,t],[CX+.55,14.7,z,CX+1.2,14.81,t]]}
function step(dt,fx,fy,run){
  liftStep(dt); doorStep(dt);
  const sp=(run?6.2:3.1), s=Math.sin(yaw), c=Math.cos(yaw), tx=(fx*c-fy*s)*sp, tz=(-fx*s-fy*c)*sp, k=1-Math.exp(-12*dt);
  v.x+=(tx-v.x)*k; v.z+=(tz-v.z)*k; v.y=ground?-1.5:v.y-14*dt;
  me.translate(new THREE.Vector3(v.x*dt,v.y*dt,v.z*dt)); ground=false;
  if(Math.abs(X()-CX)<2.2&&Y()>13.8&&Y()<17.6){for(const b of cabBoxes())hit(b); for(const c of cabDoors)hit(c.box,0); for(const A of liftDoors)for(const c of A)hit(c.box,0)}
  for(const d of dyn)if(d.t<.35&&Math.abs(d.c[0]-X())<2.5&&Math.abs(d.c[1]-Y())<2.5)hit(d.b,0);
  for(let i=0;i<3;i++){const h=tree.capsuleIntersect(me); if(!h||h.depth<1e-6)break; if(h.normal.y>.45){ground=true; me.translate(new THREE.Vector3(0,h.depth/h.normal.y,0))} else {me.translate(h.normal.clone().multiplyScalar(h.depth)); const d=v.dot(h.normal); if(d<0)v.addScaledVector(h.normal,-d)}}
  if(me.start.y<-20)put(PL.Outside);
}
// what to draw: furniture of the floor you are on, or all of it from outside and on the stairs
const furn=[[],[],[],[]]; let shown='';
function lev(z){return z<4.6?0:z<8.0?1:z<11.2?2:3}
function cull(x,y,z){const out=y<4.2&&z<4||x<-7||x>46||y>20.5||y<-3.5, core=x>19.3&&x<25.4&&y>11.4; const l=lev(z), s=out||core?'all':''+l; if(s===shown)return; shown=s; furn.forEach((A,k)=>{for(const o of A)o.visible=s==='all'||k===l})}
function level(z){return z<2?'Ground floor':z<4.6?'Upper deck level':z<8.3?'Floor 1':z<11.6?'Floor 2':z<15?'Floor 3':'Roof'}
const ic=document.createElement('canvas'); ic.width=128; ic.height=64; const ig=ic.getContext('2d'), itx=new THREE.CanvasTexture(ic); itx.colorSpace=THREE.SRGBColorSpace; let is='';
function sign(){let n=0,b=9; HZ.forEach((h,k)=>{const d=Math.abs(h-L.z);if(d<b){b=d;n=k}}); const s=(L.go===null?'':L.go>L.at||HZ[L.go]>L.z?'▲ ':'▼ ')+(n||'G'); if(s===is)return; is=s; ig.fillStyle='#0a0a0a';ig.fillRect(0,0,128,64);ig.fillStyle='#ff5a3c';ig.font='bold 46px sans-serif';ig.textAlign='center';ig.textBaseline='middle';ig.fillText(s,64,35);itx.needsUpdate=true}
let eye=null,slow=0,cnt=0,hintS=''; const clk={t:performance.now()};
function hint(){const c=inCab(), n=nearLift(), s=c?'cab':n>=0?'call'+(L.at===n&&L.go===null&&L.door>.5?'open':L.go===n||L.q.includes(n)?'wait':''):''; if(s===hintS)return; hintS=s; $('#cab').hidden=!c; const h=$('#hint'); h.hidden=!s||c; h.textContent=s==='callopen'?'The elevator is here. Walk in.':s==='callwait'?'The elevator is on its way':(touch?'Tap here to call the elevator':'Press E to call the elevator')}
function act(){const n=nearLift(); if(n>=0)call(n)}
function loop(){requestAnimationFrame(loop); const n=performance.now(); const raw=(n-clk.t)/1000, dt=Math.min(.1,raw); clk.t=n; if(!ready)return;
  if(!window.T.pause){let fx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+mv.x, fy=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)+mv.y; const m=Math.hypot(fx,fy); if(m>1){fx/=m;fy/=m}
    const k=Math.max(1,Math.ceil(dt/.012)); for(let i=0;i<k;i++)step(dt/k,fx,fy,keys.ShiftLeft||keys.ShiftRight); hint();
    if(raw<.5){slow+=raw;if(++cnt===50){if(slow/50>.036&&ratio>.7){ratio=Math.max(.65,ratio*.82);fit()} slow=0;cnt=0}}}
  if(jets){jets.forEach((j,i)=>{const s=1+.16*Math.sin(n*.004+i*1.7)+.08*Math.sin(n*.011+i); j.m.compose(j.p,j.q,new THREE.Vector3(1,s,1)); j.o.forEach(o=>{o.setMatrixAt(j.i,j.m);o.instanceMatrix.needsUpdate=true})})}
  draw()}
function render(){sc.userData.sky.position.copy(cam.position); cull(cam.position.x,-cam.position.z,cam.position.y-1.6); sign(); R.render(sc,cam)}
function draw(){const y=me.end.y+r-.1; eye=eye===null||Math.abs(eye-y)>.6||L.go!==null&&inCab()?y:eye+(y-eye)*.35; cam.position.set(me.start.x,eye,me.start.z); cam.rotation.set(pitch,yaw,0); $('#lv').textContent=level(foot()); render()}
const go=()=>{$('#in').hidden=true}, look=(dx,dy,k)=>{yaw-=dx*k; pitch=Math.max(-1.45,Math.min(1.45,pitch-dy*k))};
addEventListener('keydown',e=>{if(e.target.tagName==='SELECT')return; keys[e.code]=true; if(/Arrow|Space/.test(e.code))e.preventDefault(); if(e.repeat)return; if(e.code==='KeyE')act(); const d=/^(?:Digit|Numpad)([0-3])$/.exec(e.code); if(d&&inCab())call(+d[1]); if(e.code==='KeyG'&&inCab())call(0)}); addEventListener('keyup',e=>keys[e.code]=false); addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cv=R.domElement, pts={}; const touch=matchMedia('(pointer:coarse)').matches; document.body.classList.toggle('touch',touch);
// press the real buttons on the wall and in the cabin
const ray=new THREE.Raycaster(), press=[]; function click(nx,ny){ray.setFromCamera(new THREE.Vector2(nx,ny),cam); ray.far=2.6; const h=ray.intersectObjects(press.map(p=>p.o),true)[0]; if(!h)return false; let p=null,o=h.object; while(o&&!p){p=press.find(q=>q.o===o);o=o.parent} if(p.k==='call')call(p.fl); else call(3-Math.min(3,Math.floor((1-(h.uv.y))*4+1e-6))); return true}
cv.addEventListener('pointerdown',e=>{go(); cv.setPointerCapture?.(e.pointerId); pts[e.pointerId]=[e.clientX,e.clientY,e.clientX,e.clientY]; if(e.pointerType==='mouse'){if(document.pointerLockElement===cv)click(0,0); else if(!click(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)){try{cv.requestPointerLock?.()?.catch?.(()=>{})}catch{}}}});
cv.addEventListener('pointermove',e=>{if(document.pointerLockElement===cv)return look(e.movementX,e.movementY,.0022); const p=pts[e.pointerId]; if(p){look(e.clientX-p[0],e.clientY-p[1],.0045); p[0]=e.clientX;p[1]=e.clientY}});
cv.addEventListener('pointerup',e=>{const p=pts[e.pointerId]; if(p&&e.pointerType!=='mouse'&&Math.hypot(e.clientX-p[2],e.clientY-p[3])<8)click(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2); delete pts[e.pointerId]}); cv.addEventListener('pointercancel',e=>delete pts[e.pointerId]);
const st=$('#st'),nb=$('#nb'); let sid=null; const sm=e=>{const b=st.getBoundingClientRect(); let x=(e.clientX-b.left-b.width/2)/(b.width/2), y=(e.clientY-b.top-b.height/2)/(b.height/2); const m=Math.hypot(x,y); if(m>1){x/=m;y/=m} mv.x=x;mv.y=-y;nb.style.transform=`translate(${x*32}px,${y*32}px)`};
st.addEventListener('pointerdown',e=>{go();sid=e.pointerId;st.setPointerCapture(sid);sm(e)}); st.addEventListener('pointermove',e=>{if(e.pointerId===sid)sm(e)}); for(const t of['pointerup','pointercancel'])st.addEventListener(t,()=>{sid=null;mv.x=mv.y=0;nb.style.transform=''});
$('#hint').onclick=act; document.querySelectorAll('#cab button').forEach(b=>b.onclick=()=>{call(+b.dataset.f);b.blur()});
const sel=$('#pl'); for(const n in PL)sel.append(new Option(n,n)); sel.onchange=()=>{put(PL[sel.value]);eye=null;go();sel.blur()}; $('#go').onclick=go;
const data=JSON.parse($('#data').textContent), ao=JSON.parse($('#ao').textContent);
const bin=Uint8Array.from(atob($('#glb').textContent.trim()),c=>c.charCodeAt(0)).buffer;
new GLTFLoader().parse(bin,'',g=>{
  const by={}; for(const o of g.scene.children)by[o.name]=o; const aniso=R.capabilities.getMaxAnisotropy(), seen=new Set();
  g.scene.traverse(o=>{if(!o.isMesh||seen.has(o.material))return; const m=o.material; seen.add(m); if(m.map)m.map.anisotropy=Math.min(8,aniso); if(m.transparent){m.depthWrite=false; if(m.map){m.polygonOffset=true;m.polygonOffsetFactor=-2}} m.side=m.transparent?THREE.DoubleSide:THREE.FrontSide; if(/^(img|leaf)/.test(m.name))m.side=THREE.DoubleSide; if(m.metalness>.3||/^(glass|water|frost)/.test(m.name)){m.envMap=sc.environment;m.envMapIntensity=m.name==='water'?.12:.55}});
  const col=by.COLLIDER; col.removeFromParent(); const cg=new THREE.Group(); cg.add(col); tree.fromGraphNode(cg);
  const loader=new THREE.TextureLoader(), aot=ao.map(s=>{if(!s)return null; const t=loader.load(s); t.channel=1; t.flipY=true; return t});
  const parts=(o,f)=>o.traverse(m=>m.isMesh&&f(m));
  for(const n in by){const o=by[n]; if(n==='COLLIDER')continue;
    if(n.startsWith('T|')){o.removeFromParent();continue}
    parts(o,m=>{const t=m.material.transparent; m.castShadow=!t; m.receiveShadow=!t});
    const s=/^(\d)_(\w+)\|(\w+)$/.exec(n); if(s&&s[2]==='Stuff')furn[+s[1]].push(o);
    if(s&&/^(Ground|Floor|Stuff)$/.test(s[2])&&/^(floor|floorB|tile|carpet)$/.test(s[3])&&aot[+s[1]])parts(o,m=>{const p=m.geometry.attributes.position,u=new Float32Array(p.count*2); for(let i=0;i<p.count;i++){u[2*i]=(p.getX(i)+8)/56;u[2*i+1]=(-p.getZ(i)+4)/26} m.geometry.setAttribute('uv1',new THREE.BufferAttribute(u,2)); m.material=m.material.clone(); m.material.aoMap=aot[+s[1]]; m.material.aoMapIntensity=1})}
  for(const d of data.dyn){const o=by[d.n]; if(!o)continue; const e={...d,o,t:0}; parts(o,m=>{m.castShadow=false});
    if(d.k==='cab')cabParts.push(o); else if(d.k==='cabpanel'){cabParts.push(o);press.push({o,k:'panel'})} else if(d.k==='cabind'||d.k==='ind'){if(d.k==='cabind')cabParts.push(o); parts(o,m=>{m.material=new THREE.MeshBasicMaterial({map:itx,side:THREE.DoubleSide,toneMapped:false}); const u=m.geometry.attributes.uv; for(let i=0;i<u.count;i++)u.setY(i,1-u.getY(i))})}
    else if(d.k==='cabdoor')cabDoors.push(e); else if(d.k==='call')press.push({o,k:'call',fl:d.fl}); else if(d.g)liftDoors[+d.g.slice(4)].push(e); else dyn.push(e)}
  const gr={}; for(const i of data.inst)(gr[i[0]+'|'+i[1]]??=[]).push(i); const q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),one=new THREE.Vector3(1,1,1),M=new THREE.Matrix4();
  for(const k in gr){const [n,l]=k.split('|'), src=by['T|'+n], A=gr[k], made=[]; src.updateMatrixWorld(true);
    parts(src,m=>{const im=new THREE.InstancedMesh(m.geometry,m.material,A.length); A.forEach((a,i)=>{q.setFromAxisAngle(up,a[5]*D2R); M.compose(new THREE.Vector3(a[2],a[4],-a[3]),q,one); im.setMatrixAt(i,M)}); im.computeBoundingSphere(); const t=m.material.transparent; im.castShadow=!t&&!/^(tube|disc|ring|sqlamp|spot|boxbaf|baf|star|framelamp)/.test(n); im.receiveShadow=!t; sc.add(im); made.push(im); if(+l<4)furn[+l].push(im)});
    if(n==='jet')jets=A.map((a,i)=>({i,o:made,p:new THREE.Vector3(a[2],a[4],-a[3]),q:new THREE.Quaternion(),m:new THREE.Matrix4()}))}
  sc.add(g.scene); R.shadowMap.needsUpdate=true; put(PL.Outside); cull(0,-30,0); ready=true; $('#go').disabled=false; $('#go').textContent='Start walking'; window.T.ready=true},e=>{$('#go').textContent='The model did not load. Reload the page.'; console.error(e)});
window.T={sc,put,step,draw,PL,L,call,dyn,R,pause:false,go,aim:(x,y)=>{yaw=Math.atan2(-(x-me.start.x),(y+me.start.z))},pos:()=>[me.start.x,-me.start.z,me.start.y-r],view:(x,y,z,h,p)=>{cam.position.set(x,z,-y);cam.rotation.set(p*D2R,h*D2R,0);render()}};
loop();
