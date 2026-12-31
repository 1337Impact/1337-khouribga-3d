// TEMPORARY, for New Year's Eve 2026: a tree as high as the school, a countdown and fireworks at midnight in Khouribga. Everything ends by itself at OVER.
// To remove it, delete this file, newyear.py, audio/newyear*.mp3 and test_newyear.js, and take newyear out of app2.js, test.mjs, CLAUDE.md and CREDITS.md. Then run bash pack2.sh and copy out/site to site.
// Everybody sees the same show at the same moment: it follows from the clock of the server and from SHELLS, so nothing goes over the network.
// ?newyear=-30 after the address starts 30 seconds before midnight, as soon as you press Start walking. With &time=00:00 the sky is dark too.
import * as THREE from 'three';
import * as files from './files.js';
import * as sky from './sky.js';
import * as mix from './mix.js';
export const T0=Date.UTC(2027,0,1), OVER=Date.UTC(2027,0,2), SHOW=178, TEASE=16;   // Khouribga is at UTC+0 since September 2026. older browsers do not know that, so midnight is a fixed moment. SHOW: seconds of newyear.mp3, TEASE: the short show when you come in
const TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=t=>t*t*(3-2*t);
const seed=s=>()=>{s=s+0x6D2B79F5|0; let t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296};
const calm=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- the clock
let app=null, off=0; const TRY=(()=>{const v=new URLSearchParams(globalThis.location?.search??'').get('newyear'); return v!==null&&v!==''&&Number.isFinite(+v)?T0+v*1000-Date.now():null})();
let forced=TRY, held=TRY===null?null:(TRY+Date.now()-T0)/1000; const wrap=x=>((x+2**31)%2**32+2**32)%2**32-2**31;   // the server sends its time without the upper digits
const clock=()=>{if(held!==null)return T0+held*1000; if(forced!==null)return Date.now()+forced; if(app?.live())off=wrap(app.net.now()-Date.now()%2**32); return Date.now()+off};
export const since=()=>(clock()-T0)/1000, over=()=>clock()>=OVER;   // seconds after midnight, before it less than 0

// ---------------------------------------------------------------- the tree
export const TREE={x:-3.7,y:-15,tall:16,r:4.7,low:2.7}, PILES=[[-3.7,-15,1.75],[-5.914,-17.586,.62],[-8.08,-12.104,.62]];   // plan metres. tall is the top of the wall around the roof, RIM in build.py, and the star stands above it. the gifts at the last two places hide where two palms still stop you
const night={value:0}; let tree=null, lights=null, star=null, hidden=[];
// a branch of a fir from above, drawn once: twigs with needles on both sides
function branch(){const S=256, c=document.createElement('canvas'), g=c.getContext('2d'), R=seed(5); c.width=c.height=S; g.lineCap='round';
  const twig=(x,y,a,len,w)=>{const n=Math.round(len/2.1), dx=Math.sin(a), dy=-Math.cos(a); g.strokeStyle='#4a3a22'; g.lineWidth=w; g.beginPath(); g.moveTo(x,y); g.lineTo(x+dx*len,y+dy*len); g.stroke();
    for(let i=0;i<n;i++){const k=i/n, px=x+dx*len*k, py=y+dy*len*k, l=(15-6*k)*(.75+.5*R()); for(const s of [-1,1]){const b=a+s*(.75+.35*R()), v=.62+.38*R(); g.strokeStyle=`rgb(${40*v|0},${(104+34*k)*v|0},${56*v|0})`; g.lineWidth=2.1; g.beginPath(); g.moveTo(px,py); g.lineTo(px+Math.sin(b)*l,py-Math.cos(b)*l); g.stroke()}}};
  for(let i=0;i<7;i++)for(const s of [-1,1]){const y=236-i*29; twig(128,y,s*(1.02-.05*i),112-i*12,3)} twig(128,254,0,244,5);
  const m=new THREE.CanvasTexture(c); m.colorSpace=THREE.SRGBColorSpace; m.anisotropy=app.aniso; return m}
