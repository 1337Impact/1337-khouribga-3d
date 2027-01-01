// TEMPORARY, for New Year's Eve: a tree as high as the school, a countdown and fireworks at midnight in Khouribga. Everything ends by itself at OVER.
// To use it again, set YEAR to the year that begins, check that Khouribga is still at UTC+0 that night, and look at whether the song in PARTY still plays. Merge it in the last days of December, because the tree stands from the first moment. Then run bash pack2.sh, copy out/site to site and run node test_newyear.js.
// To remove it, delete this file, newyear.py, audio/newyear*.mp3 and test_newyear.js, and take newyear out of app2.js, test.mjs, CLAUDE.md and CREDITS.md. Then run bash pack2.sh and copy out/site to site.
// Everybody sees the same show at the same moment: it follows from the clock of the server and from SHELLS, so nothing goes over the network.
// ?newyear=100 shows the start of the disco. ?newyear=-30 after the address starts 30 seconds before midnight, as soon as you press Start walking. With &time=00:00 the sky is dark too.
import * as THREE from 'three';
import * as files from './files.js';
import * as sky from './sky.js';
import * as mix from './mix.js';
export const YEAR=2028, T0=Date.UTC(YEAR,0,1), OVER=Date.UTC(YEAR,0,2), SHOW=294, TEASE=20;   // Khouribga is at UTC+0 since September 2026. older browsers do not know that, so midnight is a fixed moment. SHOW: seconds of newyear.mp3, TEASE: the short show when you come in
const TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=t=>t*t*(3-2*t);
const seed=s=>()=>{s=s+0x6D2B79F5|0; let t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296};
const calm=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- the clock
let app=null, off=0; const TRY=(()=>{const v=new URLSearchParams(globalThis.location?.search??'').get('newyear'); return v!==null&&v!==''&&Number.isFinite(+v)?T0+v*1000-Date.now():null})();
let forced=TRY, held=TRY===null?null:(TRY+Date.now()-T0)/1000; const wrap=x=>((x+2**31)%2**32+2**32)%2**32-2**31;   // the server sends its time without the upper digits
const clock=()=>{if(held!==null)return T0+held*1000; if(forced!==null)return Date.now()+forced; if(app?.live())off=wrap(app.net.now()-Date.now()%2**32); return Date.now()+off};
export const since=()=>(clock()-T0)/1000, over=()=>clock()>=OVER;   // seconds after midnight, before it less than 0

