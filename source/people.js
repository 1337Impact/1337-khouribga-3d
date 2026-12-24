// The other visitors: realistic humans from people/, made by humans.py. Each one arrives only when somebody with that character is here, about 200 KiB.
// They walk and run with the recorded steps of real people. crowd.js adds and removes them and says where everybody is. The model looks along +z, so it stands turned around in here.
import * as THREE from 'three';
import * as files from './files.js';
// people sit on their own layer, so the small map and the pictures of the surroundings never catch one. SELF is you, and only the mirror shows it
export const LAYER=2, SELF=3;
const V=(x,y,z)=>new THREE.Vector3(x,y,z), Q=()=>new THREE.Quaternion(), UP=V(0,1,0), SIDE=V(1,0,0), FRONT=V(0,0,1), IDLE=0, WALK=1, RUN=2, AIR=3;
const mix=(a,b,k)=>a+(b-a)*k, around=a=>a-Math.PI*2*Math.round(a/(Math.PI*2)), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t)};

// ---------------------------------------------------------------- the files
let moving=null; const moves=()=>moving??=files.get('people:moves').then(files.unzip).then(b=>JSON.parse(new TextDecoder().decode(b))), bodies=new Map();
export const body=look=>{if(!bodies.has(look))bodies.set(look,load(look).catch(e=>{bodies.delete(look); throw e})); return bodies.get(look)};
async function load(look){const [b,picture,M]=await Promise.all([files.get('people:'+look).then(files.unzip),files.image('people:'+look+':skin'),moves()]);
  const n=new DataView(b.buffer,b.byteOffset).getUint32(0,true), h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))), v=h.v; let at=4+n; const planes=(count,w)=>{const d=new Uint8Array(count*w); for(let k=0;k<w;k++)for(let i=0;i<count;i++)d[i*w+k]=b[at+k*count+i]; at+=count*w; return d.buffer};
  const q=new Uint16Array(planes(v,6)), P=new Float32Array(v*3); for(let i=0;i<v*3;i++)P[i]=h.lo[i%3]+(h.hi[i%3]-h.lo[i%3])*q[i]/65535; const A={position:new THREE.BufferAttribute(P,3),normal:new THREE.BufferAttribute(new Int8Array(planes(v,3)),3,true),uv:new THREE.BufferAttribute(new Uint16Array(planes(v,4)),2,true),skinIndex:new THREE.BufferAttribute(new Uint8Array(planes(v,4)),4),skinWeight:new THREE.BufferAttribute(new Uint8Array(planes(v,4)),4,true)};
  const I=new Uint16Array(planes(h.lod.reduce((s,x)=>s+x,0),2)); let from=0; const lod=h.lod.map(c=>{const g=new THREE.BufferGeometry(); for(const k in A)g.setAttribute(k,A[k]); g.setIndex(new THREE.BufferAttribute(I.slice(from,from+=c),1)); g.boundingSphere=new THREE.Sphere(V(0,h.height/2,0),h.height*.75); return g});
  const map=new THREE.Texture(picture); map.colorSpace=THREE.SRGBColorSpace; map.flipY=false; map.anisotropy=4; map.needsUpdate=true; const material=new THREE.MeshStandardMaterial({map,roughness:.78,alphaTest:.42,alphaToCoverage:true,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.ZeroFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor});   // the edges of hair stay soft, and the page never shines through them
  return {h,lod,material,...gait(h,M)}}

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
  return {id,up,rest,sit,walk:take(M.moves.walk),run:take(M.moves.run),idle,air,legs}}

let dark=null; function shade(){if(dark)return dark; const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), q=g.createRadialGradient(32,32,2,32,32,32); q.addColorStop(0,'rgba(0,0,0,.5)'); q.addColorStop(.5,'rgba(0,0,0,.22)'); q.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=q; g.fillRect(0,0,64,64); const m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}); const p=new THREE.PlaneGeometry(.85,.85); p.rotateX(-Math.PI/2); return dark=[p,m]}
// the name over the head
function label(s,name,on){const c=s.userData.c, g=c.getContext('2d'), F='600 44px Quicksand,system-ui,sans-serif'; g.font=F; const w=Math.min(620,Math.ceil(g.measureText(name).width)+56+(on?46:0)); c.width=w; c.height=76; g.font=F; g.fillStyle=on?'#a3de83':'rgba(6,9,7,.72)'; g.beginPath(); g.roundRect(0,0,w,76,38); g.fill(); g.fillStyle=on?'#0a1406':'#fff'; g.textBaseline='middle'; let x=28;
  if(on){[[0,16],[12,34],[24,22]].forEach(([d,h])=>{g.beginPath(); g.roundRect(x+d,38-h/2,7,h,3.5); g.fill()}); x+=46} g.fillText(name,x,40,w-x-26); s.userData.ratio=w/76; s.material.map?.dispose(); const t=s.material.map=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; s.material.needsUpdate=true}

