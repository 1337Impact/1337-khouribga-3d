// Dynamic campus weather: five conditions, smooth transitions, GPU rain with a roof/indoor cover mask, wet materials,
// puddles, wind coupling and shared room state. Clear weather is the default and adds no geometry or draw calls.
import * as THREE from 'three';
import {SKY,L,WU,applyWeather} from './sky.js';
import {KINDS,PRESETS,LABELS,FIELDS,DEFAULT_KIND,isKind,isChoice,preset,transitionTime,stepWet,blend,smooth,clamp01,news as coreNews} from './weather_core.js';

const $=s=>typeof document!=='undefined'?document.querySelector(s):null;
let sc=null,cam=null,R=null,hooks={},ready=false;
let own=null,shared={k:DEFAULT_KIND,prev:DEFAULT_KIND,at:0},pending=null,lastReply=null,hostId=0;
let leanPref=false,reduced=false,lean=false;
let cover=null,coverBuilt=false,coverTex=null;
let rainNear=null,rainFar=null,rainCreated=false,hiddenForPass=false;
let transition=null,timeSec=0,lastSkySig='',rainAcc=0;
export const state={condition:DEFAULT_KIND,target:DEFAULT_KIND,from:DEFAULT_KIND,rain:0,cloud:0,wind:1,haze:0,sun:1,ambient:0,wet:0,puddle:0,since:0,duration:0,progress:1};
const PREF='weather';
const rng32=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

// ---------------------------------------------------------------- materials that take rain
// 0 no wet response, 1 hardscape (wet + puddles), 2 porous ground / roof (wet only), 3 exterior wall / structure (wet, no puddles)
const HARD=new Set(['o_slab','o_brick','o_road','o_kerb','o_band','o_edge','o_drain','o_ramp','o_hpave','o_hpatt','o_hcont','o_hpath','o_hearth','img:o_drain:0:0','plaza','stone','slate']);
const POROUS=new Set(['o_gravel','o_turf','o_soil','roofc','o_hroof','o_conc','lawn','moss','o_grille']);
const WALL=new Set(['wall','o_hwall','o_cream','o_cream2','o_sand','o_teal','o_green','o_orange','o_blue','o_red','o_white','o_lou1','o_lou2','o_lou3','o_rust','o_rustp','o_rusth','o_boot','pillar','o_sill','o_soffit','o_fin','o_hblue','o_hgrey','o_hbox','o_slat','o_ridge','o_ramp']);
export function wetInfo(name){
  if(HARD.has(name))return {kind:1,puddle:name==='o_gravel'||name==='o_drain'||name==='img:o_drain:0:0'||name==='o_hearth'||name==='o_kerb'?.35:name==='o_brick'?.75:name==='o_road'?.85:.8};
  if(POROUS.has(name))return {kind:2,puddle:0};
  if(WALL.has(name))return {kind:3,puddle:0};
  return {kind:0,puddle:0};
}

// ---------------------------------------------------------------- preferences
function loadPref(){try{const o=JSON.parse(localStorage.getItem(PREF)); if(o&&isChoice(o.k))own=o.k==='auto'?null:o.k; if(typeof o?.lean==='boolean')leanPref=o.lean}catch{}}
function savePref(){try{localStorage.setItem(PREF,JSON.stringify({k:own??'auto',lean:leanPref}))}catch{}}
function computeLean(){lean=!!(hooks.lean||leanPref||reduced); WU.lean.value=lean?1:0; if(rainNear){rainNear.material.uniforms.uLean.value=WU.lean.value; rainFar.material.uniforms.uLean.value=WU.lean.value}}
const notify=()=>{try{hooks.onChange?.()}catch{} };

