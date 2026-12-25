// The grumpy member of staff in the bocal on floor 3. He is 1.50 m tall, walks his round, looks down on everybody from below, and you can punch him.
// He is the avatar of the author of this game, who asked for it: a body from cast.py with dark curls, glasses, a light beard and the staff hoodie. No photo is part of the game.
// Every page moves its own one, so nobody else sees your punches. He needs the files in people/, so he is missing in out/walk2.html. test_npc.js checks him.
// app2.js calls setup() once, update() and look() in every frame, block() while you walk and follow() when the camera stands where it should.
import * as THREE from 'three';
import {Person,LAYER} from './people.js';
import * as sound from './sound.js';
const NAME='Bocal staff', TALL=1.5, Z=11.8, REACH=1.55, NOTICE=3.4, HITS=6, LOOK=4, BEARD=.6, STYLE={top:'hoodie',legs:'jeans',shoes:'s3',hair:'short',hairc:'#1c1614',skin:'#dcae90'};
const ROUND=[[12.1,7],[12.1,9.3],[10.3,9.2],[12.1,9.3],[12.1,11.2],[12.1,9.3]];   // his way in plan metres, inside the lounge, always close to its door
const HELLO=['Badge? Where is your badge?','The bocal is for staff. Bye.','Did you read the subject? No.','Ask your neighbour. Not me.','No food near the iMacs!','I am busy. Being important.','Your chair. Push it back in.','Is that a coffee? In here?'],
  OUCH=['Excuse me?!','That is a TIG!','My hoodie!','I will close your account!','Do you know who I am?!','Black hole for you!'], DOWN='I need... a coffee...', UP_='This goes in my report.';
const V=(x,y,z)=>new THREE.Vector3(x,y,z), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), ease=t=>t*t*(3-2*t), FRONT=V(0,0,1), SIDE=V(1,0,0), UP=V(0,1,0), able=/^https?:$/.test(location.protocol);
let app=null, man=null, ready=false, target=false, bubble=null, fist=null;
const s={x:ROUND[0][0],y:ROUND[0][1],yaw:0,to:1,mode:'walk',t:0,wait:0,hits:0,calm:0,jolt:0,side:1,push:[0,0],met:false,said:0,line:0}, blow={t:9,side:1};
export const aimed=()=>target;
export const free=(x,y)=>app.free(x,y,Z);
export const debug={s,get man(){return man},get ready(){return ready},get fist(){return fist},HITS,ROUND};

export function setup(a){app=a}
function arrive(){man=new Person(LOOK,NAME,false,g=>app.warm(g).catch(()=>{}),STYLE); man.root.visible=false; app.sc.add(man.root); bubble=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false})); bubble.visible=false; bubble.layers.set(LAYER); man.root.add(bubble);
  man.ready.then(()=>{if(!man.mesh)return; man.root.scale.setScalar(TALL/man.height); sneer(man); man.b.parts.skin.userData.u.beard.value=BEARD; man.act=act; fist=arm(); app.sc.add(fist); ready=true})}

// ---------------------------------------------------------------- his face and his poses
// half closed eyes, one eyebrow up, the corners of the mouth down. the eyes tell where everything is
function sneer({mesh,b}){const g=b.lod[0], P=g.attributes.position, I=g.index, of=k=>g.groups.filter(q=>q.materialIndex===b.materials.indexOf(b.parts[k])).flatMap(q=>[...new Set(I.array.subarray(q.start,q.start+q.count))]), eyes=of('eyes').filter(i=>P.getX(i)>0), c=V(0,0,0); for(const i of eyes)c.add(V(P.getX(i),P.getY(i),P.getZ(i))); c.divideScalar(eyes.length||1);
  const pull=(x,y,wx,wy,d)=>{for(const i of skin){const X=P.getX(i),Y=P.getY(i); if(P.getZ(i)<c.z-.01)continue; const k=Math.exp(-(((X-x)/wx)**2)-((Y-y)/wy)**2); if(k>.02)P.setY(i,P.getY(i)+d*k)}}, skin=of('skin');
  for(const i of [1,-1]){pull(i*c.x,c.y+.009,.017,.006,-.0045); pull(i*.014,c.y+.021,.011,.010,-.006); pull(i*.027,c.y-.071,.010,.009,-.007)} pull(-c.x*1.15,c.y+.026,.016,.010,.008);
  P.needsUpdate=true; mesh.geometry=g}
