// The grumpy member of staff in the bocal on floor 3. He is 1.50 m tall, walks all over floor 3, looks down on everybody from below, and you can punch him. After FLEE punches he runs away from you, after HITS he falls.
// His face is the one in the imported references: warm tan skin, dark brown curls, a moustache and goatee rather than a full beard,
// thick squarer glasses on a slimmer, longer face, and the staff's hoodie in the slate blue of the reference. Body 21 and its skin are made by npc.py.
// No photograph is part of the game. Every page moves its own one, so nobody else sees your punches. He needs the files in people/, so he is missing in out/walk2.html. test_npc.js checks him.
// app2.js calls setup() once, update() and look() in every frame, block() while you walk and follow() when the camera stands where it should.
import * as THREE from 'three';
import {Person,LAYER} from './people.js';
import * as sound from './sound.js';
import {ask,darija} from './lang.js';
import {BOCAL as DARIJA} from './darija.js';
const NAME='Bocal staff', TALL=1.5, Z=11.8, REACH=1.55, NOTICE=3.4, HITS=6, LOOK=21, BEARD=.6, SLIM_X=.5, SLIM_Z=.6,   // starved-thin: the whole body, clothes and hair are squeezed to half width and 60% depth
  STYLE={top:'hoodie',legs:'jeans',shoes:'s3',hat:'none',hair:'bocal',hairc:'#36271e',skin:'#d6a786',eyes:'brown',beard:BEARD,print:0,glasses:0,topc:'#4d587e',legsc:'#3f5167',shoesc:'#242321'};
const HOME=[12.1,9.3], AREA=[-1.6,-2,47,20.4], CELL=.25, FLEE=4, WALK=.95, RUN=4.3, BORED=14;   // he starts in the lounge. AREA is floor 3 in plan metres. you walk with 3.1 m/s and run with 6.2, so only a runner catches him
// what he says. darija.js holds the same lists for visitors in Morocco
export const BOCAL={hello:['Badge? Where is your badge?','The bocal is for staff. Bye.','Did you read the subject? No.','Ask your neighbour. Not me.','No food near the iMacs!','I am busy. Being important.','Your chair. Push it back in.','Is that a coffee? In here?'],
  ouch:['Excuse me?!','That is a TIG!','My hoodie!','I will close your account!','Do you know who I am?!','Black hole for you!'], down:['I need... a coffee...'], up:['This goes in my report.'], help:['Enough! I am leaving!','Security! SECURITY!','Stop following me!','I will call the bocal! I AM the bocal!','Somebody close his account!'], safe:['Pff. He is gone.']};
const V=(x,y,z)=>new THREE.Vector3(x,y,z), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), ease=t=>t*t*(3-2*t), FRONT=V(0,0,1), SIDE=V(1,0,0), UP=V(0,1,0), able=/^https?:$/.test(location.protocol);
let app=null, man=null, ready=false, target=false, talk_=null, fist=null;
const s={x:HOME[0],y:HOME[1],z:Z,yaw:0,way:[],mode:'walk',met_:0,bored:0,ran:0,plan:0,dash:0,stuck:0,ahead:0,bed:null,t:0,wait:0,hits:0,calm:0,jolt:0,side:1,push:[0,0],met:false,said:0,line:0}, blow={t:9,side:1};
export const aimed=()=>target;
export const free=(x,y)=>app.free(x,y,Z);
export const free0=(x,y,z)=>app.free(x,y,z);   // for test_talk.js

export function setup(a){app=a}
// a door that opens by itself opens for him too, and earlier when he runs, because it takes half a second
export const near=(c,r)=>ready&&man.root.visible&&Math.abs(c[2]-Z)<.5&&Math.hypot(s.x-c[0],s.y-c[1])<r+(s.mode==='flee'?1.4:.2);

