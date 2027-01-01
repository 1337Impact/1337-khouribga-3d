// Procedural emote and paired social animations for people.js. They pose the existing skeleton bones in body space:
// no new meshes, no per-frame allocations. Every pose blends in and out through a weight, so it starts and ends in the idle stance.
import * as THREE from 'three';
import * as hand from './hand.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), TAU=Math.PI*2, clamp=(v,a,b)=>v<a?a:v>b?b:v;
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t)};
const SIDE=V(1,0,0), UP=V(0,1,0), FRONT=V(0,0,1);
// scratch vectors: every function finishes with its vectors before the next one uses them
const to=V(), pole=V(), along=V(), out=V(), above=V(), v1=V(), v2=V(), v3=V();
const env=(t,dur,attack=.22,release=.3)=>t<=0||t>=dur?0:smooth(0,attack,t)*(1-smooth(dur-release,dur,t));
const bell=(t,dur,attack=.22,release=.3)=>env(t,dur,attack,release);
// carry one hand to a point with the palm and fingers aimed by along and out. which: 'Left' or 'Right'
function carryHand(c,which,x,y,z,px,py,pz,k,ax,ay,az,ox,oy,oz){
  to.set(x,y,z); pole.set(px,py,pz); along.set(ax,ay,az).normalize(); out.set(ox,oy,oz).normalize();
  const H=c.p.b.h.hands[which==='Left'?1:0];
  // the two hands have opposite rest-basis handedness: flip the up axis for the mirrored hand so aimed() stays a proper rotation
  above.crossVectors(along,out).multiplyScalar(H.side).normalize();
  hand.aimed(H,along,above,out,c.qh);
  c.carry(c.p,c.id,to,pole,k,which,hand.middle(H));
}
function fingers(c,which,k,gesture='',grip=0){const i=which==='Left'?1:0; c.p.ek[i]=k; c.p.eg[i]=grip; c.p.eKind[i]=gesture;}
function lean(c,r,k){for(let i=0;i<3;i++)c.tilt(c.spine[i],SIDE,r*(.55+.25*i)*k);}
function twist(c,r,k){for(let i=0;i<3;i++)c.tilt(c.spine[i],UP,r*(.4+.2*i)*k);}
function side(c,r,k){for(let i=0;i<3;i++)c.tilt(c.spine[i],FRONT,r*(.5+.2*i)*k);}
function nod(c,r,k){c.tilt(c.id.Neck,SIDE,r*.4*k); c.tilt(c.id.Head,SIDE,r*.7*k);}
function turnHead(c,r,k){c.tilt(c.id.Neck,UP,r*.35*k); c.tilt(c.id.Head,UP,r*.75*k);}
function tiltHead(c,r,k){c.tilt(c.id.Neck,FRONT,r*.35*k); c.tilt(c.id.Head,FRONT,r*.75*k);}

