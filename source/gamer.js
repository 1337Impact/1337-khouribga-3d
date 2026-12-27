// How somebody plays on a PlayStation, for everybody who stands around: they sit on the chair before the screen with a controller in both hands, and look at the TV.
// ps.js says who plays and where they look, chair.js holds the seat, and act() bends the arms in people.js after everything else.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import * as hand from './hand.js';
import {tools} from './people.js';
import {grip,left} from './stance.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), {carry,hip,qh}=tools, AT=[.075,.235,.33], P=V(), T=V(), O=V(), pole=V(), FAR=16;   // a hand from the middle of the hips: to its side, up and ahead, in metres. then how far away the controller still shows
let shape=null, paint=null;
// one controller for all: two handles, the middle, and two sticks
function pad(){if(!shape){const part=(g,x,y,z,a=0,b=0)=>g.toNonIndexed().rotateX(a).rotateY(b).translate(x,y,z); shape=mergeGeometries([part(new THREE.CapsuleGeometry(.021,.065,3,8),-.062,-.008,-.022,Math.PI/2-.3,.22),part(new THREE.CapsuleGeometry(.021,.065,3,8),.062,-.008,-.022,Math.PI/2-.3,-.22),part(new THREE.BoxGeometry(.125,.028,.06),0,0,.012),...[-1,1].map(s=>part(new THREE.CylinderGeometry(.009,.009,.014,8),s*.027,.02,-.004))]);
    paint=new THREE.MeshStandardMaterial({color:'#e9ebee',roughness:.45})} const m=new THREE.Mesh(shape,paint); m.name='controller'; m.rotation.x=-.4; return m}
// p: somebody of crowd.js, on: whether they play now, d: metres away from you. the controller hangs on the body, so it goes wherever that goes
export function step(p,on,d){const b=p.body; if(!on||!b.mesh){if(p.pad){p.pad.removeFromParent(); p.pad=b.pad=null; b.act=null} return} if(!p.pad){p.pad=b.pad=pad(); b.act=act} const o=p.pad; if(o.parent!==b.mesh)b.mesh.add(o); o.visible=d<FAR&&b.w[4]>.6; o.layers.mask=b.mesh.layers.mask}
function act(W,id,b){const k=this.w[4]; if(k<.02)return; const H=b.h.hands[0], z=this.height/1.75, t=this.t+this.odd, y=hip.y+AT[1]*z, f=hip.z+AT[2]*z;
  for(const is of [true,false]){const m=is?1:-1; P.set(m*AT[0],y+Math.sin(t*(is?5.3:7.1))*.002,f); T.set(-m*.28,.3,.9); O.set(-m*.85,.5,.1); grip(H,T,O,is,qh); carry(this,id,P,pole.set(m*.6,-1,-.4),k,is?'Left':'Right',is?left(H).mid:undefined); const n=is?1:0; hand.clench(H,this.fingers[n],.5*k); this.bent[n]=true}
  this.pad.position.set(0,y+.012,f+.035)}
