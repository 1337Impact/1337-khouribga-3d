// The other visitors: realistic humans from people/, made by humans.py and dressed by wear.js. The closet also prepares likely choices in the background.
// They walk and run with the recorded steps of real people. crowd.js adds and removes them and says where everybody is. The model looks along +z, so it stands turned around in here.
import * as THREE from 'three';
import * as bubble from './bubble.js';
import * as files from './files.js';
import * as wear from './wear.js';
import * as hand from './hand.js';
import {SEATS,TURN,WIDE,at as seatAt} from './seats.js';
import * as brawl from './brawl.js';
const GRIP=hand.GRIP;
// people sit on their own layer, so the small map and the pictures of the surroundings never catch one. SELF is you, and only the mirror shows it
export const LAYER=2, SELF=3, ARM=4;   // ARM: your own arm in front of your eyes, during a handshake
export const groove={on:0,beat:0,for:null};   // disco.js sets it: how much everybody who stands still dances, to which beat, and how many seconds the disco goes on already, for the cats
const V=(x,y,z)=>new THREE.Vector3(x,y,z), Q=()=>new THREE.Quaternion(), UP=V(0,1,0), SIDE=V(1,0,0), FRONT=V(0,0,1), IDLE=0, WALK=1, RUN=2, AIR=3, SIT=4;
const mix=(a,b,k)=>a+(b-a)*k, around=a=>a-Math.PI*2*Math.round(a/(Math.PI*2)), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t)};

// ---------------------------------------------------------------- the files
let moving=null; const moves=()=>moving??=files.get('people:moves').then(files.unzip).then(b=>JSON.parse(new TextDecoder().decode(b))).catch(e=>{moving=null; throw e});
// Start motion alongside the model instead of adding a second network round trip.
export const primeMoves=()=>moves().catch(()=>{});
// the way somebody moves depends on their bones, and those belong to the character. what they wear does not matter
const walks=new Map(), walk=async(look,h)=>{const M=await moves(); if(!walks.has(look))walks.set(look,gait(h,M)); return walks.get(look)};

// ---------------------------------------------------------------- how they move
// a pose holds one turn for each bone, in the axes of the body and counted from the way the model stands in its file
const TIP={LeftShoulder:'LeftArm',LeftArm:'LeftForeArm',LeftForeArm:'LeftHand',LeftUpLeg:'LeftLeg',LeftLeg:'LeftFoot',LeftFoot:'LeftToeBase',RightShoulder:'RightArm',RightArm:'RightForeArm',RightForeArm:'RightHand',RightUpLeg:'RightLeg',RightLeg:'RightFoot',RightFoot:'RightToeBase'};
function gait(h,M){const id=Object.fromEntries(M.bones.map((b,i)=>[b[0],i])), up=M.bones.map(b=>b[1]), J=h.joints.map(p=>V(...p)), rest=J.map((p,i)=>up[i]<0?p.clone():p.clone().sub(J[up[i]])), axis=M.bones.map(([n])=>TIP[n]?J[id[TIP[n]]].clone().sub(J[id[n]]).normalize():null); axis[id.LeftHand]=axis[id.LeftForeArm]; axis[id.RightHand]=axis[id.RightForeArm];
  const swing=(n,d)=>Q().setFromUnitVectors(axis[id[n]],d.clone().normalize()), legs=J[id.LeftUpLeg].y-J[id.LeftFoot].y;
  // the lowest foot of a pose, with the hips at 0
  const feet=W=>Math.min(...['Left','Right'].flatMap(s=>{const p=V(0,0,0), a=[id[s+'UpLeg'],id[s+'Leg'],id[s+'Foot'],id[s+'ToeBase']]; let w=W[id.Hips]; for(const b of a){p.add(rest[b].clone().applyQuaternion(w)); w=W[b]; if(b===a[2])p.foot=p.y-J[b].y} return [p.foot,p.y-J[a[3]].y]}));
  const toes=s=>{const a=axis[id[s+'Foot']], r=Math.atan2(a.x,a.z); return Q().setFromAxisAngle(UP,clamp(r,-.1,.1)-r)}, stance=s=>{const a=J[id[s+'UpLeg']], o=J[id[s+'Foot']], i=s==='Left'?1:-1, t=Math.atan2((o.x-a.x)*i,a.y-o.y); return Q().setFromAxisAngle(FRONT,i*(t-clamp(t,.07,.113)))};
  const fill=W=>{M.bones.forEach(([n],i)=>{W[i]??=W[up[i]]?.clone()??Q()}); return W};
  // the recordings
  const take=m=>{const N=m.bones.length, F=m.rot.length/N/4, frames=[], R=m.bones.map(n=>{const d=m.dir[n], s=/^(Left|Right)(.*)/.exec(n), q=d&&axis[id[n]]?swing(n,V(...d)):Q(); q.premultiply(Q().fromArray(m.bias[n]??[0,0,0,1])); if(s?.[2]==='Foot'&&!d)q.premultiply(toes(s[1])); if(/Leg$/.test(n))q.premultiply(stance(s[1])); return q});
    for(let f=0;f<F;f++){const W=[]; m.bones.forEach((n,b)=>{W[id[n]]=Q().fromArray(m.rot,(f*N+b)*4).normalize().multiply(R[b])}); frames.push({W:fill(W),hips:V(...m.hips.slice(f*3,f*3+3)).multiplyScalar(legs)})}
    const low=frames.map(p=>p.hips.y+feet(p.W)).sort((a,b)=>a-b)[1]; for(const p of frames)p.hips.y-=low; const x=frames.reduce((s,p)=>s+p.hips.x,0)/F, z=frames.reduce((s,p)=>s+p.hips.z,0)/F; for(const p of frames){p.hips.x-=x; p.hips.z-=z}
    // where in the cycle the left leg is in front, so walk and run step together
    let a=0,b=0; const fw=(W,n)=>axis[id[n]].clone().applyQuaternion(W[id[n]]).z; for(let f=0;f<F-1;f++){const d=fw(frames[f].W,'LeftUpLeg')-fw(frames[f].W,'RightUpLeg'), t=f/(F-1)*2*Math.PI; a+=d*Math.cos(t); b+=d*Math.sin(t)} return {frames,start:Math.atan2(b,a)/(2*Math.PI),stride:Math.hypot(...m.travel)*legs,sec:m.sec}};
  // two poses set by hand: standing with loose arms, and in the air
  const pose=o=>{const W=[]; for(const n in o)for(const [s,i] of [['Left',1],['Right',-1]]){const d=Array.isArray(o[n][0])?o[n][i>0?0:1]:o[n]; W[id[s+n]]=swing(s+n,V(d[0]*i,d[1],d[2]))} for(const s of ['Left','Right']){const f=toes(s); if(o.Foot)f.premultiply(W[id[s+'Foot']].clone().multiply(Q())); W[id[s+'Foot']]=o.Foot?W[id[s+'Foot']]:Q().setFromAxisAngle(UP,s==='Left'?.09:-.09).multiply(f)} fill(W); return {W,hips:V(0,-feet(W),0)}};
  const idle=pose({Shoulder:[.985,-.17,-.02],Arm:[.17,-.98,-.05],ForeArm:[.10,-.97,.2],Hand:[.03,-.975,.22],UpLeg:[.055,-1,.03],Leg:[.045,-1,-.035]}), air=pose({Shoulder:[.98,-.1,.05],Arm:[.42,-.88,.12],ForeArm:[.3,-.62,.72],Hand:[.2,-.7,.68],UpLeg:[[.08,-.96,.28],[.1,-.74,.67]],Leg:[[.05,-.93,-.36],[.05,-.8,-.6]],Foot:[[.1,-.62,.78],[.1,-.5,.86]]}); air.hips.y=idle.hips.y;
  // at the wheel. the hips are the zero here, so the seat says how high they are
  const sit=pose({Shoulder:[.97,-.12,.12],Arm:[.30,-.72,.62],ForeArm:[-.02,.12,.99],Hand:[-.1,.05,.99],UpLeg:[.10,.06,.99],Leg:[.03,-.62,.78],Foot:[.08,-.35,.93]}); sit.hips.set(0,0,0);
  // on a chair of that height, with the hands on the legs or at a keyboard. the legs reach down until the feet stand on the floor. on a high stool they hang
  const chairs=new Map(), thigh=J[id.LeftLeg].distanceTo(J[id.LeftUpLeg]), seated=(high,desk)=>{const key=high.toFixed(2)+desk; if(chairs.has(key))return chairs.get(key); const hip=high+.09, at=down=>pose({Shoulder:[.985,-.15,.05],...desk?{Arm:[.2,-.86,.46],ForeArm:[-.14,.02,.99],Hand:[-.05,-.06,1]}:{Arm:[.2,-.93,.3],ForeArm:[-.12,-.42,.9],Hand:[-.08,-.25,.96]},UpLeg:[.13,-down,Math.sqrt(1-down*down)],Leg:[.02,-1,.04]});
    const p=at(clamp((hip-at(0).hips.y)/thigh,-.35,.45)); p.hips.set(0,hip,0); chairs.set(key,p); return p};
  return {id,up,rest,axis,swing,sit,seated,walk:take(M.moves.walk),run:take(M.moves.run),idle,air,legs}}