// ---------------------------------------------------------------- init and state changes
export function init(opts={}){
  sc=opts.scene; cam=opts.camera; R=opts.renderer; hooks=opts; reduced=!!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  loadPref(); computeLean();
  setVals(PRESETS.clear); state.condition=state.from=state.target=DEFAULT_KIND; state.progress=1; transition=null;
  WU.rain.value=0; WU.cloud.value=0; WU.wind.value=1; WU.haze.value=0; WU.sun.value=1; WU.ambient.value=0; WU.wet.value=0; WU.puddle.value=0; WU.time.value=0;
  skySig(''); applyWeather(); ready=true; if(own)startTransition(own); notify();
}
function setVals(p){state.rain=p.rain;state.cloud=p.cloud;state.wind=p.wind;state.haze=p.haze;state.sun=p.sun;state.ambient=p.ambient}
function curVals(){return {rain:state.rain,cloud:state.cloud,wind:state.wind,haze:state.haze,sun:state.sun,ambient:state.ambient}}
function ensureAssets(kind){
  if(!ready)return;
  const p=preset(kind);
  if(p.rain>0||state.wet>0||state.puddle>0){ensureCover(); ensureRain();}
}
function startTransition(kind,dur=null,elapsed=0){
  if(!isKind(kind))kind=DEFAULT_KIND;
  const base=dur??transitionTime(state.target,kind), total=Math.max(.6,base), rem=Math.max(0,total-elapsed);
  state.from=state.target; state.target=kind; state.condition=kind; state.since=timeSec; state.duration=total; state.progress=total>0?clamp01(elapsed/total):1;
  if(rem<=.03){transition=null; setVals(preset(kind)); state.progress=1}
  else transition={from:curVals(),to:kind,t:0,dur:rem,total};
  ensureAssets(kind); notify();
}
function applyShared(){
  const k=isKind(shared.k)?shared.k:DEFAULT_KIND, prev=isKind(shared.prev)?shared.prev:k;
  const base=transitionTime(prev,k);
  let elapsed=base;
  if(shared.at>0&&hooks.netTime){let d=hooks.netTime()-shared.at; if(d<-(2**31))d+=2**32; elapsed=Math.max(0,Math.min(120,d/1000))}
  startTransition(k,base,elapsed);
  if(elapsed>.25&&shared.at>0&&preset(k).rain>0&&state.wet===0)state.wet=Math.min(.35,elapsed*.03*preset(k).rain);
}
// select a weather choice. auto follows the room (or clear alone); an explicit kind is applied locally at once and,
// when online, sent to the room. The room host or DJ can change the shared weather; others keep their local view.
export function select(k){
  if(!isChoice(k))return false;
  lastReply=null;
  if(k==='auto'){own=null; savePref(); if(hooks.live?.())applyShared(); else startTransition(DEFAULT_KIND); notify(); return true}
  own=k; savePref(); startTransition(k);
  if(hooks.live?.()){pending=k; try{hooks.send?.({t:'weather',k})}catch{}}
  notify(); return true;
}
// room news: {k,prev,at,host} or {no:true,why,...}
export function news(m){
  if(!m||typeof m!=='object')return;
  if(m.no){
    const why=typeof m.why==='string'?m.why.slice(0,12):'auth';
    lastReply={no:true,why,k:isKind(m.k)?m.k:shared.k};
    if(isKind(m.k))shared={k:m.k,prev:isKind(m.prev)?m.prev:m.k,at:Number.isFinite(m.at)?m.at:0};
    if(Number.isInteger(m.host))hostId=m.host;
    if(own&&pending===own)lastReply.kind=own;
    pending=null;
    // the room already has this condition: nothing to override, follow the shared timing
    if(own===shared.k){own=null; savePref(); applyShared()}
    notify(); return;
  }
  if(!isKind(m.k))return;
  const prev=isKind(m.prev)?m.prev:m.k, at=Number.isFinite(m.at)?m.at:0;
  shared={k:m.k,prev,at}; if(Number.isInteger(m.host))hostId=m.host; lastReply=null;
  if(own===m.k){own=null; savePref()}
  if(own===null)applyShared(); else if(state.target!==own)startTransition(own);
  pending=null; notify();
}
// local preference without touching the room (tests and the UI local path)
export function set(k,instant=false){
  if(!isKind(k))return false;
  own=k; savePref(); lastReply=null;
  if(instant){transition=null; setVals(preset(k)); state.from=state.target=state.condition=k; state.progress=1; state.duration=0; ensureAssets(k); notify()}
  else startTransition(k);
  return true;
}
export function setLean(v){leanPref=!!v; computeLean(); savePref(); notify()}
export function refreshPrefs(){loadPref(); computeLean(); notify()}