// where the arms and legs point: x to the side, y up, z to the front. two lists are left and right
const POSE={cross:{Arm:[[.10,-.84,.50],[.10,-.80,.58]],ForeArm:[[-.90,.36,.22],[-.92,.22,.32]],Hand:[[-.90,.42,-.10],[-.95,.25,-.15]]},
  talk:{Arm:[[.62,-.76,-.18],[.25,-.72,.64]],ForeArm:[[-.72,-.60,.34],[.05,.72,.69]],Hand:[[-.75,-.55,.35],[.02,.85,.52]]},
  guard:{Arm:[.28,-.62,.73],ForeArm:[-.32,.86,.39],Hand:[-.2,.95,.1]},
  lie:{Arm:[[.86,-.42,-.10],[.72,-.62,-.08]],ForeArm:[[.70,.70,-.05],[.88,-.40,-.04]],Hand:[[.5,.86,0],[.9,-.4,0]],UpLeg:[[.16,-.98,.04],[.24,-.90,.34]],Leg:[[.12,-.99,0],[.10,-.93,-.34]]}}, have={cross:0,talk:0,guard:0,lie:0}, turns=new Map();
function act(W,id,b,tilt){const body=[id.Spine,id.Spine1,id.Spine2,id.Neck,id.Head];
  for(const p in POSE){const k=ease(clamp(have[p],0,1)); if(k<.01)continue; for(const n in POSE[p])for(const [S,i] of [['Left',1],['Right',-1]]){const key=p+S+n; if(!turns.has(key)){const o=POSE[p][n], d=Array.isArray(o[0])?o[i>0?0:1]:o; turns.set(key,b.swing(S+n,V(d[0]*i,d[1],d[2])))} W[id[S+n]].slerp(turns.get(key),k)}}
  const wag=have.talk*Math.sin(s.t*9)*.16; if(Math.abs(wag)>.01)for(const n of ['RightForeArm','RightHand'])tilt(id[n],FRONT,wag);
  if(s.mode==='meet'){tilt(id.Head,FRONT,.13*Math.sin(s.t*.8)); tilt(id.Head,UP,.10*Math.sin(s.t*1.3))}
  if(s.jolt>.01){const j=s.jolt; body.forEach((i,n)=>{tilt(i,SIDE,-j*(.05+.08*n)); tilt(i,UP,s.side*j*(.04+.13*n))})}}

// ---------------------------------------------------------------- what he says
let words='', until=0; function say(text,sec=3.2){words=text; until=sec; s.said=0; const c=document.createElement('canvas'), g=c.getContext('2d'), F='600 40px Quicksand,system-ui,sans-serif'; g.font=F; const w=c.width=Math.ceil(g.measureText(text).width)+60, h=c.height=104; g.font=F; g.fillStyle='#fff'; g.beginPath(); g.roundRect(0,0,w,80,34); g.fill(); g.beginPath(); g.moveTo(w/2-16,78); g.lineTo(w/2+16,78); g.lineTo(w/2,102); g.fill(); g.fillStyle='#12201a'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,w/2,42);
  bubble.material.map?.dispose(); bubble.material.map=new THREE.CanvasTexture(c); bubble.material.map.colorSpace=THREE.SRGBColorSpace; bubble.material.needsUpdate=true; bubble.userData.ratio=w/h}
const next=A=>A[s.line++%A.length];

