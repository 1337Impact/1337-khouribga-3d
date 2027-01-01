// The hands: fingers that bend, and a palm that knows where its skin is, so two hands can really hold each other. The right one shakes hands and strokes cats, and both make fists.
// The characters come with one bone for each whole hand. This file finds the five fingers in the shape of the skin and gives each of them three more bones.
// wear.js hangs the skin on them, people.js bends them. Lengths are metres on the mean body, and every body measures its own joints.
import * as THREE from 'three';
export const COUNT=15, HANDS=[{bone:17,first:22,out:1},{bone:9,first:37,out:-1}];   // the right hand, then the left. bone: its number in moves.json. first: where its finger bones begin. they follow after the last one there: thumb, index, middle, ring, little, from the palm to the tip. out: the left hand is a mirror image, so its palm looks the other way
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t)}, at=(P,i)=>V(P[i*3],P[i*3+1],P[i*3+2]);
// how far each joint lies from the tip: the last one, the middle one, the knuckle. thumb first
const JOINTS=[[.027,.054,.088],[.022,.043,.078],[.024,.048,.086],[.022,.045,.080],[.019,.036,.066]], SOFT=.007;

// ---------------------------------------------------------------- once, on the mean body
// both hands. the corners of a hand, and for the corners of a finger: which finger, how far from its tip along the skin, and the pull of its three bones
export const rig=(g,P)=>g.rig??=HANDS.map(H=>find(g,P,H));
function find(g,P,H){const {src,idx,si,sw,h}=g, nb=new Map(), pure=new Set(); for(let i=0;i<h.skin;i++)for(let j=0;j<4;j++)if(si[i*4+j]===H.bone&&sw[i*4+j]>127){nb.set(i,new Set()); if(sw[i*4+j]>250)pure.add(i)}
  for(let i=0;i<h.lod[0];i+=3){const t=[src[idx[i]],src[idx[i+1]],src[idx[i+2]]]; for(const a of t)for(const b of t)if(a!==b&&nb.has(a)&&nb.has(b))nb.get(a).add(b)}
  const X=new Map([...nb.keys()].map(i=>[i,at(P,i)])), far=(from,max=9)=>{const d=new Map(from.map(i=>[i,0])), open=new Set(from); while(open.size){let x=null; for(const q of open)if(x===null||d.get(q)<d.get(x))x=q; open.delete(x); if(d.get(x)<max)for(const y of nb.get(x)){const e=d.get(x)+X.get(x).distanceTo(X.get(y)); if(e<(d.get(y)??9)-1e-9){d.set(y,e); open.add(y)}}} return d};
  // the tips are the places from which every way leads back to the wrist. along the skin two tips are far apart, so a bump on a finger is none
  const wrist=[...nb.keys()].filter(i=>nb.get(i).size&&!pure.has(i)), G=far(wrist.length?wrist:[[...nb.keys()].filter(i=>nb.get(i).size).sort((a,b)=>X.get(b).y-X.get(a).y)[0]]), tips=[], near=new Set(); for(const i of [...G.keys()].filter(i=>[...nb.get(i)].every(j=>G.get(j)<=G.get(i))).sort((a,b)=>G.get(b)-G.get(a)))if(tips.length<5&&!near.has(i)){tips.push(i); for(const j of far([i],.05).keys())near.add(j)}
  // the thumb is the tip nearest to the front, then they stand in a row
  const mid=tips.reduce((v,i)=>v.add(X.get(i)),V()).divideScalar(5), thumb=tips.reduce((a,b)=>X.get(a).distanceTo(mid)>X.get(b).distanceTo(mid)?a:b), row=[thumb,...tips.filter(i=>i!==thumb).sort((a,b)=>X.get(a).distanceTo(X.get(thumb))-X.get(b).distanceTo(X.get(thumb)))];
  const of=new Map(); row.forEach((t,f)=>{for(const [i,s] of far([t],.12))if(pure.has(i)&&s<(of.get(i)?.s??9))of.set(i,{f,s})});
  // rings of corners around each finger, counted from the tip. their middles are the line the bones follow
  const rings=row.map(t=>{const seen=new Set([t]), out=[]; let edge=[t]; for(let n=0;n<5;n++){const next=[]; for(const x of edge)for(const y of nb.get(x))if(!seen.has(y)){seen.add(y); next.push(y)} edge=next; if(n>1)out.push({c:edge,s:edge.reduce((s,i)=>s+(of.get(i)?.s??0),0)/edge.length})} return out});
  for(const o of of.values()){const J=JOINTS[o.f]; o.w=J.map((j,k)=>1-smooth(j-SOFT*(1+k*.5),j+SOFT*(1+k*.5),o.s))}   // from the tip: last, middle, knuckle
  return {...H,of,row,rings,corners:[...nb.keys()].filter(i=>nb.get(i).size)}}