let dark=null; function shade(){if(dark)return dark; const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), q=g.createRadialGradient(32,32,2,32,32,32); q.addColorStop(0,'rgba(0,0,0,.5)'); q.addColorStop(.5,'rgba(0,0,0,.22)'); q.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=q; g.fillRect(0,0,64,64); const m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}); const p=new THREE.PlaneGeometry(.85,.85); p.rotateX(-Math.PI/2); return dark=[p,m]}
// the three dots over a name while its visitor is typing: one small circle geometry and one material for every dot of every nameplate
const STILL=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches, qt=Q();
let dotGeo=null, dotMat=null;
function dotMesh(){if(!dotGeo){dotGeo=new THREE.CircleGeometry(1,12); dotMat=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.95,depthWrite:false,fog:false,toneMapped:false})} return new THREE.Mesh(dotGeo,dotMat)}
// the name over the head
function label(s,name,on){const c=s.userData.c, g=c.getContext('2d'), F='600 44px Quicksand,system-ui,sans-serif'; g.font=F; const w=Math.min(620,Math.ceil(g.measureText(name).width)+56+(on?46:0)); c.width=w; c.height=76; g.font=F; g.fillStyle=on?'#a3de83':'rgba(6,9,7,.72)'; g.beginPath(); g.roundRect(0,0,w,76,38); g.fill(); g.fillStyle=on?'#0a1406':'#fff'; g.textBaseline='middle'; let x=28;
  if(on){[[0,16],[12,34],[24,22]].forEach(([d,h])=>{g.beginPath(); g.roundRect(x+d,38-h/2,7,h,3.5); g.fill()}); x+=46} g.fillText(name,x,40,w-x-26); s.userData.ratio=w/76; s.material.map?.dispose(); const t=s.material.map=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; s.material.needsUpdate=true}

// ---------------------------------------------------------------- one person
const v=V(0,0,0), qa=Q(), qb=Q(), qc=Q(), hipA=V(0,0,0);
// the right hand goes to a point: for an offer in front of the body, for a handshake between the two people. to is that point as the body sees it, the arm bends where an elbow bends
const sh=V(0,0,0), way=V(0,0,0), pole=V(0,0,0), aim=V(0,0,0), along=V(0,0,0), above=V(0,0,0), out=V(0,0,0), qh=Q();
function reach(p,id,tilt,spine,k){const palm=p.b.h.hands[0], g=k*p.lean; spine.forEach((i,n)=>{tilt(i,SIDE,.09*g); tilt(i,UP,.08*(n+1)*g)}); tilt(id.RightShoulder,UP,.32*g);
  // the hand first: the thumb on top, the palm to the left, so both palms lie flat on each other. two people do the same half a turn apart
  const dip=GRIP.dip*(.35+.65*p.lean), yaw=GRIP.yaw*p.lean+p.askew; out.set(Math.cos(yaw),0,-Math.sin(yaw)); along.set(Math.sin(yaw)*Math.cos(dip),-Math.sin(dip),Math.cos(yaw)*Math.cos(dip)); above.copy(along).cross(out).normalize(); hand.aimed(palm,along,above,out,qh); carry(p,id,p.to,pole.set(-.4,-1,-.2),k)}