// ---------------------------------------------------------------- individual emotes
function wave(c,t,u,k,dur){
  const ph=(t-.18)*TAU*1.75, sw=Math.sin(ph), h=c.p.height, s=sw*.10;
  side(c,.035*sw,k); twist(c,-.05*sw,k); tiltHead(c,-.07+sw*.05,k); nod(c,-.04,k);
  c.hipA.x+=.012*sw*k;
  carryHand(c,'Right',-.34+.11*sw,h*.90,h*.16,-1,-.55,-.25,k,.22*sw,1,.05,0,0,1);
  fingers(c,'Right',k,'open');
  // the other arm relaxes a little away from the body
  carryHand(c,'Left',.27,h*.52,h*.06,.8,-.8,-.2,k* .7,-.05,-1,.06,0,0,1);
  fingers(c,'Left',k*.7,'open');
}
function salute(c,t,u,k,dur){
  const hold=bell(t,dur,.24,.32), h=c.p.height, snap=smooth(.10,.34,t)*(1-smooth(dur-.34,dur-.12,t));
  lean(c,-.025*snap,k); twist(c,.035*snap,k); nod(c,-.06*snap,k); tiltHead(c,-.02*snap,k);
  carryHand(c,'Right',-.105,h*.925,h*.155,-1,-.35,.15,k*snap,.48,.86,.08,.18,-.52,.84);
  fingers(c,'Right',k*snap,'open');
  carryHand(c,'Left',.25,h*.51,h*.03,.8,-.8,-.2,k*.6,-.05,-1,.06,0,0,1);
  fingers(c,'Left',k*.6,'open');
}
// Seconds on the shared 2.4 s animation clock. Each accent has its own
// backswing, contact, short compression and slower rebound.
const beats=[.42,.724,1.008,1.339,1.644,2.006];
const spread=[.153,.117,.103,.143,.115,.16,.09];
function applause(c,t,u,k,dur){
  const h=c.p.height, scale=h/1.75;
  let i=0;
  while(i<beats.length && t>beats[i]+.038)i++;
  const prev=i?beats[i-1]:0, next=beats[i]??dur+.08;
  const openAt=prev+(next-prev)*.59;
  const rebound=i?smooth(prev+.038,openAt,t):1;
  const drive=smooth(openAt,next,t);
  const width=spread[i]*rebound*(1-drive)*scale;
  const accent=i?1-smooth(prev+.04,prev+.17,t):0;
  const lift=smooth(.02,.29,t)*(1-smooth(2.12,dur,t));
  const sway=Math.sin(t*3.45-.75);
  const x=.023*sway*scale, y=h*(.747+.012*Math.sin(4*t)-.055*(1-lift))-.006*accent;
  const z=h*.202-.036*(1-lift)-.018*rebound*(1-drive);
  const gap=.003+width;
  lean(c,.022+.008*accent,k); twist(c,.025*sway,k);
  nod(c,-.055+.03*Math.sin(7*t)+.014*accent,k);
  tiltHead(c,.047*sway,k); c.hipA.x+=.012*sway*k;
  // The right hand travels farther. The two hands meet at the palm surface
  // (hand.middle is recessed 3 mm); the clap gesture tips the thumbs away
  // from the other palm so they rest beside each other.
  for(let j=0;j<2;j++){
    const which=j?'Left':'Right', sign=j?1:-1;
    const H=c.p.b.h.hands[j];
    to.set(x+sign*gap-.19*width,y+sign*.004,z+sign*(.004+.08*width));
    pole.set(sign*(.64+width),-1,-.19);
    along.set(-sign*width*.65,j?.86:.57,j?.51:.82).normalize();
    out.set(-sign,0,0); out.addScaledVector(along,-out.dot(along)).normalize();
    // Match the handedness of each rig's rest basis before converting to a quaternion.
    above.crossVectors(along,out).multiplyScalar(H.side);
    hand.aimed(H,along,above,out,c.qh).normalize();
    c.carry(c.p,c.id,to,pole,k,which,hand.middle(H));
    fingers(c,which,k,'clap');
  }
}
function laugh(c,t,u,k,dur){
  const ph=(t-.12)*TAU*3.6, shake=Math.sin(ph), bounce=.5+.5*Math.sin(ph+.6), h=c.p.height, wrap=bell(t,dur,.25,.35);
  lean(c,.07+.035*bounce,k); side(c,.035*shake,k); nod(c,-.10+.07*shake+.05*bounce,k); tiltHead(c,.045*shake,k);
  c.tilt(c.id.LeftShoulder,FRONT,.045*bounce*k); c.tilt(c.id.RightShoulder,FRONT,-.045*bounce*k);
  c.hipA.y-=.022*bounce*k; c.hipA.x+=.010*shake*k;
  // one hand on the belly, the other loose
  carryHand(c,'Right',-.055,h*.61,h*.19,-.7,-.7,-.2,k*wrap,0,.25,1,-.15,.15,-1);
  fingers(c,'Right',k*wrap,'open');
  carryHand(c,'Left',.28,h*.55,h*.05,.8,-.8,-.2,k*.65,-.05,-1,.06,0,0,1);
  fingers(c,'Left',k*.65,'open');
}
function shrug(c,t,u,k,dur){
  const h=c.p.height, lift=smooth(.05,.32,t)*(1-smooth(.55,.92,t)), up=.065*lift, hold=bell(t,dur,.2,.28);
  c.tilt(c.id.LeftShoulder,FRONT,-.055*lift*k); c.tilt(c.id.RightShoulder,FRONT,.055*lift*k);
  lean(c,.01*lift,k); tiltHead(c,.12*lift+.04,k); nod(c,-.03*lift,k);
  carryHand(c,'Right',-.39,h*.69+up,h*.10+.03*lift,-.5,-.8,-.3,k,-.10,0,1,0,1,0);
  carryHand(c,'Left',.39,h*.69+up,h*.10+.03*lift,.5,-.8,-.3,k,.10,0,1,0,1,0);
  fingers(c,'Right',k,'open'); fingers(c,'Left',k,'open');
}
function thumbsup(c,t,u,k,dur){
  const h=c.p.height, pump=.5+.5*Math.sin((t-.25)*TAU*1.2), hold=smooth(.08,.3,t)*(1-smooth(dur-.32,dur-.08,t));
  twist(c,.06*hold,k); tiltHead(c,-.04*hold,k); nod(c,-.05*hold,k); side(c,-.025*hold,k);
  carryHand(c,'Right',-.30,h*.80+.025*pump,h*.34+.03*hold,-.85,-.7,-.15,k*hold,0,0,1,1,0,0);
  fingers(c,'Right',k*hold,'thumb');
  carryHand(c,'Left',.25,h*.52,h*.04,.8,-.8,-.2,k*.65,-.05,-1,.06,0,0,1);
  fingers(c,'Left',k*.65,'open');
}
function point(c,t,u,k,dur){
  const h=c.p.height, hold=smooth(.08,.28,t)*(1-smooth(dur-.32,dur-.08,t)), aim=.5+.5*Math.sin((t-.35)*TAU*.8);
  twist(c,.12*hold,k); turnHead(c,.26*hold,k); lean(c,.025*hold,k); nod(c,-.02*hold,k);
  carryHand(c,'Right',-.23-.02*aim,h*.82+.02*aim,h*.47+.02*aim,-.7,-.7,-.2,k*hold,0,0,1,1,0,0);
  fingers(c,'Right',k*hold,'point');
  carryHand(c,'Left',.26,h*.52,h*.03,.8,-.8,-.2,k*.65,-.05,-1,.06,0,0,1);
  fingers(c,'Left',k*.65,'open');
}
function celebrate(c,t,u,k,dur){
  const ph=(t-.10)*TAU*1.55, hop=Math.abs(Math.sin(ph)), sw=Math.sin(ph*.5), h=c.p.height, e=bell(t,dur,.22,.34);
  lean(c,-.06*e,k); side(c,.035*sw*e,k); nod(c,-.10*e,k); tiltHead(c,.03*sw*e,k);
  c.hipA.y+=.075*hop*e; c.hipA.x+=.018*sw*e;
  // knees bend a little when landing
  const bend=(1-hop)*.10*e; c.tilt(c.id.LeftUpLeg,SIDE,bend*k); c.tilt(c.id.RightUpLeg,SIDE,bend*k);
  c.tilt(c.id.LeftLeg,SIDE,-bend*1.6*k); c.tilt(c.id.RightLeg,SIDE,-bend*1.6*k);
  carryHand(c,'Right',-.38-.03*sw,h*1.23+.06*hop,h*.08,-.8,-.5,-.2,k*e,.05,1,.04,0,.25,1);
  carryHand(c,'Left',.38-.03*sw,h*1.23+.06*hop,h*.08,.8,-.5,-.2,k*e,-.05,1,.04,0,.25,1);
  fingers(c,'Right',k*e,'open'); fingers(c,'Left',k*e,'open');
}
function facepalm(c,t,u,k,dur){
  const h=c.p.height, hold=smooth(.10,.34,t)*(1-smooth(dur-.38,dur-.10,t)), shake=Math.sin((t-.5)*TAU*1.8);
  lean(c,.07*hold,k); side(c,.035*hold,k); nod(c,.22*hold,k); tiltHead(c,.06*shake*hold,k);
  carryHand(c,'Right',-.035+.025*shake,h*.945,h*.155,-.95,-.25,.25,k*hold,.55,.82,.02,0,0,-1);
  fingers(c,'Right',k*hold,'open');
  carryHand(c,'Left',.25,h*.50,h*.02,.8,-.8,-.2,k*.65,-.05,-1,.06,0,0,1);
  fingers(c,'Left',k*.65,'open');
}
function dance(c,t,u,k,dur){
  // an original two-second groove: hips and shoulders swing, the arms pump on alternate beats, the head follows the beat
  const b=t*TAU/2, s=Math.sin(b), c2=Math.cos(b), s2=Math.sin(b*2), hop=Math.abs(Math.sin(b)), h=c.p.height, e=env(t,dur,.25,.35);
  c.hipA.x+=.045*s*e; c.hipA.y-=.016*(1-hop)*e+.012*hop*e; c.hipA.z+=.012*c2*e;
  c.tilt(c.id.Hips,UP,.13*s*e); c.tilt(c.id.Hips,FRONT,.05*s*e);
  for(let i=0;i<3;i++){c.tilt(c.spine[i],UP,-.07*s*(1+i*.25)*e); c.tilt(c.spine[i],FRONT,.03*s2*(.5+i*.2)*e)}
  c.tilt(c.id.Head,UP,.10*s*e); nod(c,.06*s2+.02,e); tiltHead(c,.07*s*e,k);
  const bend=.07*(1-hop)*e; c.tilt(c.id.LeftUpLeg,SIDE,bend*e); c.tilt(c.id.RightUpLeg,SIDE,bend*e);
  c.tilt(c.id.LeftLeg,SIDE,-bend*1.5*e); c.tilt(c.id.RightLeg,SIDE,-bend*1.5*e);
  // right arm pumps high on one beat, left on the next
  const r=.5+.5*s, l=.5-.5*s, ry=h*(.82+.30*r), ly=h*(.82+.30*l);
  carryHand(c,'Right',-.34+.04*c2,ry,h*.22+.08*r,-.9,-.35,-.25,e*r, .05,1,.05,0,.2,1);
  carryHand(c,'Left',.34+.04*c2,ly,h*.22+.08*l,.9,-.35,-.25,e*l,-.05,1,.05,0,.2,1);
  fingers(c,'Right',e,'open'); fingers(c,'Left',e,'open');
  // the lowered arm stays bent near the hip
  carryHand(c,'Right',-.30,h*.66,h*.18,-.9,-.6,-.2,e*(1-r)*.65,0,-.2,1,1,0,0);
  carryHand(c,'Left',.30,h*.66,h*.18,.9,-.6,-.2,e*(1-l)*.65,0,-.2,1,-1,0,0);
}