// ---------------------------------------------------------------- his map of floor 3
// it grows from the lounge over everything he can stand on, a little in every frame. floor holds the height, NaN where he does not fit. no stairs, no elevator and no toilet stalls
const NX=Math.round((AREA[2]-AREA[0])/CELL)+1, NY=Math.round((AREA[3]-AREA[1])/CELL)+1, map={done:false,floor:new Float32Array(NX*NY).fill(NaN),list:[],NX,NY}, seen=new Uint8Array(NX*NY), cell=(x,y)=>{const i=Math.round((x-AREA[0])/CELL), j=Math.round((y-AREA[1])/CELL); return i<0||j<0||i>=NX||j>=NY?-1:j*NX+i}, place=c=>[AREA[0]+c%NX*CELL,AREA[1]+Math.floor(c/NX)*CELL], room=c=>c>=0&&map.floor[c]===map.floor[c];
const STEP=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
// a generator, because a whole floor takes longer than one picture may. it rests after every 64 cells, and think() below goes on in the next frame
const OFF=STEP.map(([a,b,l])=>[b*NX+a,l,a,b*NX]);
let open=[]; function explore(ms){const t=performance.now(); if(!open.length){const c=cell(...HOME); open.push(c); seen[c]=1; map.floor[c]=Z} while(open.length){if(performance.now()-t>ms)return; const c=open.pop(); map.list.push(c); const i=c%NX, j=Math.floor(c/NX); for(const [a,b,l] of STEP){if(l>1||i+a<0||j+b<0||i+a>=NX||j+b>=NY)continue; const n=(j+b)*NX+i+a; if(seen[n])continue; const [x,y]=place(n), h=app.floor(x,y,Z);
    if(h===null||h<Z-.03||h>Z+.14||app.stalls.some(q=>Math.abs(q[2]-Z)<.5&&x>q[0]-.3&&x<q[3]+.3&&y>q[1]&&y<q[4])||!app.free(x,y,h)){seen[n]=1; continue} seen[n]=1; map.floor[n]=h; open.push(n)}} map.done=true}
const closest=(x,y)=>{const c=cell(x,y); if(room(c))return c; let b=-1,m=1e9; for(const q of map.list){const [X,Y]=place(q), d=Math.hypot(X-x,Y-y); if(d<m){m=d;b=q}} return b};
// how far every cell is on foot from one place. ok says which cells count, from remembers the way
function* spread(start,ok){const D=new Float32Array(NX*NY).fill(Infinity), from=new Int32Array(NX*NY).fill(-1), B=[[start]], F=map.floor, can=n=>n>=0&&n<F.length&&F[n]===F[n]&&(!ok||ok(n)); let rest=0; D[start]=0;
  for(let k=0;k<B.length;k++){const b=B[k]; if(b)for(let q=0;q<b.length;q++){const c=b[q], dc=D[c]; if(dc*2<k)continue; if(++rest%64===0)yield; const i=c%NX;
    for(const [o,l,a,r] of OFF){const n=c+o; if(i+a<0||i+a>=NX||!(dc+l<D[n]-1e-4)||!can(n)||l>1&&!(can(c+a)&&can(c+r)))continue; D[n]=dc+l; from[n]=c; (B[Math.floor(D[n]*2)]??=[]).push(n)}}} return {D,from}}   // never across a corner