// where a joint is, as the body sees it
function joint(p,i,o){const {up,rest}=p.b; o.copy(hipA); for(;up[i]>=0;i=up[i])o.add(v.copy(rest[i]).applyQuaternion(p.W[up[i]])); return o}
// the right arm, or the left one with the middle of its palm, brings the palm to a point, turned like qh. pole is where the elbow goes
function carry(p,id,to,pole,k,which='Right',mid=hand.middle(p.b.h.hands[0])){const {rest,axis}=p.b, W=p.W, A=id[which+'Arm'], F=id[which+'ForeArm'], H=id[which+'Hand']; joint(p,A,sh); const a=rest[F].length(), b=rest[H].length(); way.copy(to).sub(v.copy(mid).applyQuaternion(qh)).sub(sh); const d=clamp(way.length(),Math.abs(a-b)+.02,(a+b)*.995); way.normalize(); pole.addScaledVector(way,-pole.dot(way)).normalize();
  const c=clamp((a*a+d*d-b*b)/(2*a*d),-1,1), s=Math.sqrt(1-c*c), put=(i,dir,roll)=>{qb.setFromUnitVectors(axis[i],dir).premultiply(qc.setFromAxisAngle(dir,roll)); W[i].slerp(qb,k)};
  aim.copy(way).multiplyScalar(c).addScaledVector(pole,s).normalize(); put(A,v.copy(aim),.1); aim.multiplyScalar(-a).addScaledVector(way,d).normalize();
  // the forearm takes most of the turn of the hand, as in a real arm
  qb.setFromUnitVectors(axis[F],aim).conjugate().premultiply(qh); put(F,v.copy(aim),around(2*Math.atan2(qb.x*aim.x+qb.y*aim.y+qb.z*aim.z,qb.w))*.65); W[H].slerp(qh,k)}
// a leg, or the left arm: the two bones from a joint to a point, bent towards pole. returns where the knee or the elbow is
const from=V(0,0,0), knee=V(0,0,0); function limb(p,top,mid,end,to,pole,k){const {rest,axis}=p.b, W=p.W; joint(p,top,from); const a=rest[mid].length(), b=rest[end].length(); way.copy(to).sub(from); const d=clamp(way.length(),Math.abs(a-b)+.02,(a+b)*.998); way.normalize(); pole.addScaledVector(way,-pole.dot(way)).normalize(); const c=clamp((a*a+d*d-b*b)/(2*a*d),-1,1), s=Math.sqrt(1-c*c);
  aim.copy(way).multiplyScalar(c).addScaledVector(pole,s).normalize(); knee.copy(from).addScaledVector(aim,a); W[top].slerp(qb.setFromUnitVectors(axis[top],aim),k); aim.multiplyScalar(-a).addScaledVector(way,d).normalize(); W[mid].slerp(qb.setFromUnitVectors(axis[mid],aim),k); return knee}
export const tools={joint,carry,limb,hip:hipA,qh};   // for stance.js
// down on the right knee, for a cat. the left foot steps forward, the right one comes up on its toes, and the body sits down on the heel. t goes from 0, standing, to 1. the feet never slide while they carry the body
const LA=V(0,0,0), RT=V(0,0,0), toe=V(0,0,0), rise=V(0,0,0); function kneel(p,id,tilt,spine,t){const {rest,h}=p.b, W=p.W, J=h.joints, z=p.height/1.75, th=rest[id.RightLeg].length(), sn=rest[id.RightFoot].length(), ft=rest[id.RightToeBase].length(), down=smooth(.1,1,t), hold=smooth(0,.12,t), pat=p.pet?.hand?Math.sin((p.pet.beat-.1)*Math.PI*2):0;
  joint(p,id.LeftFoot,LA); joint(p,id.RightToeBase,RT); const ky=.062*z, H=.385*z, a=1.42, ty=J[id.RightToeBase][1], ay=ty+Math.sin(a)*ft, kz=Math.sqrt(Math.max(.01,th*th-(H-ky)**2)), az=kz-Math.sqrt(Math.max(.01,sn*sn-(ay-ky)**2)), one=smooth(.02,.42,t), two=smooth(.28,.68,t), arc=q=>Math.sin(q*Math.PI);
  LA.set(mix(LA.x,.10*z,one),mix(LA.y,J[id.LeftFoot][1],one)+.07*z*arc(one),mix(LA.z,.29*z,one));
  tilt(id.Hips,SIDE,.20*down); const bow=[.42,.60,.74]; spine.forEach((i,n)=>{tilt(i,SIDE,(bow[n]+.03*pat)*down); tilt(i,UP,.05*(n+1)*down)}); tilt(id.Neck,SIDE,.62*down); tilt(id.Head,SIDE,(.62+.03*pat)*down); for(const s of ['Left','Right']){for(const n of ['Shoulder','Arm','ForeArm','Hand'])tilt(id[s+n],SIDE,(n==='Shoulder'?.70:.35)*down)}
  rise.copy(rest[id.RightUpLeg]).applyQuaternion(W[id.Hips]); RT.set(mix(RT.x,-.10*z,two),mix(RT.y,ty,two)+.03*z*arc(two),mix(RT.z,rise.z+az+Math.cos(a)*ft,two)); hipA.y=mix(hipA.y,H-rise.y,down); hipA.x*=1-down; hipA.z=mix(hipA.z,0,down);
  const sole=rest[id.RightToeBase], lift=(a-Math.atan2(-sole.y,sole.z))*smooth(.12,.85,t); tilt(id.RightFoot,SIDE,lift); tilt(id.LeftFoot,SIDE,-.22*arc(one)); toe.copy(rest[id.RightToeBase]).applyQuaternion(W[id.RightFoot]); RT.sub(toe);
  limb(p,id.RightUpLeg,id.RightLeg,id.RightFoot,RT,pole.set(-.10,-.25*down,1),hold); const K=limb(p,id.LeftUpLeg,id.LeftLeg,id.LeftFoot,LA,pole.set(.10*down,.5*down,1),hold);
  if(p.soft&&p.arm>.004)lean(p,id,tilt,spine,smooth(0,1,p.arm));
  // the left hand rests on the left knee
  const rest_=smooth(.4,1,t); if(rest_>0){LA.set(K.x+.005*z,K.y+.088*z,K.z-.09*z); limb(p,id.LeftArm,id.LeftForeArm,id.LeftHand,LA,pole.set(1,-.25,-.5),rest_); W[id.LeftHand].slerp(qb.setFromUnitVectors(p.b.axis[id.LeftHand],v.set(-.12,-.38,.92).normalize()),rest_)}}
