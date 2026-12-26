// How a body punches, kicks, staggers, falls and gets up again. fists.js says when, and people.js calls this in every frame, after the steps and before the bones.
// Every bone gets its place in the axes of the body: x to its left, y up, z to the front. Lengths are parts of the body, so it fits every character.
import * as THREE from 'three';
import {HIT,FELL,LIE,RISE,DOWN} from './fight.js';
import * as hand from './hand.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), Q=()=>new THREE.Quaternion(), SIDE=V(1,0,0), UPWARDS=V(0,1,0), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t)}, lerp=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const TRUNK=['Hips','Spine','Spine1','Spine2','Neck','Head'], LIMBS=[['Arm','ForeArm','Hand'],['UpLeg','Leg','Foot']];

// ---------------------------------------------------------------- the fall
// one picture of the body. t: how far the hips, the three parts of the back, the neck and the head lean, positive to the front. then where the bones point, for both sides or left and right. a foot without a word stands flat
const B1={t:[-.50,-.45,-.35,-.25,.15,.35],Arm:[.50,-.10,.86],ForeArm:[.35,.25,.90],Hand:[.30,.30,.90],UpLeg:[.10,-.62,.78],Leg:[.05,-.95,.30],Foot:[.10,.10,1]},
  B2={t:[-1.50,-1.54,-1.57,-1.57,-1.50,-1.38],Arm:[[.78,.02,.62],[.88,.02,-.40]],ForeArm:[[.62,.06,.78],[.45,.10,-.88]],Hand:[[.55,.0,.83],[.35,.0,-.94]],UpLeg:[[.14,-.02,.99],[.24,.42,.87]],Leg:[[.06,-.02,1],[.08,-.66,.75]],Foot:[[.42,.80,.42],[.20,-.05,.98]]},
  B3={t:[-.38,-.12,.12,.28,.15,.05],Arm:[.38,-.80,-.46],ForeArm:[.10,-.90,-.42],Hand:[.20,-.42,-.88],UpLeg:[.17,.62,.77],Leg:[.02,-.86,.50]},
  UPON={t:[.38,.46,.55,.60,.20,-.15],Arm:[.18,-.60,.78],ForeArm:[-.10,-.60,.79],Hand:[-.05,-.55,.83],UpLeg:[.20,.02,.98],Leg:[.02,-.90,-.43]},
  F1={t:[.55,.50,.45,.35,-.10,-.35],Arm:[.30,-.35,.89],ForeArm:[.10,-.12,.99],Hand:[.05,.30,.95],UpLeg:[.09,-.87,-.48],Leg:[.05,-.76,-.65],Foot:[.10,-.85,.50]},
  F2={t:[1.50,1.55,1.60,1.52,1.38,1.20],Arm:[.80,-.02,.60],ForeArm:[-.18,-.02,.98],Hand:[-.18,.0,.98],UpLeg:[.13,-.02,-.99],Leg:[.09,.0,-1],Foot:[.15,-.42,-.90]},
  F3={t:[1.15,1.22,1.28,1.20,.80,.50],Arm:[.16,-.98,.10],ForeArm:[.02,-1,.06],Hand:[.05,-.30,.95],UpLeg:[.12,-.98,.10],Leg:[.05,-.10,-.99],Foot:[.10,-.60,-.79]};
// when each picture is reached. the last one is a crouch, and from there the body stands up into its normal pose
const UP=FELL+LIE, TIMES=[0,FELL*.5,FELL,UP,UP+RISE*.38,UP+RISE*.68], BACK=[B1,B1,B2,B2,B3,UPON], FRONT=[F1,F1,F2,F2,F3,UPON], kept=new WeakMap();
const qa=Q(), qb=Q(), d=V(), w=V(), o=V();
// a bone points along d, and turns as little as it can against the bone it hangs on
const aim=(b,name,dir,on,out)=>{out.copy(b.swing(name,d.set(...dir).applyQuaternion(qa.copy(on).conjugate()))); return out.premultiply(on)};
function picture(b,p){const {id,up}=b, W=[]; TRUNK.forEach((n,i)=>{W[id[n]]=Q().setFromAxisAngle(SIDE,p.t[i])});
  for(const [s,i] of [['Left',1],['Right',-1]]){W[id[s+'Shoulder']]=W[id.Spine2].clone().multiply(b.idle.W[id[s+'Shoulder']]); for(const L of LIMBS)L.forEach((n,k)=>{const v=p[n], a=v&&(Array.isArray(v[0])?v[i>0?0:1]:v); W[id[s+n]]=a?aim(b,s+n,[a[0]*i,a[1],a[2]],W[id[k?s+L[k-1]:n==='Arm'?s+'Shoulder':'Hips']],Q()):Q()})}
  up.forEach((u,i)=>{W[i]??=W[u].clone()}); return W}
