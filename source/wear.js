// Dresses a character. people/ holds a body for each character and every garment once. Each corner of a garment hangs on three corners of the skin, so any garment fits any body:
// its place is the mix of those three, plus a small step away from the skin. humans.py and santa.py make the files and looks.js says what somebody wears.
// The colours are numbers in the material, so a new colour needs no new shape and no download.
import * as THREE from 'three';
import * as files from './files.js';
import {full,find,list} from './looks.js';
import * as hand from './hand.js';
const TYPES={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array}, bag=new Map();
const once=(k,f)=>{if(!bag.has(k))bag.set(k,f().catch(e=>{bag.delete(k); throw e})); return bag.get(k)};
// one file: a header, then arrays with the same byte of every number side by side
const read=name=>once(name,async()=>{const b=await files.unzip(await files.get('people:'+name)), n=new DataView(b.buffer,b.byteOffset).getUint32(0,true), h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))), o={h}; let at=4+n;
  for(const [k,t,w,count] of h.arrays){const T=TYPES[t], q=w*T.BYTES_PER_ELEMENT, d=new Uint8Array(count*q); for(let j=0;j<q;j++)for(let i=0;i<count;i++)d[i*q+j]=b[at+j*count+i]; at+=count*q; o[k]=new T(d.buffer)} return o});
// Keep the small compressed pictures. Only decode them when fitting an outfit.
const bytes=name=>once('avif:'+name,()=>files.best('people:'+name+':pic'));
const picture=name=>once('pic:'+name,async()=>{const t=new THREE.Texture(await files.decode(await bytes(name))); t.colorSpace=THREE.SRGBColorSpace; t.flipY=false; t.anisotropy=4; t.needsUpdate=true; return t}).catch(e=>{bag.delete('avif:'+name);throw e});
// pictures are what fills a phone. somebody who tries on everything keeps only the last ones that nobody wears any more
const worn=new Map(), idle=new Set(), hold=n=>{worn.set(n,(worn.get(n)??0)+1); idle.delete(n)}, letgo=n=>{const c=worn.get(n)-1; worn.set(n,c); if(c)return; idle.add(n); while(idle.size>(files.card.lean?4:12)){const [old]=idle; idle.delete(old); bag.get('pic:'+old)?.then(t=>{t.dispose(); t.image?.close?.()},()=>{}); bag.delete('pic:'+old)}};
const sum=(a,w)=>{for(let i=w;i<a.length;i++)a[i]+=a[i-w]; return a};   // the files hold only the step from one corner to the next
const base=()=>read('base').then(b=>{b.sum??=sum(b.mean,3); return b});
const body=look=>once('body:'+look,async()=>{const [b,p]=await Promise.all([base(),read('body_'+look)]), d=sum(p.pos,3), P=new Float32Array(d.length); for(let i=0;i<d.length;i++)P[i]=(b.sum[i]+d[i])*b.h.step; const r=hand.rig(b,Float32Array.from(b.sum.subarray(0,b.h.skin*3),v=>v*b.h.step)); p.h.hands=r.map(q=>hand.measure(q,P,p.h.joints[q.bone])); return {P,h:p.h}});
function normals(P,I,src){const N=new Float32Array(P.length); for(let i=0;i<I.length;i+=3){const a=src[I[i]]*3,b=src[I[i+1]]*3,c=src[I[i+2]]*3, ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2], x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx; for(const q of [a,b,c]){N[q]+=x;N[q+1]+=y;N[q+2]+=z}} return N}
// a garment on a body
function fit(g,P){const n=g.ref.length/3, X=new Float32Array(n*3), W=g.h.wide, O=g.h.off, s=[0,1,2].map(k=>{const q=g.h.scale?.[k]; return g.h.scale?q?Math.abs(P[q[0]*3+k]-P[q[1]*3+k])/q[2]:.1:1}); for(let i=0;i<n;i++){const a=g.w[i*2]*W,b=g.w[i*2+1]*W,c=1-a-b, p=g.ref[i*3]*3,q=g.ref[i*3+1]*3,r=g.ref[i*3+2]*3; for(let k=0;k<3;k++)X[i*3+k]=P[p+k]*a+P[q+k]*b+P[r+k]*c+g.off[i*3+k]*O*s[k]} return X}
// the hair goes under the hat. cap in the file of the hat is the room inside: its middle, how it tilts, half its width and length, and its height
// below the brim the hair stays as it is, above it every corner moves in until it is inside
function tuck(g,P,X){const [cx,cy,cz,tilt,rx,rz,high]=g.h.cap, s=g.h.scale.map((q,k)=>Math.abs(P[q[0]*3+k]-P[q[1]*3+k])/q[2]), a=g.w[0]*g.h.wide, b=g.w[1]*g.h.wide, w=[a,b,1-a-b], o=[0,1,2].map(k=>w.reduce((v,q,j)=>v+q*P[g.ref[j]*3+k],0));
  for(let i=0;i<X.length;i+=3){const x=(X[i]-o[0])/s[0]-cx, z=(X[i+2]-o[2])/s[2]-cz, y=(X[i+1]-o[1])/s[1]-cy-tilt*z, t=Math.min(1,Math.max(0,(y+.035)/.035)), k=t*t*(3-2*t); if(!k)continue;
    const h=Math.min(y,high*.86), out=Math.hypot(x/rx,z/rz), room=.93*Math.sqrt(1-(Math.max(0,h)/high)**2), m=out>room?1-k*(1-room/out):1; X[i]=o[0]+(x*m+cx)*s[0]; X[i+2]=o[2]+(z*m+cz)*s[2]; X[i+1]=o[1]+(h+cy+tilt*z*m)*s[1]}}
