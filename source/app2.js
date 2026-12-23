import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {Octree} from 'three/examples/jsm/math/Octree.js';
import {Capsule} from 'three/examples/jsm/math/Capsule.js';
import {Reflector} from 'three/examples/jsm/objects/Reflector.js';
import * as sound from './sound.js';
const $=s=>document.querySelector(s), R=new THREE.WebGLRenderer({antialias:true,canvas:$('#c'),powerPreference:'high-performance'});
const D2R=Math.PI/180, sc=new THREE.Scene(); sc.fog=new THREE.Fog(new THREE.Color(1.35,1.75,2.2),150,560);
const cam=new THREE.PerspectiveCamera(72,1,.09,720); cam.rotation.order='YXZ';
// a bit more contrast and colour than the standard film curve
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('color = agxDefaultContrastApprox( color );','color = agxDefaultContrastApprox( color ); color = pow( max( vec3( 0. ), color ), vec3( 1.22 ) ); color = max( vec3( 0. ), mix( vec3( dot( color, vec3( .2126, .7152, .0722 ) ) ), color, 1.32 ) );');
R.toneMapping=THREE.AgXToneMapping; R.toneMappingExposure=1.5; R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFShadowMap; R.shadowMap.autoUpdate=false;
{const g=new THREE.SphereGeometry(640,32,24), c=[], a=new THREE.Color(.13,.36,1.15), b=new THREE.Color(1.35,1.75,2.2), p=g.attributes.position; for(let i=0;i<p.count;i++){const k=b.clone().lerp(a,Math.pow(Math.max(0,p.getY(i)/640),.6)); c.push(k.r,k.g,k.b)} g.setAttribute('color',new THREE.Float32BufferAttribute(c,3)); const sky=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false})); sky.renderOrder=-1; sky.frustumCulled=false; sc.add(sky); sc.userData.sky=sky}
const sun=new THREE.DirectionalLight(new THREE.Color(1,.93,.82),5.5); sun.position.set(-18,48,52); sun.target.position.set(20,4,-6); sc.add(sun,sun.target);
sun.castShadow=true; sun.shadow.mapSize.set(4096,4096); Object.assign(sun.shadow.camera,{left:-46,right:46,top:44,bottom:-44,near:5,far:130}); sun.shadow.bias=-.0006; sun.shadow.normalBias=.04;
window.createImageBitmap=undefined; // load pictures as <img>, some hosts block fetch on blobs
let ratio=Math.min(devicePixelRatio,2); const fit=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(ratio);R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?84:72;cam.updateProjectionMatrix()}; addEventListener('resize',fit); fit();
const tree=new Octree(), H=1.7, r=.28, me=new Capsule(new THREE.Vector3(),new THREE.Vector3(),r), v=new THREE.Vector3(); let yaw=0,pitch=0,ground=false,ready=false;
// plan metres: x to the right, y to the back, z up, heading 0 looks to the back of the building
const PL={'Outside':[21.5,-59,0,1,4],'Entrance hall':[22.3,5.6,0,0],'Lounge with the number wall':[19.2,6.2,0,62],'Cantine':[13.6,6.5,0,66],'Cantine deck':[3.2,14.2,2.75,75],'Under the deck':[3.6,13.2,0,25],'Nurse room':[37.4,6.2,0,-30],'Prayer room':[39,13.6,2.75,-20],'Elevator, ground floor':[22.35,12.2,0,0],'Floor 1, landing':[22.35,10.6,5.3,180],'Floor 1, cluster':[18.6,10.9,5.3,108],'Floor 1, playground':[31.4,8.2,5.3,-90],'Floor 2, landing':[22.35,10.6,8.55,180],'Floor 2, cluster':[18.6,10.9,8.55,108],'Floor 2, playground':[31.4,8.2,8.55,-90],'Floor 3, landing':[22.35,10.6,11.8,180],'Floor 3, bocal':[18.6,14.0,11.8,75],'Floor 3, lounge room':[11.9,8.2,11.8,90],'Floor 3, events area':[31,12.2,11.8,-118],'Floor 1, toilets':[20.25,3.9,5.3,170],'Floor 3, showers':[20.25,3.9,11.8,170],'Roof':[22.35,10.6,15.05,180]};
function put([x,y,z,h,p=0]){me.start.set(x,z+r+.02,-y);me.end.set(x,z+H-r+.02,-y);v.set(0,0,0);yaw=h*D2R;pitch=p*D2R}
const keys={}, mv={x:0,y:0}, X=()=>me.start.x, Y=()=>-me.start.z, foot=()=>me.start.y-r, lift_=dz=>{me.start.y+=dz;me.end.y+=dz};
// doors
const dyn=[]; const ease=t=>t*t*(3-2*t);
// elevator
const HZ=[0,5.3,8.55,11.8], CX=22.35, L={z:0,at:0,v:0,door:0,hold:0,go:null,q:[]}, cabParts=[], liftDoors=[[],[],[],[]], cabDoors=[];
const camCab=()=>Math.abs(cam.position.x-CX)<1.25&&cam.position.z<-14.62&&cam.position.z>-17.2&&Math.abs(cam.position.y-L.z-1.5)<1;
const inCab=()=>Math.abs(X()-CX)<1.25&&Y()>14.62&&Y()<17.2&&Math.abs(foot()-L.z)<.6;
const inDoorway=()=>Math.abs(X()-CX)<.95&&Y()>14.15&&Y()<15.12&&Math.abs(foot()-L.z)<.6;
const nearLift=()=>{if(inCab())return -1; if(Math.abs(X()-CX)>1.9||Y()<11.7||Y()>14.7)return -1; return HZ.findIndex(h=>Math.abs(h-foot())<.5)};
function call(k){if(L.go===null&&L.at===k){L.hold=3.2;return} if(!L.q.includes(k)&&L.go!==k)L.q.push(k)}
function liftStep(dt){
  if(L.go!==null){const d=HZ[L.go]-L.z, s=Math.sign(d), a=Math.abs(d); L.v=Math.min(1.7,L.v+1.1*dt,Math.sqrt(2*1.0*a)+.04); let m=Math.min(a,L.v*dt)*s; const ride=inCab(); L.z+=m; if(ride)lift_(m); if(a-Math.abs(m)<1e-4){L.z=HZ[L.go];L.at=L.go;L.go=null;L.v=0;L.hold=3.2}}
  else{L.hold=Math.max(0,L.hold-dt); const open=L.hold>0||(L.door>0&&inDoorway()); L.door=Math.max(0,Math.min(1,L.door+(open?1:-1)*dt/.9)); if(!open&&L.door===0&&L.q.length){const n=L.q.shift(); if(n===L.at)L.hold=3.2; else L.go=n}}
  const e=ease(L.door); for(const o of cabParts)o.position.y=L.z; for(const c of cabDoors){c.o.position.set(c.d[0]*e,L.z,0);c.box=[c.b[0]+c.d[0]*e,c.b[1],L.z,c.b[3]+c.d[0]*e,c.b[4],L.z+2.1]}
  liftDoors.forEach((A,k)=>{const q=k===L.at&&L.go===null?e:0; for(const c of A){c.o.position.set(c.d[0]*q,0,-c.d[1]*q);c.box=[c.b[0]+c.d[0]*q,c.b[1],c.b[2],c.b[3]+c.d[0]*q,c.b[4],c.b[5]]}})}