// how far the branches reach at a height. they come in layers, and each one hangs over the next
const LAYERS=12, wide=(h,k=1)=>{const t=clamp((h-TREE.low)/(TREE.tall-TREE.low),0,1), f=(t*LAYERS)%1; return TREE.r*Math.pow(1-t,.88)*(1-.2*f*k)+.12};
function plantTree(){const g=new THREE.Group(), R=seed(1337), H=TREE.tall, P=[], N=[], U=[], C=[], I=[], add=(m,shade=true)=>{m.castShadow=shade; g.add(m); return m};
  const n=app.lean?1500:2300, out=new THREE.Vector3(), side=new THREE.Vector3(), dir=new THREE.Vector3(), v=new THREE.Vector3(), nn=new THREE.Vector3();
  for(let i=0;i<n;i++){const row=Math.floor(LAYERS*(1-Math.sqrt(1-(i+.5)/n*.992))), t=(row+.04+.5*R())/LAYERS, h=TREE.low+t*(H-TREE.low), a=i*2.39996+R()*.5, reach=wide(TREE.low+(row+.02)/LAYERS*(H-TREE.low))*(.86+.2*R()), long=Math.min(reach*.95,1.15+.95*(1-t))*(.85+.3*R()), w=long*.44;
    const droop=.34+.25*R(); out.set(Math.cos(a),0,Math.sin(a)); dir.set(out.x,-droop,out.z).normalize(); side.set(-out.z,(R()-.5)*.7,out.x).normalize(); const r0=reach-long*Math.cos(droop), y0=h+droop*long*.75, base=P.length/3;
    for(let k=0;k<3;k++)for(const s of [-1,1]){const f=k/2; v.copy(out).multiplyScalar(r0).addScaledVector(dir,long*f).addScaledVector(side,s*w); v.y+=y0+.14*long*f*f-.07*long*(s?1:0); P.push(v.x,v.y,v.z); nn.set(out.x,.75,out.z).addScaledVector(side,s*.35).normalize(); N.push(nn.x,nn.y,nn.z); U.push(s*.5+.5,f); const c=(.4+.8*f)*(.75+.45*R()); C.push(c,c,c)}
    for(let k=0;k<2;k++){const b=base+k*2; I.push(b,b+1,b+2,b+1,b+3,b+2)}}
  const leaf=new THREE.BufferGeometry(); leaf.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); leaf.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); leaf.setAttribute('uv',new THREE.Float32BufferAttribute(U,2)); leaf.setAttribute('color',new THREE.Float32BufferAttribute(C,3)); leaf.setIndex(I);
  // at night the many small lamps of the tree light its own branches
  const green=new THREE.MeshStandardMaterial({map:branch(),alphaTest:.36,alphaToCoverage:true,side:THREE.DoubleSide,vertexColors:true,roughness:.85,envMapIntensity:.5,emissive:'#ffb765',emissiveIntensity:0}); green.emissiveMap=green.map; g.userData.green=green; add(new THREE.Mesh(leaf,green));
  // a dark heart, so you never look through it, and the trunk
  const heart=[]; for(let i=0;i<=LAYERS*2;i++){const h=TREE.low+.55+i/(LAYERS*2)*(H-TREE.low-1); heart.push(new THREE.Vector2(Math.max(.02,wide(h,2)*.6-.1),h))} heart.unshift(new THREE.Vector2(.2,TREE.low+.75)); add(new THREE.Mesh(new THREE.LatheGeometry(heart,20),new THREE.MeshStandardMaterial({color:'#0f2415',roughness:1,envMapIntensity:.3,side:THREE.DoubleSide})),false);
  const trunk=new THREE.CylinderGeometry(.3,.46,TREE.low+1.6,14); trunk.translate(0,(TREE.low+1.6)/2-.05,0); add(new THREE.Mesh(trunk,new THREE.MeshStandardMaterial({color:'#5a3f29',roughness:1})));
  // the baubles, on the tips of the layers
  const balls=new THREE.InstancedMesh(new THREE.SphereGeometry(1,app.lean?12:18,app.lean?8:12),new THREE.MeshStandardMaterial({roughness:.2,metalness:.5}),190), m4=new THREE.Matrix4(), col=new THREE.Color(), HUES=['#7fe06a','#c3161f','#e0a326','#7fe06a','#d8dfe6','#c3161f'];
  for(let i=0;i<190;i++){const row=Math.min(LAYERS-1,Math.floor(LAYERS*(1-Math.sqrt(1-(i+.5)/190)))), h=TREE.low+(row+.03)/LAYERS*(H-TREE.low), a=i*2.39996+.7, s=(.15+.1*R())*(1-.35*row/LAYERS), r=wide(h)*.98; m4.makeScale(s,s,s).setPosition(Math.cos(a)*r,h-.12-.25*R(),Math.sin(a)*r); balls.setMatrixAt(i,m4); balls.setColorAt(i,col.set(HUES[i%HUES.length]))} balls.computeBoundingSphere(); balls.material.onBeforeCompile=s=>{s.uniforms.uNight=night; s.fragmentShader='uniform float uNight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*uNight*(.35+.65*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.));')}; balls.material.customProgramCacheKey=()=>'bauble'; add(balls,false);
  // the star, seen from everywhere: two of them, crosswise
  const s=new THREE.Shape(); for(let i=0;i<10;i++){const r=i%2?.42:1.05, a=i*Math.PI/5; s[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)} s.closePath(); const sg=new THREE.ExtrudeGeometry(s,{depth:.1,bevelEnabled:true,bevelSize:.05,bevelThickness:.1,bevelSegments:1}); sg.translate(0,0,-.05);
  star=new THREE.Group(); const gold=new THREE.MeshStandardMaterial({color:'#f3bb3c',emissive:'#ffb52e',emissiveIntensity:.35,roughness:.3,metalness:.5}); for(const a of [0,Math.PI/2]){const q=new THREE.Mesh(sg,gold); q.rotation.y=a; star.add(q)} star.position.y=H+.75; star.userData.gold=gold; g.add(star);
  // the gifts. each one is a box with two ribbons and a bow
  const box=new THREE.BoxGeometry(1,1,1).translate(0,.5,0), gifts=[], PAPER=['#b3202a','#1f7a4d','#e9e2d0','#24408a','#d59a2b','#7a2f86'], BAND=['#f0d9a0','#e8e4da','#b3202a','#e9c35a','#f4efe4','#e9e2d0']; let k=0;
  const gift=(x,z,w,h,d,a,y=0)=>gifts.push({x,y,z,w,h,d,a,c:k++%PAPER.length});
  for(let i=0;i<13;i++){const a=i/13*TAU+R()*.3, r=.95+.42*(i%2), w=.42+.3*R(); gift(Math.cos(a)*r,Math.sin(a)*r,w,.3+.42*R(),w*(.8+.4*R()),R()*3)}
  for(const [x,y] of PILES.slice(1)){const X=x-TREE.x, Z=TREE.y-y; gift(X,Z,.95,.62,.9,.4); gift(X+.06,Z-.04,.6,.45,.58,1.1,.62); gift(X-.03,Z+.05,.34,.3,.34,.2,1.07); gift(X+.62,Z+.42,.45,.38,.5,.9); gift(X-.55,Z+.5,.5,.3,.4,2)}
  const paper=new THREE.InstancedMesh(box,new THREE.MeshStandardMaterial({roughness:.5}),gifts.length), band=new THREE.InstancedMesh(box,new THREE.MeshStandardMaterial({roughness:.35,metalness:.2}),gifts.length*2), knot=new THREE.InstancedMesh(new THREE.TorusGeometry(.5,.2,6,12).rotateX(Math.PI/2.6),band.material,gifts.length*2), q=new THREE.Quaternion(), up=new THREE.Vector3(0,1,0), at=new THREE.Vector3(), sz=new THREE.Vector3();
  gifts.forEach((o,i)=>{q.setFromAxisAngle(up,o.a); at.set(o.x,o.y,o.z); paper.setMatrixAt(i,m4.compose(at,q,sz.set(o.w,o.h,o.d))); paper.setColorAt(i,col.set(PAPER[o.c])); col.set(BAND[o.c]); band.setMatrixAt(i*2,m4.compose(at,q,sz.set(o.w*.16,o.h*1.012,o.d*1.02))); band.setMatrixAt(i*2+1,m4.compose(at,q,sz.set(o.w*1.02,o.h*1.012,o.d*.16))); band.setColorAt(i*2,col); band.setColorAt(i*2+1,col);
    for(const e of [0,1]){at.set(o.x+(e?.5:-.5)*o.w*.2*Math.cos(o.a),o.y+o.h*1.04,o.z-(e?.5:-.5)*o.w*.2*Math.sin(o.a)); knot.setMatrixAt(i*2+e,m4.compose(at,q,sz.setScalar(o.w*.22))); knot.setColorAt(i*2+e,col)}});
  for(const o of [paper,band,knot]){o.computeBoundingSphere(); o.receiveShadow=true; add(o)}
  // the light on the ground is baked without the tree, so it brings a soft shadow, and at night a warm shine
  const disc=(stops,r,o)=>{const c=document.createElement('canvas'), x=c.getContext('2d'); c.width=c.height=128; const f=x.createRadialGradient(64,64,2,64,64,64); for(const [p,s] of stops)f.addColorStop(p,s); x.fillStyle=f; x.fillRect(0,0,128,128); const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-10,polygonOffsetUnits:-10,...o})); m.rotation.x=-Math.PI/2; m.position.y=.03; g.add(m); return m};
  disc([[0,'#000c'],[.35,'#0007'],[.75,'#0003'],[1,'#0000']],TREE.r*1.25,{}).renderOrder=1; g.userData.shine=disc([[0,'#ffb35cff'],[.5,'#ffa34a66'],[1,'#ffa34a00']],TREE.r*2.3,{blending:THREE.AdditiveBlending,opacity:0}); g.userData.shine.renderOrder=2;
  // the lamps: a chain that winds from the top to the bottom, and the shine of the star
  const L=app.lean?620:980, lp=new Float32Array((L+1)*3), look=new Float32Array((L+1)*4); for(let i=0;i<L;i++){const t=Math.sqrt((i+.5)/L), h=H-.35-t*(H-.35-TREE.low), a=t*TAU*17+R()*.12, r=wide(h)*(.97+.09*R()); lp.set([Math.cos(a)*r,h+(R()-.5)*.24,Math.sin(a)*r],i*3); const c=i%9===4?[.42,1,.3]:i%9===8?[1,.28,.18]:[1,.62,.26]; look.set([...c,R()],i*4)} lp.set([0,H+.75,0],L*3); look.set([1,.66,.22,2],L*4);
  const pg=new THREE.BufferGeometry(); pg.setAttribute('position',new THREE.BufferAttribute(lp,3)); pg.setAttribute('look',new THREE.BufferAttribute(look,4));
  lights=new THREE.Points(pg,glowing({uT:{value:0},uOn:{value:0}},`attribute vec4 look; uniform float uH,uT,uOn,uShow; varying vec3 vC; varying float vA; void main(){vec4 p=modelViewMatrix*vec4(position,1.); float d=length(p.xyz), big=step(1.5,look.w); p.xyz*=1.-min(mix(.12,1.2,big)/max(d,.5),.5); gl_Position=projectionMatrix*p; float s=mix(.34,5.5,big)*uH*projectionMatrix[1][1]*.5/max(.3,-p.z); gl_PointSize=uShow*clamp(s,2.2,700.); vA=0.;
    float w=.72+.28*sin(uT*(1.1+2.*fract(look.w*7.3))+look.w*40.); vC=look.rgb*uOn*w*mix(3.4,.9*uOn,big)*min(1.,.25+s/7.);}`)); lights.position.set(TREE.x,0,-TREE.y); lights.renderOrder=4;
  g.position.set(TREE.x,app.floor(TREE.x,TREE.y),-TREE.y); lights.position.y=g.position.y; g.name='newyear'; tree=g; app.sc.add(g,lights)}