// two garments that were not made for each other. the waist of the trousers and the skin go under the top.
// every corner of X looks for the nearest place on the other garment and moves along its normal until it is under it
// N holds the normals of X, because only places that face the same way count, not the inside of a jacket. use leaves out corners that do not matter
// spatial hash grid (6 cm cells) over top's vertices and LOD0 face centroids, reused across legs and skin passes
function grid({X:Y,g}){const src=g.src, I=g.idx, n0=g.h.lod[0], nv=Y.length/3, nt=n0/3, n=normals(Y,I.subarray(0,n0),src), F=new Float32Array((nv+nt)*6);
  let k=0, x0=9, y0=9, z0=9, x1=-9, y1=-9, z1=-9;
  const put=(px,py,pz,nx,ny,nz)=>{const l=Math.hypot(nx,ny,nz)||1; F[k]=px; F[k+1]=py; F[k+2]=pz; F[k+3]=nx/l; F[k+4]=ny/l; F[k+5]=nz/l; k+=6;
    if(px<x0)x0=px; if(px>x1)x1=px; if(py<y0)y0=py; if(py>y1)y1=py; if(pz<z0)z0=pz; if(pz>z1)z1=pz};
  for(let i=0;i<nv;i++){const o=i*3; put(Y[o],Y[o+1],Y[o+2],n[o],n[o+1],n[o+2])}
  for(let i=0;i<n0;i+=3){const a=src[I[i]]*3, b=src[I[i+1]]*3, c=src[I[i+2]]*3;
    put((Y[a]+Y[b]+Y[c])/3,(Y[a+1]+Y[b+1]+Y[c+1])/3,(Y[a+2]+Y[b+2]+Y[c+2])/3,(n[a]+n[b]+n[c])/3,(n[a+1]+n[b+1]+n[c+1])/3,(n[a+2]+n[b+2]+n[c+2])/3)}
  const R=.06, inv=1/R, nx=Math.max(1,Math.floor((x1-x0)*inv)+1), ny=Math.max(1,Math.floor((y1-y0)*inv)+1), nz=Math.max(1,Math.floor((z1-z0)*inv)+1), count=k/6;
  const head=new Int32Array(nx*ny*nz).fill(-1), next=new Int32Array(count);
  for(let p=0;p<count;p++){const o=p*6, ix=Math.floor((F[o]-x0)*inv), iy=Math.floor((F[o+1]-y0)*inv), iz=Math.floor((F[o+2]-z0)*inv), h=(iz*ny+iy)*nx+ix; next[p]=head[h]; head[h]=p}
  return {F,x0,y0,z0,inv,nx,ny,nz,head,next}}