// the right hand on the cat: the palm down, the fingers over its back
const TWIST=.30, flat=p=>{const q=p.air*.25; out.set(-.12,-1,-.22+q).normalize(); along.set(.30,-.10,1); along.addScaledVector(out,-along.dot(out)).normalize(); above.copy(along).cross(out).normalize(); hand.aimed(p.b.h.hands[0],along,above,out,qh)};
// the tail of a cat is further away than an arm is long, so the upper body leans over to it, as far as it has to and no further
const base=V(0,0,0), over=V(0,0,0), was=Q(); function lean(p,id,tilt,spine,k){const {rest}=p.b, W=p.W, S=id.RightShoulder, long=(rest[id.RightForeArm].length()+rest[id.RightHand].length())*.975; flat(p); for(let n=0;n<3;n++){was.copy(W[S]); tilt(S,UP,TWIST*k); joint(p,id.RightArm,sh); W[S].copy(was); way.copy(p.to).sub(v.copy(hand.middle(p.b.h.hands[0])).applyQuaternion(qh)).sub(sh); const short=way.length()-long; if(short<=0)return;
  joint(p,id.Spine,base); over.copy(sh).sub(base).cross(way.normalize()); const l=over.length(); if(l<.05)return; over.divideScalar(l); const a=Math.min(.3,short/l)*k; for(const [i,f] of [[spine[0],.7],[spine[1],1],[spine[2],1.1],[S,1.1],[id.LeftShoulder,1.1],[id.Neck,.6]])tilt(i,over,a*f)}}
function strokes(p,id,tilt,k){tilt(id.RightShoulder,UP,TWIST*k); flat(p); carry(p,id,p.to,pole.set(-.9,-.15,-.55),k)}
// in a car, see seats.js. the driver has both hands on the steering wheel, and they follow it as far as arms can. whoever rides along lets them lie on the legs. s: 1 left, -1 right, as the body sees it
const rim=V(0,0,0), radial=V(0,0,0), fore=V(0,0,0), HOLD=.22; function driving(p,id,car,side){const S=SEATS[car.kind], [x,y,z,lean,R]=S.wheel, turn=clamp(car.r.steer*TURN,-WIDE,WIDE), h=S.hip, c=Math.cos(lean), q=Math.sin(lean);
  for(const s of [1,-1]){const N=s>0?'Left':'Right', H=id[N+'Hand'], palm=p.b.h.hands[s>0?1:0];
    if(side){along.set(-s*.16,-.10,1); out.set(0,-1,-.1); rim.set(s*.125,.098,.285)}
    else{const a=turn+(s>0?Math.PI-HOLD:HOLD), u=Math.cos(a), w=Math.sin(a); radial.set(-u,w*c,w*q); fore.set(0,-q,c); rim.set(h[0]-x,y-h[1],h[2]-z).addScaledVector(radial,R); out.copy(radial).multiplyScalar(-.85).addScaledVector(fore,.5).normalize(); rim.addScaledVector(out,-.016); along.copy(fore)}
    out.normalize(); along.addScaledVector(out,-along.dot(out)).normalize(); above.copy(along).cross(out).multiplyScalar(-s).normalize(); hand.aimed(palm,along,above,out,qh);
    rim.sub(way.copy(hand.middle(palm)).applyQuaternion(qh)); limb(p,id[N+'Arm'],id[N+'ForeArm'],H,rim,pole.set(s*(side?.7:.45),-1,side?-.6:-.15),1); p.W[H].copy(qh)}}
// only the triangles of an arm with its fingers, or of a leg, for your own eyes. in a car it is all of you below the neck, so ride names the bones that stay out. OWN: the place in lod, the bones, and the place of the hand in HANDS
const ARMS=s=>['Shoulder','Arm','ForeArm','Hand'].map(n=>s+n), EYES=1.6, LEGS=s=>['UpLeg','Leg','Foot','ToeBase'].map(n=>s+n), OWN={hand:[3,ARMS('Right'),0],punch:[4,ARMS('Right').slice(1),0],kick:[5,LEGS('Right')],punchLeft:[6,ARMS('Left').slice(1),1],kickLeft:[7,LEGS('Left')],ride:[8,['Neck','Head']]};
function only(b,part){const o=b.lod[0], n=new THREE.BufferGeometry(), I=o.index.array, si=o.attributes.skinIndex.array, sw=o.attributes.skinWeight.array, [,names,side]=OWN[part], F=hand.HANDS[side]?.first??1e3, ids=new Set(names.map(n=>b.id[n])), out=[]; const mine=i=>{let k=i*4; for(let j=1;j<4;j++)if(sw[i*4+j]>sw[k])k=i*4+j; if(part==='ride')return !ids.has(si[k])&&!(o.attributes.position.array[i*3+1]>b.h.joints[b.id.Neck][1]+.02); return ids.has(si[k])||si[k]>=F&&si[k]<F+hand.COUNT};
  for(const q in o.attributes)n.setAttribute(q,o.attributes[q]); for(const g of o.groups){const from=out.length; for(let i=g.start;i<g.start+g.count;i+=3)if(mine(I[i])&&mine(I[i+1])&&mine(I[i+2]))out.push(I[i],I[i+1],I[i+2]); if(out.length>from)n.addGroup(from,out.length-from,g.materialIndex)}
  n.setIndex(new THREE.BufferAttribute(new Uint16Array(out),1)); n.boundingSphere=o.boundingSphere; return n}