const film=(b,back)=>{let f=kept.get(b); if(!f)kept.set(b,f={}); return f[back]??=(back?BACK:FRONT).map(p=>picture(b,p))};
// how thick the body is around each joint, so it lies on the ground and not in it
const THICK={Hips:.105,Spine:.105,Spine1:.11,Spine2:.11,Neck:.06,Head:.09,Shoulder:.06,Arm:.07,ForeArm:.05,Hand:.035,UpLeg:.10,Leg:.06};
function round(b){return b.thick??=b.up.map((_,i)=>{const n=Object.keys(b.id).find(k=>b.id[k]===i).replace(/^(Left|Right)/,''); return THICK[n]!==undefined?THICK[n]*b.h.height/1.75:b.h.joints[i][1]})}
const at=[];   // where every joint is, with the hips at 0
// fall comes from fists.js: t in seconds, back or on the face, and how far the body has to come back because a wall is behind it. returns how much of somebody lies, from 0 to 1, and where the middle of the body is
export function fall(p,f,hips){const {b,W}=p, t=f.t, P=film(b,f.back), k=smooth(0,.14,t)*(1-smooth(TIMES[5],DOWN,t)), lies=smooth(FELL*.3,FELL,t)*(1-smooth(UP+RISE*.1,UP+RISE*.7,t)); let i=0; while(i<TIMES.length-1&&TIMES[i+1]<=t)i++; const j=Math.min(i+1,P.length-1), a=TIMES[i], c=TIMES[j], down=t<FELL, s=j===i?0:down?((t-a)/(c-a))**(i?1.25:1):smooth(a,c,t);
  for(let n=0;n<W.length;n++)W[n].slerp(qb.copy(P[i][n]).slerp(P[j][n],s),k);
  // somebody who lies there still breathes
  if(lies>.5)W[b.id.Spine2].premultiply(qa.setFromAxisAngle(SIDE,Math.sin(t*3.2)*.02*lies));
  const R=round(b); let low=9; b.up.forEach((u,n)=>{const q=at[n]??=V(); if(u<0)q.set(0,0,0); else q.copy(b.rest[n]).applyQuaternion(W[u]).add(at[u]); low=Math.min(low,q.y-R[n])});
  const feet=(at[b.id.LeftFoot].z+at[b.id.RightFoot].z)/2, stood=(b.h.joints[b.id.LeftFoot][2]-b.h.joints[b.id.Hips][2]), shift=f.shift*lies*(f.back?1:-1); hips.x*=1-k; hips.y+=(-low-hips.y)*k; hips.z+=(stood-feet-hips.z)*k+shift;
  // a small bounce when the back hits the ground
  if(t>FELL)hips.y+=Math.abs(Math.sin((t-FELL)*14))*.05*Math.exp(-(t-FELL)*9); return [lies,hips.z]}