function part(top,X,N,gap,use=()=>true){const G=top._grid??=grid(top), {F,x0,y0,z0,inv,nx,ny,nz,head,next}=G;
  let lo=9,hi=-9; for(let i=0;i<X.length/3;i++)if(use(i)){const y=X[i*3+1]; if(y<lo)lo=y; if(y>hi)hi=y}
  const yLo=lo-.03, yHi=hi+.03;
  for(let c=0;c<X.length/3;c++){if(!use(c))continue; const i=c*3, X0=X[i],X1=X[i+1],X2=X[i+2],a=N[i],e=N[i+1],f=N[i+2];
    const cx=Math.floor((X0-x0)*inv), cy=Math.floor((X1-y0)*inv), cz=Math.floor((X2-z0)*inv);
    if(cx<-1||cx>nx||cy<-1||cy>ny||cz<-1||cz>nz)continue;
    const ix0=Math.max(0,cx-1), ix1=Math.min(nx-1,cx+1), iy0=Math.max(0,cy-1), iy1=Math.min(ny-1,cy+1), iz0=Math.max(0,cz-1), iz1=Math.min(nz-1,cz+1);
    let best=.0036, b=-1;
    for(let iz=iz0;iz<=iz1;iz++)for(let iy=iy0;iy<=iy1;iy++){const row=(iz*ny+iy)*nx;
      for(let ix=ix0;ix<=ix1;ix++)for(let p=head[row+ix];p>=0;p=next[p]){const j=p*6, fy=F[j+1]; if(fy<yLo||fy>yHi)continue;
        const x=X0-F[j],y=X1-fy,z=X2-F[j+2],q=x*x+y*y+z*z; if(q>.0036||a*F[j+3]+e*F[j+4]+f*F[j+5]<=0)continue; if(q<best||q===best&&j<b){best=q;b=j}}}
    if(b<0)continue;
    const d=(X0-F[b])*F[b+3]+(X1-F[b+1])*F[b+4]+(X2-F[b+2])*F[b+5], beside=Math.sqrt(Math.max(0,best-d*d)), move=Math.min(0,-gap-d)*(1-Math.min(1,Math.max(0,(beside-.012)/.04)));
    X[i]+=F[b+3]*move; X[i+1]+=F[b+4]*move; X[i+2]+=F[b+5]*move}}

// ---------------------------------------------------------------- the materials
// skin: the alpha of the picture is where a beard grows, zone is where hair lies over it. cloth: the grey picture takes the colour, zone is the part that never takes it, like the shirt under a jacket, and the alpha holds the print
const GLSL={
  skin:`vec4 t=texture2D(map,vMapUv); vec3 c=t.rgb*tone; c=mix(c,hair*.53,clamp((1.-t.a)/.6*beard,0.,1.)*.92); c=mix(c,hair*.61,vZone*.9); diffuseColor.rgb*=c;`,
  cloth:`vec4 t=texture2D(map,vec2(vMapUv.x,two>.5?vMapUv.y*.497+.0015:vMapUv.y)), g=two>.5?texture2D(map,vec2(vMapUv.x,vMapUv.y*.497+.5015)):t; vec4 dye=vZone>.5?vec4(1.,1.,1.,0.):dyeA; vec3 c=mix(t.rgb,min(vec3(1.),g.rgb*1.64)*dye.rgb,two>.5?dye.a*smoothstep(.5,.9,g.a):1.); c=mix(c,print.rgb,two>.5?0.:clamp((1.-t.a)/.6,0.,1.)*print.a); diffuseColor.rgb*=c;`,
  hair:`vec4 t=texture2D(map,vMapUv); diffuseColor*=vec4(t.rgb*hair,t.a);`,
  eyes:`diffuseColor.rgb*=texture2D(map,vMapUv*vec2(.25,.3333)+eye).rgb;`};