const straight=(a,b)=>{const m=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.05); for(let k=0;k<=m;k++)if(!room(cell(a[0]+(b[0]-a[0])*k/m,a[1]+(b[1]-a[1])*k/m)))return false; return true};
// the cells back from the goal, then only the corners of them
function* route(S,to){const P=[]; for(let c=to;c>=0;c=S.from[c])P.push(place(c)); P.reverse(); const o=[]; for(let i=0;i<P.length-1;){let j=i+1; while(j+1<P.length&&j-i<80&&straight(P[i],P[j+1])){j++; if(j%4===0)yield} o.push(P[j]); i=j} return o}
const apart=(c,me)=>Math.hypot(AREA[0]+c%NX*CELL-me.x,AREA[1]+Math.floor(c/NX)*CELL-me.y);
// a walk to any place on the floor. he goes around you
function* trip(me){const S=yield* spread(closest(s.x,s.y),c=>apart(c,me)>.8), A=map.list.filter(c=>S.D[c]<1e9&&S.D[c]*CELL>4); return A.length?yield* route(S,A[Math.floor(Math.random()*A.length)]):[]}
// away from you: where he is long before you are, and where you need the longest to get to
function* escape(me){const at=closest(s.x,s.y), P=(yield* spread(closest(me.x,me.y))).D, S=yield* spread(at,c=>P[c]*CELL>1.1||S0(c,at)); let b=-1,m=-1e9; for(const c of map.list){const d=S.D[c]; if(d>1e9)continue; const v=P[c]-.35*d-(P[c]<d*.8?40:0); if(v>m){m=v;b=c}} s.ahead=P[at]*CELL; return b>=0&&b!==at?yield* route(S,b):[]}
// you have him in a corner: he slips past you, to the far end of the floor. where there is no room beside you he squeezes through, and block() lets him
function* slip(me){const at=closest(s.x,s.y), P=(yield* spread(closest(me.x,me.y))).D; for(const r of [.75,.5,-1]){const S=yield* spread(at,r<0?null:c=>apart(c,me)>r); let b=-1,m=6; for(const c of map.list)if(S.D[c]<1e9&&P[c]*CELL>m){m=P[c]*CELL;b=c} if(b>=0&&b!==at){const w=yield* route(S,b); s.dash=2.5; return w}} return []}
// one plan at a time, THINK milliseconds of it in every frame. until it is ready he follows the old way. a new state of mind, like a punch, throws it away
const THINK=1.5; let job=null; function plan(how,me){job={how,mode:s.mode,run:how({x:me.x,y:me.y}),hold:false}; s.plan=0}
function think(me){if(!job)return; if(job.mode!==s.mode){job=null; return} const t=performance.now(); let r; do r=job.run.next(); while(!r.done&&performance.now()-t<THINK); if(!r.done)return;
  // he walked on in the meantime, so he joins the new way at the last corner he sees, from the edge of his map one step back onto it. when he sees none, he stands still and thinks again
  const w=r.value, on=room(cell(s.x,s.y)), from=on?[s.x,s.y]:place(closest(s.x,s.y)), old=job; job=null; if(!w.length){s.way=[]; if(s.mode==='walk')s.wait=2; return} for(let k=Math.min(w.length,12)-1;k>=0;k--)if(straight(from,w[k])){s.way=on?w.slice(k):[from,...w.slice(k)]; return} s.way=[]; if(!old.hold){plan(old.how,me); job.hold=true} else s.way=w}
const S0=(c,at)=>Math.abs(c%NX-at%NX)<3&&Math.abs(Math.floor(c/NX)-Math.floor(at/NX))<3;   // the few steps around himself always count, or he could not leave you
// body 4's thin round wire frames are not the glasses in the references. These are wider, squarer acetate rims with short temple arms.
function specs(man){const g=new THREE.Group(), mat=new THREE.MeshStandardMaterial({color:'#211c19',roughness:.3,metalness:.04,side:THREE.DoubleSide}), J=man.b.h.joints[man.b.id.Head];
  const tube=(at,r,closed=false,sides=6,n=at.length)=>{const P=[],I=[]; for(let i=0;i<n;i++){const p=at[i], a=at[(i-1+n)%n], b=at[(i+1)%n], d=V(b.x-a.x,b.y-a.y,b.z-a.z).normalize(); let u=V(0,0,1).cross(d); if(u.lengthSq()<.02)u=V(1,0,0).cross(d); u.normalize(); const w=d.clone().cross(u).normalize(); for(let k=0;k<sides;k++){const q=k/sides*Math.PI*2, c=Math.cos(q), s=Math.sin(q); P.push(p.x+u.x*c*r+w.x*s*r,p.y+u.y*c*r+w.y*s*r,p.z+u.z*c*r+w.z*s*r)}}
    for(let i=0;i<(closed?n:n-1);i++)for(let k=0;k<sides;k++){const a=i*sides+k,b=i*sides+(k+1)%sides,c=((i+1)%n)*sides+(k+1)%sides,d=((i+1)%n)*sides+k; I.push(a,b,c,a,c,d)}
    const geo=new THREE.BufferGeometry(), A=man.mesh.geometry.attributes.position.constructor; geo.setAttribute('position',new A(new Float32Array(P),3)); geo.setIndex(I); geo.computeVertexNormals(); return new THREE.Mesh(geo,mat)};
  for(const s of [-1,1]){const ring=[]; for(let i=0;i<52;i++){const t=i/52*Math.PI*2, c=Math.cos(t), y=Math.sin(t), e=y>=0?3.1:2.4; let x=s*.0315+Math.sign(c)*Math.abs(c)**(2/e)*.0289; if(y>0)x=s*.0315+(x-s*.0315)*(1-.10*y*y); const dy=Math.sign(y)*Math.abs(y)**(2/e)*.0252; ring.push(V(x,1.5845+dy,.1606-.0015*Math.abs(x-s*.0315)/.0289));}
    g.add(tube(ring,.00235,true,6));
    g.add(tube([V(s*.0555,1.601,.1584),V(s*.063,1.5985,.148),V(s*.070,1.595,.112),V(s*.077,1.589,.073),V(s*.0815,1.5815,.047)],.00175,false,6));}
  g.add(tube([V(-.0157,1.6007,.1598),V(-.0095,1.6032,.1602),V(0,1.6041,.1604),V(.0095,1.6032,.1602),V(.0157,1.6007,.1598)],.00215,false,6));
  g.traverse(o=>o.layers.set(LAYER)); g.position.set(-J[0],-J[1]-.0045,-J[2]+.006); man.bones[man.b.id.Head].add(g); return g}