// ---------------------------------------------------------------- cover heightfield (roofs, ceilings, glass roofs)
// Built lazily on the first rain, from the shell meshes already loaded in the scene. No architecture edits and no raycasts per drop.
const COVER_ATLAS=new Set(['0','1','2','3','arcade','park','home','room','dorm','site']);
function ensureCover(){if(!coverBuilt&&ready){coverBuilt=true; try{buildCover()}catch(e){console.warn('weather cover',e); cover=null}}}
function buildCover(){
  const t0=performance.now(); if(!sc)return;
  sc.updateMatrixWorld(true);
  const meshes=[], A=new THREE.Vector3(), B=new THREE.Vector3(), C=new THREE.Vector3(), M=new THREE.Matrix4();
  let minX=1e9,maxX=-1e9,minZ=1e9,maxZ=-1e9,minY=1e9,maxY=-1e9,ntri=0;
  sc.traverse(o=>{
    if(!o.isMesh||!o.geometry||o===rainNear||o===rainFar)return;
    let at=null,p=o; while(p&&!at){at=p.userData?.atlas;p=p.parent}
    if(!at||!COVER_ATLAS.has(at))return;
    const g=o.geometry,pos=g.attributes.position; if(!pos)return;
    const mw=o.matrixWorld; M.copy(mw);
    // bounds from the 8 corners of the local box, so tilted and translated parts are included
    g.computeBoundingBox(); const bb=g.boundingBox; if(!bb)return;
    for(let i=0;i<8;i++){A.set(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z).applyMatrix4(M); if(A.x<minX)minX=A.x; if(A.x>maxX)maxX=A.x; if(A.z<minZ)minZ=A.z; if(A.z>maxZ)maxZ=A.z; if(A.y<minY)minY=A.y; if(A.y>maxY)maxY=A.y}
    meshes.push(o); ntri+=g.index?g.index.count/3:pos.count/3;
  });
  if(!meshes.length||!(maxX>minX)||!(maxZ>minZ)){cover=null; return}
  // limit the grid to a compact field; 1.5 m cells over the walkable campus and residence
  let cell=1.5; const w=maxX-minX, d=maxZ-minZ, nx0=Math.ceil(w/cell)+1, nz0=Math.ceil(d/cell)+1, cap=440;
  if(nx0>cap||nz0>cap)cell=Math.max(w,d)/(cap-1);
  const nx=Math.max(1,Math.ceil(w/cell)+1), nz=Math.max(1,Math.ceil(d/cell)+1);
  const H=new Float32Array(nx*nz).fill(-10), x0=minX, z0=minZ, inv=1/cell;
  let tris=0;
  const idx=new THREE.BufferAttribute(new Uint32Array(0),1);
  for(const o of meshes){
    const g=o.geometry, pos=g.attributes.position, ix=g.index, mw=o.matrixWorld, n=ix?ix.count:pos.count;
    for(let i=0;i<n;i+=3){
      const ia=ix?ix.getX(i):i, ib=ix?ix.getX(i+1):i+1, ic=ix?ix.getX(i+2):i+2;
      A.fromBufferAttribute(pos,ia).applyMatrix4(mw); B.fromBufferAttribute(pos,ib).applyMatrix4(mw); C.fromBufferAttribute(pos,ic).applyMatrix4(mw);
      // only upward-facing surfaces count as cover (roofs, slabs, ceilings, glass roofs, ramp decks)
      const ux=B.x-A.x, uy=B.y-A.y, uz=B.z-A.z, vx=C.x-A.x, vy=C.y-A.y, vz=C.z-A.z;
      const nx_=uy*vz-uz*vy, ny_=uz*vx-ux*vz, nz_=ux*vy-uy*vx, len=Math.hypot(nx_,ny_,nz_); if(len<1e-9)continue;
      if(ny_/len<0.30)continue;
      const top=Math.max(A.y,B.y,C.y); if(top<-2.2)continue;
      // rasterise the triangle's XZ footprint into cell centres
      let ax=Math.min(A.x,B.x,C.x), bx=Math.max(A.x,B.x,C.x), az=Math.min(A.z,B.z,C.z), bz=Math.max(A.z,B.z,C.z);
      let ix0=Math.max(0,Math.floor((ax-x0)*inv)), ix1=Math.min(nx-1,Math.floor((bx-x0)*inv)), iz0=Math.max(0,Math.floor((az-z0)*inv)), iz1=Math.min(nz-1,Math.floor((bz-z0)*inv));
      const d00=(B.z-C.z)*(A.x-C.x)+(C.x-B.x)*(A.z-C.z); if(Math.abs(d00)<1e-9)continue; const invd=1/d00;
      // plane height y = A.y + ... using barycentric weights in XZ
      for(let iz=iz0;iz<=iz1;iz++){
        const pz=z0+(iz+.5)*cell;
        for(let ix=ix0;ix<=ix1;ix++){
          const px=x0+(ix+.5)*cell;
          const l1=((B.z-C.z)*(px-C.x)+(C.x-B.x)*(pz-C.z))*invd, l2=((C.z-A.z)*(px-C.x)+(A.x-C.x)*(pz-C.z))*invd, l3=1-l1-l2;
          if(l1<-.001||l2<-.001||l3<-.001)continue;
          const y=A.y*l1+B.y*l2+C.y*l3, k=iz*nx+ix;
          if(y>H[k])H[k]=y;
        }
      }
      tris++;
    }
  }
  // 16-bit height in two bytes (R high, G low) so the shader can sample the same field with NearestFilter
  const lo=-10, hi=56, range=hi-lo, data=new Uint8Array(nx*nz*4);
  for(let i=0;i<nx*nz;i++){
    const h=H[i], v=Math.max(0,Math.min(1,(h-lo)/range))*255, hb=Math.floor(v), lb=Math.floor((v-hb)*255);
    data[i*4]=hb; data[i*4+1]=lb; data[i*4+3]=255;
  }
  if(coverTex)coverTex.dispose();
  coverTex=new THREE.DataTexture(data,nx,nz,THREE.RGBAFormat,THREE.UnsignedByteType);
  coverTex.minFilter=coverTex.magFilter=THREE.NearestFilter; coverTex.wrapS=coverTex.wrapT=THREE.ClampToEdgeWrapping; coverTex.generateMipmaps=false; coverTex.flipY=false; coverTex.needsUpdate=true;
  WU.cover.value=coverTex; WU.coverBox.value.set(x0,z0,1/(nx*cell),1/(nz*cell)); WU.coverRange.value.set(lo,range);
  cover={nx,nz,cell,x0,z0,h:H,minX,maxX,minZ,maxZ,minY,maxY,tris,ms:+(performance.now()-t0).toFixed(1)};
  if(rainNear){rainNear.material.uniforms.uCover.value=coverTex; rainFar.material.uniforms.uCover.value=coverTex}
}
function coverHeight(x,z){
  if(!cover)return -10;
  const ix=Math.floor((x-cover.x0)/cover.cell), iz=Math.floor((z-cover.z0)/cover.cell);
  if(ix<0||iz<0||ix>=cover.nx||iz>=cover.nz)return -10;
  return cover.h[iz*cover.nx+ix];
}
// 0 inside / under cover, 1 fully exposed. Uses the same heightfield as the rain shader.
export function exposureAt(x,y,z){
  if(!ready)return 1; ensureCover(); if(!cover)return 1;
  const H=coverHeight(x,z); if(H<-5)return 1;
  return smooth((y-(H-.55))/.4);
}
export function coveredAt(x,y,z){return exposureAt(x,y,z)<.5}