// ---------------------------------------------------------------- the punch and the kick
const put=(p,name,dir,k,on)=>{const W=p.W[p.b.id[name]]; W.slerp(aim(p.b,name,dir,on,qb),k)}, NONE=Q();
const lean=(p,tilt,axis,r,names)=>{for(const [n,f] of names)tilt(p.b.id[n],axis,r*f)}, TORSO=[['Spine',.4],['Spine1',.7],['Spine2',1],['LeftShoulder',1],['RightShoulder',1],['Neck',.7],['Head',.4]];
// how far the hand is closed. hand.js bends the fingers
export const fist=t=>smooth(0,.06,t)*(1-smooth(.42,.62,t));
// the fist from the chin to the front. the back of the hand turns up on the way
const GUARD=[[.25,.78,.57],[1,0,0]], hq=Q(), hr=Q(), tw=Q(), up=V(), palm=V(), along=V();
const held=(H,dir,out,q)=>{along.set(...dir).normalize(); palm.set(...out); palm.addScaledVector(along,-palm.dot(along)).normalize(); up.copy(along).cross(palm).multiplyScalar(H.side); return hand.aimed(H,along,up,palm,q)};
// blow comes from fists.js: whether it is a kick, whether it is the left fist or foot, and t in seconds. all directions are written for the right one, and m mirrors them for the left
export function strike(p,{kick,left,t},tilt){const {b,W}=p, id=b.id, i=left?-1:1, A=left?'Left':'Right', B=left?'Right':'Left', m=([x,y,z])=>[x*i,y,z], bone=(n,dir,k,on=NONE)=>put(p,n,m(dir),k,on); if(!kick){
    const k=smooth(0,.08,t)*(1-smooth(.34,.60,t)), e=smooth(.06,HIT[0],t)*(1-smooth(.24,.50,t));
    // the shoulder goes with the fist. with your own eyes it stays behind you and the elbow stays low, or you look into your sleeve
    const own=!!p.solo; if(!own){lean(p,tilt,SIDE,.16*e*k,TORSO); lean(p,tilt,UPWARDS,(.62*e-.20)*k*i,TORSO.slice(0,5))}
    const F=lerp([.34,.80,.50],own?[.30,.40,.90]:[.16,.03,1],e); bone(A+'Arm',lerp([-.34,-.86,.10],own?[.02,-.30,.95]:[.10,.03,.99],e),k); bone(A+'ForeArm',F,k);
    // half of the turn of the hand belongs to the forearm, or the wrist looks wrung out
    const H=b.h.hands[left?1:0]; held(H,m(GUARD[0]),m(GUARD[1]),hq); held(H,m(F),m([.25,-1,0]),hr); hq.slerp(hr,e); d.set(...m(F)).normalize(); tw.copy(b.swing(A+'Hand',d)).conjugate().premultiply(hq); W[id[A+'Hand']].slerp(hq,k); W[id[A+'ForeArm']].premultiply(qa.identity().slerp(tw,.5*k*e));
    // the other one stays in front of the face
    bone(B+'Arm',[.30,-.80,.52],k); bone(B+'ForeArm',[-.30,.80,.52],k); bone(B+'Hand',[-.25,.90,.35],k); return}
  // the knee comes up, the foot shoots forward into the belly, and the body leans back
  const k=smooth(0,.14,t)*(1-smooth(.55,.85,t)), e=smooth(.17,HIT[1],t)*(1-smooth(.40,.58,t)), r=p.solo?.42:.10; lean(p,tilt,SIDE,-.34*k,TORSO);
  bone(A+'UpLeg',lerp([-.05,.18,.98],[.0,r,.99],e),k); bone(A+'Leg',lerp([0,-.92,-.38],[.02,r+.06,.98],e),k,W[id[A+'UpLeg']]); bone(A+'Foot',lerp([-.05,-.45,.89],[-.03,.86,.50],e),k,W[id[A+'Leg']]); W[id[A+'ToeBase']].slerp(W[id[A+'Foot']],k);
  for(const [s,j] of [[B,1],[A,-1]]){bone(s+'Arm',[.38*j,-.80,j>0?.46:-.20],k); bone(s+'ForeArm',[-.25*j,.25,.93],k); bone(s+'Hand',[-.25*j,.35,.9],k)}}

// ---------------------------------------------------------------- what a hit does to somebody who still stands
// jolt comes from fists.js: the way of the hit as the plan sees it, how strong it still is from 0 to 1, and whether it was a foot
export function stagger(p,{x,y,k,kick},tilt){const s=Math.sin(p.turn??0), c=Math.cos(p.turn??0), X=-c*x-s*y, Z=-s*x+c*y; o.set(Z,0,-X); if(o.lengthSq()<1e-6)return; o.normalize();
  // a punch throws the chest back and the head follows. a kick folds the body around the foot. the arms stay behind
  lean(p,tilt,o,(kick?-.45:.42)*k,TORSO); for(const n of ['LeftArm','RightArm'])tilt(p.b.id[n],o,.55*k); for(const n of ['LeftForeArm','RightForeArm','LeftHand','RightHand'])tilt(p.b.id[n],o,.95*k)}