// ---------------------------------------------------------------- paired actions
// high-five and fist bump: the right arm goes to the contact point through body.hand in people.js; this poses the rest
function meet(c,t,u,k,dur,e){
  const h=c.p.height, role=e.role??0, ct=(e.contact??.7), wind=smooth(ct-.34,ct,t), after=1-smooth(ct+.28,ct+.62,t);
  const go=clamp(wind*after,0,1);
  lean(c,.05*go*k,k); twist(c,-.07*go*k,k); tiltHead(c,(role?.06:-.06)*go,k); nod(c,-.04*go,k);
  c.hipA.z+=.015*go*k; c.hipA.x+=(role?.012:-.012)*go*k;
  // the other arm swings back a little for balance
  carryHand(c,'Left',.30,h*.62-.03*go,h*.02-.05*go,.9,-.6,-.25,k*(.45+.25*go),-.05,-.9,.15,0,0,1);
  fingers(c,'Left',k*.7,'open');
}
function hug(c,t,u,k,dur,e){
  const h=c.p.height, gap=Math.max(.3,e.gap??.44), role=e.role??0, sw=Math.sin((t-.4)*TAU*.35), pat=Math.sin((t-.7)*TAU*1.6)*.012;
  const in_=smooth(.18,.7,t)*(1-smooth(dur-.55,dur-.12,t)), hold=in_;
  // lean into the hug; heads rest beside each other, turned to opposite sides so faces do not collide
  lean(c,.10*hold,k); side(c,(role?.04:-.04)*hold+sw*.015*hold,k); twist(c,(role?.10:-.10)*hold,k);
  turnHead(c,(role?.42:-.42)*hold,k); tiltHead(c,(role?.10:-.10)*hold,k); nod(c,.04*hold,k);
  c.hipA.z+=.018*hold*k; c.hipA.x+=sw*.010*hold*k;
  // arms wrap around the partner's back. the partner stands at +z in body space (gap metres in front)
  const z=gap+.065, yR=h*.69+pat, yL=h*.60-pat;
  carryHand(c,'Right',-.17,yR,z,-.9,-.55,-.1,k*hold,-.25,-.15,.95,0,0,-1);
  carryHand(c,'Left',.17,yL,z,.9,-.55,-.1,k*hold,.25,-.15,.95,0,0,-1);
  fingers(c,'Right',k*hold,'open',.12); fingers(c,'Left',k*hold,'open',.12);
}
function cheer(c,t,u,k,dur,e){
  const h=c.p.height, role=e.role??0, ph=(t-.12)*TAU*1.5, hop=Math.abs(Math.sin(ph)), sw=Math.sin(ph*.5), wave=Math.sin(ph+role*Math.PI)*.5+.5;
  lean(c,-.055*k,k); side(c,.03*sw*k,k); nod(c,-.09*k,k); tiltHead(c,.03*sw*k,k);
  c.hipA.y+=.065*hop*k; c.hipA.x+=.015*sw*k;
  const bend=(1-hop)*.09*k; c.tilt(c.id.LeftUpLeg,SIDE,bend); c.tilt(c.id.RightUpLeg,SIDE,bend); c.tilt(c.id.LeftLeg,SIDE,-bend*1.5); c.tilt(c.id.RightLeg,SIDE,-bend*1.5);
  // both arms up, alternating little pumps, in the same rhythm for both people because t is shared
  carryHand(c,'Right',-.37,h*(1.20+.08*wave)+.05*hop,h*.08,-.8,-.45,-.2,k,.05,1,.05,0,.25,1);
  carryHand(c,'Left',.37,h*(1.20+.08*(1-wave))+.05*hop,h*.08,.8,-.45,-.2,k,-.05,1,.05,0,.25,1);
  fingers(c,'Right',k,'open'); fingers(c,'Left',k,'open');
}