// the bones and weights of one corner of the skin, or null when the file is right already
export function hang(rigs,i){const r=rigs.find(r=>r.of.has(i)), o=r?.of.get(i); if(!o||o.w[2]<=0)return null; const b=r.first+o.f*3, [c,m,k]=o.w, w=[Math.round((1-k)*255),Math.round((k-m)*255),Math.round((m-c)*255)]; return {i:[r.bone,b,b+1,b+2],w:[...w,255-w[0]-w[1]-w[2]]}}

// ---------------------------------------------------------------- once for each body and hand
// where the joints are, around what they bend, and the frame of the palm: along the fingers, towards the thumb, out of the skin
export function measure(rig,P,wrist){const w=V(...wrist);
  const line=JOINTS.map(([a,b,c],f)=>{const L=[{p:at(P,rig.row[f]),s:0},...rig.rings[f].map(r=>({p:r.c.reduce((v,i)=>v.add(at(P,i)),V()).divideScalar(r.c.length),s:r.s}))], on=s=>{let i=0; while(i<L.length-2&&s>L[i+1].s)i++; return L[i].p.clone().lerp(L[i+1].p,(s-L[i].s)/(L[i+1].s-L[i].s))}; return [on(c),on(b),on(a),L[0].p]});
  const along=line[2][0].clone().sub(w).normalize(), up=line[1][0].clone().sub(line[4][0]); up.addScaledVector(along,-up.dot(along)).normalize(); const out=up.clone().cross(along).multiplyScalar(rig.out).normalize();
  const spot=[], turn=[], hung=[]; line.forEach(L=>{let was=0; for(let k=0;k<3;k++){spot.push(L[k]); const d=L[k+1].clone().sub(L[k]).normalize(), lift=Math.asin(clamp(d.dot(out),-1,1)), now=d.dot(along)<0?Math.PI-lift:lift; hung.push(now-was); was=now; turn.push(d.cross(out).normalize())}});
  const long=line[2][0].distanceTo(w); return {side:rig.out,w,line,along,up,out,spot,turn,hung,long,step:spot.map((p,i)=>p.clone().sub(i%3?spot[i-1]:w)),
    // the skin of the palm at a place in that frame
    skin:(a,u)=>{const p=w.clone().addScaledVector(along,a).addScaledVector(up,u), q=V(); let best=-9; for(const i of rig.corners){if((rig.of.get(i)?.w[2]??0)>.5&&rig.of.get(i).f)continue; q.set(P[i*3],P[i*3+1],P[i*3+2]).sub(p); const h=q.dot(out); if(Math.hypot(q.dot(along),q.dot(up))<.016&&h>best)best=h} return p.addScaledVector(out,best)}}}

// ---------------------------------------------------------------- how it holds
// how far every joint is bent in degrees, from a flat hand. the hands in the files hang half closed, so each body first takes off its own bend. the last two joints of the thumb count from how it hangs. OPEN: held out to somebody. HOLD: around the hand of somebody else
export const GRIP={
  at:[.87,-.004], sink:.003, dip:.4, yaw:.336,          // where two palms touch, how deep, how far the fingers point down and across
  open:[[0,0,0],[8,10,6],[9,12,6],[11,13,7],[13,14,8]],
  hold:[[0,39,25],[0,10,12],[13,36,14],[19,44,17],[32,50,18]],
  size:[[0,53,-8],[-30,15,20],[-40,-8,50],[-65,48,5],[22,-5,-12]],     // and how much that changes when the other hand is twice as long
  fist:[null,[82,98,62],[84,100,64],[86,100,64],[88,98,62]],     // closed around nothing, for a punch
  thumb:{open:[.6,.75,.15],hold:[.85,.05,.68],size:[1.49,1.35,1.19],
    fist:[[.9,.2,.4],[.4,-.7,.6],[-.1,-1,.15]]}};      // where the thumb points: along the fingers, up, out of the palm