function doorStep(dt){const x=X(),y=Y(),z=foot(); for(const d of dyn){const q=Math.hypot(x-d.c[0],y-d.c[1]), lv=Math.abs(z-d.c[2])<1.4; if(d.man&&d.on&&(q>5||!lv))d.on=false; const near=d.hold||(d.man?d.on:q<d.r+(d.t>0?.25:0)&&lv); const t=Math.max(0,Math.min(1,d.t+(near?1:-1)*dt/(d.k==='swing'?.55:.6))); if(t===d.t)continue; d.t=t; const e=ease(t); if(d.k==='swing')d.o.rotation.y=d.a*D2R*e; else d.o.position.set(d.d[0]*e,0,-d.d[1]*e)}}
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
function stalls(x,y,z){for(const d of dyn)if(d.stall)d.o.visible=Math.abs(z-1.6-d.c[2])<1.6&&x>19.4&&x<25.3&&y<9&&(x<CX)===(d.c[0]<CX)}   // cubicle doors only cost time where you can see them
function level(z){return z<2?'Ground floor':z<4.6?'Upper deck level':z<8.3?'Floor 1':z<11.6?'Floor 2':z<15?'Floor 3':'Roof'}
const ic=document.createElement('canvas'); ic.width=128; ic.height=64; const ig=ic.getContext('2d'), itx=new THREE.CanvasTexture(ic); itx.colorSpace=THREE.SRGBColorSpace; let is='';
function sign(){let n=0,b=9; HZ.forEach((h,k)=>{const d=Math.abs(h-L.z);if(d<b){b=d;n=k}}); const s=(L.go===null?'':L.go>L.at||HZ[L.go]>L.z?'▲ ':'▼ ')+(n||'G'); if(s===is)return; is=s; ig.fillStyle='#0a0a0a';ig.fillRect(0,0,128,64);ig.fillStyle='#ff5a3c';ig.font='bold 46px sans-serif';ig.textAlign='center';ig.textBaseline='middle';ig.fillText(s,64,35);itx.needsUpdate=true}
let eye=null,slow=0,cnt=0,hintS=''; const clk={t:performance.now()};
const nearDoor=()=>{if(aimed?.p.k==='door')return aimed.p.d; let b=null,m=1.7; for(const d of dyn)if(d.man&&Math.abs(foot()-d.c[2])<1){const q=Math.hypot(X()-d.c[0],Y()-d.c[1])*(d.stall?1.6:1); if(q<m){m=q;b=d}} return b};
function hint(){const c=inCab(), n=nearLift(), dr=nearDoor(), s=c?(L.used||aimed?'':'cab'):dr?(dr.lock?'locked':dr.on?'':'door'):n>=0?'call'+(L.at===n&&L.go===null&&L.door>.5?'open':L.go===n||L.q.includes(n)?'wait':''):''; if(s===hintS)return; hintS=s; const h=$('#hint'); h.hidden=!s; h.textContent=s==='cab'?(touch?'Tap a button on the steel panel beside the door':'Click a button on the steel panel beside the door'):s==='door'?(touch?'Tap here to open the door':'Press E or click the door to open it'):s==='locked'?'This door is locked':s==='callopen'?'The elevator is here. Walk in.':s==='callwait'?'The elevator is on its way':(touch?'Tap here to call the elevator':'Press E to call the elevator')}
function act(){if(inCab())return click(0,0); const d=nearDoor(); if(d){d.on=!d.on&&!d.lock;return} const n=nearLift(); if(n>=0)call(n)}
function loop(){requestAnimationFrame(loop); const n=performance.now(); const raw=(n-clk.t)/1000, dt=Math.min(.1,raw); clk.t=n; if(!ready)return;
  if(!window.T.pause){let fx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+mv.x, fy=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)+mv.y; const m=Math.hypot(fx,fy); if(m>1){fx/=m;fy/=m}
    const k=Math.max(1,Math.ceil(dt/.012)); for(let i=0;i<k;i++)step(dt/k,fx,fy,keys.ShiftLeft||keys.ShiftRight); hint(); glow(); sound.update(dt,{cam,L,zone,pos:window.T.pos(),ground,cab:inCab()});
    if(raw<.5){slow+=raw;if(++cnt===50){if(slow/50>.036&&(ratio>.7||Q.refl)){if(Q.refl)Q.refl=false; else{ratio=Math.max(.65,ratio*.82);fit()}} slow=0;cnt=0}}}
  draw()}