function arrive(){ask(); man=new Person(LOOK,NAME,false,g=>app.warm(g).catch(()=>{}),STYLE); man.root.visible=false; app.sc.add(man.root); talk_=bubble(); man.root.add(talk_);
  man.ready.then(()=>{if(!man.mesh)return; man.root.scale.setScalar(TALL/man.height); man.mesh.scale.set(SLIM_X,1,SLIM_Z); sneer(man); man.b.parts.skin.userData.u.beard.value=BEARD; man.specs=specs(man); man.act=act; fist=arm(); app.sc.add(fist); ready=true})}

// ---------------------------------------------------------------- his face and his poses
// one eyebrow up and a small closed-mouth smile, like the references rather than the old scowl. the eyes tell where everything is
function sneer({mesh,b}){const g=b.lod[0], P=g.attributes.position, I=g.index, of=k=>g.groups.filter(q=>q.materialIndex===b.materials.indexOf(b.parts[k])).flatMap(q=>[...new Set(I.array.subarray(q.start,q.start+q.count))]), eyes=of('eyes').filter(i=>P.getX(i)>0), c=V(0,0,0); for(const i of eyes)c.add(V(P.getX(i),P.getY(i),P.getZ(i))); c.divideScalar(eyes.length||1);
  const pull=(x,y,wx,wy,d)=>{for(const i of skin){const X=P.getX(i),Y=P.getY(i); if(P.getZ(i)<c.z-.01)continue; const k=Math.exp(-(((X-x)/wx)**2)-((Y-y)/wy)**2); if(k>.02)P.setY(i,P.getY(i)+d*k)}}, skin=of('skin');
  for(const i of [1,-1])pull(i*.027,c.y-.071,.010,.009,.0025); pull(-c.x*1.15,c.y+.026,.016,.010,.006);
  P.needsUpdate=true; mesh.geometry=g}
// where the arms and legs point: x to the side, y up, z to the front. two lists are left and right
const POSE={cross:{Arm:[[.10,-.84,.50],[.10,-.80,.58]],ForeArm:[[-.90,.36,.22],[-.92,.22,.32]],Hand:[[-.90,.42,-.10],[-.95,.25,-.15]]},
  talk:{Arm:[[.62,-.76,-.18],[.25,-.72,.64]],ForeArm:[[-.72,-.60,.34],[.05,.72,.69]],Hand:[[-.75,-.55,.35],[.02,.85,.52]]},
  guard:{Arm:[.28,-.62,.73],ForeArm:[-.32,.86,.39],Hand:[-.2,.95,.1]},
  lie:{Arm:[[.86,-.42,-.10],[.72,-.62,-.08]],ForeArm:[[.70,.70,-.05],[.88,-.40,-.04]],Hand:[[.5,.86,0],[.9,-.4,0]],UpLeg:[[.16,-.98,.04],[.24,-.90,.34]],Leg:[[.12,-.99,0],[.10,-.93,-.34]]}}, have={cross:0,talk:0,guard:0,lie:0}, turns=new Map();
