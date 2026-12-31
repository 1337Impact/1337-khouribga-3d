// The shapes of the cars, the motorbike, the bicycle and the rider, out of lib/rides.bin. rides.py and rides.mjs made it.
// One material draws all plain parts: the corners say how rough and how much metal, and which of them are paint, lamps or cloth.
import {MeshoptDecoder as D} from 'three/addons/libs/meshopt_decoder.module.js';
export async function readRides(X,b){   // X holds the few classes of three.js this needs, so the page has them only once
  await D.ready; const n=new DataView(b.buffer,b.byteOffset).getUint32(0,true), list=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))), base=4+n, out={};
  const cut=([o,l],count,stride,mode,filter)=>{const t=new Uint8Array(count*stride); D.decodeGltfBuffer(t,count,stride,b.subarray(base+o,base+o+l),mode,filter); return t.buffer};
  for(const [name,m] of Object.entries(list)){if(!m.t){out[name]=m;continue} if(m.of){const o=out[m.of], g=new X.BufferGeometry(); for(const k in o.attributes)g.setAttribute(k,o.attributes[k]); g.boundingSphere=o.boundingSphere; g.boundingBox=o.boundingBox; g.setIndex(new X.BufferAttribute(new Uint16Array(cut(m.idx,m.t*3,2,'TRIANGLES')),1)); if(m.far)g.userData.far=new X.BufferAttribute(new Uint16Array(cut(m.far,m.f*3,2,'TRIANGLES')),1); out[name]=g; continue}
    const g=new X.BufferGeometry(), at=(k,A,w,p,nm=true)=>g.setAttribute(k,new X.BufferAttribute(new A(p),w,nm)), P=new Uint16Array(cut(m.pos,m.n,8,'ATTRIBUTES')), V=new Float32Array(m.n*3);
    for(let i=0;i<m.n;i++)for(let k=0;k<3;k++)V[i*3+k]=m.lo[k]+P[i*4+k]/65535*m.size;
    g.setAttribute('position',new X.BufferAttribute(V,3)); at('normal',Int8Array,4,cut(m.nor,m.n,4,'ATTRIBUTES','OCTAHEDRAL')); at('look',Uint8Array,4,cut(m.col,m.n,4,'ATTRIBUTES')); at('skin',Uint8Array,4,cut(m.mat,m.n,4,'ATTRIBUTES'));
    g.setIndex(new X.BufferAttribute(new Uint16Array(cut(m.idx,m.t*3,2,'TRIANGLES')),1)); if(m.far)g.userData.far=new X.BufferAttribute(new Uint16Array(cut(m.far,m.f*3,2,'TRIANGLES')),1); g.computeBoundingSphere(); g.computeBoundingBox(); out[name]=g}
  if(list.heli_pivots)out.heli_pivots=list.heli_pivots;   // rotor pivots of the Kestrel K2 added by rides_heli.py / rides.mjs
  return out}
// paint, cloth: colours. emissive: the small light inside, on everything but the paint. lamps.x lights the front, lamps.y the back
export function rideSkin(X,paint,cloth=0x39424e){
  const u={paint:{value:new X.Color(paint)},cloth:{value:new X.Color(cloth)},lamps:{value:new X.Vector2(0,.12)}}, m=new X.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:1});
  m.userData.u=u; m.customProgramCacheKey=()=>'ride';
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader='attribute vec4 look; attribute vec4 skin; varying vec4 vLook; varying vec2 vSkin; varying float vKind;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vLook=look; vKind=floor(look.a*5.1+.5); vSkin=skin.xy;');
    s.fragmentShader='varying vec4 vLook; varying vec2 vSkin; varying float vKind; uniform vec3 paint, cloth; uniform vec2 lamps;\n'+s.fragmentShader
      .replace('#include <color_fragment>','vec3 lk=vLook.rgb*vLook.rgb; float kd=floor(vKind+.5); diffuseColor.rgb=kd==1.?paint*lk:kd==4.?cloth*lk*2.:lk;')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=kd==1.?.26:max(.05,vSkin.x);').replace('#include <metalnessmap_fragment>','float metalnessFactor=kd==1.?.35:vSkin.y;')
      .replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=kd==1.||kd==5.?vec3(0.):diffuseColor.rgb*(1.-metalnessFactor); if(kd==2.)totalEmissiveRadiance+=vec3(1.,.95,.85)*lamps.x; if(kd==3.)totalEmissiveRadiance+=vec3(1.,.03,.015)*lamps.y;')};   // kind 5: plain colour, no glow (Kestrel body)
  return m}