// ---------------------------------------------------------------- every frame. me: where you stand
const far=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)), towards=(x,y)=>Math.atan2(-(x-s.x),y-s.y);
function go(dx,dy){if(app.free(s.x+dx,s.y+dy,Z)){s.x+=dx; s.y+=dy; return true} return false}   // he never ends up in a wall
export function update(dt,me){if(!app)return; blow.t+=dt; const near=Math.abs(me.z-Z)<2.4; if(!man){if(able&&Math.abs(me.z-Z)<3.5)arrive(); return} man.root.visible=ready&&near; if(!ready||!near){target=false; return}
  s.t+=dt; s.said+=dt; s.calm+=dt; until-=dt; s.jolt*=Math.exp(-dt*5); if(s.calm>25)s.hits=0;
  const d=Math.hypot(me.x-s.x,me.y-s.y), sees=d<NOTICE&&!app.blocked(s.x,s.y,Z+1.3,me.x,me.y,me.z+1.5); let walk=false, fall=0, face=null;
  if(blow.due&&blow.t>.1){blow.due=false; land(me)}
  const slide=Math.hypot(...s.push); if(slide>.05){go(s.push[0]*dt,s.push[1]*dt); const k=Math.exp(-dt*7); s.push[0]*=k; s.push[1]*=k}
  if(s.mode==='down'){s.wait+=dt; const q=s.wait; fall=q<.55?(q/.55)**2:q<5.5?1:1-ease(clamp((q-5.5)/1.1,0,1)); if(q>6.6){s.mode='meet'; s.hits=0; s.met=true; say(UP_)}}
  else if(s.mode==='hurt'){face=towards(me.x,me.y); s.wait-=dt; if(s.wait<0)s.mode='meet'}
  else if(sees||s.mode==='meet'&&d<NOTICE+.8){if(s.mode!=='meet'){s.mode='meet'; s.met=false} face=towards(me.x,me.y); if(!s.met&&Math.abs(far(s.yaw,face))<.5||s.said>7.5){s.met=true; say(next(HELLO))}}
  else{s.mode='walk'; if(s.wait>0)s.wait-=dt; else{const [x,y]=ROUND[s.to], m=Math.hypot(x-s.x,y-s.y); if(m<.12){s.to=(s.to+1)%ROUND.length; s.wait=s.to%3?0:2.5} else{face=towards(x,y); if(Math.abs(far(s.yaw,face))<.6){const k=Math.min(m,.85*dt)/m; walk=go((x-s.x)*k,(y-s.y)*k); if(!walk){s.x+=(x-s.x)*k; s.y+=(y-s.y)*k}}}}}   // on his round nothing stands in the way, see test_npc.js
  if(face!==null)s.yaw+=far(s.yaw,face)*(1-Math.exp(-dt*6));
  const talk=until>0&&s.mode==='meet', want={cross:s.mode==='meet'&&!talk||s.mode==='walk'&&!walk?1:0,talk:talk?1:0,guard:s.mode==='hurt'?1:0,lie:fall>.2?1:0}; for(const p in have)have[p]+=(want[p]-have[p])*(1-Math.exp(-dt*(p==='guard'||p==='lie'?12:6)));
  if(man.pose(dt,{x:s.x,y:s.y,z:Z,yaw:s.yaw,pitch:s.mode==='down'?0:.2,ground:true,wet:false},app.cam))sound.walker(s.x,s.y,Z,false,'stepsin');
  // a fall turns the whole body around the heels
  man.mesh.quaternion.setFromAxisAngle(SIDE,fall*Math.PI/2).multiply(turned); man.mesh.position.y=fall*.13; man.blob.visible=fall<.3; if(fall>.02)man.tag.position.y-=(man.height-.85)*ease(fall);
  bubble.visible=until>0&&man.tag.visible; if(bubble.visible){const q=man.tag.scale.y*1.25; bubble.scale.set(q*bubble.userData.ratio,q,1); bubble.position.y=man.tag.position.y+q*1.05}}
const turned=new THREE.Quaternion().setFromAxisAngle(UP,Math.PI);