// bring the limbs into the poses. have: how much of each, from 0 to 1. turns remembers the rotations, one map for each body
export function strike(W,id,b,have,POSE,turns){for(const p in POSE){const k=ease(clamp(have[p],0,1)); if(k<.01)continue; for(const n in POSE[p])for(const [S,i] of [['Left',1],['Right',-1]]){const key=p+S+n; if(!turns.has(key)){const o=POSE[p][n], d=Array.isArray(o[0])?o[i>0?0:1]:o; turns.set(key,b.swing(S+n,V(d[0]*i,d[1],d[2])))} W[id[S+n]].slerp(turns.get(key),k)}}}
function act(W,id,b,tilt){const body=[id.Spine,id.Spine1,id.Spine2,id.Neck,id.Head];
  strike(W,id,b,have,POSE,turns);
  const wag=have.talk*Math.sin(s.t*9)*.16; if(Math.abs(wag)>.01)for(const n of ['RightForeArm','RightHand'])tilt(id[n],FRONT,wag);
  if(s.mode==='meet'){tilt(id.Head,FRONT,.13*Math.sin(s.t*.8)); tilt(id.Head,UP,.10*Math.sin(s.t*1.3))}
  if(s.jolt>.01){const j=s.jolt; body.forEach((i,n)=>{tilt(i,SIDE,-j*(.05+.08*n)); tilt(i,UP,s.side*j*(.04+.13*n))})}}

// ---------------------------------------------------------------- what he says
let until=0; function say(text,sec=3.2){until=sec; s.said=0; talk_.userData.say(text)}
// an empty bubble. userData.say puts words into it, userData.ratio is how wide it is for its height. talk.js uses it too
export function bubble(){const o=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false})); o.visible=false; o.layers.set(LAYER);
  o.userData.say=text=>{const c=document.createElement('canvas'), g=c.getContext('2d'), F='600 40px Quicksand,system-ui,sans-serif'; g.font=F; const w=c.width=Math.ceil(g.measureText(text).width)+60, h=c.height=104; g.font=F; g.fillStyle='#fff'; g.beginPath(); g.roundRect(0,0,w,80,34); g.fill(); g.beginPath(); g.moveTo(w/2-16,78); g.lineTo(w/2+16,78); g.lineTo(w/2,102); g.fill(); g.fillStyle='#12201a'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,w/2,42);
    const m=o.material; m.map?.dispose(); m.map=new THREE.CanvasTexture(c); m.map.colorSpace=THREE.SRGBColorSpace; m.needsUpdate=true; o.userData.ratio=w/h}; return o}
const next=k=>{const A=(darija()?DARIJA:BOCAL)[k]; return A[s.line++%A.length]};

