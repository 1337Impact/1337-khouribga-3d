// How a body pushes, kicks, staggers, falls and gets up again. shove.js says when, and people.js calls this in every frame, after the steps and before the bones.
// Every bone gets its place in the axes of the body: x to its left, y up, z to the front. Lengths are parts of the body, so it fits every character.
import * as THREE from 'three';
import {HIT,FELL,LIE,RISE,DOWN} from './push.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), Q=()=>new THREE.Quaternion(), SIDE=V(1,0,0), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t)}, lerp=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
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
// fall comes from shove.js: t in seconds, back or on the face, and how far the body has to come back because a wall is behind it. returns how much of somebody lies, from 0 to 1, and where the middle of the body is
export function fall(p,f,hips){const {b,W}=p, t=f.t, P=film(b,f.back), k=smooth(0,.14,t)*(1-smooth(TIMES[5],DOWN,t)), lies=smooth(FELL*.3,FELL,t)*(1-smooth(UP+RISE*.1,UP+RISE*.7,t)); let i=0; while(i<TIMES.length-1&&TIMES[i+1]<=t)i++; const j=Math.min(i+1,P.length-1), a=TIMES[i], c=TIMES[j], down=t<FELL, s=j===i?0:down?((t-a)/(c-a))**(i?1.25:1):smooth(a,c,t);
  for(let n=0;n<W.length;n++)W[n].slerp(qb.copy(P[i][n]).slerp(P[j][n],s),k);
  // somebody who lies there still breathes
  if(lies>.5)W[b.id.Spine2].premultiply(qa.setFromAxisAngle(SIDE,Math.sin(t*3.2)*.02*lies));
  const R=round(b); let low=9; b.up.forEach((u,n)=>{const q=at[n]??=V(); if(u<0)q.set(0,0,0); else q.copy(b.rest[n]).applyQuaternion(W[u]).add(at[u]); low=Math.min(low,q.y-R[n])});
  const feet=(at[b.id.LeftFoot].z+at[b.id.RightFoot].z)/2, stood=(b.h.joints[b.id.LeftFoot][2]-b.h.joints[b.id.Hips][2]), shift=f.shift*lies*(f.back?1:-1); hips.x*=1-k; hips.y+=(-low-hips.y)*k; hips.z+=(stood-feet-hips.z)*k+shift;
  // a small bounce when the back hits the ground
  if(t>FELL)hips.y+=Math.abs(Math.sin((t-FELL)*14))*.05*Math.exp(-(t-FELL)*9); return [lies,hips.z]}

// ---------------------------------------------------------------- the push and the kick
const put=(p,name,dir,k,on)=>{const W=p.W[p.b.id[name]]; W.slerp(aim(p.b,name,dir,on,qb),k)}, NONE=Q();
const lean=(p,tilt,axis,r,names)=>{for(const [n,f] of names)tilt(p.b.id[n],axis,r*f)}, TORSO=[['Spine',.4],['Spine1',.7],['Spine2',1],['LeftShoulder',1],['RightShoulder',1],['Neck',.7],['Head',.4]];
// your eyes have the same height in every body, so in your own view the hands and the foot end SEEN metres above the floor. from, long: where the limb begins and how long it is, as parts of the height. otherwise the angle is usual
const SEEN=[1.46,1.22], rise=(p,from,long,to,usual)=>p.solo?clamp((to/p.height-from)/long,usual,.6):usual;
// blow comes from shove.js: whether it is a kick, and t in seconds
export function strike(p,{kick,t},tilt){const {b,W}=p, id=b.id; if(!kick){
    // both hands come up to the chest and then shoot forward, the palms to the front
    const k=smooth(0,.09,t)*(1-smooth(.36,.62,t)), e=smooth(.07,HIT[0],t)*(1-smooth(.30,.56,t)), r=rise(p,.82,.33,SEEN[0],-.16); if(!p.solo)lean(p,tilt,SIDE,.30*e*k,TORSO);   // with your own eyes the shoulders stay behind you, or you look into your sleeves
    for(const [s,i] of [['Left',1],['Right',-1]]){const m=v=>[v[0]*i,v[1],v[2]], F=m(lerp([-.20,.42,.88],[-.05,Math.max(.06,r),1],e)); put(p,s+'Arm',m(lerp([.42,-.80,-.25],[.12,r,.98],e)),k,NONE); put(p,s+'ForeArm',F,k,NONE);
      // the forearm turns the palm down, then the wrist bends the fingers up
      const H=W[id[s+'Hand']]; d.set(...F).normalize(); w.set(...m(lerp([-.05,.70,.70],[-.04,.94,.34],e))).normalize(); qb.copy(b.swing(s+'Hand',d)).premultiply(qa.setFromAxisAngle(d,i*1.0)).premultiply(qa.setFromUnitVectors(d,w)); H.slerp(qb,k); W[id[s+'ForeArm']].premultiply(qa.setFromAxisAngle(d,i*.5*k))} return}
  // the right knee comes up, the foot shoots forward into the belly, and the body leans back
  const k=smooth(0,.14,t)*(1-smooth(.55,.85,t)), e=smooth(.17,HIT[1],t)*(1-smooth(.40,.58,t)), r=rise(p,.52,.46,SEEN[1],.10); lean(p,tilt,SIDE,-.34*k,TORSO);
  put(p,'RightUpLeg',lerp([-.05,.18,.98],[.0,r,.99],e),k,NONE); put(p,'RightLeg',lerp([0,-.92,-.38],[.02,Math.max(.16,r),.98],e),k,W[id.RightUpLeg]); put(p,'RightFoot',lerp([-.05,-.45,.89],[-.03,.86,.50],e),k,W[id.RightLeg]); W[id.RightToeBase].slerp(W[id.RightFoot],k);
  for(const [s,i] of [['Left',1],['Right',-1]]){put(p,s+'Arm',[.38*i,-.80,i>0?.46:-.20],k,NONE); put(p,s+'ForeArm',[-.25*i,.25,.93],k,NONE); put(p,s+'Hand',[-.25*i,.35,.9],k,NONE)}}

// ---------------------------------------------------------------- what a hit does to somebody who still stands
// jolt comes from shove.js: the way of the push as the plan sees it, how strong it still is from 0 to 1, and whether it was a foot
export function stagger(p,{x,y,k,kick},tilt){const s=Math.sin(p.turn??0), c=Math.cos(p.turn??0), X=-c*x-s*y, Z=-s*x+c*y; o.set(Z,0,-X); if(o.lengthSq()<1e-6)return; o.normalize();
  // a push throws the chest back and the head follows. a kick folds the body around the foot. the arms stay behind
  lean(p,tilt,o,(kick?-.45:.42)*k,TORSO); for(const n of ['LeftArm','RightArm'])tilt(p.b.id[n],o,.55*k); for(const n of ['LeftForeArm','RightForeArm','LeftHand','RightHand'])tilt(p.b.id[n],o,.95*k)}