const qa=new THREE.Quaternion(), qb=new THREE.Quaternion(), a=V(), b=V(), m=new THREE.Matrix4(), n=new THREE.Matrix4();
// the turn that brings the hand of this body to these directions
export function aimed(H,along,up,out,q){m.makeBasis(H.along,H.up,H.out).transpose(); n.makeBasis(along,up,out).multiply(m); return q.setFromRotationMatrix(n)}
export const middle=H=>H.touch??=H.skin(H.long*GRIP.at[0],GRIP.at[1]).addScaledVector(H.out,-GRIP.sink).sub(H.w);
const thumb=(H,d,q,s=d,r=0)=>{a.copy(H.line[0][1]).sub(H.line[0][0]).normalize(); b.set(0,0,0).addScaledVector(H.along,d[0]+s[0]*r).addScaledVector(H.up,d[1]+s[1]*r).addScaledVector(H.out,d[2]+s[2]*r).normalize(); return q.setFromUnitVectors(a,b)};
// k: 0 as it hangs, 1 held out. g: 0 open, 1 around the other hand. other: how long that hand is. a small hand cannot close as far around a big one
export function bend(H,bones,k,g,other=H.long){const r=clamp(other/H.long,.7,1.4)-1; for(let i=0;i<COUNT;i++){const f=i/3|0, j=i%3, o=bones[i].quaternion; if(!k){o.identity(); continue}
    if(!i){thumb(H,GRIP.thumb.open,qa).slerp(thumb(H,GRIP.thumb.hold,qb,GRIP.thumb.size,r),g); o.identity().slerp(qa,k)} else o.setFromAxisAngle(H.turn[i],((GRIP.open[f][j]*(1-g)+(GRIP.hold[f][j]+GRIP.size[f][j]*r)*g)*Math.PI/180-(f?H.hung[i]:0))*k)}}
// the hand closes to a fist, from however bend left it. k: 0 not at all, 1 all the way. all three joints of the thumb have a direction, so it folds over the fingers
const folded=H=>{const T=GRIP.thumb.fist.map(([x,y,z],j)=>{const q=new THREE.Quaternion(); return q.setFromUnitVectors(a.copy(H.line[0][j+1]).sub(H.line[0][j]).normalize(),b.set(0,0,0).addScaledVector(H.along,x).addScaledVector(H.up,y).addScaledVector(H.out,z).normalize())});
  return H.turn.map((t,i)=>i<3?i?T[i-1].clone().conjugate().multiply(T[i]):T[0]:new THREE.Quaternion().setFromAxisAngle(t,GRIP.fist[i/3|0][i%3]*Math.PI/180-H.hung[i]))};
export function clench(H,bones,k){(H.fist??=folded(H)).forEach((q,i)=>bones[i].quaternion.slerp(q,k))}
// a clear thumbs up or a pointing finger with the same finger bones: one digit stays straight while the others close
const CLAP_THUMB=[.55,.82,-.18];   // along the fingers and towards the thumb side, tipped away from the other palm so the two thumbs rest beside each other instead of crossing
const SOFT_CURL=[[0,0,0],[4,5,3],[4,6,3],[5,6,4],[6,7,4]], SOFT_THUMB=[.65,.75,-.15];   // gently curved relaxed fingers, thumb resting away from the body
export function gesture(H,bones,kind,k){if(kind==='clap'){
    // bend() already opened the thumb. Flatten the four curled fingers
    // relative to this character's measured rest angles, keeping soft tips.
    for(let i=3;i<COUNT;i++)bones[i].quaternion.setFromAxisAngle(H.turn[i],((i%3===0?-.035:.036)-H.hung[i])*k);
    bones[0].quaternion.identity().slerp(thumb(H,CLAP_THUMB,qa),k);
    return
  }
  if(kind==='soft'){
    bones[0].quaternion.identity().slerp(thumb(H,SOFT_THUMB,qa),k); bones[1].quaternion.identity(); bones[2].quaternion.identity();
    for(let i=3;i<COUNT;i++){const f=i/3|0, j=i%3; bones[i].quaternion.setFromAxisAngle(H.turn[i],(SOFT_CURL[f][j]*Math.PI/180-H.hung[i])*k)}
    return
  }
  if(kind==='fist'){clench(H,bones,k); return} const F=H.fist??=folded(H); const open=qa.identity();
  for(let i=0;i<COUNT;i++){const f=i/3|0; if(kind==='thumb') bones[i].quaternion.slerp(f?F[i]:open,k); else if(kind==='point') bones[i].quaternion.slerp(f===1?open:F[i],k); else bones[i].quaternion.slerp(open,k)}}
