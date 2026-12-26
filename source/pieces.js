// The pieces on the chess tables follow the games, so everybody around can watch. board.js calls set() with every news of a table and app2.js tick() in every picture.
// The chess set of furn.py is one shape. This file cuts it into the board and its twelve kinds of pieces, so a piece looks the same here and there.
// A table without a game, or far away, keeps the still set of furn.py. Only a table near you with a game gets moving pieces, and all tables share the same few draw calls.
import * as THREE from 'three';
const S=.045, TOP=.018, NEAR=11, SLIDE=.55, KINDS='RNBQKP', FILE={R:0,N:1,B:2,Q:3,K:4,P:0};   // S and TOP copy furn.py. metres, then seconds for one move. FILE: where the pattern of a piece stands
const px=s=>((s>>3)-3.5)*S, pz=s=>((s&7)-3.5)*S, ease=t=>t*t*(3-2*t);
let tables=[], kinds={}, plates=[], cam=null, still=false, seen=''; const group=new THREE.Group(), M=new THREE.Matrix4(), V=new THREE.Vector3(), fr=new THREE.Frustum(), ball=new THREE.Sphere(new THREE.Vector3(),.35);
// the triangles of one square, moved to the middle
function cut(g,s){const P=g.attributes.position, I=g.index, out={}, pick=[], x=px(s), z=pz(s); for(let i=0;i<I.count;i+=3){const v=[0,1,2].map(k=>I.getX(i+k)), a=v.reduce((n,j)=>n+P.getX(j),0)/3, b=v.reduce((n,j)=>n+P.getZ(j),0)/3; if(Math.abs(a-x)<S/2&&Math.abs(b-z)<S/2)pick.push(...v)}
  const o=new THREE.BufferGeometry(); for(const n in g.attributes){const A=g.attributes[n], w=A.itemSize; out[n]=new Float32Array(pick.length*w); pick.forEach((j,i)=>{for(let k=0;k<w;k++)out[n][i*w+k]=A.getComponent(j,k)-(n==='position'?[x,0,z][k]:0)}); o.setAttribute(n,new THREE.BufferAttribute(out[n],w))} return o}
const many=(g,m,n)=>{const o=new THREE.InstancedMesh(g,m,n); o.count=0; o.visible=false; o.frustumCulled=false; o.receiveShadow=true; o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); group.add(o); return o};
// model: the chess set. lod: its entry in the list of furniture in app2.js, in the same order as the tables
export function setup(o){cam=o.cam; still=o.still; const n=o.lod.m.length; o.model.updateWorldMatrix(true,true); const back=o.model.matrixWorld.clone().invert();
  o.model.traverse(m=>{if(!m.isMesh)return; const g=m.geometry.clone().applyMatrix4(M.multiplyMatrices(back,m.matrixWorld)), t=/^white/.test(m.material.name)?0:/^black/.test(m.material.name)?1:-1; if(t<0)return plates.push(many(g,m.material,n)); for(const k of KINDS)kinds[t?k.toLowerCase():k]=many(cut(g,FILE[k]+(k==='P'?t?48:8:t?56:0)),m.material,n*(k==='P'?8:10))});
  tables=o.lod.m.map((m,i)=>{const on=o.lod.on[i], t={m,back:m.clone().multiply(new THREE.Matrix4().makeRotationY(Math.PI)),at:new THREE.Vector3().setFromMatrixPosition(m),on,w:0,L:null,live:false}; o.lod.on[i]={get visible(){return on.visible&&!t.live}}; return t}); return group}
// b: the 64 letters of the position, or null without a game. w: which seat is white. m: the move that led there, or null to put everything in its place at once
export function set(i,b,w,m,now=performance.now()){const t=tables[i]; if(!t)return; t.w=w; seen=''; if(!b){t.L=null; return}
  if(m&&t.L&&!still){const L=t.L.filter(p=>!p.gone), take=m.k==='ep'?m.z+(b[m.z]==='p'?8:-8):m.z, go=(a,z,k)=>{const p=L.find(p=>p.s===a); if(p)Object.assign(p,{from:a,s:z,t:now,next:k})}, x=L.find(p=>p.s===take); if(x)x.gone=now; go(m.a,m.z,b[m.z]); if(m.k==='castle')m.z>m.a?go(m.z+1,m.z-1):go(m.z-2,m.z+1);
    // every piece has to stand where the position says. if not, start again below
    const now_=L.filter(p=>!p.gone); t.L=L; if(now_.length===b.filter(c=>c!==' ').length&&now_.every(p=>b[p.s]===(p.next??p.k)))return}
  t.L=b.flatMap((c,s)=>c===' '?[]:[{k:c,s,t:0}])}
export function tick(now=performance.now()){if(!tables.length)return; let any=false, key=''; for(const [i,t] of tables.entries()){const d=t.at.distanceTo(cam.position); t.live=!!t.L&&t.on.visible&&d<(t.live?NEAR+1:NEAR); if(t.live){any=true; key+=i+','}}
  if(!any){group.visible=false; seen=''; return} group.visible=true; fr.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  const see=tables.filter(t=>t.live&&fr.intersectsSphere(ball.set(t.at,.35))); key=see.map(t=>tables.indexOf(t)).join(); let moving=false; for(const t of see)for(const p of t.L)if(p.t||p.gone)moving=true;
  if(!moving&&key===seen)return; seen=moving?'':key; const n=new Map(), put=(o,m)=>{const k=n.get(o)??0; if(k<o.instanceMatrix.count){o.setMatrixAt(k,m); n.set(o,k+1)}};
  for(const t of see){const base=t.w?t.back:t.m; for(const o of plates)put(o,base);
    t.L=t.L.filter(p=>!p.gone||now-p.gone<SLIDE*1000); for(const p of t.L){const u=p.t?Math.min(1,(now-p.t)/1000/SLIDE):1, k=ease(u); let x=px(p.s), y=0, z=pz(p.s), s=1; if(u<1){x+=(px(p.from)-x)*(1-k); z+=(pz(p.from)-z)*(1-k); y=.05*Math.sin(Math.PI*k)} else{p.t=0; if(p.next){p.k=p.next; p.next=null}}
      if(p.gone){const v=(now-p.gone)/1000/SLIDE; s=1-ease(Math.max(0,Math.min(1,(v-.45)/.5))); if(s<=.01)continue} M.makeScale(s,s,s).setPosition(x,y+TOP*(1-s),z); put(kinds[p.k],M.premultiply(base))}}
  for(const o of [...plates,...Object.values(kinds)]){const c=n.get(o)??0; o.count=c; o.visible=c>0; if(c)o.instanceMatrix.needsUpdate=true}}
export const debug={get tables(){return tables},kinds,group};