// ---------------------------------------------------------------- every frame. me: where you stand
const far=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)), towards=(x,y)=>Math.atan2(-(x-s.x),y-s.y);
function go(dx,dy){const c=cell(s.x+dx,s.y+dy); if(room(c)||!map.done&&app.free(s.x+dx,s.y+dy,Z)){s.x+=dx; s.y+=dy; return true} return false}   // he never ends up in a wall
// along his way. returns true while he moves
function along(dt,v,me,near=.55){let left=v*dt, moved=false; while(s.way.length&&left>1e-4){const [x,y]=s.way[0], m=Math.hypot(x-s.x,y-s.y); if(m<.02){s.way.shift(); continue} const k=Math.min(m,left)/m, X=s.x+(x-s.x)*k, Y=s.y+(y-s.y)*k, d=Math.hypot(X-me.x,Y-me.y); if(d<near&&d<Math.hypot(s.x-me.x,s.y-me.y)){s.way=[]; break} s.x=X; s.y=Y; left-=m*k; moved=true} return moved}
// where he can lie: his heels at x y, his head 1.5 m behind him, his arms beside him. he turns and shuffles as little as he can, so no part of him ends up in a wall or a desk
const lies=(x,y,yaw,wide=true)=>{const a=Math.sin(yaw), b=-Math.cos(yaw); for(let l=-.1;l<1.45;l+=.12)for(const w of !wide?[0]:l>.5?[-.36,-.18,0,.18,.36]:[-.1,0,.1])if(!room(cell(x+a*l+b*w,y+b*l-a*w)))return false; return true};
function bed(){const at=[s.x,s.y,s.yaw]; if(!map.done)return at; let best=at, m=1e9; for(const wide of [true,false])if(m===1e9)for(let r=0;r<=4&&r*1.2<m;r+=.2)for(let k=0;k<(r?12:1);k++){const x=s.x+r*Math.cos(k*Math.PI/6), y=s.y+r*Math.sin(k*Math.PI/6); if(r&&!straight([s.x,s.y],[x,y]))continue; for(let t=0;t<=12;t++)for(const i of t%12?[1,-1]:[1]){const q=r*1.2+t*.12; if(q<m&&lies(x,y,s.yaw+i*t*Math.PI/12,wide)){m=q; best=[x,y,s.yaw+i*t*Math.PI/12]}}} return best}
const flee=()=>{s.mode='flee'; s.ran=0; s.plan=9; s.dash=0; s.stuck=0; s.way=[]; say(next('help'),2.6)};
export function update(dt,me){if(!app)return; blow.t+=dt; const near=Math.abs(me.z-Z)<2.4; if(!man){if(able&&Math.abs(me.z-Z)<3.5)arrive(); return} man.root.visible=ready&&near; if(!ready||!near){target=false; return}
  s.t+=dt; s.said+=dt; s.calm+=dt; until-=dt; s.jolt*=Math.exp(-dt*5); if(s.calm>25)s.hits=0; if(!map.done)explore(THINK); s.bored-=dt;
  const d=Math.hypot(me.x-s.x,me.y-s.y), sees=d<NOTICE&&!app.blocked(s.x,s.y,Z+1.3,me.x,me.y,me.z+1.5); let walk=false, fall=0, face=null;
  if(blow.due&&blow.t>.1){blow.due=false; land(me)}
  const slide=Math.hypot(...s.push); if(slide>.05){go(s.push[0]*dt,s.push[1]*dt); const k=Math.exp(-dt*7); s.push[0]*=k; s.push[1]*=k}
  if(s.mode==='down'){s.wait+=dt; const [bx,by,bw]=s.bed, f=1-Math.exp(-dt*9); s.x+=(bx-s.x)*f; s.y+=(by-s.y)*f; s.yaw+=far(s.yaw,bw)*f; const q=s.wait; fall=q<.55?(q/.55)**2:q<5.5?1:1-ease(clamp((q-5.5)/1.1,0,1)); if(q>6.6){s.hits=FLEE; s.calm=0; flee(); say(next('up'))}}
  else if(s.mode==='hurt'){face=towards(me.x,me.y); s.wait-=dt; if(s.wait<0)s.hits>=FLEE&&map.done?flee():s.mode='meet'}
  else if(s.mode==='flee'){s.ran+=dt; s.plan+=dt; if(s.said>4&&d<7)say(next('help'),2.6); s.dash-=dt; if(s.dash<=0&&!job&&(s.plan>1.2&&(d<5||!s.way.length)||s.plan>4))plan(escape,me); think(me); walk=along(dt,RUN,me,s.dash>0?0:.55); s.stuck=walk?0:s.stuck+dt; if(s.stuck>.5&&d<3&&job?.how!==slip){s.stuck=0; plan(slip,me)} face=walk&&s.way.length?towards(...s.way[0]):towards(me.x,me.y); if(s.ran>4&&(d>11&&!sees||s.ahead>16||d>18)){s.mode='walk'; s.dash=0; s.way=[]; s.wait=3; say(next('safe'))}}
  else if(sees&&s.hits>=FLEE&&map.done)flee();   // he has not forgotten you
  else if(s.bored<=0&&(sees||s.mode==='meet'&&d<NOTICE+.8)){if(s.mode!=='meet'){s.mode='meet'; s.met=false; s.met_=0} s.met_+=dt; if(s.met_>BORED&&map.done){s.bored=20; s.mode='walk'; s.way=[]; s.wait=0} face=towards(me.x,me.y); if(!s.met&&Math.abs(far(s.yaw,face))<.5||s.said>7.5){s.met=true; say(next('hello'))}}
  else{s.mode='walk'; if(s.wait>0)s.wait-=dt; else if(map.done){if(!s.way.length&&!job)plan(trip,me); think(me); if(s.way.length){face=towards(...s.way[0]); if(Math.abs(far(s.yaw,face))<.6)walk=along(dt,WALK,me); if(!s.way.length)s.wait=2+Math.random()*4}}}   // he looks around where he arrives
  {const c=cell(s.x,s.y), h=room(c)?map.floor[c]:Z; s.z+=(h-s.z)*(1-Math.exp(-dt*10))}
  if(face!==null)s.yaw+=far(s.yaw,face)*(1-Math.exp(-dt*(s.mode==='flee'?12:6)));
  const talk=until>0&&s.mode==='meet', want={cross:s.mode==='meet'&&!talk||s.mode==='walk'&&!walk?1:0,talk:talk?1:0,guard:s.mode==='hurt'?1:0,lie:fall>.2?1:0}; for(const p in have)have[p]+=(want[p]-have[p])*(1-Math.exp(-dt*(p==='guard'||p==='lie'?12:6)));
  if(man.pose(dt,{x:s.x,y:s.y,z:s.z,yaw:s.yaw,pitch:s.mode==='down'?0:.2,ground:true,wet:false},app.cam))sound.walker(s.x,s.y,Z,false,'stepsin');
  if(s.mode==='down'){man.turn=s.yaw; man.root.rotation.y=s.yaw}   // the hips of somebody who stands turn late, but he has to lie exactly where there is room
  // a fall turns the whole body around the heels
  man.mesh.quaternion.setFromAxisAngle(SIDE,fall*Math.PI/2).multiply(turned); man.mesh.position.y=fall*.13; man.blob.visible=fall<.3; if(fall>.02)man.tag.position.y-=(man.height-.85)*ease(fall);
  talk_.visible=until>0&&man.tag.visible; if(talk_.visible){const q=man.tag.scale.y*1.25; talk_.scale.set(q*talk_.userData.ratio,q,1); talk_.position.y=man.tag.position.y+q*1.05}}