// ---------------------------------------------------------------- the light of the fireworks on the campus. it goes into the shader pieces of three.js, like the light in disco.js, so it needs no lamp in the scene
const G=new Float32Array(8); THREE.ShaderLib.physical.uniforms.uNY={value:G};   // colour and whether there is any, then where it comes from
THREE.ShaderChunk.lights_physical_pars_fragment+='\nuniform vec4 uNY[2];\n';
THREE.ShaderChunk.opaque_fragment=`#ifdef STANDARD
if(uNY[0].w>0.){vec3 nyP=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz, nyN=(vec4(normal,0.)*viewMatrix).xyz; bool nyIn=nyP.y<15.2&&nyP.y>-9.&&nyP.x>0.&&nyP.x<42.&&nyP.z>-19.&&nyP.z<1.2;   // not in the rooms of the school
  if(!nyIn&&nyP.y>-1.)outgoingLight+=diffuseColor.rgb*uNY[0].rgb*(.12+.88*clamp(dot(nyN,normalize(uNY[1].xyz-nyP)),0.,1.));}
#endif
`+THREE.ShaderChunk.opaque_fragment;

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
function glowing(uniforms,vertexShader,soft='float e=(1.-r)*(1.-r); vec3 c=vC*(1.6*smoothstep(.42,.1,r)+.55*e);',tone='#include <tonemapping_fragment>',more=''){return new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{uH:{value:600},uShow:{value:1},...uniforms},vertexShader,fragmentShader:`${more}varying vec3 vC; varying float vA; void main(){float r=length(gl_PointCoord*2.-1.); if(r>1.)discard; ${soft} gl_FragColor=vec4(c,1.);
  ${tone}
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
// a shell leaves a mortar on the roof of the school, climbs 300 to 500 metres and bursts. most fly away from you at an angle, so you see them above the school without looking straight up. plan metres
// t: when it bursts, up: how long it climbs, from: its mortar, x y z: where it bursts, r: how wide, a b: colours, s: chance. kinds: 0 a ball with a heart, 1 a ring around a ball, 2 a willow of gold, 3 a palm, 4 a ball that crackles, 5 two colours, 6 stars that split into four, 7 white stars that flicker. these stay on the roof: 8 a jet of stars, 9 a row of fountains
const COL={red:[1,.05,.03],green:[.07,1,.12],gold:[1,.52,.1],blue:[.1,.25,1],violet:[.62,.1,1],white:[1,.86,.66],cyan:[.05,.8,1],pink:[1,.12,.5],lime:[.45,1,.08],orange:[1,.27,.03]}, HUE=Object.values(COL);
export const LIVE=[3.9,3.9,7.4,4.6,4.7,3.9,3.6,5.2,2.6,7.2], LONG=7.4, LEAD=5, ROOF=16.3; export const K=48;   // how long each kind lives, the longest one, the longest climb, how many shells the graphics card knows at once, and the top of the wall around the roof
const climb=o=>{o.up=2.5+Math.hypot(o.x-o.from[0],o.y-o.from[1],o.z-ROOF)/230; return o}, W0=21.5, beat_=t=>Math.round(t/.3)*.3;   // on the beat of the song
function shell(R,t,kind,{high=R()<.26,wide=135,big=1}={}){const a=HUE[Math.floor(R()*HUE.length)], b=HUE[Math.floor(R()*HUE.length)], from=[4+34*R(),5+10*R()], x=W0+(R()*2-1)*(high?60:wide), y=high?50+80*R():228+110*R(), z=high?300+70*R():207+80*R(), q=kind===2?1.2:kind===3?1.1:1; return climb({t,x,y,z,from,r:(high?80:78+34*R())*q*big,kind,a:kind===2?COL.gold:kind===7?COL.white:a,b:kind===2?COL.white:kind===4?COL.gold:b,s:R()})}
function list(from,to,every,s,kinds,o){const R=seed(s), A=[]; for(let t=from;t<to;t+=every*more*(.65+.7*R()))A.push(shell(R,beat_(t)+.02*R(),kinds[Math.floor(R()*kinds.length)],o)); return A}
// many at once, side by side
const fan=(t,n,kind,a,b,{z=235,r=82,y=315,w=320,step=.1}={})=>Array.from({length:n},(_,i)=>{const k=n>1?i/(n-1)*2-1:0; return climb({t:t+Math.abs(k)*step*n/2,x:W0+k*w/2,y,z:z+26*(1-k*k),from:[W0+k*17,9],r,kind,a,b,s:(i*.37+.1)%1})});
// jets of stars from the front of the roof, leaning outwards, and a row of fountains
const jets=(t,n,a,b,r=46,lean=.55,step=0)=>Array.from({length:n},(_,i)=>{const k=n>1?i/(n-1)*2-1:0; return {t:t+i*step,up:0,x:W0+k*18,y:1.5,z:ROOF,to:[k*lean,1,0],r,kind:8,a:i%2?b:a,b:i%2?a:b,s:(i*.31+.2)%1}});
const springs=(t,n=1)=>Array.from({length:n},(_,i)=>({t:t+i*6.4,up:0,x:W0,y:1,z:ROOF,to:[0,1,0],r:9,kind:9,a:COL.gold,b:COL.white,s:.5}));
const sorted=A=>A.sort((p,q)=>p.t-q.t), more=calm?1.8:1, ALL=[0,5,1,0,4,3,2,5,6,7,0];
// it follows the song, newyear.py: 4 bars of bells, the slow verse, three verses that grow, a quiet one, two big ones, and the last three chords at 278, 281 and 283 seconds
export const SHELLS=sorted([
  ...fan(.05,7,2,COL.gold,COL.white,{r:88}),...jets(.05,7,COL.gold,COL.white,52),...springs(.3,6),...fan(4.8,3,5,COL.green,COL.red,{z:215,w:190}),
  ...list(9.6,46,2.3,11,[2,3,0,7,2,5,1]),...jets(28.8,5,COL.green,COL.white,38),
  ...fan(48,5,0,COL.green,COL.white),...jets(48,7,COL.green,COL.lime,50),...list(51,84,1.35,12,ALL),...jets(57.6,5,COL.red,COL.gold,42),...jets(67.2,9,COL.blue,COL.cyan,44,.7,.13),...jets(76.8,5,COL.violet,COL.pink,42),
  ...fan(86.4,5,5,COL.red,COL.green),...jets(86.4,9,COL.red,COL.green,52),...list(89,122,1.1,13,ALL),...jets(96,7,COL.gold,COL.orange,44),...jets(105.6,9,COL.pink,COL.violet,46,.7,.13),...jets(115.2,7,COL.cyan,COL.white,44),
  ...fan(124.8,7,1,COL.cyan,COL.blue),...jets(124.8,9,COL.blue,COL.cyan,54),...springs(125,5),...list(127.8,160,.95,14,ALL),...jets(134.4,9,COL.lime,COL.gold,46,.7,.13),...jets(144,7,COL.red,COL.white,46),...jets(153.6,9,COL.violet,COL.gold,48,.7,.13),
  ...fan(163.2,5,2,COL.gold,COL.white,{r:92}),...springs(163.4,5),...list(168,199,2.2,15,[2,7,2,3,7],{big:1.12}),
  ...fan(201.6,7,4,COL.red,COL.gold),...jets(201.6,9,COL.gold,COL.red,56),...list(204,238,.92,16,ALL),...jets(211.2,9,COL.green,COL.lime,48,.7,.13),...jets(220.8,7,COL.blue,COL.white,48),...jets(230.4,9,COL.orange,COL.pink,50,.7,.13),
  ...fan(240,7,6,COL.green,COL.white),...jets(240,9,COL.green,COL.white,58),...springs(240.2,6),...list(242.4,262,.72,17,ALL,{big:1.06}),...jets(249.6,9,COL.red,COL.gold,52,.8,.1),...jets(259.2,9,COL.cyan,COL.violet,52,.8,.1),
  ...list(262,275.6,.36,18,[0,5,4,6,0,3,1],{big:1.1,wide:155}),...jets(268.8,9,COL.gold,COL.white,56),
  ...fan(278.4,7,2,COL.gold,COL.white,{r:96,w:330}),...jets(278.4,9,COL.gold,COL.white,60),...fan(280.8,7,4,COL.white,COL.gold,{z:225,w:330}),...jets(280.8,9,COL.red,COL.green,60),
  ...fan(283.2,9,2,COL.gold,COL.white,{z:265,r:112,w:360}),...jets(283.2,9,COL.white,COL.gold,64),...fan(284.4,5,0,COL.green,COL.red,{z:205,r:72,w:250}),...fan(286.2,1,7,COL.white,COL.white,{z:300,r:130})]);
export const HELLO=(()=>{const R=seed(4), at=(t,kind,x,z,a,b,r=70)=>climb({t,x:W0+x,y:310,z,from:[W0+x*.12,9],r,kind,a,b,s:R()}); return sorted([...jets(.5,5,COL.green,COL.gold,40),at(4.4,5,0,225,COL.green,COL.gold,82),at(6.4,0,-95,205,COL.red,COL.gold),at(7,4,90,215,COL.blue,COL.gold),at(9.2,1,-30,240,COL.pink,COL.violet),at(10.6,6,70,220,COL.lime,COL.white),at(12.2,3,-75,215,COL.orange,COL.gold,80),...jets(14,7,COL.gold,COL.red,46),...fan(14.4,3,2,COL.gold,COL.white,{r:88,w:200})])})();
let fire=null, words=null, uA,uB,uC,uD, ONE=0; const spot=new THREE.Vector3(), used=new Int32Array(K).fill(-1);
function powder(){const n=app.lean?100:190, trail=app.lean?5:9, puffs=app.lean?2:3, comet=app.lean?18:34, one=n*trail+puffs+1+comet+4, P=new Float32Array(K*one*3), A=new Float32Array(K*one*4), R=seed(77); let j=0;
  for(let k=0;k<K;k++){const put=(x,y,z,lag,rnd,cls)=>{P.set([x,y,z],j*3); A.set([k,lag,rnd,cls],j*4); j++};
    for(let i=0;i<n;i++){const y=1-2*(i+.5)/n, r=Math.sqrt(1-y*y), a=i*2.39996, q=R(), e=.12, X=r*Math.cos(a)+e*(R()-.5), Y=y+e*(R()-.5), Z=r*Math.sin(a)+e*(R()-.5); for(let l=0;l<trail;l++)put(X,Y,Z,l/trail,q,0)}
    for(let i=0;i<puffs;i++){const a=i/puffs*TAU; put(Math.cos(a)*.5,R()-.5,Math.sin(a)*.5,0,R(),1)} put(0,0,0,0,0,2); for(let i=0;i<comet;i++)put(R()-.5,R()-.5,R()-.5,i/comet,R(),3); put(0,0,0,0,0,4); for(let i=0;i<3;i++)put(R()-.5,R(),R()-.5,0,R(),5)}
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setAttribute('a',new THREE.BufferAttribute(A,4)); const four=()=>Array.from({length:K},()=>new THREE.Vector4(0,0,0,99)); uA={value:four()}; uB={value:four()}; uC={value:four()}; uD={value:four()}; ONE=one;
  fire=sized(new THREE.Points(g,glowing({uA,uB,uC,uD,uDay:{value:0},uCalm:{value:calm?1:0}},`attribute vec4 a; uniform vec4 uA[${K}],uB[${K}],uC[${K}],uD[${K}]; uniform float uH,uShow,uDay,uCalm; varying float vS; varying vec3 vC; varying float vA;
   float hash(float n){return fract(sin(n)*43758.5453);}
   void main(){int i=int(a.x+.5); vec4 A=uA[i], B=uB[i], C=uC[i], D=uD[i]; float age=A.w, kind=floor(C.w), sd=fract(C.w)*50., q=a.z, size=0., lum=0., cover=0., big=B.w/14.; vec3 p=A.xyz, c=B.rgb; vS=a.w<.5||a.w>2.5&&a.w<3.5?0.:1.;
    if(a.w<.5){float t=age-a.y*(kind==2.?.62:kind==3.?.5:kind==9.?.1:kind==7.?.12:.3);
     if(t>0.&&age<${LONG.toFixed(1)}){vec3 d=position; float v=.9+.2*q, life=2.6+.9*q, g=2.6;
      if(kind==9.){   // a row of fountains along the roof
       float n=floor(q*9.), k=hash(q*77.+n), T=1.25+.35*k, u=mod(t+k*T*3.,T), w=hash(q*31.)*6.28318, e=.25+1.5*hash(q*13.); p.x+=(n-4.)*4.6+cos(w)*e*u; p.z+=sin(w)*e*u; p.y+=(17.+6.*k)*u-9.6*u*u; float f=1.-u/T;
       lum=(.5+f)*step(a.y,.99)*smoothstep(0.,.6,age)*(1.-smoothstep(6.3,7.2,age))*(.55+.9*hash(floor(age*24.)+q*517.))*(1.-a.y*.6); size=.5*(.5+.5*f)*(1.-a.y*.5); c=mix(c,C.rgb,f*.7); cover=lum*uDay*.8;
      }else if(kind==8.){   // a jet of stars from the roof
       vec3 u=normalize(D.xyz), e=(position*.16+u)*(.42+.62*q)*.6; float T=1.5+.9*q, f=clamp(1.-t/T,0.,1.); p+=e*B.w*(1.-exp(-2.*t)); p.y-=3.2*t*t; lum=pow(f,.8)*(1.-a.y*.75)*2.6; size=.95*(1.-a.y*.6)*(.5+.5*f); c=mix(c,C.rgb,step(.55,hash(q*19.))); c=mix(c,vec3(1.,.9,.7),exp(-t*5.)*.8); cover=lum*uDay*.7;
      }else{
      if(kind==1.){if(q<.42){float w=q*14.96, y=(hash(sd)-.5)*1.6; vec3 n=normalize(vec3(hash(sd+1.)-.5,.7,y)), u=normalize(cross(n,vec3(0.,0.,1.))); d=u*cos(w)+cross(n,u)*sin(w); v=1.12+.03*hash(q*91.);} else {v*=.52; c=C.rgb;}}
      if(kind==2.){v=.55+.5*q; life=5.2+1.6*q; g=5.2;}
      if(kind==3.){float k=floor(q*11.), y=.1+.85*hash(k+sd), w=k*2.39996+sd; d=normalize(vec3(cos(w)*sqrt(1.-y*y),y,sin(w)*sqrt(1.-y*y))+position*.045); v=.5+.62*hash(q*57.); life=3.6; g=4.6;}
      if(kind==7.){v=.5+.55*q; life=3.8+1.2*q; g=2.;}
      float far=(1.-exp(-2.3*t))*v; p+=d*B.w*far; p.y-=g*t*t*(1.-.32*smoothstep(2.,6.,t)); float f=clamp(1.-t/life,0.,1.);
      if(kind==6.&&t>1.05){float u=t-1.05, m=floor(hash(q*41.)*4.)*1.5708+.785; vec3 n=normalize(cross(d,vec3(.3,1.,.2))); p+=(n*cos(m)+cross(d,n)*sin(m))*B.w*.36*(1.-exp(-3.*u)); lum=.7*exp(-u*7.); c=mix(c,C.rgb,smoothstep(0.,.25,u));}
      lum+=pow(f,.7)*(a.y<.02?1.:.62*(1.-a.y*.9))*step(age,life+.6); size=mix(.34,.6,f)*(1.-a.y*.55)*big; if(kind==2.){size*=.62; lum*=.55+.75*hash(floor(age*18.)+q*97.+a.y*13.);}
      if(kind==5.&&hash(q*13.7)>.5)c=C.rgb; if(kind==0.){if(q<.3){p=A.xyz+(p-A.xyz)*.42; c=C.rgb;} else c=mix(B.rgb,C.rgb,smoothstep(.45,.75,t/life)*step(.4,hash(sd)));}
      if(kind==4.){c=mix(c,C.rgb,smoothstep(.3,.5,t/life)); if(uCalm<.5&&t>1.2){float w=hash(floor(age*17.)+q*317.); lum*=.25+3.2*step(.74,w); size*=1.+.6*step(.74,w);}}
      if(kind==7.){float w=uCalm>.5?.6:step(.62,hash(floor(age*9.+q*7.)+q*211.)); lum*=t<.7?1.:.12+2.2*w;}
      c=mix(c,vec3(1.,.93,.8),exp(-t*6.)*.9); lum*=2.3*mix(.45,1.,smoothstep(0.,.7,t)); cover=lum*uDay*.8;}}
    }else if(a.w<1.5){if(kind<8.&&age>.15&&age<${LONG.toFixed(1)}){float f=age/${LONG.toFixed(1)}; p+=position*B.w*(.6+.6*f)+vec3(age*3.2,-1.2*age,0.); size=B.w*(1.1+.9*f); float s=smoothstep(.0,.1,f)*pow(1.-f,1.3); c=mix(mix(B.rgb,C.rgb,.4)*.16*exp(-age*1.1)+vec3(.02,.019,.022),vec3(.82,.83,.86),uDay); lum=s*mix(.42,.24,uDay); cover=s*mix(.1,.26,uDay);}
    }else if(a.w<2.5){if(kind<8.&&age>0.&&age<1.6){size=B.w*mix(1.1,3.2,smoothstep(0.,.35,age)); lum=(1.1*exp(-age*13.)+.3*exp(-age*2.4))*smoothstep(0.,.05,age)*smoothstep(1.6,1.,age)*(1.-.6*uDay)*(1.-.6*uCalm); c=mix(mix(c,C.rgb,.3),vec3(1.,.9,.72),.1+.8*exp(-age*11.));}
    }else if(kind>7.5){
    }else if(a.w<3.5){   // the way up: a bright head and a long tail of sparks that fall behind
     float w=a.y*.5, t=age-w, rise=D.w; if(t<0.&&t>-rise){float f=1.+t/rise, h=1.-(1.-f)*(1.-f); p=vec3(mix(D.xz,A.xz,f),mix(D.y,A.y,h)).xzy; p+=position*vec3(1.,.6,1.)*(w*7.+.25); p.y-=w*w*9.; float gold=.55+.45*step(.4,fract(sd*3.7)); size=mix(3.4,1.5,sqrt(a.y))*(.45+1.1*f); lum=(a.y<.03?3.2:1.7*pow(1.-a.y,1.4)*(.45+.8*hash(floor(age*30.)+q*71.)))*gold*smoothstep(0.,.03,f)*(1.-.55*smoothstep(.75,1.,f)); c=mix(vec3(1.,.5,.14),vec3(1.,.85,.55),step(a.y,.05)); cover=lum*uDay*.7;}
    }else{float t=age+D.w; p=D.xyz;   // the mortar: a flash, then smoke
     if(a.w<4.5){if(t>0.&&t<.5){size=15.; lum=1.1*exp(-t*9.)*smoothstep(0.,.03,t)*(1.-.6*uCalm); c=vec3(1.,.62,.26);}}
     else if(t>0.&&t<4.5){float f=t/4.5; p+=position*vec3(5.,4.,5.)*(.3+f)+vec3(2.6*t,2.2*t*(1.-.4*f),0.); size=7.+14.*f; float s=smoothstep(0.,.08,f)*pow(1.-f,1.6); c=mix(vec3(.05,.045,.045)+vec3(1.,.5,.2)*exp(-t*6.)*.5,vec3(.8),uDay); lum=s*mix(.34,.3,uDay); cover=s*mix(.1,.3,uDay);}}
    vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_Position.z=min(gl_Position.z,gl_Position.w*.99999);   // some burst behind the end of the picture, and still show
    float s=size*uH*projectionMatrix[1][1]*.5/max(.5,-m.z); gl_PointSize=lum>.004?uShow*clamp(s,1.7,${app.lean?420:760}.):0.; if(lum<=.004)gl_Position=vec4(2.,2.,2.,1.); vC=c*lum*min(1.,.35+s/3.); vA=cover*min(1.,s/2.);}`,'float e=(1.-r)*(1.-r); vec3 c=vC*mix(1.5*smoothstep(.55,.12,r)+.4*e,1.5*e*(.4+.6*e),vS);','gl_FragColor.rgb=1.-exp(-1.1*gl_FragColor.rgb);','varying float vS; '))); fire.renderOrder=5; fire.visible=false; app.sc.add(fire);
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
const SAY=[[3.4,6,`HAPPY\nNEW YEAR\n${YEAR}`,'#ffc34a'],[48.3,4.4,'1337','#7fe06a'],[125,4.4,`${YEAR}`,'#59d8ff'],[201.8,4.4,'1337','#7fe06a'],[285,7.6,'HAPPY\nNEW YEAR','#ffc34a']];   // when, how long, what, colour
// the words hang over the school, or in front of the student residence for whoever is there
const home=()=>app.cam.position.z>180, middle=()=>home()?spot.set(118,0,392):spot.set(21,0,-8);
const right=new THREE.Vector3(), up=new THREE.Vector3(), to=new THREE.Vector3(), UP=new THREE.Vector3(0,1,0);
const sign=()=>{middle(); if(home())spot.y=29; else {spot.y=23.5; spot.z=16} return spot}; let text='';   // the words hang in front of the school, or its red tower cuts them
 function write(t){const s=since(); let now=null, age=0, len=0, hue=''; if(t!==null){if(s>=-10&&s<0){const n=Math.ceil(-s); now=String(n); age=s+n; len=.72; hue=n<4?'#ff5a3c':'#ffd27a'} else for(const [a,l,w,c] of SAY)if(s>=a&&s<a+l+1.3){now=w; age=s-a; len=l; hue=c}}
  if(!now){words.visible=false; text=''; return} const o=letters(now), u=words.material.uniforms; if(text!==now){text=now; const at=words.geometry.attributes.position; at.array.set(o.p); at.clearUpdateRanges(); at.addUpdateRange(0,o.n*3); at.needsUpdate=true; words.geometry.setDrawRange(0,o.n); u.uCol.value.set(hue)}
  const c=app.cam; u.uO.value.copy(sign()); to.subVectors(u.uO.value,c.position); const d=to.length(); to.divideScalar(d); right.crossVectors(to,UP).normalize(); up.crossVectors(right,to); u.uR.value.copy(right); u.uU.value.copy(up); u.uT.value=age; u.uL.value=len; u.uDay.value=sky.now.sun;
  u.uK.value=Math.min(1.25,1.6*d*Math.tan(c.fov*Math.PI/360)*c.aspect/o.wide); words.visible=true}
// puts the shells that fly now into the graphics card, and adds up their light
let cursor=[0,0]; function shoot(A,t,which){let top=-1, light=0, R=0,g=0,b=0,X=0,Y=0,Z=0; for(let k=0;k<K;k++)if(used[k]>=0){const o=A[used[k]-which*1000]; if(!o||t>o.t+LIVE[o.kind]||t<o.t-o.up){used[k]=-1; uA.value[k].w=99}}
  let i=cursor[which]; if(i>0&&A[i-1].t+LONG>t)i=0; while(i<A.length&&A[i].t+LONG<t)i++; cursor[which]=i;
  for(;i<A.length&&A[i].t-LEAD<t;i++){const o=A[i], id=i+which*1000; if(t<o.t-o.up||t>o.t+LIVE[o.kind])continue; let k=used.indexOf(id);
    if(k<0){k=used.indexOf(-1); if(k<0)continue; used[k]=id; uA.value[k].set(o.x,o.z,-o.y,0); uB.value[k].set(...o.a,o.r); uC.value[k].set(...o.b,o.kind+.02+o.s*.9); if(o.up)uD.value[k].set(o.from[0],ROOF,-o.from[1],o.up); else uD.value[k].set(...o.to,0); sing(o,t-o.t)}
    const q=t-o.t; uA.value[k].w=q; top=Math.max(top,k); if(q>0&&q<2.6&&o.kind!==9){const e=(1-Math.exp(-q*16))*Math.exp(-q*2)*(o.kind===8?.35:o.r/70)*(o.up&&o.y<200?1.2:1); light+=e; R+=e*(.35+.65*(o.a[0]*.7+o.b[0]*.3)); g+=e*(.3+.7*(o.a[1]*.7+o.b[1]*.3)); b+=e*(.22+.78*(o.a[2]*.7+o.b[2]*.3)); X+=e*o.x; Y+=e*o.z; Z-=e*o.y}}
  fire.geometry.setDrawRange(0,(top+1)*ONE); shine(light,R,g,b,X,Y,Z); return top>=0}
export const light=()=>G[3]?Math.max(G[0],G[1],G[2]):0;
// soft on purpose, so many bursts become a steady glow and no strobe
function shine(e,R,g,b,X,Y,Z){if(e<.004||app.under()){G[3]=0; return} const f=(calm?.13:.34)*(1-.85*sky.now.sun)/(1+.45*e); G[0]=R*f; G[1]=g*f; G[2]=b*f; G[3]=1; G[4]=X/e; G[5]=Y/e; G[6]=Z/e}
const still=()=>{fire.visible=false; G[3]=0; for(let k=0;k<K;k++)if(used[k]>=0){used[k]=-1; uA.value[k].w=99}};

// ---------------------------------------------------------------- the sound. it goes into the desk of sound.js, so its button and its sliders count here too
const got={}, pull=(name)=>{const c=app.sound.ctx; if(!c)return null; if(!got[name]){got[name]={buf:null}; files.get('audio/'+name).then(b=>c.decodeAudioData(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))).then(b=>{got[name].buf=b},e=>{console.warn('no '+name,e); setTimeout(()=>{delete got[name]},15e3)})} return got[name].buf};
let noise=null, song=null, tune=null, desk=null; const loud=()=>mix.level('disco'), open=()=>app.out()?1:.4;
function player(name,t,loop){const c=app.sound.ctx, b=pull(name); if(!b||!c||c.state!=='running')return null; const s=c.createBufferSource(), g=c.createGain(); s.buffer=b; s.loop=loop; g.gain.value=0; s.connect(g); g.connect(app.sound.master); s.start(0,((t%b.duration)+b.duration)%b.duration); return {s,g:g.gain,from:c.currentTime-t,stop(sec=.6){const n=c.currentTime; this.g.cancelScheduledValues(n); this.g.setTargetAtTime(0,n,sec/4); s.stop(n+sec)}}}
function bang(to,t,dur,f,f1,q,v,type='bandpass',att=.004){const c=app.sound.ctx; if(!noise){noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate); const a=noise.getChannelData(0); for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1} const s=c.createBufferSource(), b=c.createBiquadFilter(), g=c.createGain(); s.buffer=noise; s.loop=true; b.type=type; b.Q.value=q; b.frequency.setValueAtTime(f,t); b.frequency.exponentialRampToValueAtTime(f1,t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+att); g.gain.exponentialRampToValueAtTime(1e-4,t+dur); s.connect(b); b.connect(g); g.connect(to); s.start(t,Math.random()*1.5); s.stop(t+dur+.02)}
function hum(to,t,dur,f,f1,v,type='sine',att=.004){const c=app.sound.ctx, o=c.createOscillator(), g=c.createGain(); o.type=type; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f1,t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+att); g.gain.exponentialRampToValueAtTime(1e-4,t+dur); o.connect(g); g.connect(to); o.start(t); o.stop(t+dur+.02)}
const ready=()=>{const S=app.sound, c=S.ctx; if(!c||!S.master||c.state!=='running'||S.quiet)return null; if(!desk||desk.context!==c){desk=c.createGain(); desk.connect(S.master)} return c};
// the noises lie one after the other in newyear_fx.mp3, see newyear.py: where each one starts and how long it is
const FX={boom:[[0,6],[6.2,6],[12.4,6],[18.6,6]],lift:[[24.8,1.6],[26.6,1.6]],whistle:[[28.4,3.4],[32,3.4]],crackle:[[35.6,3],[38.8,3]],jet:[[42,2.2]],spring:[[44.4,6.8]]};
const vec=new THREE.Vector3(); let muffle=null; const playing=[];
function fx(kind,x,y,z,wait,v,rate=1){const c=ready(), b=pull('newyear_fx'); if(!c||!b)return; for(let i=playing.length-1;i>=0;i--)if(playing[i]<c.currentTime)playing.splice(i,1); if(playing.length>(app.lean?18:34))return;
  if(!muffle||muffle.context!==c){muffle=c.createBiquadFilter(); muffle.type='lowpass'; const press=c.createDynamicsCompressor(); press.threshold.value=-15; press.ratio.value=5; press.attack.value=.002; press.release.value=.22; muffle.connect(press); press.connect(desk)}
  const L=FX[kind], [at,len]=L[Math.floor(Math.random()*L.length)], e=app.cam.matrixWorld.elements, p=app.cam.position; vec.set(x-p.x,y-p.y,z-p.z); const d=vec.length(), pan=(vec.x*e[0]+vec.y*e[1]+vec.z*e[2])/Math.max(d,1)*.75, t=c.currentTime+Math.max(0,wait)+d/343, s=c.createBufferSource(), g=c.createGain(); s.buffer=b; s.playbackRate.value=rate; g.gain.value=v; s.connect(g);   // light is faster than sound, so the bang comes a second after the flash
  if(c.createStereoPanner){const q=c.createStereoPanner(); q.pan.value=pan; g.connect(q); q.connect(muffle)} else g.connect(muffle); s.start(t,at,len); playing.push(t+len/rate)}
function sing(o,t){if(t>.15)return; const far=(x,y,z,near)=>clamp(near/(Math.hypot(x-app.cam.position.x,y-app.cam.position.y,z-app.cam.position.z)+near*.4),.08,1), z=-o.y, big=clamp(o.r/75,.6,1.6);
  if(o.kind===9)return fx('spring',o.x,o.z,z,-t,.32*far(o.x,o.z,z,40)); if(o.kind===8)return o.s<.5&&fx('jet',o.x,o.z,z,-t,.5*far(o.x,o.z,z,60),.9+.25*o.s);
  if(-t>o.up-.4){fx('lift',o.from[0],ROOF,-o.from[1],-t-o.up,.75*far(o.from[0],ROOF,-o.from[1],70),.9+.2*o.s); if(o.s>.62)fx('whistle',(o.from[0]+o.x)/2,o.z/2,z/2,-t-o.up+.25,.16*far(o.x,o.z/2,z/2,200),.85+.3*o.s)}
  const v=far(o.x,o.z,z,420); fx('boom',o.x,o.z,z,-t,1.05*v*big**.5,(1.12-.12*o.s)/big**.35); if(o.kind===4||o.kind===2&&o.s>.4||o.kind===7)fx('crackle',o.x,o.z,z,-t+1.15,.5*v,.9+.2*o.s)}
// a woman counts down over the speakers, with a soft drum below her. her numbers lie one after the other in newyear_voice.mp3, ten first and the greeting last, see newyear.py
const SAID=n=>[(10-n)*2.6,n?2.55:4.9]; let told=-99, spoke=-1;
function speak(n){const c=ready(), b=pull('newyear_voice'); if(!c||!b)return false; const s=c.createBufferSource(), g=c.createGain(), [at,len]=SAID(n); s.buffer=b; g.gain.value=n?.58:.64; s.connect(g); g.connect(desk); s.start(c.currentTime,at,len); spoke=n; return true}
function beat(n){const c=ready(); if(!c)return; const t=c.currentTime, v=(n<4?1.15:.9)*(speak(n)?.5:1); hum(desk,t,.5,150,52,.75*v); bang(desk,t,.09,1800,600,.8,.4*v)}

// ---------------------------------------------------------------- the line at the top
let chip=null, face='', big=null, bigger='';
function page(){const css=document.createElement('style'); css.textContent=`#ny{position:fixed;left:max(20px,env(safe-area-inset-left));top:calc(20px + var(--in-t));display:none;align-items:center;gap:9px;height:48px;padding:0 18px;border-radius:24px;background:#0a130ecc;box-shadow:0 0 0 1px var(--edge),inset 0 1px 0 #ffffff3d;white-space:nowrap;pointer-events:none;z-index:2}.gaming #ny{visibility:hidden}#ny b{font-weight:700;font-variant-numeric:tabular-nums;color:#ffd27a}#ny svg{width:20px;height:20px;color:#ffd27a}.walking #ny.on{display:flex}body:is(.seated,.plays,.gaming,.bagged,.open,.peek,.talks) #ny{display:none}
#ny10{position:fixed;inset:0;display:none;place-items:center;pointer-events:none;z-index:4;font-size:min(42vw,46vh);font-weight:700;color:#ffd27a;text-shadow:0 0 .12em #ff9a2ecc,0 0 .02em #000;font-variant-numeric:tabular-nums}.walking #ny10.on{display:grid}#ny10 span{animation:ny .9s ease-out both}@keyframes ny{0%{opacity:0;transform:scale(1.5)}18%{opacity:.95;transform:none}75%{opacity:.8}100%{opacity:0;transform:scale(.92)}}@media(prefers-reduced-motion:reduce){#ny10 span{animation:none}}
@media(max-width:900px){#ny{height:40px;padding:0 13px;gap:7px;font-size:14px;left:max(14px,env(safe-area-inset-left))}#ny .long{display:none}}@media(max-width:860px){#ny{top:calc(80px + var(--in-t))}}.touch #ny{height:40px;padding:0 13px;gap:7px;font-size:14px;left:136px;top:calc(76px + var(--in-t))}.touch #ny .long{display:none}@media(max-aspect-ratio:1/1){#ny,.touch #ny{left:auto;right:12px;top:calc(126px + var(--in-t))}}`; document.head.append(css);
  chip=document.createElement('div'); chip.id='ny'; chip.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 9V3M12 21v-6M9 12H3M21 12h-6M9.9 9.9 5.6 5.6M18.4 18.4l-4.3-4.3M14.1 9.9l4.3-4.3M5.6 18.4l4.3-4.3"/></svg><span></span><b></b>'; big=document.createElement('div'); big.id='ny10'; big.setAttribute('aria-hidden','true'); document.body.append(chip,big)}
const two=n=>String(n).padStart(2,'0');
function label(s){const n=Math.ceil(-s), t=s<0?n>=3600?`${Math.floor(n/3600)}:${two(Math.floor(n/60)%60)}:${two(n%60)}`:`${Math.floor(n/60)}:${two(n%60)}`:'', key=s<0?t:'happy'; if(key!==face){face=key; const w=chip.children[1]; if(s<0)w.innerHTML='Fireworks <span class="long">at midnight </span>in'; else w.textContent=`Happy New Year ${YEAR}`; chip.lastChild.textContent=t; chip.lastChild.hidden=s>=0; chip.classList.add('on')}
  // the numbers stand in the sky. whoever does not see them there gets them on the screen
  const c=s>=-10&&s<0&&!seen()?String(n):''; if(c!==bigger){bigger=c; big.classList.toggle('on',!!c); if(c){const e=document.createElement('span'); e.textContent=c; big.replaceChildren(e)}}}
const eye=new THREE.Vector3(); function seen(){if(!app.out()||app.busy())return false; eye.copy(sign()).project(app.cam); return eye.z<1&&Math.abs(eye.x)<.85&&Math.abs(eye.y)<.8}

// ---------------------------------------------------------------- running it
// two minutes after midnight the disco starts for everybody and plays this mix to its end. the fireworks go on above it. at: seconds after midnight, len: the length of the video, EARLY: so long before it the video loads
export const PARTY={at:120,len:1758,song:'QqJMBaXpbIM',bpm:124,vol:90}, EARLY=20; let base=null, danced=false;
function dance(s){const q=s-PARTY.at, n=performance.now()/1000; if(q<-EARLY||q>=PARTY.len){if(base!==null){base=null; app.disco.party(null)} return}
  if(base===null||held===null&&Math.abs(n-q-base)>.6){base=n-q; app.disco.party({song:PARTY.song,bpm:PARTY.bpm,vol:PARTY.vol,since:q*1000,left:(PARTY.len-q)*1000})}   // again when the clock of the server corrects ours
  if(q>=0&&came&&!danced){danced=true; app.say('The New Year party starts! The stage is on floor 3')}}

let hello=null, asked=0, minute=false, gone=false, came=false, stray=0;
// you start to walk for the first time. there is a short show for you alone, unless the big one is near
export function enter(){if(!tree||came)return; came=true; if(TRY!==null&&held!==null){forced=T0+held*1000-Date.now(); held=null} const s=since(); pull('newyear_fx'); if(s<-TEASE-22||s>SHOW)asked=performance.now()/1000; else if(s<0)app.say('The fireworks start in a moment. Look up at the sky')}
export function update(dt){if(!tree||gone)return; if(over())return end(); const s=since(), n=performance.now()/1000; let t=null, A=null, which=0;
  if(asked&&(got.newyear_fx?.buf||n-asked>3)){asked=0; hello=n}   // the noises first, but nobody waits long for them
  if(hello!==null){t=n-hello; if(t>TEASE+4||s>-LEAD-1&&s<SHOW){hello=null; t=null} else {A=HELLO; which=1}}
  if(s>-LEAD-1&&s<SHOW+4){t=s; A=SHELLS; which=0}
  const out=!app.under(); if(desk){const T=desk.context.currentTime; muffle?.frequency.setTargetAtTime(app.out()?16000:out?620:220,T,.15); desk.gain.setTargetAtTime(mix.level('things')*(app.out()?1:out?.55:.25),T,.15)} fire.visible=A!==null&&shoot(A,t,which)&&out; if(A===null&&fire.visible!==false)still(); if(A===null)for(let k=0;k<K;k++)if(used[k]>=0){still(); break} fire.material.uniforms.uDay.value=sky.now.sun;
  if(out)write(0); else write(null); label(s);
  if(s>=-10&&s<1){const k=Math.max(0,Math.ceil(-s)); if(k!==told){told=k; if(k)beat(k); else speak(0)}}
  if(!minute&&came&&s>-60&&s<-14){minute=true; app.say(app.out()?'The fireworks start in one minute':'The fireworks start in one minute. Go outside or up to the roof')}
  if(s>-75&&s<0&&n-stray>5){stray=n; pull('newyear'); pull('newyear_fx'); pull('newyear_voice'); for(let i=1;i<11;i++)letters(String(i)); for(const w of SAY)letters(w[2])}   // everything is there before it is needed
  dance(s); const djs=!!app.disco.S.show;
  // the song. it makes room for the disco, and whoever turns the disco off hears it to its end
  if(s>=0&&s<SHOW&&!(djs&&s>=PARTY.at)){if(!song)song=player('newyear',s,false); if(song){const c=app.sound.ctx; if(Math.abs(c.currentTime-song.from-s)>.25){song.stop(.2); song=null} else song.g.setTargetAtTime(app.sound.quiet?0:loud()*open()*.8*(djs?clamp((PARTY.at-s)/3,0,1):1),c.currentTime,.12)}} else if(song){song.stop(); song=null}
  // the music box beside the tree, and for a moment everywhere when you come in
  const c=app.cam.position, d=Math.hypot(c.x-TREE.x,c.z+TREE.y), near=app.out()?.5/(1+(d/9)**2)*(d<45?1:0):0, first=hello!==null?.5*clamp((TEASE-t)/3,0,1):0, v=came&&!djs&&!(s>-12&&s<SHOW+1)?Math.max(near,first):0;
  if(v>.004){if(!tune)tune=player('newyear_box',first?0:n,true); if(tune){tune.g.setTargetAtTime(app.sound.quiet?0:v*loud(),app.sound.ctx.currentTime,.3); tune.idle=0}} else if(tune&&(tune.idle=(tune.idle??0)+dt)>2){tune.stop(); tune=null} else if(tune)tune.g.setTargetAtTime(0,app.sound.ctx.currentTime,.3);
  // the light of the tree
  const day=sky.now.sun, L=1-day; lights.visible=out; lights.material.uniforms.uT.value=n%1e4; lights.material.uniforms.uOn.value=.2+.8*L; tree.userData.green.emissiveIntensity=.13*L; tree.userData.shine.material.opacity=.42*L; night.value=.5*L; star.userData.gold.emissiveIntensity=.35+1.5*L; star.rotation.y=calm?0:n*.35%TAU}
function end(){gone=true; app.disco.party(null); G[3]=0; for(const o of [tree,lights,fire,words]){app.sc.remove(o); o.traverse(q=>{q.geometry?.dispose(); q.material?.map?.dispose(); q.material?.dispose?.()})} tree=null; for(const [g,i,was] of hidden)g.on[i]=was; hidden=[]; chip.remove(); big.remove(); song?.stop(); tune?.stop(); song=tune=null; app.changed()}
// a: sc, cam, aniso, lean, lods, floor(x,y), net, live(), sound (S of sound.js), say, out() are you under the sky, under() are you below the ground, busy() does something cover the picture, changed() after the tree went, disco is disco.js
export function setup(a){app=a; if(over())return; clear(); plantTree(); sized(lights); powder(); page()}
export const S={get tree(){return tree},get fire(){return fire},get words(){return words},get text(){return text},get used(){return used},get hello(){return hello},get song(){return song},get tune(){return tune},get hidden(){return hidden.length},get spoke(){return spoke},get voice(){return !!got.newyear_voice?.buf},go(s){held=null; forced=s===null?null:T0+s*1000-Date.now()},hold(s){held=s}};   // for the tests, seconds after midnight: go lets the clock run from there, hold stops it