function stuff(kind,map,two=0){const m=new THREE.MeshStandardMaterial({map,roughness:kind==='eyes'?.3:.78,side:kind==='skin'||kind==='eyes'?THREE.FrontSide:THREE.DoubleSide}), c=()=>({value:new THREE.Color(1,1,1)}), u=m.userData.u={tone:c(),hair:c(),beard:{value:0},dyeA:{value:new THREE.Vector4()},print:{value:new THREE.Vector4()},two:{value:two},eye:{value:new THREE.Vector2()}};
  // the edges of hair stay soft, and the page never shines through them
  if(kind==='hair')Object.assign(m,{alphaTest:.42,alphaToCoverage:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.ZeroFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u); s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float zone; varying float vZone;').replace('#include <uv_vertex>','#include <uv_vertex>\nvZone=zone;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vZone; uniform vec3 tone,hair; uniform float beard,two; uniform vec4 dyeA,print; uniform vec2 eye;').replace('#include <map_fragment>',GLSL[kind]).replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=diffuseColor.rgb;')};   // emissive is the small light in a car, see lamp in people.js
  m.customProgramCacheKey=()=>'wear-'+kind; return m}
const C=new THREE.Color(), dye=(v,hex)=>{if(!hex)v.set(1,1,1,0); else{C.set(hex); v.set(C.r,C.g,C.b,1)}};
// put the colours of a look on materials that are already there
export function paint(d,look,style){const s=full(look,style), M=d.parts, of=(slot,k)=>s[k]??find(slot,s[slot])?.colour, eye=Math.max(0,list('eyes').findIndex(x=>x.id===s.eyes));
  {const u=M.skin.userData.u; u.beard.value=s.beard??0; if(s.skin){C.set(d.h.skin); const [r,g,b]=C.toArray(); C.set(s.skin); u.tone.value.setRGB(Math.min(6,C.r/r),Math.min(6,C.g/g),Math.min(6,C.b/b))} else u.tone.value.setRGB(1,1,1)}
  const hair=s.hairc??'#2a2220'; for(const k of ['skin','hair','whiskers'])if(M[k])M[k].userData.u.hair.value.set(hair);
  M.eyes.userData.u.eye.value.set(eye%4*.25,Math.floor(eye/4)/3);
  dye(M.top.userData.u.dyeA.value,of('top','topc')); if(M.legs)dye(M.legs.userData.u.dyeA.value,of('legs','legsc')); dye(M.shoes.userData.u.dyeA.value,of('shoes','shoesc')); if(M.hat)dye(M.hat.userData.u.dyeA.value,of('hat','hatc'));
  if(M.glasses)dye(M.glasses.userData.u.dyeA.value,'#22201f');
  const p=M.top.userData.u.print.value; dye(p,'#f2f2ee'); p.w=s.print?1:0}
// what needs a new shape when it changes. everything else is only paint
export const shape=(look,style)=>{const s=full(look,style), whole=find('top',s.top).whole; return [look,s.top,whole?'':s.legs,s.shoes,s.hair,s.hat,s.glasses?1:0].join()};

// ---------------------------------------------------------------- one dressed person, as one mesh with three grades of detail
const OFF=new Set([5,9,17,12,13,20,21]);   // the head, the hands and the feet never touch a top
function outfit(look,s,whole){return [['skin','base','body_'+look],['eyes','eyes','eyes'],['top','tops_'+s.top],...(whole?[]:[['legs','legs_'+s.legs]]),['shoes','shoes_'+s.shoes],...(s.hair==='bald'?[]:[['hair','hair_'+s.hair]]),...(s.hat==='none'?[]:[['hat','hats_'+s.hat]]),...(s.whiskers?[['whiskers','whiskers_'+s.whiskers]]:[]),...(s.glasses?[['glasses','glasses']]:[])]}
// All requests share the same cache, including a click during a background load.
export function preload(name){return Promise.all([read(name),bytes(name)])}
export function preloadLook(look,style){
  const s=full(look,style);
  return Promise.all(outfit(look,s,find('top',s.top).whole).map(([k,f,p=f])=>
    k==='skin'?Promise.all([body(look),bytes(p)]):preload(f)))
}
// Each prepared outfit has a single owner. A preview takes it or we release it.
const prepared=new Map();
export function trim(keys){
  for(const [key,job] of prepared)if(!keys.has(key)){
    prepared.delete(key); job.then(d=>d?.free(),()=>{})
  }
}
export function prepare(look,style){
  const key=shape(look,style);
  if(!prepared.has(key)){
    const job=sewOutfit(look,style);
    prepared.set(key,job);
    job.catch(()=>{if(prepared.get(key)===job)prepared.delete(key)})
  }
  return prepared.get(key)
}
export async function dress(look,style,stale){
  const key=shape(look,style), job=prepared.get(key);
  if(!job)return sewOutfit(look,style,stale);
  prepared.delete(key);
  const d=await job; paint(d,look,style); return d
}
async function sewOutfit(look,style,stale){
  const s=full(look,style), whole=find('top',s.top).whole, want=outfit(look,s,whole);
  const pics=want.map(([,f,p=f])=>p); pics.forEach(hold);
  try{return await sew(look,s,style,whole,want,()=>pics.forEach(letgo),stale)}catch(e){pics.forEach(letgo); throw e}}
async function sew(look,s,style,whole,want,done,stale){
  const [b,...got]=await Promise.all([body(look),...want.map(async([k,f,p=f])=>{const [g,map]=await Promise.all([k==='skin'?base():read(f),picture(p)]); return {k,g,map}})]), P=b.P, skin=got[0].g.h.skin;
  if(stale?.()){done(); return null}
  // nobody sees the skin under the clothes, so it is not there and cannot poke through
  const hide=new Uint8Array(skin), scalp=new Uint8Array(skin); for(const {g} of got){if(g.hide)for(let i=0;i<skin;i++)hide[i]|=g.hide[i]; if(g.scalp)for(let i=0;i<skin;i++)scalp[i]=Math.max(scalp[i],g.scalp[i])}
  let count=0; for(const q of got){q.X=q.k==='skin'?P:fit(q.g,P); q.at=count; count+=q.g.src.length} {const on=k=>got.find(q=>q.k===k), top=on('top'), legs=on('legs'), hat=on('hat'), hair=on('hair'), s=got[0], N=q=>normals(q.X,q.g.idx.subarray(0,q.g.h.lod[0]),q.g.src);
    if(hat&&hair)tuck(hat.g,P,hair.X);
    if(legs)part(top,legs.X,N(legs),.006);
    s.X=P.slice(0,skin*3); const {idx,src,si,h}=s.g, bare=new Uint8Array(skin); for(let i=0;i<h.lod[0];i+=3){const t=[0,1,2].map(k=>src[idx[i+k]]); if(!t.every(v=>hide[v]))for(const v of t)if(!OFF.has(si[v*4]))bare[v]=1} part(top,s.X,N(s),.007,i=>bare[i])}
  let hem=9; for(const q of got)if(q.k==='legs'||q.k==='top'&&whole)for(let i=1;i<q.X.length;i+=3)hem=Math.min(hem,q.X[i]);
  const pos=new Float32Array(count*3), nor=new Int8Array(count*3), uv=new Uint16Array(count*2), si=new Uint8Array(count*4), sw=new Uint8Array(count*4), zone=new Uint8Array(count), lods=[[],[],[]], groups=[[],[],[]], parts={}, materials=[];
  got.forEach(({k,g,map,X,at},part)=>{const n=g.src.length, N=normals(X,g.idx.subarray(0,g.h.lod[0]),g.src), F=normals(X,g.idx.subarray(g.h.lod[0]),g.src); for(let i=0;i<N.length;i+=3)if(!N[i]&&!N[i+1]&&!N[i+2])for(let j=0;j<3;j++)N[i+j]=F[i+j];   // some corners are only in the lighter copies. without a normal they turn black
    for(let i=0;i<n;i++){const q=g.src[i], l=127/(Math.hypot(N[q*3],N[q*3+1],N[q*3+2])||1); for(let j=0;j<3;j++){pos[(at+i)*3+j]=X[q*3+j]; nor[(at+i)*3+j]=Math.round(N[q*3+j]*l)} for(let j=0;j<4;j++){si[(at+i)*4+j]=g.si[q*4+j]; sw[(at+i)*4+j]=g.sw[q*4+j]} const f=k==='skin'&&hand.hang(g.rig,q); if(f){si.set(f.i,(at+i)*4); sw.set(f.w,(at+i)*4)} zone[at+i]=k==='skin'?scalp[q]:g.zone?.[i]?255:0} uv.set(g.uv,at*2);
    // no socks through the trousers, and no boots through a long dress. tall: up to which hem that counts
    const cut=k==='shoes'&&hem<(whole?g.h.tall??.16:.16)?hem+.022:null, gone=k==='skin'?t=>hide[g.src[t[0]]]&&hide[g.src[t[1]]]&&hide[g.src[t[2]]]:cut===null?()=>false:t=>Math.min(...t.map(i=>X[g.src[i]*3+1]))>=cut;
    let from=0; g.h.lod.forEach((c,d)=>{const I=lods[d], start=I.length; for(let i=from;i<from+c;i+=3){const t=[g.idx[i],g.idx[i+1],g.idx[i+2]]; if(!gone(t))I.push(t[0]+at,t[1]+at,t[2]+at)} from+=c; groups[d].push([start,I.length-start,part])});
    materials.push(parts[k]=stuff(k==='skin'||k==='eyes'||k==='hair'?k:k==='whiskers'?'hair':'cloth',map,g.h.own??0))});
  const A={position:new THREE.BufferAttribute(pos,3),normal:new THREE.BufferAttribute(nor,3,true),uv:new THREE.BufferAttribute(uv,2,true),skinIndex:new THREE.BufferAttribute(si,4),skinWeight:new THREE.BufferAttribute(sw,4,true),zone:new THREE.BufferAttribute(zone,1,true)};
  const lod=lods.map((I,d)=>{const o=new THREE.BufferGeometry(); for(const k in A)o.setAttribute(k,A[k]); o.setIndex(new THREE.BufferAttribute(new Uint16Array(I),1)); for(const q of groups[d])if(q[1])o.addGroup(...q); o.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,b.h.height/2,0),b.h.height*.75); return o});
  const d={h:b.h,lod,parts,materials,free(){for(const o of lod)o?.dispose(); for(const m of materials)m.dispose(); done()}}; paint(d,look,style); return d}