// round points that shine. by day a colour covers the sky behind it, or nobody would see it
function glowing(uniforms,vertexShader,soft='float e=(1.-r)*(1.-r); vec3 c=vC*(1.6*smoothstep(.42,.1,r)+.55*e);'){return new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{uH:{value:600},uShow:{value:1},...uniforms},vertexShader,fragmentShader:`varying vec3 vC; varying float vA; void main(){float r=length(gl_PointCoord*2.-1.); if(r>1.)discard; ${soft} gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.a=clamp(vA*(1.-smoothstep(.45,1.,r)),0.,1.);}`,userData:{disco:true}})}
// the small map and the surroundings that shiny things mirror are kept for long, so no light may get into them
const buf=new THREE.Vector2(); function sized(o){o.frustumCulled=false; o.onBeforeRender=(r,s,cam)=>{const t=r.getRenderTarget(), u=o.material.uniforms; u.uH.value=t?t.height:r.getDrawingBufferSize(buf).y; u.uShow.value=cam.isPerspectiveCamera&&!(cam.fov===90&&cam.aspect===1)?1:0; o.material.uniformsNeedUpdate=true}; return o}
const NEVER={visible:false};
// two palms and a few bushes stand where the branches are. they come back when the tree goes
function clear(){for(const g of app.lods)if(/^(palm|o_shrub)$/.test(g.name))g.p.forEach((p,i)=>{const d=Math.hypot(p[0]-TREE.x,p[2]+TREE.y); if(d<(g.name==='palm'?5.6:3.2)){hidden.push([g,i,g.on[i]]); g.on[i]=NEVER}})}
// how far to step back out of the gifts, like block() in signs.js. x, y, z of three.js
export function block(x,y,z,r){if(!tree)return null; for(const [a,b,c] of PILES){const dx=x-a, dz=z+b, d=Math.hypot(dx,dz), m=r+c; if(d<m&&d>1e-4&&y<2)return [dx/d*(m-d),dz/d*(m-d)]} return null}
export const boxes=(x,z)=>tree?PILES.filter(p=>Math.abs(p[0]-x)<8&&Math.abs(p[1]+z)<8).map(([a,b,c])=>[a-c*.8,-b-c*.8,0,a+c*.8,-b+c*.8,3]):[];   // for the cars