// quality switches. reflections are the first thing to go on a slow machine
const Q={refl:true}; let aimed=null;
// one light picture and one set of surroundings per area
const ZONES=[['cab',22.35,15.7,1.5,(x,y,z)=>camCab()],['out',28.6,-34,2.6,(x,y,z)=>y<4.2&&z<4.6||x<-7||x>46||y>20.6],['hall',21.5,8.9,1.9,(x,y,z)=>z<4.6&&x>14.7&&x<30.2&&y<11.2],['lobby',22.3,12.6,1.5,(x,y,z)=>z<4.6&&x>19.4&&x<25.3],['cantine',4,9.6,1.9,(x,y,z)=>z<4.6&&x<=14.7&&!(z>2.4&&y>12.7)],['deck',0,16.2,4.4,(x,y,z)=>z<4.6&&x<=14.7],['nurse',38,8.5,1.9,(x,y,z)=>z<4.6],
 ...[5.3,8.55,11.8].flatMap((h,i)=>[['w'+i,20.4,1.4,h+1.7,(x,y,z)=>z<h+2.4&&x>19.4&&x<25.3&&y<4.5],['l'+i,22.35,7.6,h+1.6,(x,y,z)=>z<h+2.4&&x>19.4&&x<25.3&&y<12],['s'+i,22.35,13.2,h+1.6,(x,y,z)=>z<h+2.4&&x>19.4&&x<25.3],['a'+i,i<2?9:8,i<2?5.6:14.6,h+1.7,(x,y,z)=>z<h+2.4&&x<=19.5&&!(i===2&&y<12.4)],['c'+i,9,8.8,h+1.7,(x,y,z)=>z<h+2.4&&x<=19.5],['b'+i,35.5,i<2?10.6:12.4,h+1.7,(x,y,z)=>z<h+2.4]]),['s3',22.35,13.2,16.6,(x,y,z)=>x>19.4&&x<25.3&&y>11.85&&z<17.8],['roof',22,-20,20,()=>true]];
const envs={}, PM=new THREE.PMREMGenerator(R); let zone='', expo=1.5; const EXPO={out:.85,b2:.85,s3:1.3};
const fill=new THREE.HemisphereLight('#fff','#bdb6aa',1.3); fill.visible=false; sc.add(fill);
function env(){fill.intensity=1.3; const x=cam.position.x,y=-cam.position.z,z=cam.position.y, q=ZONES.find(a=>a[4](x,y,z)); const e=EXPO[q[0]]??(q[0]==='roof'?.85:/^s\d/.test(q[0])?2.5:1.5); expo+=(e-expo)*(T.pause?1:.05); R.toneMappingExposure=expo;
  if(q[0]===zone)return; zone=q[0]; if(!envs[zone]){const f=sc.fog, k=shown; sc.fog=null; sc.environment=null; fill.visible=true; if(zone[0]==='w')fill.intensity=2.3; const sk=sc.userData.sky.material.color, op=zone==='out'||zone==='roof'; if(op){sk.setRGB(1,.82,.63);fill.visible=false} mirror&&(mirror.visible=false); U.on.value=0; furn.forEach((A,i)=>{for(const o of A)o.visible=zone==='out'||zone==='roof'||i===lev(q[3]-1.6)}); envs[zone]=PM.fromScene(sc,0,.1,800,{size:256,position:new THREE.Vector3(q[1],q[3]+(zone==='cab'?L.z:0),-q[2])}).texture; fill.visible=false; sk.set('#fff'); sc.fog=f; shown='x'}
  sun.intensity=zone==='out'||zone==='roof'?8:5.5; // outside pictures are baked with the same strong sun
  sc.environment=envs[zone]}
// polished floors mirror the room
const U={on:{value:0},tex:{value:null},mat:{value:new THREE.Matrix4()},y:{value:0}}, rt=new THREE.WebGLRenderTarget(512,512,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}); U.tex.value=rt.texture; const blank=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1); blank.needsUpdate=true;
const rc=new THREE.PerspectiveCamera(), pl=new THREE.Plane(), cp=new THREE.Vector4(), qv=new THREE.Vector4(), v3=new THREE.Vector3();
const FLOORS=[0,2.75,5.3,8.55,11.8];
const waters=[]; function reflect(){U.on.value=0; const out=zone==='out'||zone==='roof'; if(!Q.refl||zone[0]==='s'||!ready)return; let h=-1; if(out){let near=1e9; for(const w of waters){const d=w.b.distanceToPoint(cam.position); if(d<near&&cam.position.y>w.y+.1&&fr.intersectsBox(w.b)){near=d;h=w.y-.004}} if(near===1e9)return} else for(const f of FLOORS)if(cam.position.y>f+.4)h=f; if(h<0)return;
  const w=Math.min(1024,R.domElement.width>>1), k=Math.min(1024,R.domElement.height>>1); if(rt.width!==w||rt.height!==k)rt.setSize(w,k); h+=.004;
  rc.copy(cam); rc.matrixAutoUpdate=false; const S=new THREE.Matrix4().set(1,0,0,0, 0,-1,0,2*h, 0,0,1,0, 0,0,0,1); cam.updateMatrixWorld(); const F=new THREE.Matrix4().makeScale(1,-1,1); rc.matrixWorld.multiplyMatrices(S,cam.matrixWorld).multiply(F); rc.matrixWorldInverse.copy(rc.matrixWorld).invert(); rc.matrixWorld.decompose(rc.position,rc.quaternion,rc.scale); rc.matrix.copy(rc.matrixWorld); rc.matrixWorldAutoUpdate=false; rc.projectionMatrix.copy(cam.projectionMatrix);
  U.mat.value.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1).multiply(cam.projectionMatrix).multiply(new THREE.Matrix4().copy(rc.matrixWorldInverse));
  U.mat.value.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1).multiply(cam.projectionMatrix).multiply(rc.matrixWorldInverse);
  pl.setComponents(0,1,0,-h).applyMatrix4(rc.matrixWorldInverse); cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant); const p=rc.projectionMatrix.elements; qv.set((Math.sign(cp.x)+p[8])/p[0],(Math.sign(cp.y)+p[9])/p[5],-1,(1+p[10])/p[14]); cp.multiplyScalar(2/cp.dot(qv)); p[2]=cp.x;p[6]=cp.y;p[10]=cp.z+1-.003;p[14]=cp.w; rc.projectionMatrixInverse.copy(rc.projectionMatrix).invert();
  const mv_=mirror&&mirror.visible; if(mirror)mirror.visible=false; U.tex.value=blank; R.setRenderTarget(rt); R.clear(); R.render(sc,rc); R.setRenderTarget(null); U.tex.value=rt.texture; if(mirror)mirror.visible=mv_; U.y.value=h; U.on.value=1}