// dancing: knees and hips on the beat, and one of three things for the arms, a new one every eight beats. everybody starts somewhere else. tilt turns a bone in the space of the body, so a forearm does not follow its arm
function dance(p,id,tilt,spine,k){const b=groove.beat+p.odd*.013, seed=Math.floor(p.odd*7.3), part=Math.floor(b/8), into=clamp((b%8+8)%8*1.6,0,1), dip=.5-.5*Math.cos(b*Math.PI*2), side=Math.sin(b*Math.PI), size=p.height/1.75, knee=.36*dip*k;
  hipA.y-=.84*size*(1-Math.cos(knee)); const shift=side*.055*k; hipA.x+=shift*size; for(const x of ['Left','Right']){tilt(id[x+'UpLeg'],SIDE,-knee); tilt(id[x+'Leg'],SIDE,knee); for(const n of ['UpLeg','Leg'])tilt(id[x+n],FRONT,shift*1.15)}
  tilt(id.Hips,UP,side*.16*k); tilt(id.Hips,FRONT,side*.07*k); spine.forEach((i,n)=>{tilt(i,FRONT,-side*(.03+.03*n)*k); tilt(i,UP,-side*.05*n*k)}); tilt(id.Head,SIDE,(.05+.13*dip)*k); tilt(id.Head,FRONT,-side*.08*k);
  for(const [style,q] of [[part,smooth(0,1,into)],[part-1,1-smooth(0,1,into)]]){const g=q*k, s=((style+seed)%3+3)%3; if(g<.01)continue; for(const [x,m] of [['Left',1],['Right',-1]]){const up=id[x+'Arm'], low=[id[x+'ForeArm'],id[x+'Hand']];
    if(s===0){const c=Math.cos(b*Math.PI)*m; tilt(up,SIDE,(-.3-.3*c)*g); for(const i of low)tilt(i,SIDE,(-1.75-.4*c)*g)}   // pumping fists, one after the other
    else if(s===1){tilt(up,SIDE,-2.35*g); tilt(up,FRONT,(-m*.22+side*.16)*g); for(const i of low){tilt(i,SIDE,(-2.8+.12*dip)*g); tilt(i,FRONT,(-m*.05+side*.3)*g)}}   // both hands in the air
    else{const mine=(Math.floor(b/4)%2?1:-1)===m, hi=.5-.5*Math.cos(b*Math.PI); if(mine)for(const i of [up,...low]){tilt(i,SIDE,(-.45-.35*hi)*g); tilt(i,FRONT,m*(-.35+2.45*hi)*g)} else{tilt(up,FRONT,m*.55*g); for(const i of low){tilt(i,FRONT,-m*.65*g); tilt(i,SIDE,-.5*g)}}}}}}   // the finger that points at the ceiling, the other hand on the hip