// ---------------------------------------------------------------- GPU rain
const RAIN_V=`
attribute vec3 aBase; attribute vec4 aSeed;
uniform float uTime,uRain,uDensity,uFall,uLen,uWidth,uAlpha,uFar,uLean,uWind;
uniform vec3 uCam,uBox,uCol; uniform vec4 uSky[9];
uniform sampler2D uCover,uField; uniform vec4 uCoverBox,uLampBox; uniform vec2 uCoverRange,uWindDir;
varying vec2 vU; varying float vA; varying vec3 vCol;
void main(){
  if(aSeed.w>uDensity){gl_Position=vec4(3.,3.,0.,1.);return;}
  float sp=mix(.72,1.28,aSeed.x)*uFall;
  vec3 vel=vec3(uWindDir.x*(1.4+3.6*uWind),-sp,uWindDir.y*(1.4+3.6*uWind));
  vec3 q=aBase*uBox+vel*uTime;
  vec3 p;
  p.xz=mod(q.xz-uCam.xz+uBox.xz*.5,uBox.xz)-uBox.xz*.5+uCam.xz;
  p.y=mod(q.y-uCam.y+uBox.y*.22,uBox.y)+uCam.y-uBox.y*.22;
  if(p.y<-.4){gl_Position=vec4(3.,3.,0.,1.);return;}
  vec2 cuv=(p.xz-uCoverBox.xy)*uCoverBox.zw;
  if(all(greaterThanEqual(cuv,vec2(0.)))&&all(lessThanEqual(cuv,vec2(1.)))){vec4 c=texture2D(uCover,cuv); float H=uCoverRange.x+(c.r+c.g/255.)*uCoverRange.y; if(p.y<H-.30){gl_Position=vec4(3.,3.,0.,1.);return;}}
  vec4 mv=viewMatrix*vec4(p,1.);
  vec3 vv=(viewMatrix*vec4(vel,0.)).xyz;
  float sl=length(vv.xy), depth=-mv.z;
  vec2 dir=sl>.001?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x);
  float w=(.009+.005*aSeed.z)*uWidth, px=depth*.0015; if(w<px)w=px;
  float len=(.55+.55*aSeed.y)*uLen*(.7+.45*clamp(sp/9.5,0.,1.5));
  mv.xy+=nr*position.x*w+dir*position.y*len;
  vU=position.xy;
  // near streaks cover the first 34 m, distant streaks start at 24 m and reach 86 m, so looking out through glass still shows rain
  float fade=smoothstep(.35,1.3,depth)*(uFar>.5?(smoothstep(24.,42.,depth)*(1.-smoothstep(60.,86.,depth))):(1.-smoothstep(18.,34.,depth)));
  vA=uAlpha*(.55+.45*aSeed.y)*fade*clamp(uRain*1.5,0.,1.);
  vec2 luv=(p.xz-uLampBox.xy)/uLampBox.zw; vec3 lamp=vec3(0.);
  if(all(greaterThanEqual(luv,vec2(0.)))&&all(lessThanEqual(luv,vec2(1.)))){vec2 l=texture2D(uField,luv).rg; lamp=vec3(1.,.84,.60)*l.r+vec3(.78,.88,1.)*l.g;}
  vCol=uCol+lamp*(1.-clamp(uSky[6].w,0.,1.))*.14;
  gl_Position=projectionMatrix*mv;
}`;
const RAIN_F=`
varying vec2 vU; varying float vA; varying vec3 vCol;
void main(){
  float x=abs(vU.x), y=abs(vU.y); if(x>1.||y>1.)discard;
  float a=(1.-x*x)*(1.-x*x)*smoothstep(1.,.45,y)*vA;
  if(a<.004)discard;
  gl_FragColor=vec4(vCol*a,a);
}`;
function rainLayer(count,box,fall,len,width,alpha,far,seed){
  const g=new THREE.InstancedBufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));
  g.setIndex([0,1,2,0,2,3]);
  const base=new Float32Array(count*3), sd=new Float32Array(count*4), rnd=rng32(seed);
  for(let i=0;i<count;i++){base[i*3]=rnd();base[i*3+1]=rnd();base[i*3+2]=rnd();sd[i*4]=rnd();sd[i*4+1]=rnd();sd[i*4+2]=rnd();sd[i*4+3]=rnd()}
  g.setAttribute('aBase',new THREE.InstancedBufferAttribute(base,3)); g.setAttribute('aSeed',new THREE.InstancedBufferAttribute(sd,4)); g.instanceCount=count;
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,side:THREE.DoubleSide,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendEquation:THREE.AddEquation,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor,uniforms:{uTime:WU.time,uCam:{value:new THREE.Vector3()},uBox:{value:new THREE.Vector3(...box)},uRain:WU.rain,uDensity:{value:0},uWind:WU.wind,uSky:{value:SKY},uCover:WU.cover,uCoverBox:WU.coverBox,uCoverRange:WU.coverRange,uField:WU.lamp,uLampBox:WU.lampBox,uCol:WU.rainCol,uWindDir:WU.windDir,uFall:{value:fall},uLen:{value:len},uWidth:{value:width},uAlpha:{value:alpha},uFar:{value:far?1:0},uLean:WU.lean},vertexShader:RAIN_V,fragmentShader:RAIN_F});
  const m=new THREE.Mesh(g,mat); m.frustumCulled=false; m.renderOrder=6; m.visible=false; m.matrixAutoUpdate=false; sc.add(m); return m;
}
function ensureRain(){
  if(rainCreated||!ready||!sc)return;
  rainCreated=true;
  const small=lean;
  rainNear=rainLayer(small?1600:5600,[30,24,30],9.6,.72,.019,.70,false,13371);
  rainFar=rainLayer(small?1300:4400,[78,40,78],8.4,1.08,.030,.42,true,13372);
}
export function setVisible(on){const prev=!hiddenForPass; hiddenForPass=!on; if(rainNear){const vis=state.rain>.004&&!hiddenForPass; rainNear.visible=vis; rainFar.visible=vis} return prev}
function updateRainCol(){
  const day=clamp01((skyNowE()+6)/12), c=WU.rainCol.value;
  if(day>.06){const k=.92+.12*state.rain; c.setRGB(.54*k,.60*k,.69*k)}
  else {const k=.86+.22*state.rain; c.setRGB(.56*k,.66*k,.84*k)}
}
const skyNowE=()=>hooks.sunElevation?hooks.sunElevation():0;