// ---------------------------------------------------------------- the fireworks
// a shell: when it bursts, where beside the middle of the show, how wide, what kind, two colours. kinds: 0 a ball, 1 a ring, 2 a willow of gold, 3 a palm, 4 a ball that crackles, 5 a ball of two colours
const COL={red:[1,.13,.1],green:[.2,1,.28],gold:[1,.6,.16],blue:[.18,.42,1],violet:[.7,.22,1],white:[1,.9,.75],cyan:[.15,.9,1],pink:[1,.3,.6],lime:[.55,1,.25]}, HUE=Object.values(COL);
const RISE=1.5, LIFE=5.4, K=24, FROM=6;   // seconds from the ground to the burst, how long the longest burst lives, how many shells the graphics card knows at once, and the height of the roofs where they start
function list(from,to,every,s,{high=[32,54],r=[11,17],wide=42}={}){const R=seed(s), A=[]; for(let t=from,i=0;t<to;t+=every(t)*(.7+.6*R()),i++){const kind=[0,5,1,0,4,3,2,5][Math.floor(R()*8)], a=HUE[Math.floor(R()*HUE.length)], b=HUE[Math.floor(R()*HUE.length)]; A.push({t,x:(R()*2-1)*wide,y:R()*34-6,z:high[0]+R()*(high[1]-high[0]),r:(r[0]+R()*(r[1]-r[0]))*(kind===2?1.15:1),kind,a:kind===2?COL.gold:a,b:kind===2?COL.white:kind===4?COL.white:b,s:R()})} return A}
const fan=(t,n,kind,a,b,z=40,r=10)=>Array.from({length:n},(_,i)=>({t:t+Math.abs(i-(n-1)/2)*.12,x:(i-(n-1)/2)*(76/n),y:8,z:z+5*Math.cos((i-(n-1)/2)/n*3),r,kind,a,b,s:i/n}));
const sorted=A=>A.sort((p,q)=>p.t-q.t), more=calm?2.2:1;
// it follows the song: 4 bars of bells, the slow verse, then faster and faster, and the last big chords at 163 seconds
export const SHELLS=sorted([...fan(.05,5,2,COL.gold,COL.white,46,14),...list(7,46,()=>2.1*more,11),...fan(48,5,0,COL.green,COL.lime),...list(50,85,()=>1.35*more,12),...fan(86.4,5,5,COL.red,COL.green),...list(88,123,()=>1.05*more,13),...fan(124.8,7,1,COL.cyan,COL.blue),...list(127,150,()=>.85*more,14),...list(150,162,()=>.42*more,15,{r:[13,19]}),...fan(163.2,7,2,COL.gold,COL.white,48,15),...fan(165.6,5,4,COL.white,COL.gold,44,15),...fan(168,7,2,COL.gold,COL.white,52,18),...fan(168.7,5,0,COL.green,COL.white,40,13)]);
export const HELLO=sorted([{t:1.7,x:0,y:0,z:44,r:14,kind:5,a:COL.green,b:COL.gold,s:.2},{t:3.6,x:-24,y:4,z:38,r:12,kind:0,a:COL.red,b:COL.gold,s:.5},{t:4.3,x:22,y:6,z:42,r:12,kind:4,a:COL.blue,b:COL.white,s:.7},{t:6.6,x:-8,y:10,z:50,r:14,kind:1,a:COL.pink,b:COL.violet,s:.1},{t:8.2,x:16,y:0,z:46,r:15,kind:2,a:COL.gold,b:COL.white,s:.4},{t:10,x:-18,y:2,z:43,r:13,kind:5,a:COL.cyan,b:COL.violet,s:.8},...fan(11.6,3,2,COL.gold,COL.white,48,15)]);
let fire=null, words=null, uA,uB,uC; const spot=new THREE.Vector3(), used=new Int32Array(K).fill(-1);
function powder(){const n=app.lean?110:230, trail=app.lean?4:6, puffs=5, one=n*trail+puffs+1+12, P=new Float32Array(K*one*3), A=new Float32Array(K*one*4), R=seed(77); let j=0;
  for(let k=0;k<K;k++){const put=(x,y,z,lag,rnd,cls)=>{P.set([x,y,z],j*3); A.set([k,lag,rnd,cls],j*4); j++};
    for(let i=0;i<n;i++){const y=1-2*(i+.5)/n, r=Math.sqrt(1-y*y), a=i*2.39996, q=R(), e=.09, X=r*Math.cos(a)+e*(R()-.5), Y=y+e*(R()-.5), Z=r*Math.sin(a)+e*(R()-.5); for(let l=0;l<trail;l++)put(X,Y,Z,l*5/trail,q,0)}
    for(let i=0;i<puffs;i++){const a=i/puffs*TAU; put(Math.cos(a)*.5,R()-.5,Math.sin(a)*.5,0,R(),1)} put(0,0,0,0,0,2); for(let i=0;i<12;i++)put(0,0,0,i,R(),3)}
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setAttribute('a',new THREE.BufferAttribute(A,4)); const four=()=>Array.from({length:K},()=>new THREE.Vector4(0,0,0,99)); uA={value:four()}; uB={value:four()}; uC={value:four()};
  fire=sized(new THREE.Points(g,glowing({uA,uB,uC,uDay:{value:0},uCalm:{value:calm?1:0}},`attribute vec4 a; uniform vec4 uA[${K}],uB[${K}],uC[${K}]; uniform float uH,uShow,uDay,uCalm; varying vec3 vC; varying float vA;
   float hash(float n){return fract(sin(n)*43758.5453);}
   void main(){int i=int(a.x+.5); vec4 A=uA[i], B=uB[i], C=uC[i]; float age=A.w, kind=floor(C.w), sd=fract(C.w)*50., q=a.z, size=0., lum=0., cover=0.; vec3 p=A.xyz, c=B.rgb;
    if(a.w<.5){float t=age-a.y*(kind==2.?.085:.045);
     if(t>0.&&age<${LIFE.toFixed(1)}){vec3 d=position; float v=.88+.24*q, life=2.5+.8*q, g=1.1;
      if(kind==1.){float w=q*6.28318, y=(hash(sd)-.5)*1.6; vec3 n=normalize(vec3(hash(sd+1.)-.5,.55,y)), u=normalize(cross(n,vec3(0.,0.,1.))); d=u*cos(w)+cross(n,u)*sin(w); v=1.+.05*hash(q*91.);}
      if(kind==2.){v=.62+.42*q; life=4.1+1.1*q; g=2.;}
      if(kind==3.){float k=floor(q*13.), y=.15+.8*hash(k+sd), w=k*2.39996+sd; d=normalize(vec3(cos(w)*sqrt(1.-y*y),y,sin(w)*sqrt(1.-y*y))+(position*.035)); v=.45+.65*hash(q*57.); life=3.2;}
      float far=(1.-exp(-2.1*t))*v; p+=d*B.w*far; p.y-=g*t*t*.9*(1.-.35*smoothstep(2.,5.,t)); float f=clamp(1.-t/life,0.,1.);
      lum=pow(f,1.2)*(1.-a.y*.17)*step(age,life+.5); size=mix(.6,1.15,f)*(1.-a.y*.1); if(kind==2.)size*=.72;
      if(kind==5.&&hash(q*13.7)>.5)c=C.rgb; if(kind==0.||kind==1.||kind==4.)c=mix(B.rgb,C.rgb,smoothstep(.35,.7,t/life));
      if(kind==4.&&uCalm<.5&&t>1.1){float w=hash(floor(age*15.)+q*317.); lum*=.35+2.2*step(.72,w);}
      c=mix(c,vec3(1.,.95,.85),exp(-t*4.5)*.85); lum*=3.*mix(.4,1.,smoothstep(.0,.5,t)); cover=lum*uDay*.8;}
    }else if(a.w<1.5){if(age>.15&&age<${LIFE.toFixed(1)}){float f=age/${LIFE.toFixed(1)}; p+=position*B.w*(.5+.5*f)+vec3(age*1.1,-.5*age,0.); size=B.w*(.75+.7*f); float s=smoothstep(.0,.12,f)*pow(1.-f,1.4); c=mix(B.rgb*.05,vec3(.82,.83,.86),uDay); lum=s*mix(.09,.24,uDay); cover=s*mix(.0,.26,uDay);}
    }else if(a.w<2.5){if(age>0.&&age<1.4){size=B.w*2.6; lum=.34*smoothstep(0.,.09,age)*pow(1.-age/1.4,2.)*(1.-.6*uDay)*(1.-.5*uCalm); c=mix(c,vec3(1.,.9,.7),.4);}
    }else{float t=age-a.y*.035; if(t<0.&&t>-${RISE.toFixed(1)}){float f=1.+t/${RISE.toFixed(1)}, h=1.-(1.-f)*(1.-f); p.y=mix(${FROM.toFixed(1)},A.y,h); p.x+=sin(f*5.+sd)*.35*(1.-f); size=.5*(1.-a.y*.06); lum=(1.-a.y*.08)*1.6*smoothstep(0.,.1,f); c=vec3(1.,.72,.36); cover=lum*uDay*.6;}}
    vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; float s=size*uH*projectionMatrix[1][1]*.5/max(.5,-m.z); gl_PointSize=lum>0.004?uShow*clamp(s,1.6,900.):0.; if(lum<=.004)gl_Position=vec4(2.,2.,2.,1.); vC=c*lum*min(1.,.3+s/3.); vA=cover*min(1.,s/2.);}`))); fire.renderOrder=5; fire.visible=false; app.sc.add(fire);
  // the numbers of the countdown and the words, made of sparks
  const W=app.lean?900:1700, g2=new THREE.BufferGeometry(); g2.setAttribute('position',new THREE.BufferAttribute(new Float32Array(W*3),3)); const rnd=new Float32Array(W); for(let i=0;i<W;i++)rnd[i]=R(); g2.setAttribute('rnd',new THREE.BufferAttribute(rnd,1));
  words=sized(new THREE.Points(g2,glowing({uO:{value:new THREE.Vector3()},uR:{value:new THREE.Vector3(1,0,0)},uU:{value:new THREE.Vector3(0,1,0)},uT:{value:0},uL:{value:1},uK:{value:1},uDay:{value:0},uCol:{value:new THREE.Color()}},`attribute float rnd; uniform vec3 uO,uR,uU,uCol; uniform float uT,uL,uK,uH,uShow,uDay; varying vec3 vC; varying float vA; void main(){float s=1.-exp(-uT*9.), e=max(0.,uT-uL); vec2 q=position.xy*(s+e*.2*(rnd-.5))*uK; vec3 p=uO+uR*q.x+uU*q.y; p.y-=e*e*(3.+4.*rnd); p+=uU*sin(uT*3.+rnd*30.)*.04;
    vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; float f=clamp(1.-e/1.3,0.,1.)*smoothstep(0.,.08,uT), d=(.62+.34*rnd)*uK*uH*projectionMatrix[1][1]*.5/max(.5,-m.z); gl_PointSize=f>0.?uShow*max(1.8,d):0.; vC=mix(uCol,vec3(1.,.93,.8),.65*exp(-uT*5.)+.18*rnd)*f*2.4*(.86+.14*sin(uT*7.+rnd*60.)); vA=f*uDay*.95;}`))); words.renderOrder=6; words.visible=false; app.sc.add(words)}