// main entry: e is the emote state on the body {k, t, dur, ...}. t and dur are seconds.
export function poseEmote(c,e){
  if(!e||!e.k)return;
  const t=e.t??0, dur=Math.max(.1,e.dur??1), u=clamp(t/dur,0,1);
  const k=e.k==='applause'?env(t,dur,.29,.29):e.k==='dance'?env(t,dur,.25,.35):e.paired?env(t,dur,e.k==='hug'?.28:.2,e.k==='hug'?.45:.3):env(t,dur,.2,.3);
  if(k<=.001)return;
  switch(e.k){
    case 'wave': wave(c,t,u,k,dur); break;
    case 'salute': salute(c,t,u,k,dur); break;
    case 'applause': applause(c,t,u,k,dur); break;
    case 'laugh': laugh(c,t,u,k,dur); break;
    case 'shrug': shrug(c,t,u,k,dur); break;
    case 'thumbsup': thumbsup(c,t,u,k,dur); break;
    case 'point': point(c,t,u,k,dur); break;
    case 'celebrate': celebrate(c,t,u,k,dur); break;
    case 'facepalm': facepalm(c,t,u,k,dur); break;
    case 'dance': dance(c,t,u,k,dur); break;
    case 'highfive': case 'fistbump': meet(c,t,u,k,dur,e); break;
    case 'hug': hug(c,t,u,k,dur,e); break;
    case 'cheer': cheer(c,t,u,k,dur,e); break;
  }
}