const turned=new THREE.Quaternion().setFromAxisAngle(UP,Math.PI);

// ---------------------------------------------------------------- your fist
// do you stand in front of him. he is short and you look over his head, so only the direction counts and not the height
const dir=V(0,0,0); export function look(free){target=false; if(!ready||!free||!man.root.visible||s.mode==='down')return; const c=app.cam.position, x=s.x-c.x, z=-s.y-c.z, d=Math.hypot(x,z); if(d>REACH)return; app.cam.getWorldDirection(dir); const l=Math.hypot(dir.x,dir.z)||1; target=(x*dir.x+z*dir.z)/d/l>.86&&dir.y>-.93&&!app.blocked(s.x,s.y,Z+1.2,c.x,-c.z,c.y)}
const ray=new THREE.Raycaster(), ball=new THREE.Sphere(V(0,0,0),.55);
// a tap or a free mouse has to meet him. returns true when the click was for him, also while the fist still comes back
export function punch(nx=0,ny=0){if(!target)return false; if(nx||ny){ray.setFromCamera(new THREE.Vector2(nx,ny),app.cam); ball.center.set(s.x,Z+1.05,-s.y); if(!ray.ray.intersectsSphere(ball))return false} if(blow.t<.38)return true; blow.t=0; blow.side*=-1; blow.due=true; sound.punch(s.x,s.y,Z+1.3,'swing'); return true}
let known=false; function land(me){if(s.mode==='down')return; const d=Math.hypot(s.x-me.x,s.y-me.y)||1; if(d>REACH+.4)return; if(!known){known=true; window.watch?.('staff_punched')} s.hits++; s.calm=0; s.jolt=1; s.side=blow.side; const end=s.hits>=HITS, f=end?2.6:1.5; s.push=[(s.x-me.x)/d*f,(s.y-me.y)/d*f]; sound.punch(s.x,s.y,Z+1.3,end?'fall':'hit');
  if(end){s.mode='down'; s.dash=0; s.wait=0; target=false; s.yaw=man.turn??s.yaw; s.push=[0,0]; const w=s.yaw; s.yaw=towards(me.x,me.y); s.bed=bed(); s.yaw=w; say(next('down'),4)} else{s.mode='hurt'; s.dash=0; s.wait=s.hits>FLEE?.35:.9; s.met=true; say((darija()?DARIJA:BOCAL).ouch[(s.hits-1)%BOCAL.ouch.length],2.4)}}