// the letters as strokes, 4 wide and 6 high. sparks at even steps along a line are easier to read than a filled letter
const GLYPH={H:'M0 0V6M4 0V6M0 3H4',A:'M0 6 2 0 4 6M.8 3.9H3.2',P:'M0 6V0H2.4A1.7 1.7 0 0 1 2.4 3.4H0',Y:'M0 0 2 3 4 0M2 3V6',N:'M0 6V0L4 6V0',E:'M4 0H0V6H4M0 3H3.2',W:'M0 0 1.1 6 2 2 2.9 6 4 0',R:'M0 6V0H2.4A1.7 1.7 0 0 1 2.4 3.4H0M2 3.4 4 6',
  0:'M2 0C4.6 0 4.6 6 2 6S-.6 0 2 0',1:'M.8 1.4 2.4 0V6',2:'M.2 1.6C.4-.6 4-.5 3.8 1.9 3.7 3.4 1 4.6 .1 6H4',3:'M.3 .9C1.4-.6 3.8-.1 3.7 1.5 3.6 2.7 2.6 2.9 1.7 2.9 2.8 2.9 4 3.2 3.9 4.5 3.8 6.4 1 6.5 .1 5',4:'M3 6V0L0 4.2H4',5:'M3.7 0H.6L.3 2.7C1.6 1.8 4 2.1 3.9 4.1 3.8 6.4 1 6.4 .1 5.2',6:'M3.4 .1C1.2 .5 .1 2.4 .1 4.1.2 6.6 3.9 6.6 3.9 4.1 3.9 1.8 .8 1.8 .1 4',7:'M0 0H4L1.4 6',8:'M2 2.8C-.4 2.6 0 0 2 0S4.4 2.6 2 2.8C-.8 3-.5 6 2 6S4.8 3 2 2.8',9:'M.6 5.9C2.8 5.5 3.9 3.6 3.9 1.9 3.8-.6 .1-.6 .1 1.9 .1 4.2 3.2 4.2 3.9 2'};