export class Person{
  constructor(look,name,self=false,prepare=null,style=null){const g=this.root=new THREE.Group(); this.prepare=prepare; this.self=self; this.gone=false; this.height=1.75; const [p,q]=shade(); this.blob=new THREE.Mesh(p,q); this.blob.position.y=.02; g.add(this.blob);
    if(!self){const s=this.tag=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false})); s.userData.c=document.createElement('canvas'); g.add(s); this.balloon=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false})); this.balloon.visible=false; this.balloon.layers.set(LAYER); this.balloon.userData={c:null,key:''}; g.add(this.balloon); this.bubbleOn=false; this.bubUntil=0; this.dots=new THREE.Group(); for(let k=0;k<3;k++){const m=dotMesh(); m.position.set((k-1)*.17,.69,.006); m.scale.set(.06,.06,1); this.dots.add(m)} this.dots.visible=false; this.typing=false; this.dotT=0; g.add(this.dots); this.say(name,false)}
    this.t=Math.random()*60; this.odd=Math.random()*7; this.phase=0; this.w=[1,0,0,0,0]; this.chair=null; this.turn=null; this.last=null; this.sp=0; this.look_=0; this.hand=null; this.arm=0; this.lean=0; this.to=V(0,0,0); this.grip=0; this.other=undefined; this.askew=0; this.solo=false; this.all=false; this.pet=null; this.play=null; this.kneel=0; this.blow=this.jolt=this.fall=null; this.flat=[0,0]; this.layer(g); this.wear(look,style)}
  layer(o){o.traverse(x=>x.layers.set(this.self?SELF:LAYER))}
  // change the character, the clothes or the colours. the old ones stay until the new ones are here, and only the last wish counts
  wear(look,style){this.look=look; this.style=style; const key=wear.shape(look,style), now=this.wish; if(now?.key===key){now.style=style; if(this.b?.key===key)wear.paint(this.b,look,style); return this.ready} const wish=this.wish={key,style};
    primeMoves();
    return this.ready=wear.dress(look,style,()=>this.gone||this.wish!==wish).then(async d=>{
      if(!d)return;
      if(this.gone||this.wish!==wish){d.free(); return}
      let motion; try{motion=await walk(look,d.h)}catch(e){d.free(); throw e}
      return this.dress({...d,...motion,key},look,wish)}).catch(e=>{if(this.wish===wish)this.wish=null; console.warn('no character '+look,e)})}
  async dress(b,look,wish){const bones=b.rest.map(p=>{const o=new THREE.Bone(); o.position.copy(p); return o}); bones.forEach((o,i)=>{if(b.up[i]>=0)bones[b.up[i]].add(o)}); const F=b.h.hands.map((H,s)=>{const f=H.step.map(p=>{const o=new THREE.Bone(); o.position.copy(p); return o}); f.forEach((o,i)=>(i%3?f[i-1]:bones[hand.HANDS[s].bone]).add(o)); return f}); const m=new THREE.SkinnedMesh(b.lod[0],b.materials); m.boundingSphere=b.lod[0].boundingSphere.clone(); m.receiveShadow=true; m.add(bones[0]); m.updateMatrixWorld(true); m.bind(new THREE.Skeleton([...bones,...F.flat()])); m.rotation.y=Math.PI; this.layer(m); const old=()=>this.gone||this.wish!==wish, drop=()=>{m.skeleton.dispose(); b.free()};
    if(old())return drop(); if(this.prepare){const o=new THREE.Group(); o.add(m); await this.prepare(o)} if(old())return drop(); wear.paint(b,look,wish.style); this.undress(); this.W=bones.map(()=>Q()); this.bones=bones; this.fingers=F; this.bent=[false,false]; this.height=b.h.height; this.b=b; this.mesh=m; this.solo=this.all=false; this.root.add(m)}
  undress(){if(!this.mesh)return; this.root.remove(this.mesh); this.mesh.skeleton.dispose(); this.b.free(); this.mesh=this.b=null}
  say(name,on){if(this.name===name&&this.on===on)return; this.name=name; this.on=on; label(this.tag,name,on)}
  // a bubble with the newest accepted line from this visitor: literal text wrapped to three lines, personal mentions bold and underlined. one canvas and one texture per person, redrawn only for a new line
  showBubble(text,names,me,now=performance.now()){const s=this.balloon; if(!s)return; this.bubUntil=now+bubble.LIFE; const key=text+'\u0000'+me+'\u0000'+names.join('\u0001'); if(key===s.userData.key)return; s.userData.key=key;
    const c=s.userData.c??=document.createElement('canvas'), g=c.getContext('2d'), F='600 38px Quicksand,system-ui,sans-serif', B='700 38px Quicksand,system-ui,sans-serif', pad=26, lh=48, maxW=520, font=h=>h?B:F, measure=(t,h)=>{g.font=font(h); return g.measureText(t).width};
    const lines=bubble.layout(text,names,me,measure,maxW), widths=lines.map(l=>l.reduce((w,r)=>{g.font=font(r.hot); return w+g.measureText(r.text).width},0));
    const w=c.width=Math.max(96,Math.ceil(Math.max(0,...widths))+pad*2), h=c.height=lines.length*lh+pad*2+10;
    g.clearRect(0,0,w,h); g.fillStyle='#fff'; g.beginPath(); g.roundRect(0,0,w,h-10,26); g.fill(); g.beginPath(); g.moveTo(w/2-14,h-12); g.lineTo(w/2+14,h-12); g.lineTo(w/2,h); g.fill(); g.textBaseline='middle'; g.textAlign='left';
    lines.forEach((l,i)=>{let x=(w-widths[i])/2; const y=pad+lh*i+lh/2; for(const r of l){g.font=font(r.hot); const rw=g.measureText(r.text).width; if(r.hot===2){g.fillStyle='#f3d777'; g.beginPath(); g.roundRect(x-5,y-22,rw+10,44,12); g.fill()} g.fillStyle='#12201a'; g.fillText(r.text,x,y); if(r.hot){g.strokeStyle='#12201a'; g.lineWidth=r.hot===2?4:2; g.beginPath(); g.moveTo(x,y+20); g.lineTo(x+rw,y+20); g.stroke()} x+=rw}});
    const m=s.material; if(bubble.refit(m.map?.userData.w,m.map?.userData.h,w,h)){m.map?.dispose(); const t=m.map=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.userData.w=w; t.userData.h=h} else m.map.needsUpdate=true; m.needsUpdate=true; s.userData.ratio=w/h}
  // where the bubble stands this frame: above the name and clear of the typing dots when they show, hidden with the tag, fading at the end. no new texture here
  bubbleAt(t,now=performance.now()){const s=this.balloon; if(!s)return; const left=this.bubUntil-now, show=this.bubbleOn&&left>0&&t.visible; s.visible=show; if(!show)return; s.material.opacity=STILL||left>=bubble.FADE?1:Math.max(0,left/bubble.FADE); const h=t.scale.y*1.25, lift=this.dots?.visible?t.scale.y*.2:0; s.scale.set(h*s.userData.ratio,h,1); s.position.set(t.position.x,t.position.y+h*1.15+lift,t.position.z)}
  // the typing dots above the name: three small circles, hidden with the tag, bobbing one after the other. static for reduced motion
  dotsAt(cam,t,dt){const b=this.dots; if(!b)return; const show=t.visible&&this.typing; b.visible=show; if(!show)return; this.dotT+=dt; const ph=this.dotT*4.6, c=b.children; for(let k=0;k<3;k++){const m=c[k], w=STILL?1:.55+.45*Math.max(0,Math.sin(ph-k*.8)); m.scale.set(.06*w,.06*w,1); m.position.y=.69+(STILL?0:.035*Math.max(0,Math.sin(ph-k*.8)))} b.position.copy(t.position); b.scale.setScalar(t.scale.y); qt.copy(this.root.quaternion).invert().multiply(cam.quaternion); b.quaternion.copy(qt)}
  // where somebody stands and looks. s: x y z in plan metres, yaw and pitch in radians, ground, wet, and seat with its height, the direction of its back rest or null, and desk for the iMacs. returns true when a foot comes down
  pose(dt,s,cam){if(this.seat){this.seat=false; this.lamp(0); this.w=[1,0,0,0,0]; this.mesh.position.set(0,0,0)} const g=this.root, L=this.last, on=s.seat; if(on){if(!L){this.w=[0,0,0,0,1]; this.turn=on.yaw??s.yaw} else if(!this.chair)this.turning=true; this.chair=on} else if(this.w[SIT]<.004)this.chair=null; let dx=0, dy=0; if(L){dx=s.x-L[0]; dy=s.y-L[1]} const go=Math.hypot(dx,dy), far=go>1.5; this.last=[s.x,s.y]; g.position.set(s.x,s.z,-s.y); if(this.solo&&this.blow)g.position.y+=EYES-this.height*.935;   // your eyes have the same height in every body
   
    const now=far||dt<=0?0:Math.min(8,go/dt); this.sp=mix(this.sp,now,1-Math.exp(-dt*11)); const sp=this.sp, moving=sp>.2;
    // the hips turn to where the feet go, the eyes stay where the person looks. backwards the same steps run the other way
    const ahead=-Math.sin(s.yaw)*dx+Math.cos(s.yaw)*dy, side=Math.cos(s.yaw)*dx+Math.sin(s.yaw)*dy, back=ahead<-Math.abs(side)*.35; let face=this.fall?.face??this.hand?.face??this.pet?.face??this.play?.face, goal=on?.yaw??face??s.yaw; if(on&&on.yaw!==null||face!==undefined)this.turning=true; if(!on&&moving&&!far&&go>1e-4&&!this.fall)goal-=clamp(Math.atan2(back?-side:side,Math.abs(ahead)),-1.05,1.05); this.turn??=s.yaw; const off=around(goal-this.turn); if(!on&&moving||Math.abs(around(goal-this.turn))>.8)this.turning=true; if(this.turning){this.turn+=off*(1-Math.exp(-dt*(this.fall?14:moving?9:5))); if(!moving&&Math.abs(off)<.04)this.turning=false} if(this.self&&this.blow&&!this.fall)this.turn=s.yaw; g.rotation.set(0,this.turn,0); this.look_=mix(this.look_,clamp(around(s.yaw-this.turn),-1.25,1.25),1-Math.exp(-dt*14)); this.t+=dt;
    const w=this.w, k=1-Math.exp(-dt*9), a=s.ground?0:1, up=on?0:1, step=smooth(.12,1.0,sp), fast=smooth(1.5,5.4,sp); [(1-step)*(1-a)*up,step*(1-fast)*(1-a)*up,step*fast*(1-a)*up,a*up,1-up].forEach((x,i)=>w[i]=mix(w[i],x,i===AIR?1-Math.exp(-dt*13):on||w[SIT]>.02?1-Math.exp(-dt*7):k));
    // pet comes from stroke.js: null, or how far down on the knee somebody is, where they look, and the place on the cat the right hand touches
    {const q=this.pet, goal=q?.k??0; this.kneel=L?this.kneel+clamp(goal-this.kneel,-dt*2,dt*2):goal}
    // hand comes from greet.js: null, {out} for an offer, or the place where two hands meet and how long the other hand is
    {const cat=this.pet?.hand&&!this.hand?this.pet:null, h=this.hand??cat, was=this.arm; if(h)this.soft=!!cat; if(cat)this.air=cat.lift; this.arm=mix(was,h?1:0,1-Math.exp(-dt*7)); this.lean=mix(this.lean,h&&!h.out&&!cat?1:0,1-Math.exp(-dt*7)); if(this.arm<.003&&!h)this.arm=0; if(h){if(h.out)v.set(-.05,.62*this.height,.44*this.height/1.75); else{const x=h.x-s.x, z=s.y-h.y, c=Math.cos(this.turn), q=Math.sin(this.turn); v.set(q*z-c*x,h.z-s.z,-q*x-c*z)} if(was<.02)this.to.copy(v); else this.to.lerp(v,1-Math.exp(-dt*(cat?40:16)))}
      // the fingers close when the palms are there, and let go before the arm goes down
      const held=h&&!h.out&&!cat; if(held)this.other=h.long; this.grip=mix(this.grip,cat?.22:held&&this.arm>.9&&v.distanceTo(this.to)<.05?1:0,1-Math.exp(-dt*(held?9:16))); this.askew=held?clamp(around(h.face-this.turn),-.3,.3):this.askew*Math.exp(-dt*7)}
    this.blob.visible=!s.wet&&s.ground&&(!this.self||this.all); const seen=!cam||(v.copy(cam.position).sub(g.position),!(Math.hypot(v.x,v.z)<.42&&v.y>-.3&&v.y<2.2)), d=cam?v.length():2; let foot=false;
    if(this.b){const b=this.b, sum=w[WALK]+w[RUN], fr=sum>.001?w[RUN]/sum:0, stride=mix(b.walk.stride,b.run.stride,fr), was=this.phase; if(!far&&s.ground)this.phase+=(back?-1:1)*go/(stride*g.scale.x); foot=moving&&!on&&s.ground&&!s.wet&&!far&&!this.fall&&Math.floor(was*2+.5)!==Math.floor(this.phase*2+.5); this.phase%=1e3;
      this.mesh.visible=seen; if(seen){this.mesh.geometry=this.solo?b.lod[OWN[this.solo][0]]??=only(b,this.solo):b.lod[d<9?0:d<28?1:2]; this.move(b,w,s,d)}}
    // whoever lies on the ground has the shadow and the name above the body, not above the heels
    {const [k,z]=this.flat; this.blob.position.z=-z*k; this.blob.scale.set(1,1,1+1.3*k); if(this.mesh)this.mesh.frustumCulled=!this.fall}
    if(cam&&this.tag){const t=this.tag; t.visible=d<45&&seen; const q=clamp(d*.026,.115,.62); t.scale.set(q*t.userData.ratio,q,1); t.position.y=this.height+.1+q*.62-(this.b&&this.chair?w[SIT]*(this.b.idle.hips.y-this.chair.h-.09):0)-smooth(0,1,this.kneel)*.62*this.height/1.75-this.flat[0]*(this.height-.5); t.position.z=-this.flat[1]*this.flat[0]; this.dotsAt(cam,t,dt); this.bubbleAt(t)}
    return foot}
  // side: 0 at the wheel, 1 on the seat beside it. y: how far the head looks to the side. own: no name, because it is you or somebody beside you
  // in a car, which carries the whole body. on two wheels drive.js draws the rider. pose() takes over again after getting out
  ride(dt,car,cam,side=0,y=0,own=false,light=0){const g=this.root, o=car.o, s=SEATS[car.kind]?.hip; g.position.copy(o.position); g.quaternion.copy(o.quaternion); this.t+=dt; this.sp=0; this.last=null; this.turn=null; this.look_=mix(this.look_,clamp(y,-1.2,1.2),1-Math.exp(-dt*9)); this.arm=0; this.kneel=0; this.flat=[0,0]; this.blob.visible=false; const d=v.copy(cam.position).sub(g.position).length();
    if(this.b){const m=this.mesh; m.visible=!!s&&d<40; if(m.visible){m.geometry=this.solo?this.b.lod[OWN[this.solo][0]]??=only(this.b,this.solo):this.b.lod[d<3?0:d<9?1:2]; m.position.set(...seatAt(s,side)); this.car=car; this.side=side; this.lamp(light); this.seat=true; this.chair=null; this.w=[0,0,0,0,0]; this.move(this.b,this.w,{pitch:0},d)}}
    const t=this.tag; if(!t)return; t.visible=d<90&&!own; const q=clamp(d*.026,.115,.9); t.scale.set(q*t.userData.ratio,q,1); t.position.y=(car.r.s.two?1.85:1.5)+.1+q*(side?1.75:.62); t.position.z=0; this.dotsAt(cam,t,dt); this.bubbleAt(t)}
  // the light inside a car at night. it shines only on whoever sits there
  lamp(k){if(this.b)for(const m of this.b.materials)m.emissive?.setScalar(k)}
  move(b,w,s,d){const {W,bones}=this, id=b.id, N=bones.length, t=this.t; let sum=0; hipA.set(0,0,0); for(let i=0;i<N;i++)W[i].set(0,0,0,0);
    const add=(p,x)=>{for(let i=0;i<N;i++){const q=p.W[i], o=W[i], f=o.x*q.x+o.y*q.y+o.z*q.z+o.w*q.w<0?-x:x; o.x+=q.x*f; o.y+=q.y*f; o.z+=q.z*f; o.w+=q.w*f} hipA.addScaledVector(p.hips,x); sum+=x};
    const clip=(m,x)=>{if(x<.004)return; const F=m.frames.length-1; let f=((this.phase+m.start)%1+1)%1*F; const i=Math.min(F-1,Math.floor(f)); f-=i; add(m.frames[i],x*(1-f)); add(m.frames[i+1],x*f)}; if(w[0]>.004)add(b.idle,w[0]); clip(b.walk,w[1]); clip(b.run,w[2]); if(w[3]>.004)add(b.air,w[3]); if(this.seat)add(b.sit,1); const sits=this.chair?w[SIT]:0; if(sits>.004)add(b.seated(this.chair.h,!!this.chair.desk),sits); hipA.multiplyScalar(1/sum); for(const q of W)q.normalize();
    // nobody stands like a statue: breath, weight that moves from leg to leg, a head that is never quite still
    const still=w[0], e=this.odd, breath=Math.sin(t*1.55+e), sway=Math.sin(t*.43+e)+.5*Math.sin(t*.71+e*2); const tilt=(i,ax,r)=>W[i].premultiply(qa.setFromAxisAngle(ax,r)), spine=[id.Spine,id.Spine1,id.Spine2], arms=['Left','Right'].flatMap(x=>['Shoulder','Arm','ForeArm','Hand'].map(n=>id[x+n]));
    if(still>.02){hipA.x+=sway*.012*still; const lean=-sway*.0135*still; for(const n of ['LeftUpLeg','LeftLeg','RightUpLeg','RightLeg'])tilt(id[n],FRONT,lean); tilt(id.Hips,FRONT,sway*.012*still); for(const i of [...spine,...arms])tilt(i,FRONT,-sway*.006*still); tilt(id.Spine2,SIDE,-breath*.011*still); for(const i of arms)tilt(i,SIDE,breath*.008*still); tilt(id.Head,UP,Math.sin(t*.31+e*3)*.05*still); tilt(id.Head,SIDE,Math.sin(t*.47+e)*.02*still)}
    const party=groove.on*still*(1-smooth(0,1,this.arm))*(1-smooth(0,.3,this.kneel))*(this.play?0:1); if(party>.02)dance(this,id,tilt,spine,party);
    if(sits>.02){tilt(id.Spine2,SIDE,-breath*.011*sits); tilt(id.Head,UP,Math.sin(t*.31+e*3)*.05*sits); if(this.chair.desk){tilt(id.LeftHand,SIDE,Math.sin(t*9+e)*.07*sits); tilt(id.RightHand,SIDE,Math.sin(t*7.3+e*2)*.07*sits)}}
    const y=this.look_, turnBy=[[id.Spine,.12],[id.Spine1,.26],[id.Spine2,.42],...arms.map(i=>[i,.42*(1-sits*.85)]),[id.Neck,.7],[id.Head,1]]; if(Math.abs(y)>.003)for(const [i,f] of turnBy)tilt(i,UP,y*f);
    qb.setFromAxisAngle(UP,y); const nod=(i,r)=>{qa.setFromAxisAngle(v.copy(SIDE).applyQuaternion(qb),r); W[i].premultiply(qa)}, pitch=-s.pitch; nod(id.Spine2,pitch*.1); nod(id.Neck,pitch*.35); nod(id.Head,pitch*.72+(this.on?Math.sin(t*8.3)*.022+Math.sin(t*5.1)*.018:0));
    if(this.seat)driving(this,id,this.car,this.side);
    if(this.kneel>.002&&!this.seat&&!sits)kneel(this,id,tilt,spine,this.kneel);
    if(this.arm>.004&&!this.seat){const k=smooth(0,1,this.arm); if(this.soft)strokes(this,id,tilt,k); else reach(this,id,tilt,spine,k)}
    for(const n of [0,1]){const k=n||this.seat?0:smooth(0,1,this.arm), fist=this.blow&&!this.blow.kick&&!this.fall&&!!this.blow.left===!!n, H=b.h.hands[n], F=this.fingers[n]; if(k||this.bent[n])hand.bend(H,F,k,smooth(0,1,this.grip),this.other); const hold=this.seat&&!this.side; if(fist)hand.clench(H,F,brawl.fist(this.blow.t)); else if(hold)hand.clench(H,F,.62); this.bent[n]=k>0||fist||hold}
    // a punch, a kick, a hit and a fall come from fists.js, see brawl.js
    if(!this.seat&&!sits){if(this.jolt)brawl.stagger(this,this.jolt,tilt); if(this.blow&&!this.fall)brawl.strike(this,this.blow,tilt)} this.flat=this.fall&&!this.seat?brawl.fall(this,this.fall,hipA):[0,0];
    this.act?.(W,id,b,tilt);   // npc.js and stance.js add their own poses here
    bones[0].position.copy(hipA); for(let i=0;i<N;i++){const p=b.up[i]; if(p<0)bones[i].quaternion.copy(W[i]); else bones[i].quaternion.copy(qc.copy(W[p]).conjugate().multiply(W[i]))}}
  // of yourself, show only one part of OWN, on a layer that no mirror sees. or all of you like anybody else, while the camera is outside
  alone(yes,all=false){if(yes===this.solo&&all===this.all||!this.mesh)return; this.solo=yes; this.all=all; this.root.traverse(o=>o.layers.set(all?LAYER:SELF)); if(yes)this.mesh.layers.set(ARM)}
  free(){this.gone=true; this.tag?.material.map?.dispose(); this.tag?.material.dispose(); if(this.dots){this.dots.removeFromParent(); this.dots=null} if(this.balloon){this.balloon.material.map?.dispose(); this.balloon.material.dispose(); this.balloon.removeFromParent(); this.balloon=null} this.undress()}
}