// ---------------------------------------------------------------- per-frame update
const sig=()=>[state.rain,state.cloud,state.wind,state.haze,state.sun,state.ambient].map(v=>v.toFixed(3)).join();
function skySig(s){lastSkySig=s}
export function tick(dt,zone){
  if(!ready)return;
  dt=Math.max(0,Math.min(.1,dt||0)); timeSec+=dt; WU.time.value=timeSec;
  if(transition){
    transition.t+=dt; const k=Math.min(1,transition.t/transition.dur), e=smooth(k);
    blend(transition.from,transition.to,e,state); state.progress=clamp01((transition.t+(transition.total-transition.dur))/Math.max(.001,transition.total));
    if(k>=1){transition=null; setVals(preset(state.target)); state.progress=1; state.from=state.target; try{hooks.onWeatherSettled?.(state.target)}catch{}}
  }
  const prevWet=state.wet, sunH=clamp01(Math.sin(Math.max(0,skyNowE())*Math.PI/180));
  const wp=stepWet(state.wet,state.puddle,state.rain,dt,state.wind,sunH); state.wet=wp[0]; state.puddle=wp[1];
  // the wetness has practically dried: the surroundings can be captured again exactly as clear weather
  if(state.target==='clear'&&prevWet>.02&&state.wet<=.02)try{hooks.onDry?.()}catch{}
  WU.rain.value=state.rain; WU.cloud.value=state.cloud; WU.wind.value=state.wind; WU.haze.value=state.haze; WU.sun.value=state.sun; WU.ambient.value=state.ambient; WU.wet.value=state.wet; WU.puddle.value=state.puddle;
  const s=sig(); if(s!==lastSkySig){skySig(s); applyWeather()}
  if(state.rain>.004||state.wet>.002||preset(state.target).rain>0){ensureCover(); ensureRain()}
  const raining=state.rain>.004;
  if(rainNear){const vis=raining&&!hiddenForPass; rainNear.visible=vis; rainFar.visible=vis; if(vis){rainNear.material.uniforms.uCam.value.copy(cam.position); rainFar.material.uniforms.uCam.value.copy(cam.position); const dens=clamp01(.22+.78*state.rain); rainNear.material.uniforms.uDensity.value=dens; rainFar.material.uniforms.uDensity.value=clamp01(.18+.82*state.rain); updateRainCol()}}
  if(sc&&sc.fog){const out=zone==='out'||zone==='roof'||!zone, h=out?state.haze:0; sc.fog.near=150-(150-92)*h; sc.fog.far=560-(560-380)*h}
  // a few extra tiny water rings from the rain are spawned by nature.tick from WU.rain; no per-frame allocations here
}
export function advance(sec){const n=Math.max(1,Math.ceil(sec/.1)); for(let i=0;i<n;i++)tick(sec/n,'out')}
export function reset(){if(transition){transition=null} own=null; savePref(); shared={k:DEFAULT_KIND,prev:DEFAULT_KIND,at:0}; setVals(PRESETS.clear); state.from=state.target=state.condition=DEFAULT_KIND; state.wet=0; state.puddle=0; state.progress=1; state.duration=0; WU.rain.value=0; WU.cloud.value=0; WU.wind.value=1; WU.haze.value=0; WU.sun.value=1; WU.ambient.value=0; WU.wet.value=0; WU.puddle.value=0; skySig(''); applyWeather(); if(rainNear){rainNear.visible=false; rainFar.visible=false} notify()}

export function debug(){
  return {ready,state:{...state},shared:{...shared},own,lean,reduced,leanPref,pending,lastReply,hostId,
    transition:transition?{to:transition.to,dur:transition.dur,t:+transition.t.toFixed(2)}:null,
    cover:cover?{nx:cover.nx,nz:cover.nz,cell:+cover.cell.toFixed(2),x0:+cover.x0.toFixed(1),z0:+cover.z0.toFixed(1),minY:+cover.minY.toFixed(1),maxY:+cover.maxY.toFixed(1),tris:cover.tris,ms:cover.ms}:null,
    rain:rainCreated?{near:rainNear.geometry.instanceCount,far:rainFar.geometry.instanceCount,visible:rainNear.visible&&!hiddenForPass}:null,
    wetShader:WU.wet.value,puddleShader:WU.puddle.value,sky:[...SKY.slice(32,36)].map(v=>+v.toFixed(3))};
}
export const info={KINDS,PRESETS,LABELS,FIELDS};
export {isKind,isChoice,preset,transitionTime};