const drawn=new Map(); function letters(text){if(drawn.has(text))return drawn.get(text); const rows=text.split('\n'), one=rows.length===1, k=one?2:.86, A=[], max=words.geometry.attributes.position.count, line=document.createElementNS('http://www.w3.org/2000/svg','path'); let wide=0;
  for(let step=one?.1:.17;;step*=1.12){A.length=0; rows.forEach((row,j)=>{const w=[...row].reduce((n,c)=>n+(c===' '?2.6:5.5),-1.5); wide=Math.max(wide,w*k); let x=-w/2; for(const c of row){if(c===' '){x+=2.6; continue} for(const d of GLYPH[c].split(/(?=M)/)){line.setAttribute('d',d); const L=line.getTotalLength(), n=Math.max(2,Math.round(L/step)); for(let i=0;i<=n;i++){const q=line.getPointAtLength(L*i/n); A.push((x+q.x)*k,((rows.length-1)*4.1-j*8.2+3-q.y)*k)}} x+=5.5}}); if(A.length/2<=max)break}
  const o={n:A.length/2,p:new Float32Array(A.length/2*3),wide}; for(let i=0;i<o.n;i++){o.p[i*3]=A[i*2]; o.p[i*3+1]=A[i*2+1]} drawn.set(text,o); return o}
const SAY=[[.7,6.2,'HAPPY\nNEW YEAR\n2027','#ffc34a'],[86.6,4.2,'1337','#7fe06a'],[125.2,4.2,'2027','#59d8ff'],[169.6,6.5,'HAPPY\nNEW YEAR','#ffc34a']];   // when, how long, what, colour
// the show hangs over the school, or in front of the student residence for whoever is there
const home=()=>app.cam.position.z>180, middle=()=>home()?spot.set(118,0,392):spot.set(21,0,-8);
const right=new THREE.Vector3(), up=new THREE.Vector3(), to=new THREE.Vector3(), UP=new THREE.Vector3(0,1,0);
const sign=()=>{middle(); if(home())spot.y=29; else {spot.y=23.5; spot.z=16} return spot}; let text='';   // the words hang in front of the school, or its red tower cuts them
 function write(t){const s=since(); let now=null, age=0, len=0, hue=''; if(t!==null){if(s>=-10&&s<0){const n=Math.ceil(-s); now=String(n); age=s+n; len=.72; hue=n<4?'#ff5a3c':'#ffd27a'} else for(const [a,l,w,c] of SAY)if(s>=a&&s<a+l+1.3){now=w; age=s-a; len=l; hue=c}}
  if(!now){words.visible=false; text=''; return} const o=letters(now), u=words.material.uniforms; if(text!==now){text=now; const at=words.geometry.attributes.position; at.array.set(o.p); at.clearUpdateRanges(); at.addUpdateRange(0,o.n*3); at.needsUpdate=true; words.geometry.setDrawRange(0,o.n); u.uCol.value.set(hue)}
  const c=app.cam; u.uO.value.copy(sign()); to.subVectors(u.uO.value,c.position); const d=to.length(); to.divideScalar(d); right.crossVectors(to,UP).normalize(); up.crossVectors(right,to); u.uR.value.copy(right); u.uU.value.copy(up); u.uT.value=age; u.uL.value=len; u.uDay.value=sky.now.sun;
  u.uK.value=Math.min(1.25,1.6*d*Math.tan(c.fov*Math.PI/360)*c.aspect/o.wide); words.visible=true}
// puts the shells that fly now into the graphics card. it works out nothing for a shell that is gone
let cursor=[0,0]; function shoot(A,t,which){let any=false; let i=cursor[which]; if(i>0&&A[i-1]&&A[i-1].t+LIFE>t)i=0; while(i<A.length&&A[i].t+LIFE<t)i++; cursor[which]=i;
  for(;i<A.length&&A[i].t-RISE-.5<t;i++){const o=A[i], k=i%K, id=i+which*1000, a=uA.value[k]; if(A[i+K]&&A[i+K].t-RISE<t)continue; if(used[k]!==id){used[k]=id; const m=middle(); a.set(m.x+o.x,o.z,m.z-o.y,0); uB.value[k].set(...o.a,o.r); uC.value[k].set(...o.b,o.kind+.02+o.s*.9); sing(o,t-o.t,a)} a.w=t-o.t; any=true}
  for(let k=0;k<K;k++)if(used[k]>=0){const id=used[k]-which*1000, o=A[id]; if(id<0||!o||o.t+LIFE<t||o.t-RISE-.5>t){used[k]=-1; uA.value[k].w=99}} return any}
const still=()=>{fire.visible=false; for(let k=0;k<K;k++)if(used[k]>=0){used[k]=-1; uA.value[k].w=99}};