const wt={value:0};
// two shallow pools and the channel in the garden. waves from the wind, rings and foam from every fountain, a tiled floor that shows when you look down
const NJ=24, jets4=()=>({value:Array.from({length:NJ},()=>new THREE.Vector4(0,0,0,0))}), jetU=jets4(), rillU=jets4(), SUND=new THREE.Vector3(-38,44,58).normalize();
const waterMat=new THREE.ShaderMaterial({uniforms:{uOn:U.on,uM:U.mat,uR:U.tex,uT:wt,uS:{value:SUND},uJ:jetU},vertexShader:'varying vec3 vW; void main(){vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
 fragmentShader:`varying vec3 vW; uniform float uOn,uT; uniform mat4 uM; uniform sampler2D uR; uniform vec3 uS; uniform vec4 uJ[${NJ}];
  float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
  vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=h1(i),b=h1(i+vec2(1,0)),c=h1(i+vec2(0,1)),d=h1(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
  // slope of the surface: five layers of small wind waves, each turned and moving on its own
  vec2 waves(vec2 p,float far){vec2 g=vec2(0.); float k=.85,a=.075; mat2 m=mat2(.8,.6,-.6,.8); vec2 q=p; mat2 M=mat2(1.); for(int i=0;i<5;i++){float w=1.-smoothstep(26./k,95./k,far); if(w>0.){vec3 n=nd(q*k+vec2(uT*(.55+.22*float(i)),uT*.31*float(i+1))*(mod(float(i),2.)<.5?1.:-1.)); g+=(n.yz*M)*a*w;} q=m*q; M=m*M; k*=2.03; a*=.86;} return g;}
  float tile(vec2 p){vec2 f=abs(fract(p*3.3)-.5); return smoothstep(.47,.44,max(f.x,f.y));}
  float caus(vec2 p){float a=nd(p*2.3+uT*.35).x, b=nd(p*2.9-uT*.3+7.).x; return pow(1.-abs(a-b)*1.6,9.);}
  void main(){vec3 V=normalize(cameraPosition-vW); float d=length(cameraPosition-vW); vec2 p=vW.xz; vec2 g=waves(p,d); float foam=0.;
   for(int i=0;i<${NJ};i++){vec4 j=uJ[i]; if(j.w<.01)continue; vec2 o=p-j.xy; float q=length(o); if(q>9.)continue; vec2 n=o/max(q,.001); float s=j.w*.30; float A=.30*min(1.,j.w*1.3)*exp(-q*.42)*smoothstep(.05,.5,q); float ph=q*11.-uT*7.5+j.z; g+=n*cos(ph)*A; g+=n*cos(q*5.3-uT*4.6+j.z*2.)*A*.55;
     float c=nd(p*7.+vec2(uT*1.7,-uT*1.3)+j.z).x*.6+nd(p*17.-uT*2.1).x*.5; foam=max(foam,.85*smoothstep(.15,1.15,c*1.15+.35-(q-s*.3)/(s*1.3+.25*min(1.,j.w))));}
   vec3 N=normalize(vec3(-g.x,1.,-g.y)); float nv=max(dot(V,N),.02); vec3 r=reflect(-V,N); r.y=abs(r.y);
   vec3 c=mix(vec3(1.35,1.75,2.2),vec3(.13,.36,1.15),pow(r.y,.6)); if(uOn>.5){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w, k=N.xz*vec2(.16,.30)*(1.+4./(1.+d*.2)); c=texture2D(uR,clamp(u+k,.002,.998)).rgb;}
   float F=.02+.98*pow(1.-nv,5.);
   vec3 t=refract(-V,N,.752); float dep=.42/max(-t.y,.2); vec2 fl=p+t.xz*dep; float w=tile(fl); vec3 bed=mix(vec3(.05,.10,.13),mix(vec3(.05,.20,.33),vec3(.075,.26,.40),h1(floor(fl*3.3))),w)*(.42+.75*caus(fl)); vec3 ab=exp(-vec3(1.5,.55,.32)*dep*1.35); vec3 deep=bed*ab*1.55+vec3(.006,.035,.065);
   c=mix(deep,c,clamp(F,0.,1.)); vec3 H=normalize(V+uS); float nh=max(dot(N,H),0.); c+=vec3(9.,8.3,7.2)*pow(nh,900.)*(.2+F*3.)*4.+vec3(1.,.93,.8)*pow(nh,90.)*.10;
   c=mix(c,vec3(1.9,2.0,2.1),clamp(foam,0.,.93)); float fg=smoothstep(150.,560.,d); c=mix(c,vec3(1.35,1.75,2.2),fg); gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
// the channel has its own list of fountains, so the big pools do not pay for them
const rillMat=new THREE.ShaderMaterial({uniforms:{...waterMat.uniforms,uJ:rillU},vertexShader:waterMat.vertexShader,fragmentShader:waterMat.fragmentShader});
// fountains: every drop is thrown up from the nozzle and falls back on its own path. all of it runs on the graphics card
const DROPS=innerWidth<800?420:900; 
function fountains(A,jetU,h0,h1,DROPS,nozzle){A.slice(0,NJ).forEach((a,i)=>{const h=h0+h1*((i*.618+.13)%1); jetU.value[i].set(a[2],-a[3],i*2.1,h)}); const n=Math.min(A.length,NJ), g=new THREE.InstancedBufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)); g.setIndex([0,1,2,0,2,3]);
  const S=new Float32Array(n*DROPS*4), J=new Float32Array(n*DROPS*4); let q=1; const rnd=()=>(q=(q*16807)%2147483647)/2147483647; for(let i=0,k=0;i<n;i++)for(let j=0;j<DROPS;j++,k++){S.set([rnd(),rnd(),rnd(),rnd()],k*4); const u=jetU.value[i]; J.set([u.x,u.y,u.z,u.w],k*4)}
  g.setAttribute('aS',new THREE.InstancedBufferAttribute(S,4)); g.setAttribute('aJ',new THREE.InstancedBufferAttribute(J,4)); g.instanceCount=n*DROPS;
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uT:wt,uW:{value:A[0][4]},uN:{value:nozzle},uS:{value:SUND}},vertexShader:`attribute vec4 aS,aJ; uniform float uT,uW,uN; varying vec2 vU; varying float vA,vK,vB; varying float vD;
   void main(){float h0=aJ.w; bool mist=aS.w>.93, core=aS.w<.60;
    float v0=sqrt(19.62*h0), T=2.*v0/9.81*(core?.86:1.), c=uT/T+aS.x*7.+aJ.z, a=fract(c), n=floor(c), t=a*T; float r1=fract(aS.y+n*.618), r2=fract(aS.z+n*.381), r3=fract(aS.x*13.+n*.77);
    float tb=uT-t, pulse=1.+.07*sin(tb*2.3+aJ.z*3.)+.05*sin(tb*6.1+aJ.z)+.03*sin(tb*15.); float sp=core?.012+.034*r1:.04+.15*r1*r1; if(mist)sp=.10+.1*r1; float an=6.2832*r2; float v=v0*sqrt(pulse)*(core?mix(.52,1.,pow(r3,.8)):mix(.55,1.04,r3)); T*=v/v0; t=a*T;
    vec3 V0=vec3(cos(an)*sp*v0,v,sin(an)*sp*v0), P=vec3(aJ.x,uW+uN,aJ.y)+V0*t+vec3(.05,0.,.03)*t*t; P.y-=4.905*t*t; vec3 VV=V0-vec3(0.,9.81*t,0.); if(mist){P.y=uW+uN+V0.y*t*.8-3.2*t*t;}
    float wob=.02*h0; P.xz+=wob*vec2(sin(tb*5.+aJ.z),cos(tb*4.3+aJ.z*2.));
    vA=1.; if(P.y<uW){float k=clamp((uW-P.y)*6.,0.,1.); P.y=uW+.015; vA=1.-k; VV=vec3(0.,.3,0.);}
    vec4 mv=viewMatrix*vec4(P,1.); vec3 vv=(viewMatrix*vec4(VV,0.)).xyz; float sl=length(vv.xy); vec2 dir=sl>.01?vv.xy/sl:vec2(0.,1.); vec2 nr=vec2(-dir.y,dir.x);
    float s=mist?(.10+.10*r3)*min(1.,h0*1.2):core?mix(.022,.046,fract(r3*7.))*(.8+.5*a)*sqrt(h0/1.8+.25):mix(.007,.020,fract(r3*5.)); s*=min(1.,.25+h0*.8); s=max(s,-mv.z*.0011); float len=mist?1.:1.+min(sl*(core?.42:.55),4.2); if(!core&&!mist)len=1.+min(sl*.5,2.8);
    mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vK=core?1.:mist?2.:0.; vB=r3; vA*=smoothstep(0.,.03,a)*(mist?.030*(1.-a):core?.58*(1.-.35*a):.9); vD=-mv.z; gl_Position=projectionMatrix*mv;}`,
   fragmentShader:`varying vec2 vU; varying float vA,vK,vB,vD; void main(){float r=dot(vU,vU); if(r>1.)discard; float a=vA*(vK>1.5?(1.-r)*(1.-r):smoothstep(1.,.35,r)); vec3 c=mix(vec3(.72,.90,1.12),vec3(2.0,2.0,1.98),smoothstep(-.6,.7,vU.x*-.4+vU.y*.5+vB*.7-.15)); if(vK<.5)c+=vec3(1.7)*smoothstep(.25,.0,length(vU-vec2(-.25,.3)))*vB; c=mix(c,vec3(1.35,1.75,2.2),smoothstep(150.,560.,vD)); gl_FragColor=vec4(c,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}); const spray=new THREE.Mesh(g,m); g.boundingSphere=new THREE.Box3().setFromPoints(A.map(a=>new THREE.Vector3(a[2],a[4],-a[3]))).expandByScalar(4).getBoundingSphere(new THREE.Sphere()); spray.renderOrder=3; sc.add(spray)}
// leaves: they sway, light shines through them, and both sides look alike
const matte=m=>{m.roughness=1; m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.indirectSpecular*=.08; reflectedLight.directSpecular*=.2; reflectedLight.indirectDiffuse*=vec3(1.75,1.55,1.3);')}; m.customProgramCacheKey=()=>'matte'};
function leafy(m,sway){m.onBeforeCompile=s=>{s.uniforms.uT=wt; s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>',`#include <begin_vertex>
   {vec3 o=vec3(0.); float gs=1.;
   #ifdef USE_INSTANCING
    o=instanceMatrix[3].xyz; gs=length(instanceMatrix[0].xyz);
   #endif
   float k=smoothstep(.6,6.,position.y)*${sway.toFixed(3)}+${(sway*.22).toFixed(3)}, w=uT*1.15+o.x*.13+o.z*.17, g=.6+.4*sin(uT*.31+o.x*.02); transformed.x+=k*g*(sin(w)+.45*sin(w*2.7+position.y*1.3+position.x)); transformed.z+=k*g*(.7*cos(w*.9)+.4*sin(w*3.1+position.z*1.7)); transformed.y+=k*.35*g*sin(w*3.7+position.x*2.1+position.z*1.9);}`);
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;')).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
   #if NUM_DIR_LIGHTS > 0
   {vec3 L=directionalLights[0].direction; float b=pow(clamp(dot(-geometryViewDir,L)*.5+.5,0.,1.),3.); float sh=clamp(length(reflectedLight.directDiffuse)*2.,.35,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*directionalLights[0].color*(.03+.13*b)*sh*vColorK; reflectedLight.directDiffuse*=.5; reflectedLight.indirectDiffuse*=vec3(1.3,1.25,1.05); reflectedLight.indirectSpecular*=.06*vColorK; reflectedLight.directSpecular*=.12; }
   #endif`).replace('void main() {','void main() {\n float vColorK=1.;\n #ifdef USE_COLOR\n vColorK=vColor.r;\n #endif\n')}; m.customProgramCacheKey=()=>'leaf'+sway}
// light picture instead of lamps, floor mirror instead of the blurry surroundings
const NOSUN=THREE.ShaderChunk.lights_fragment_begin.replace('NUM_DIR_LIGHTS > 0','0 > 0').replace('NUM_HEMI_LIGHTS > 0','0 > 0').replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_DIR_LIGHTS[\s\S]*?#pragma unroll_loop_end/,'').replace(/#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_HEMI_LIGHTS[\s\S]*?#pragma unroll_loop_end/,'');
function baked(m,t,r,shiny){m=m.clone(); m.lightMap=t; m.lightMapIntensity=r*Math.PI; m.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
    let f=THREE.ShaderChunk.lights_fragment_maps.replace('iblIrradiance += getIBLIrradiance( geometryNormal );',''); f+=`
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance*=smoothstep(0.,.55,dot(lightMapTexel.rgb,vec3(.33))*lightMapIntensity);
  ${shiny?`if(uOn>.5&&abs(vW.y-uY)<.03){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w+(normal.xy-nonPerturbedNormal.xy)*.05; float d=length(vW-cameraPosition), l=1.2+${shiny.toFixed(2)}*3.; vec3 c=textureLod(uR,u,l).rgb*.4; float e=.0035*(1.+${shiny.toFixed(2)}*6.); c+=.15*(textureLod(uR,u+vec2(e,0.),l).rgb+textureLod(uR,u-vec2(e,0.),l).rgb+textureLod(uR,u+vec2(0.,e*1.6),l).rgb+textureLod(uR,u-vec2(0.,e*1.6),l).rgb); radiance=min(c,vec3(6.));}`:''}
#endif`;
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW; uniform float uOn,uY; uniform mat4 uM; uniform sampler2D uR;').replace('#include <lights_fragment_begin>',NOSUN).replace('#include <lights_fragment_maps>',f); s.uniforms.uOn=U.on; s.uniforms.uY=U.y; s.uniforms.uM=U.mat; s.uniforms.uR=U.tex}; m.customProgramCacheKey=()=>'b'+(shiny||0); return m}
const SHINY={floor:.25,floorB:.3,tile:.45,terrazzo:.22,tealfl:.25,yline:.25,navyline:.25,yellow:0,black:0};
// near pieces get the detailed model, far ones a light one, and pieces out of view are skipped
const TREES={palm:[4.5,48,24,6],tree:[2,34,40,2.4],o_tree:[3.6,42,34,6],o_weep:[3.6,42,20,6]}; // height of the middle, metres where the light model takes over, most detailed ones at once, size
const lods=[], fr=new THREE.Frustum(), pm4=new THREE.Matrix4(), sp=new THREE.Sphere(new THREE.Vector3(),1.1);
function lod(all){fr.setFromProjectionMatrix(pm4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse.copy(cam.matrixWorld).invert())); for(const g of lods){if(!all&&!g.hi[0].visible)continue; let a=0,b=0; g.m.forEach((m,i)=>{const p=g.p[i]; sp.center.set(p[0],p[1]+.5,p[2]); sp.radius=g.r; if(!all&&!fr.intersectsSphere(sp))return; const d=Math.hypot(p[0]-cam.position.x,p[1]+.5-cam.position.y,p[2]-cam.position.z); if(!all&&d<g.d&&a<g.cap){for(const o of g.hi){o.setMatrixAt(a,m);if(g.c)o.setColorAt(a,g.c[i])} a++} else {for(const o of g.lo){o.setMatrixAt(b,m);if(g.c)o.setColorAt(b,g.c[i])} b++}}); for(const [A,n] of [[g.hi,a],[g.lo,b]])for(const o of A){o.count=n;o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true}}}
let mirror=null;
function render(){cam.updateMatrixWorld(); sc.userData.sky.position.copy(cam.position); stalls(cam.position.x,-cam.position.z,cam.position.y); if(ready)env(); cull(cam.position.x,-cam.position.z,cam.position.y-1.6); wt.value=performance.now()/1000%1000; if(ready){lod(); if(mirror)mirror.visible=Math.abs(cam.position.x-CX)<4&&cam.position.z>-17.1&&cam.position.z<-9&&Math.abs(cam.position.y-L.z-1.6)<1.4&&L.door>0||camCab(); reflect()} sign(); R.render(sc,cam)}
function draw(){const y=me.end.y+r-.1; eye=eye===null||Math.abs(eye-y)>.6||L.go!==null&&inCab()?y:eye+(y-eye)*.35; cam.position.set(me.start.x,eye,me.start.z); cam.rotation.set(pitch,yaw,0); $('#lv').textContent=level(foot()); render()}
const go=()=>{$('#in').hidden=true}, look=(dx,dy,k)=>{yaw-=dx*k; pitch=Math.max(-1.45,Math.min(1.45,pitch-dy*k))};
addEventListener('keydown',e=>{if(e.target.tagName==='SELECT')return; keys[e.code]=true; if(/Arrow|Space/.test(e.code))e.preventDefault(); if(e.repeat)return; if(e.code==='KeyE')act(); const d=/^(?:Digit|Numpad)([0-3])$/.exec(e.code); if(d&&inCab()){L.used=true;call(+d[1])} if(e.code==='KeyG'&&inCab()){L.used=true;call(0)}}); addEventListener('keyup',e=>keys[e.code]=false); addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cv=R.domElement, pts={}; const touch=matchMedia('(pointer:coarse)').matches; document.body.classList.toggle('touch',touch);
// press the real buttons on the wall and in the cabin
const ray=new THREE.Raycaster(), press=[]; function pick(nx,ny){ray.setFromCamera(new THREE.Vector2(nx,ny),cam); ray.far=2.6; const h=ray.intersectObjects(press.map(p=>p.o),true)[0]; if(!h)return null; let p=null,o=h.object; while(o&&!p){p=press.find(q=>q.o===o);o=o.parent} return {p,f:p.k==='panel'?3-Math.max(0,Math.min(3,Math.floor((L.z+1.86-h.point.y)/.27))):0}}
function click(nx,ny){const h=pick(nx,ny); if(!h)return false; if(h.p.k==='call')call(h.p.fl); else if(h.p.k==='door')h.p.d.on=!h.p.d.on&&!h.p.d.lock; else {L.used=true;call(h.f)} return true}
const rings=[]; function glow(){const h=touch?null:pick(document.pointerLockElement===cv?0:hov[0],document.pointerLockElement===cv?0:hov[1]); aimed=h; $('#x').classList.toggle('on',!!h); rings.forEach((r,k)=>{const lit=L.go===k||L.q.includes(k)||L.at===k&&L.go===null&&L.door>.05, over=h&&h.p.k==='panel'&&h.f===k; r.visible=lit||over; r.material.color.set(lit?'#ffb020':'#ffffff'); r.position.y=L.z+1.86-.135-.27*(3-k)})}
const hov=[0,0];
cv.addEventListener('pointerdown',e=>{go(); if(e.pointerType!=='mouse')try{cv.setPointerCapture(e.pointerId)}catch{} pts[e.pointerId]=[e.clientX,e.clientY,e.clientX,e.clientY]; if(e.pointerType==='mouse'){if(document.pointerLockElement===cv)click(0,0); else if(!click(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)){try{cv.requestPointerLock?.()?.catch?.(()=>{})}catch{}}}});
cv.addEventListener('pointermove',e=>{hov[0]=e.clientX/innerWidth*2-1;hov[1]=1-e.clientY/innerHeight*2; if(document.pointerLockElement===cv)return look(e.movementX,e.movementY,.0022); const p=pts[e.pointerId]; if(p){look(e.clientX-p[0],e.clientY-p[1],.0045); p[0]=e.clientX;p[1]=e.clientY}});
cv.addEventListener('pointerup',e=>{const p=pts[e.pointerId]; if(p&&e.pointerType!=='mouse'&&Math.hypot(e.clientX-p[2],e.clientY-p[3])<8)click(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2); delete pts[e.pointerId]}); cv.addEventListener('pointercancel',e=>delete pts[e.pointerId]);
const st=$('#st'),nb=$('#nb'); let sid=null; const sm=e=>{const b=st.getBoundingClientRect(); let x=(e.clientX-b.left-b.width/2)/(b.width/2), y=(e.clientY-b.top-b.height/2)/(b.height/2); const m=Math.hypot(x,y); if(m>1){x/=m;y/=m} mv.x=x;mv.y=-y;nb.style.transform=`translate(${x*32}px,${y*32}px)`};
st.addEventListener('pointerdown',e=>{go();sid=e.pointerId;st.setPointerCapture(sid);sm(e)}); st.addEventListener('pointermove',e=>{if(e.pointerId===sid)sm(e)}); for(const t of['pointerup','pointercancel'])st.addEventListener(t,()=>{sid=null;mv.x=mv.y=0;nb.style.transform=''});
$('#hint').onclick=act;
const sel=$('#pl'); for(const n in PL)sel.append(new Option(n,n)); sel.onchange=()=>{put(PL[sel.value]);eye=null;go();sel.blur()}; $('#go').onclick=go;
const data=JSON.parse($('#data').textContent), lights=JSON.parse($('#lights').textContent);
// the model is zipped inside the page
const oops=e=>{$('#go').textContent='The model did not load. Reload the page, or update your browser.'; console.error(e)};
const unzip=async()=>new Response(new Blob([Uint8Array.from(atob($('#glb').textContent.trim()),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
unzip().then(bin=>new GLTFLoader().parse(bin,'',g=>{
  const by={}; for(const o of g.scene.children)by[o.name]=o; const aniso=R.capabilities.getMaxAnisotropy(), seen=new Set();
  g.scene.traverse(o=>{if(!o.isMesh||seen.has(o.material))return; const m=o.material; seen.add(m); if(m.map)m.map.anisotropy=Math.min(8,aniso); if(m.transparent){m.depthWrite=false; if(m.map){m.polygonOffset=true;m.polygonOffsetFactor=-2}} m.side=m.transparent?THREE.DoubleSide:THREE.FrontSide; if(/^(img|leaf)/.test(m.name))m.side=THREE.DoubleSide; if(/^(steelD|tealfl|yline|navyline|lgrey|black|lblue|sofab|teal|grey)$/.test(m.name)){m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-4} if(m.name==='lamp')m.emissiveIntensity=5; if(m.name==='frost'){m.opacity=.2;m.roughness=.12} if(m.name==='lawn')m.color.set('#b9ad8c'); if(m.name==='glow')m.emissiveIntensity=2.2; if(m.name.startsWith('img:imac'))m.emissiveIntensity=.75; if(/^(leaf|img:yleaf)/.test(m.name)){m.side=THREE.DoubleSide} if(/^img:o_win/.test(m.name)){m.roughness=.14} if(/^(img:o_(bark|palm):|bark$|o_(boot|core|white|cream|cream2|sand)$)/.test(m.name))matte(m); if(/^img:(foli|fan|fandry|o_frond|o_leaf|o_shade|o_weep):/.test(m.name)){leafy(m,/fr|fan/.test(m.name)?.05:.035); m.transparent=false;m.depthWrite=true;m.alphaTest=.38;m.alphaToCoverage=true;m.side=THREE.DoubleSide;m.roughness=.75} if(/^img:spray/.test(m.name)){m.side=THREE.DoubleSide;m.depthWrite=false;m.emissive.set('#fff');m.emissiveIntensity=.35}});
  const col=by.COLLIDER; col.removeFromParent(); const cg=new THREE.Group(); cg.add(col); tree.fromGraphNode(cg);
  const loader=new THREE.TextureLoader(), lt={}, bk=new Map(); for(const k in lights){const t=loader.load(lights[k][0],x=>{x.needsUpdate=true}); t.channel=1; t.flipY=false; t.colorSpace=THREE.SRGBColorSpace; t.generateMipmaps=false; t.minFilter=THREE.LinearFilter; lt[k]=t}
  const parts=(o,f)=>o.traverse(m=>m.isMesh&&f(m));
  for(const n in by){const o=by[n]; if(n==='COLLIDER')continue;
    if(n.startsWith('T|')){o.removeFromParent();continue}
    parts(o,m=>{const t=m.material.transparent; m.castShadow=!t; m.receiveShadow=!t});
    const s=/^(\d)_(\w+)\|/.exec(n); if(s&&s[2]==='Stuff')furn[+s[1]].push(o);
    if(/\|(o_)?water$/.test(n)||/^(o_)?water$/.test(o.material?.name))parts(o,m=>{m.material=/o_water/.test(n+m.material.name)?rillMat:waterMat; const b=new THREE.Box3().setFromObject(m); waters.push({b,y:b.max.y})});
    const at=o.userData.atlas; if(at&&lt[at])parts(o,m=>{if(!m.geometry.attributes.uv1)return; const q=m.material.name, k=at+q; if(!bk.has(k))bk.set(k,baked(m.material,lt[at],lights[at][1],SHINY[q])); m.material=bk.get(k)})}
  for(const d of data.dyn){const o=by[d.n]; if(!o)continue; const e={...d,o,t:0}; parts(o,m=>{m.castShadow=false});
    if(d.k==='cab')cabParts.push(o); else if(d.k==='cabpanel'){cabParts.push(o);press.push({o,k:'panel'})} else if(d.k==='mirror'){o.visible=false; const m=new Reflector(new THREE.PlaneGeometry(2.2,1.22),{textureWidth:1024,textureHeight:568,clipBias:.003,color:0xe9eeee}); m.rotation.y=0; m.position.set(CX,1.61,-17.035); const g=new THREE.Group(); g.add(m); sc.add(g); mirror=m; cabParts.push(g)} else if(d.k==='cabind'||d.k==='ind'){if(d.k==='cabind')cabParts.push(o); parts(o,m=>{m.material=new THREE.MeshBasicMaterial({map:itx,side:THREE.DoubleSide,toneMapped:false}); const u=m.geometry.attributes.uv; for(let i=0;i<u.count;i++)u.setY(i,1-u.getY(i))})}
    else if(d.k==='cabdoor')cabDoors.push(e); else if(d.k==='call')press.push({o,k:'call',fl:d.fl}); else if(d.g)liftDoors[+d.g.slice(4)].push(e); else {dyn.push(e); if(d.man)press.push({o,k:'door',d:e})}}
  parts(by['T|snack'],m=>{if(/^(glass|lamp|cooler|gloss|black|scr|steel)$/.test(m.material.name))return; m.material=m.material.clone(); m.material.emissive.copy(m.material.color); m.material.emissiveIntensity=.38});
  // leaves catch light like one round crown, and the inside of the crown is darker
  for(const [n,z,R0] of [['tree',2.3,1.35],['palm',6.3,1.7],['o_tree',4.4,2.9],['o_weep',4.2,2.8],['o_orch',1.8,1.3],['o_shrub',.1,.75],['o_hedge',.3,.9],['o_bush',.2,.85],['o_bushf',.2,.8],['o_bushg',.5,1.05],['o_thuja',.4,.5]].flatMap(a=>[a,[a[0]+'~lo',a[1],a[2]]]).filter(a=>by['T|'+a[0]]))parts(by['T|'+n],m=>{if(!/^img:(o_|fan)/.test(m.material.name))return; const g=m.geometry,p=g.attributes.position,N=new Float32Array(p.count*3),C=new Float32Array(p.count*3),v=new THREE.Vector3(); for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.y-=z; const r=v.length(); v.normalize(); if(n.startsWith('palm'))v.set(v.x*.6,Math.max(v.y,0)+.5,v.z*.6).normalize(); if(!n.startsWith('palm')){const gn=g.attributes.normal,k=gn.getX(i)*v.x+gn.getY(i)*v.y+gn.getZ(i)*v.z<0?-.55:.55; v.set(v.x+gn.getX(i)*k,v.y+gn.getY(i)*k+.3,v.z+gn.getZ(i)*k).normalize()} N.set([v.x,v.y,v.z],i*3); const c=n.startsWith('palm')?.45+.55*Math.min(1,r/1.7):(.42+.58*Math.min(1,Math.max(0,(r/R0-.35)/.6)))*(.8+.2*v.y); C.set([c,c,c],i*3)} g.setAttribute('normal',new THREE.BufferAttribute(N,3)); g.setAttribute('color',new THREE.BufferAttribute(C,3)); m.material.vertexColors=true});
  const gr={}; for(const i of data.inst)(gr[i[0]+'|'+i[1]]??=[]).push(i); const q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),one=new THREE.Vector3(1,1,1);
  for(const k in gr){const [n,l]=k.split('|'), A=gr[k], ms=A.map(a=>new THREE.Matrix4().compose(new THREE.Vector3(a[2],a[4],-a[3]),q.setFromAxisAngle(up,a[5]*D2R),one.setScalar(a[6]??1)));
    const make=(src,cap)=>{const made=[]; src.updateMatrixWorld(true); parts(src,m=>{const im=new THREE.InstancedMesh(m.geometry,m.material,cap); for(let i=0;i<cap;i++)im.setMatrixAt(i,ms[i]); const t=m.material.transparent; im.castShadow=!t&&!/^(o_house|tube|disc|ring|sqlamp|spot|boxbaf|baf|star|framelamp)/.test(n); im.receiveShadow=!t; sc.add(im); made.push(im); if(+l<4)furn[+l].push(im)}); return made};
    const lo=by['T|'+n+'~lo']; if(lo){const tr=TREES[n], cap=Math.min(A.length,tr?tr[2]:70), g={hi:make(by['T|'+n],cap),lo:make(lo,A.length),m:ms,p:A.map(a=>[a[2],a[4]+(tr?tr[0]*(a[6]??1):0),-a[3]]),cap,d:tr?tr[1]:n==='imac'?4.2:5,r:tr?tr[3]:1.1,c:tr&&A.map((a,i)=>{const u=(i*.618)%1,w=(i*.755)%1;return new THREE.Color(.84+.3*u,.9+.2*w,.82+.25*u*w)})}; if(g.c)for(const o of[...g.hi,...g.lo])for(let i=0;i<o.count;i++)o.setColorAt(i,g.c[i]); for(const o of[...g.hi,...g.lo]){o.frustumCulled=false;o.instanceMatrix.setUsage(THREE.DynamicDrawUsage)} for(const o of g.hi)o.castShadow=false; lods.push(g)}
    else{const made=make(by['T|'+n],A.length); made.forEach(o=>o.computeBoundingSphere()); if(n==='jet'||n==='o_jet'){n==='jet'?fountains(A,jetU,.95,1.9,DROPS,.1):fountains(A,rillU,.35,.25,DROPS/3,.05); made.forEach(o=>{if(/spray/.test(o.material.name))o.visible=false})}}}
  sound.setup(data,dyn,$('#snd'));
  for(let k=0;k<4;k++){const r=new THREE.Mesh(new THREE.RingGeometry(.082,.094,40),new THREE.MeshBasicMaterial({color:'#ffb020',side:THREE.DoubleSide,toneMapped:false})); r.position.set(CX+.86,0,-14.822); r.rotation.y=Math.PI; r.visible=false; sc.add(r); rings.push(r)}
  sc.add(g.scene); lod(true); R.shadowMap.needsUpdate=true; put(PL.Outside); cull(0,-30,0); ready=true; window.T.ready=true; $('#go').disabled=false; $('#go').textContent='Start walking'},oops)).catch(oops);
window.T={sound:sound.S,lookAt:(x,y,z)=>{const c=cam.position; yaw=Math.atan2(-(x-c.x),-(z-c.z)); pitch=Math.atan2(y-c.y,Math.hypot(x-c.x,z-c.z))},sc,cam,press,Q,U,ZONES,envs,pick,click,act,put,step,draw,PL,L,call,dyn,R,pause:false,go,aim:(x,y)=>{yaw=Math.atan2(-(x-me.start.x),(y+me.start.z))},pos:()=>[me.start.x,-me.start.z,me.start.y-r],view:(x,y,z,h,p)=>{cam.position.set(x,z,-y);cam.rotation.set(p*D2R,h*D2R,0);render()}};
loop();