// ---------------------------------------------------------------- one person
// where the hips of a driver are: x, up, and back is positive. nobody can look into the Golf and the Getz, so there is nobody to draw
const SEAT={m4:[-.37,.42,.12]};
const v=V(0,0,0), qa=Q(), qb=Q(), qc=Q(), hipA=V(0,0,0);
export class Person{
  constructor(look,name,self=false,prepare=null){const g=this.root=new THREE.Group(); this.look=look; this.self=self; this.gone=false; this.height=1.75; const [p,q]=shade(); this.blob=new THREE.Mesh(p,q); this.blob.position.y=.02; g.add(this.blob);
    if(!self){const s=this.tag=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false})); s.userData.c=document.createElement('canvas'); g.add(s); this.say(name,false)}
    this.t=Math.random()*60; this.odd=Math.random()*7; this.phase=0; this.w=[1,0,0,0]; this.turn=null; this.last=null; this.sp=0; this.look_=0; this.layer(g); this.ready=body(look).then(b=>this.dress(b,prepare)).catch(e=>console.warn('no character '+look,e))}
  layer(o){o.traverse(x=>x.layers.set(this.self?SELF:LAYER))}
  async dress(b,prepare){const bones=b.rest.map(p=>{const o=new THREE.Bone(); o.position.copy(p); return o}); bones.forEach((o,i)=>{if(b.up[i]>=0)bones[b.up[i]].add(o)}); const m=new THREE.SkinnedMesh(b.lod[0],b.material); m.boundingSphere=b.lod[0].boundingSphere.clone(); m.receiveShadow=true; m.add(bones[0]); m.updateMatrixWorld(true); m.bind(new THREE.Skeleton(bones)); m.rotation.y=Math.PI; this.W=bones.map(()=>Q()); this.bones=bones; this.height=b.h.height; this.layer(m);
    if(prepare){const o=new THREE.Group(); o.add(m); await prepare(o)} if(this.gone){m.skeleton.dispose(); return} this.b=b; this.mesh=m; this.root.add(m)}
  say(name,on){if(this.name===name&&this.on===on)return; this.name=name; this.on=on; label(this.tag,name,on)}
  // where somebody stands and looks. s: x y z in plan metres, yaw and pitch in radians, ground, wet. returns true when a foot comes down
  pose(dt,s,cam){if(this.seat){this.seat=false; this.w=[1,0,0,0]; this.mesh.position.set(0,0,0)} const g=this.root, L=this.last; let dx=0, dy=0; if(L){dx=s.x-L[0]; dy=s.y-L[1]} const go=Math.hypot(dx,dy), far=go>1.5; this.last=[s.x,s.y]; g.position.set(s.x,s.z,-s.y);
    const now=far||dt<=0?0:Math.min(8,go/dt); this.sp=mix(this.sp,now,1-Math.exp(-dt*11)); const sp=this.sp, moving=sp>.2;
    // the hips turn to where the feet go, the eyes stay where the person looks. backwards the same steps run the other way
    const ahead=-Math.sin(s.yaw)*dx+Math.cos(s.yaw)*dy, side=Math.cos(s.yaw)*dx+Math.sin(s.yaw)*dy, back=ahead<-Math.abs(side)*.35; let goal=s.yaw; if(moving&&!far&&go>1e-4)goal-=clamp(Math.atan2(back?-side:side,Math.abs(ahead)),-1.05,1.05); this.turn??=s.yaw; const off=around(goal-this.turn); if(moving||Math.abs(around(s.yaw-this.turn))>.8)this.turning=true; if(this.turning){this.turn+=off*(1-Math.exp(-dt*(moving?9:5))); if(!moving&&Math.abs(off)<.04)this.turning=false} g.rotation.set(0,this.turn,0); this.look_=mix(this.look_,clamp(around(s.yaw-this.turn),-1.25,1.25),1-Math.exp(-dt*14)); this.t+=dt;
    const w=this.w, k=1-Math.exp(-dt*9), a=s.ground?0:1, step=smooth(.12,1.0,sp), fast=smooth(1.5,5.4,sp); [(1-step)*(1-a),step*(1-fast)*(1-a),step*fast*(1-a),a].forEach((x,i)=>w[i]=mix(w[i],x,i===AIR?1-Math.exp(-dt*13):k));
    this.blob.visible=!s.wet&&s.ground&&!this.self; const seen=!cam||(v.copy(cam.position).sub(g.position),!(Math.hypot(v.x,v.z)<.42&&v.y>-.3&&v.y<2.2)), d=cam?v.length():2; let foot=false;
    if(this.b){const b=this.b, sum=w[WALK]+w[RUN], fr=sum>.001?w[RUN]/sum:0, stride=mix(b.walk.stride,b.run.stride,fr), was=this.phase; if(!far&&s.ground)this.phase+=(back?-1:1)*go/stride; foot=moving&&s.ground&&!s.wet&&!far&&Math.floor(was*2+.5)!==Math.floor(this.phase*2+.5); this.phase%=1e3;
      this.mesh.visible=seen; if(seen){this.mesh.geometry=b.lod[d<9?0:d<28?1:2]; this.move(b,w,s,d)}}
    if(cam){const t=this.tag; t.visible=d<45&&seen; const q=clamp(d*.026,.115,.62); t.scale.set(q*t.userData.ratio,q,1); t.position.y=this.height+.1+q*.62}
    return foot}
  // in a car, which carries the whole body. on two wheels drive.js draws the rider. pose() takes over again after getting out
  ride(dt,car,cam){const g=this.root, o=car.o, s=SEAT[car.kind]; g.position.copy(o.position); g.quaternion.copy(o.quaternion); this.t+=dt; this.sp=0; this.last=null; this.turn=null; this.look_=0; this.blob.visible=false; const d=v.copy(cam.position).sub(g.position).length();
    if(this.b){const m=this.mesh; m.visible=!!s&&d<40; if(m.visible){m.geometry=this.b.lod[d<9?1:2]; m.position.set(...s); this.seat=true; this.w=[0,0,0,0]; this.move(this.b,this.w,{pitch:0},d)}}
    const t=this.tag; t.visible=d<90; const q=clamp(d*.026,.115,.9); t.scale.set(q*t.userData.ratio,q,1); t.position.y=(car.r.s.two?1.85:1.5)+.1+q*.62}
  move(b,w,s,d){const {W,bones}=this, id=b.id, N=bones.length, t=this.t; let sum=0; hipA.set(0,0,0); for(let i=0;i<N;i++)W[i].set(0,0,0,0);
    const add=(p,x)=>{for(let i=0;i<N;i++){const q=p.W[i], o=W[i], f=o.x*q.x+o.y*q.y+o.z*q.z+o.w*q.w<0?-x:x; o.x+=q.x*f; o.y+=q.y*f; o.z+=q.z*f; o.w+=q.w*f} hipA.addScaledVector(p.hips,x); sum+=x};
    const clip=(m,x)=>{if(x<.004)return; const F=m.frames.length-1; let f=((this.phase+m.start)%1+1)%1*F; const i=Math.min(F-1,Math.floor(f)); f-=i; add(m.frames[i],x*(1-f)); add(m.frames[i+1],x*f)}; if(w[0]>.004)add(b.idle,w[0]); clip(b.walk,w[1]); clip(b.run,w[2]); if(w[3]>.004)add(b.air,w[3]); if(this.seat)add(b.sit,1); hipA.multiplyScalar(1/sum); for(const q of W)q.normalize();
    // nobody stands like a statue: breath, weight that moves from leg to leg, a head that is never quite still
    const still=w[0], e=this.odd, breath=Math.sin(t*1.55+e), sway=Math.sin(t*.43+e)+.5*Math.sin(t*.71+e*2); const tilt=(i,ax,r)=>W[i].premultiply(qa.setFromAxisAngle(ax,r)), spine=[id.Spine,id.Spine1,id.Spine2], arms=['Left','Right'].flatMap(x=>['Shoulder','Arm','ForeArm','Hand'].map(n=>id[x+n]));
    if(still>.02){hipA.x+=sway*.012*still; const lean=-sway*.0135*still; for(const n of ['LeftUpLeg','LeftLeg','RightUpLeg','RightLeg'])tilt(id[n],FRONT,lean); tilt(id.Hips,FRONT,sway*.012*still); for(const i of [...spine,...arms])tilt(i,FRONT,-sway*.006*still); tilt(id.Spine2,SIDE,-breath*.011*still); for(const i of arms)tilt(i,SIDE,breath*.008*still); tilt(id.Head,UP,Math.sin(t*.31+e*3)*.05*still); tilt(id.Head,SIDE,Math.sin(t*.47+e)*.02*still)}
    const y=this.look_, turnBy=[[id.Spine,.12],[id.Spine1,.26],[id.Spine2,.42],...arms.map(i=>[i,.42]),[id.Neck,.7],[id.Head,1]]; if(Math.abs(y)>.003)for(const [i,f] of turnBy)tilt(i,UP,y*f);
    qb.setFromAxisAngle(UP,y); const nod=(i,r)=>{qa.setFromAxisAngle(v.copy(SIDE).applyQuaternion(qb),r); W[i].premultiply(qa)}, pitch=-s.pitch; nod(id.Spine2,pitch*.1); nod(id.Neck,pitch*.35); nod(id.Head,pitch*.72+(this.on?Math.sin(t*8.3)*.022+Math.sin(t*5.1)*.018:0));
    bones[0].position.copy(hipA); for(let i=0;i<N;i++){const p=b.up[i]; if(p<0)bones[i].quaternion.copy(W[i]); else bones[i].quaternion.copy(qc.copy(W[p]).conjugate().multiply(W[i]))}}
  free(){this.gone=true; this.tag?.material.map.dispose(); this.tag?.material.dispose(); this.mesh?.skeleton.dispose()}
}