// ---------------------------------------------------------------- the sound. it goes into the desk of sound.js, so its button and its sliders count here too
const got={}, pull=(name)=>{const c=app.sound.ctx; if(!c)return null; if(!got[name]){got[name]={buf:null}; files.get('audio/'+name).then(b=>c.decodeAudioData(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))).then(b=>{got[name].buf=b},e=>{console.warn('no '+name,e); setTimeout(()=>{delete got[name]},15e3)})} return got[name].buf};
let noise=null, song=null, tune=null, desk=null; const loud=()=>mix.level('disco'), open=()=>app.out()?1:.4;
function player(name,t,loop){const c=app.sound.ctx, b=pull(name); if(!b||!c||c.state!=='running')return null; const s=c.createBufferSource(), g=c.createGain(); s.buffer=b; s.loop=loop; g.gain.value=0; s.connect(g); g.connect(app.sound.master); s.start(0,((t%b.duration)+b.duration)%b.duration); return {s,g:g.gain,from:c.currentTime-t,stop(sec=.6){const n=c.currentTime; this.g.cancelScheduledValues(n); this.g.setTargetAtTime(0,n,sec/4); s.stop(n+sec)}}}
function bang(to,t,dur,f,f1,q,v,type='bandpass',att=.004){const c=app.sound.ctx; if(!noise){noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate); const a=noise.getChannelData(0); for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1} const s=c.createBufferSource(), b=c.createBiquadFilter(), g=c.createGain(); s.buffer=noise; s.loop=true; b.type=type; b.Q.value=q; b.frequency.setValueAtTime(f,t); b.frequency.exponentialRampToValueAtTime(f1,t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+att); g.gain.exponentialRampToValueAtTime(1e-4,t+dur); s.connect(b); b.connect(g); g.connect(to); s.start(t,Math.random()*1.5); s.stop(t+dur+.02)}
function hum(to,t,dur,f,f1,v,type='sine',att=.004){const c=app.sound.ctx, o=c.createOscillator(), g=c.createGain(); o.type=type; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f1,t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+att); g.gain.exponentialRampToValueAtTime(1e-4,t+dur); o.connect(g); g.connect(to); o.start(t); o.stop(t+dur+.02)}
const ready=()=>{const S=app.sound, c=S.ctx; if(!c||!S.master||c.state!=='running'||S.quiet)return null; if(!desk||desk.context!==c){desk=c.createGain(); desk.connect(S.master)} return c};
// one shell: a soft whistle, then the bang, as late as sound needs for the way
let last=0; function sing(o,t,at){const c=ready(); if(!c||t>.1)return; const p=app.cam.position, d=Math.hypot(at.x-p.x,at.y-p.y,at.z-p.z), v=clamp(60/(d+20),.1,1)*mix.level('things')*(app.out()?.55:.16), n=c.currentTime, w=n+Math.max(0,-t)+d/343; if(v<.004||home()!==at.z>180)return;
  if(-t>.6&&o.s>.45)hum(desk,n+.1,-t,650+500*o.s,1500+900*o.s,.025*v,'sine',.3); if(w-last<.05)return; last=w; const cut=app.out()?1:.35; hum(desk,w,.55,95,34,1.1*v); bang(desk,w,.75,900*cut,120,.5,1.5*v,'lowpass',.003); bang(desk,w+.03,1.7,320*cut,70,.6,.5*v,'lowpass',.06);
  if((o.kind===4||o.kind===2)&&app.out())for(let i=0;i<(app.lean?8:16);i++)bang(desk,w+.9+Math.random()*1.5,.03,2500+Math.random()*4000,1800,1.5,.3*v*Math.random(),'bandpass',.001)}
let told=-99; function beat(n){const c=ready(); if(!c)return; const t=c.currentTime, v=mix.level('things')*(app.out()?1:.6); hum(desk,t,.5,150,52,.75*v); bang(desk,t,.09,1800,600,.8,.5*v); hum(desk,t+.005,n<4?.5:.28,n<4?880:587,n<4?880:587,.10*v,'triangle')}