// ---------------------------------------------------------------- your fist
// do you stand in front of him. he is short and you look over his head, so only the direction counts and not the height
const dir=V(0,0,0); export function look(free){target=false; if(!ready||!free||!man.root.visible||s.mode==='down')return; const c=app.cam.position, x=s.x-c.x, z=-s.y-c.z, d=Math.hypot(x,z); if(d>REACH)return; app.cam.getWorldDirection(dir); const l=Math.hypot(dir.x,dir.z)||1; target=(x*dir.x+z*dir.z)/d/l>.86&&dir.y>-.93&&!app.blocked(s.x,s.y,Z+1.2,c.x,-c.z,c.y)}
const ray=new THREE.Raycaster(), ball=new THREE.Sphere(V(0,0,0),.55);
// a tap or a free mouse has to meet him. returns true when the click was for him, also while the fist still comes back
export function punch(nx=0,ny=0){if(!target)return false; if(nx||ny){ray.setFromCamera(new THREE.Vector2(nx,ny),app.cam); ball.center.set(s.x,Z+1.05,-s.y); if(!ray.ray.intersectsSphere(ball))return false} if(blow.t<.38)return true; blow.t=0; blow.side*=-1; blow.due=true; sound.punch(s.x,s.y,Z+1.3,'swing'); return true}
function land(me){if(s.mode==='down')return; const d=Math.hypot(s.x-me.x,s.y-me.y)||1; if(d>REACH+.4)return; s.hits++; s.calm=0; s.jolt=1; s.side=blow.side; const end=s.hits>=HITS, f=end?2.6:1.5; s.push=[(s.x-me.x)/d*f,(s.y-me.y)/d*f]; sound.punch(s.x,s.y,Z+1.3,end?'fall':'hit');
  if(end){s.mode='down'; s.wait=0; target=false; s.yaw=towards(me.x,me.y); say(DOWN,4)} else{s.mode='hurt'; s.wait=.9; s.met=true; say(OUCH[(s.hits-1)%OUCH.length],2.4)}}
function arm(){const g=new THREE.Group(), self=app.self(), skin=new THREE.MeshStandardMaterial({color:self.style?.skin??'#c99672',roughness:.7}), cloth=new THREE.MeshStandardMaterial({color:self.style?.topc??'#26282c',roughness:.9}), add=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.rotation.set(rx,ry,rz); g.add(o)};
  add(new THREE.SphereGeometry(.043,20,14).scale(1,.86,.95),skin,0,0,.012); for(let i=0;i<4;i++){const x=-.0315+i*.021; add(new THREE.CapsuleGeometry(.0118,.030,5,12),skin,x,.012,-.030,.25); add(new THREE.CapsuleGeometry(.0112,.022,5,12),skin,x,.024,-.012,1.35)} add(new THREE.CapsuleGeometry(.0125,.036,5,12),skin,-.012,-.022,-.036,0,0,1.25);
  add(new THREE.CylinderGeometry(.027,.031,.09,20),skin,0,-.004,.075,Math.PI/2); add(new THREE.CylinderGeometry(.040,.056,.34,24),cloth,0,-.008,.27,Math.PI/2); g.traverse(o=>o.layers.set(LAYER)); g.visible=false; return g}
// it hangs on the camera, so it moves after the camera has moved
const at=V(0,0,0), spin=new THREE.Quaternion(), e=new THREE.Euler();
export function follow(){if(!fist)return; const t=blow.t/.36; fist.visible=t<1; if(t>=1)return; const k=t<.3?ease(t/.3):1-ease((t-.3)/.7), i=blow.side; at.set(i*(.30-.24*k),-.36+.25*k,-.22-.42*k); fist.position.copy(at.applyMatrix4(app.cam.matrixWorld)); fist.quaternion.copy(app.cam.quaternion).multiply(spin.setFromEuler(e.set(.35-.25*k,i*(.1+.25*k),i*-.5*k))); fist.scale.set(-i,1,1)}
// he is as solid as you are. returns how far you have to step back
export function block(x,y,z,r){if(!ready||!man.root.visible||s.mode==='down'||Math.abs(y-Z)>1.5)return null; const dx=x-s.x, dz=z+s.y, d=Math.hypot(dx,dz), m=r+.2; return d>=m||d<1e-4?null:[dx/d*(m-d),dz/d*(m-d)]}