function arm(){const g=new THREE.Group(), self=app.self(), skin=new THREE.MeshStandardMaterial({color:self.style?.skin??'#c99672',roughness:.7}), cloth=new THREE.MeshStandardMaterial({color:self.style?.topc??'#26282c',roughness:.9}), add=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.rotation.set(rx,ry,rz); g.add(o)};
  add(new THREE.SphereGeometry(.043,20,14).scale(1,.86,.95),skin,0,0,.012); for(let i=0;i<4;i++){const x=-.0315+i*.021; add(new THREE.CapsuleGeometry(.0118,.030,5,12),skin,x,.012,-.030,.25); add(new THREE.CapsuleGeometry(.0112,.022,5,12),skin,x,.024,-.012,1.35)} add(new THREE.CapsuleGeometry(.0125,.036,5,12),skin,-.012,-.022,-.036,0,0,1.25);
  add(new THREE.CylinderGeometry(.027,.031,.09,20),skin,0,-.004,.075,Math.PI/2); add(new THREE.CylinderGeometry(.040,.056,.34,24),cloth,0,-.008,.27,Math.PI/2); g.traverse(o=>o.layers.set(LAYER)); g.visible=false; return g}
// it hangs on the camera, so it moves after the camera has moved
const at=V(0,0,0), spin=new THREE.Quaternion(), e=new THREE.Euler();
export function follow(){if(!fist)return; const t=blow.t/.36; fist.visible=t<1; if(t>=1)return; const k=t<.3?ease(t/.3):1-ease((t-.3)/.7), i=blow.side; at.set(i*(.30-.24*k),-.36+.25*k,-.22-.42*k); fist.position.copy(at.applyMatrix4(app.cam.matrixWorld)); fist.quaternion.copy(app.cam.quaternion).multiply(spin.setFromEuler(e.set(.35-.25*k,i*(.1+.25*k),i*-.5*k))); fist.scale.set(-i,1,1)}
// he is as solid as you are. returns how far you have to step back
export function block(x,y,z,r){if(!ready||!man.root.visible||s.mode==='down'||s.dash>0||Math.abs(y-Z)>1.5)return null; const dx=x-s.x, dz=z+s.y, d=Math.hypot(dx,dz), m=r+.2; return d>=m||d<1e-4?null:[dx/d*(m-d),dz/d*(m-d)]}
// for test_npc.js
const whole=g=>{let r; do r=g.next(); while(!r.done); return r.value};
export const debug={s,get man(){return man},get ready(){return ready},get fist(){return fist},HITS,FLEE,SLIM_X,SLIM_Z,map,cell,room,route,blocked:(...q)=>app.blocked(...q),lies,bed,along,THINK,plans:{trip,escape,slip},whole,get job(){return job},way:b=>whole(function*(){return yield* route(yield* spread(closest(s.x,s.y)),closest(...b))}())};