// ---------------------------------------------------------------- the line at the top
let chip=null, face='', big=null, bigger='';
function page(){const css=document.createElement('style'); css.textContent=`#ny{position:fixed;left:max(20px,env(safe-area-inset-left));top:calc(20px + var(--in-t));display:none;align-items:center;gap:9px;height:48px;padding:0 18px;border-radius:24px;background:#0a130ecc;box-shadow:0 0 0 1px var(--edge),inset 0 1px 0 #ffffff3d;white-space:nowrap;pointer-events:none;z-index:2}#ny b{font-weight:700;font-variant-numeric:tabular-nums;color:#ffd27a}#ny svg{width:20px;height:20px;color:#ffd27a}.walking #ny.on{display:flex}body:is(.seated,.plays,.gaming,.bagged,.open,.peek,.talks) #ny{display:none}
#ny10{position:fixed;inset:0;display:none;place-items:center;pointer-events:none;z-index:4;font-size:min(42vw,46vh);font-weight:700;color:#ffd27a;text-shadow:0 0 .12em #ff9a2ecc,0 0 .02em #000;font-variant-numeric:tabular-nums}.walking #ny10.on{display:grid}#ny10 span{animation:ny .9s ease-out both}@keyframes ny{0%{opacity:0;transform:scale(1.5)}18%{opacity:.95;transform:none}75%{opacity:.8}100%{opacity:0;transform:scale(.92)}}@media(prefers-reduced-motion:reduce){#ny10 span{animation:none}}
@media(max-width:900px){#ny{height:40px;padding:0 13px;gap:7px;font-size:14px;left:max(14px,env(safe-area-inset-left))}#ny .long{display:none}}.touch #ny{height:40px;padding:0 13px;gap:7px;font-size:14px;left:136px;top:calc(76px + var(--in-t))}.touch #ny .long{display:none}@media(max-aspect-ratio:1/1){#ny,.touch #ny{left:auto;right:12px;top:calc(126px + var(--in-t))}}`; document.head.append(css);
  chip=document.createElement('div'); chip.id='ny'; chip.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 9V3M12 21v-6M9 12H3M21 12h-6M9.9 9.9 5.6 5.6M18.4 18.4l-4.3-4.3M14.1 9.9l4.3-4.3M5.6 18.4l4.3-4.3"/></svg><span></span><b></b>'; big=document.createElement('div'); big.id='ny10'; big.setAttribute('aria-hidden','true'); document.body.append(chip,big)}
const two=n=>String(n).padStart(2,'0');
function label(s){const n=Math.ceil(-s), t=s<0?n>=3600?`${Math.floor(n/3600)}:${two(Math.floor(n/60)%60)}:${two(n%60)}`:`${Math.floor(n/60)}:${two(n%60)}`:'', key=s<0?t:'happy'; if(key!==face){face=key; const w=chip.children[1]; if(s<0)w.innerHTML='Fireworks <span class="long">at midnight </span>in'; else w.textContent='Happy New Year 2027'; chip.lastChild.textContent=t; chip.lastChild.hidden=s>=0; chip.classList.add('on')}
  // the numbers stand in the sky. whoever does not see them there gets them on the screen
  const c=s>=-10&&s<0&&!seen()?String(n):''; if(c!==bigger){bigger=c; big.classList.toggle('on',!!c); if(c){const e=document.createElement('span'); e.textContent=c; big.replaceChildren(e)}}}
const eye=new THREE.Vector3(); function seen(){if(!app.out()||app.busy())return false; eye.copy(sign()).project(app.cam); return eye.z<1&&Math.abs(eye.x)<.85&&Math.abs(eye.y)<.8}

// ---------------------------------------------------------------- running it
let hello=null, minute=false, gone=false, came=false, stray=0;
// you start to walk for the first time. there is a short show for you alone, unless the big one is near
export function enter(){if(!tree||came)return; came=true; if(TRY!==null&&held!==null){forced=T0+held*1000-Date.now(); held=null} const s=since(); if(s<-TEASE-15||s>SHOW)hello=performance.now()/1000; else if(s<0)app.say('The fireworks start in a moment. Look up at the sky')}
export function update(dt){if(!tree||gone)return; if(over())return end(); const s=since(), n=performance.now()/1000; let t=null, A=null, which=0;
  if(hello!==null){t=n-hello; if(t>TEASE+3||s>-RISE-1&&s<SHOW){hello=null; t=null} else {A=HELLO; which=1}}
  if(s>-RISE-1&&s<SHOW+4){t=s; A=SHELLS; which=0}
  const out=!app.under(); fire.visible=A!==null&&shoot(A,t,which)&&out; if(A===null&&fire.visible!==false)still(); if(A===null)for(let k=0;k<K;k++)if(used[k]>=0){still(); break} fire.material.uniforms.uDay.value=sky.now.sun;
  if(out)write(0); else write(null); label(s);
  if(s>=-10&&s<0){const k=Math.ceil(-s); if(k!==told){told=k; beat(k)}}
  if(!minute&&came&&s>-60&&s<-14){minute=true; app.say(app.out()?'The fireworks start in one minute':'The fireworks start in one minute. Go outside or up to the roof')}
  if(s>-75&&s<-12&&n-stray>5){stray=n; pull('newyear'); for(let i=1;i<11;i++)letters(String(i)); for(const w of SAY)letters(w[2])}   // everything is there before it is needed
  // the song
  if(s>=0&&s<SHOW){if(!song)song=player('newyear',s,false); if(song){const c=app.sound.ctx; if(Math.abs(c.currentTime-song.from-s)>.25){song.stop(.2); song=null} else song.g.setTargetAtTime(app.sound.quiet?0:loud()*open()*.8,c.currentTime,.12)}} else if(song){song.stop(); song=null}
  // the music box beside the tree, and for a moment everywhere when you come in
  const c=app.cam.position, d=Math.hypot(c.x-TREE.x,c.z+TREE.y), near=app.out()?.5/(1+(d/9)**2)*(d<45?1:0):0, first=hello!==null?.5*clamp((TEASE-t)/3,0,1):0, v=came&&!(s>-12&&s<SHOW+1)?Math.max(near,first):0;
  if(v>.004){if(!tune)tune=player('newyear_box',first?0:n,true); if(tune){tune.g.setTargetAtTime(app.sound.quiet?0:v*loud(),app.sound.ctx.currentTime,.3); tune.idle=0}} else if(tune&&(tune.idle=(tune.idle??0)+dt)>2){tune.stop(); tune=null} else if(tune)tune.g.setTargetAtTime(0,app.sound.ctx.currentTime,.3);
  // the light of the tree
  const day=sky.now.sun, L=1-day; lights.visible=out; lights.material.uniforms.uT.value=n%1e4; lights.material.uniforms.uOn.value=.2+.8*L; tree.userData.green.emissiveIntensity=.13*L; tree.userData.shine.material.opacity=.42*L; night.value=.5*L; star.userData.gold.emissiveIntensity=.35+1.5*L; star.rotation.y=calm?0:n*.35%TAU}
function end(){gone=true; for(const o of [tree,lights,fire,words]){app.sc.remove(o); o.traverse(q=>{q.geometry?.dispose(); q.material?.map?.dispose(); q.material?.dispose?.()})} tree=null; for(const [g,i,was] of hidden)g.on[i]=was; hidden=[]; chip.remove(); big.remove(); song?.stop(); tune?.stop(); song=tune=null; app.changed()}
// a: sc, cam, aniso, lean, lods, floor(x,y), net, live(), sound (S of sound.js), say, out() are you under the sky, under() are you below the ground, busy() does something cover the picture, changed() after the tree went
export function setup(a){app=a; if(over())return; clear(); plantTree(); sized(lights); powder(); page()}
export const S={get tree(){return tree},get fire(){return fire},get words(){return words},get text(){return text},get used(){return used},get hello(){return hello},get song(){return song},get tune(){return tune},get hidden(){return hidden.length},go(s){held=null; forced=s===null?null:T0+s*1000-Date.now()},hold(s){held=s}};   // for the tests, seconds after midnight: go lets the clock run from there, hold stops it
