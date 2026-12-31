// Getting into the cars, the motorbike and the bicycle, and all you see and hear of them. ride.js works out how they move.
// This is a program of its own, like mac.js: app2.js loads it after the furniture, hands over what it needs in open(), and calls tick() while you drive.
// Everything is in the axes of three.js: x right, y up, z = minus the y of the plan.
import {Ride,World,bounce,plan,meet,SPEC} from './ride.js';
import {readRides,rideSkin} from './rides.js';
import {Cabin} from './cabin.js'; import {SEATS,TURN,at} from './seats.js';
import css from './drive.css';
import {Voice,Far} from './engine.js';
import {Fleet,PARKED,LAMPS,BRAKE,HELI_PAD_PLAN,HELI_PAD_Z} from './fleet.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), D2R=Math.PI/180, H=1/240, near=(a,to)=>to+Math.round((a-to)/(2*Math.PI))*2*Math.PI;
// rotor pivots of the Kestrel K2 (out/rides/heli_pivots.json, packed by rides.mjs); filled in open() from G.heli_pivots
let PIV={main:[0,2.718,0],tail:[-.205,1.95,4.405]};
// what stands where: kind, colour, plan x and y, the way it looks (0 is the back of the building), number on the plate
// me: the vehicle you drive. side: the car you ride along in. only one of them at a time
let app, X, G, world, all=[], heli=null, me=null, side=null, cabin=null, view=0, t=0, box=null, ui={}, voice, marks, smoke, fleet, flash=0;
const V=(x=0,y=0,z=0)=>new X.Vector3(x,y,z);

// ---------------------------------------------------------------- pictures made here
function canvas(w,h,draw){const c=document.createElement('canvas'); c.width=w;c.height=h; draw(c.getContext('2d'),w,h); const x=new X.CanvasTexture(c); x.colorSpace=X.SRGBColorSpace; x.anisotropy=4; return x}
const plate=n=>canvas(512,112,(c,w,h)=>{c.fillStyle='#f4f4f0';c.fillRect(0,0,w,h);c.strokeStyle='#17181a';c.lineWidth=7;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#17181a';c.font='bold 78px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('1337',128,h/2+5);c.fillText('ب',308,h/2-6);c.fillText(String(n),428,h/2+5);c.fillRect(246,14,5,h-28);c.fillRect(362,14,5,h-28)});
function drop(two){return canvas(64,128,(c,w,h)=>{const d=c.createImageData(w,h); for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.max(0,Math.abs(x/w*2-1)-.55)/.45,b=Math.max(0,Math.abs(y/h*2-1)-.72)/.28, e=clamp(1-Math.hypot(a,b),0,1); d.data[(y*w+x)*4+3]=255*(two?.5:.78)*e*e*(3-2*e)} c.putImageData(d,0,0)})}
const helipad=()=>canvas(512,512,(c,w,h)=>{const cx=w/2, cy=h/2, r=w*.47; c.beginPath(); c.arc(cx,cy,r,0,Math.PI*2); c.fillStyle='rgba(38,42,48,.88)'; c.fill(); c.lineWidth=6; c.strokeStyle='rgba(225,228,232,.48)'; c.stroke(); c.beginPath(); c.arc(cx,cy,r*.86,0,Math.PI*2); c.lineWidth=22; c.strokeStyle='#f2c230'; c.stroke(); c.beginPath(); c.arc(cx,cy,r*.75,0,Math.PI*2); c.lineWidth=5; c.strokeStyle='rgba(255,255,255,.55)'; c.stroke(); c.fillStyle='#f6f7f9'; const bw=44, bh=206, gap=62, ch=42; c.fillRect(cx-gap/2-bw,cy-bh/2,bw,bh); c.fillRect(cx+gap/2,cy-bh/2,bw,bh); c.fillRect(cx-gap/2,cy-ch/2,gap,ch)});
const rotorBlur=()=>canvas(256,256,(c,w,h)=>{const cx=w/2, cy=h/2, R=w*.49; const g=c.createRadialGradient(cx,cy,R*.08,cx,cy,R); g.addColorStop(0,'rgba(28,30,34,.45)'); g.addColorStop(.55,'rgba(36,38,42,.22)'); g.addColorStop(.90,'rgba(32,34,38,.30)'); g.addColorStop(.955,'rgba(244,210,72,.52)'); g.addColorStop(1,'rgba(244,210,72,0)'); c.fillStyle=g; c.beginPath(); c.arc(cx,cy,R,0,Math.PI*2); c.fill(); c.save(); c.translate(cx,cy); for(let k=0;k<2;k++){c.rotate(Math.PI); const ag=c.createLinearGradient(-R*.3,-R*.3,R*.3,R*.3); ag.addColorStop(0,'rgba(22,24,28,.34)'); ag.addColorStop(1,'rgba(22,24,28,0)'); c.fillStyle=ag; c.beginPath(); c.moveTo(0,0); c.arc(0,0,R*.96,-.42,.42); c.closePath(); c.fill()} c.restore()});

// ---------------------------------------------------------------- the ground: hard, earth, grass or gravel. the grid reaches from the school to the far end of the student residence
function softness(list){const x0=-170,z0=-150,w=440,h=760,A=new Uint8Array(w*h); const p=[V(),V(),V()];
  for(const [mesh,kind] of list){const g=mesh.geometry,P=g.attributes.position,I=g.index; mesh.updateWorldMatrix(true,false); for(let i=0;i<I.count;i+=3){for(let k=0;k<3;k++)p[k].fromBufferAttribute(P,I.getX(i+k)).applyMatrix4(mesh.matrixWorld); const [a,b,c]=p;
    const u0=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x)-x0)),u1=Math.min(w-1,Math.ceil(Math.max(a.x,b.x,c.x)-x0)),v0=Math.max(0,Math.floor(Math.min(a.z,b.z,c.z)-z0)),v1=Math.min(h-1,Math.ceil(Math.max(a.z,b.z,c.z)-z0));
    for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){const x=u+x0+.5,z=v+z0+.5, d1=(b.x-a.x)*(z-a.z)-(b.z-a.z)*(x-a.x),d2=(c.x-b.x)*(z-b.z)-(c.z-b.z)*(x-b.x),d3=(a.x-c.x)*(z-c.z)-(a.z-c.z)*(x-c.x); if(d1<=0&&d2<=0&&d3<=0||d1>=0&&d2>=0&&d3>=0)A[v*w+u]=kind}}}
  return (x,z)=>{const u=Math.floor(x-x0),v=Math.floor(z-z0); return u<0||v<0||u>=w||v>=h?0:A[v*w+u]}}

// ---------------------------------------------------------------- black marks. they stay. after 9000 pieces the oldest ones go
class Marks{
  constructor(){const n=this.n=9000; this.i=0; this.used=0; const g=this.g=new X.BufferGeometry(), at=(k,w,A=Float32Array,nm=false)=>{const a=new X.BufferAttribute(new A(n*4*w),w,nm); a.setUsage(35048); a.onUpload(()=>{a.whole=false}); g.setAttribute(k,a); return a}; this.p=at('position',3); this.c=at('color',4,Uint8Array,true); this.u=at('uv',2);
    const I=new Uint32Array(n*6); for(let i=0;i<n;i++)I.set([0,1,2,2,1,3].map(k=>k+i*4),i*6); g.setIndex(new X.BufferAttribute(I,1)); g.setDrawRange(0,0);
    const map=canvas(64,64,(c,w,h)=>{const d=c.createImageData(w,h); for(let x=0;x<w;x++){const e=clamp(Math.min(x,w-1-x)/9,0,1), r=.72+.28*Math.sin(x*1.7)*Math.sin(x*.61+1); for(let y=0;y<h;y++){const o=(y*w+x)*4; d.data[o]=d.data[o+1]=d.data[o+2]=255; d.data[o+3]=255*e*r*(.8+.2*Math.random())}} c.putImageData(d,0,0)}); map.wrapT=1000;
    const m=new X.MeshBasicMaterial({map,vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}); this.o=new X.Mesh(g,m); this.o.frustumCulled=false; this.o.renderOrder=2; app.sc.add(this.o)}
  // from one row across the tyre to the next
  add(a,b,s0,s1,soft){const i=this.i, P=this.p.array, C=this.c.array, U=this.u.array, col=soft?[52,36,22]:[5,5,6]; [a.l,a.r,b.l,b.r].forEach((q,k)=>{P.set(q,(i*4+k)*3); C.set([...col,Math.round(255*(k<2?s0:s1)*(soft?.55:.9))],(i*4+k)*4); U.set([k&1,k<2?a.d:b.d],(i*4+k)*2)});
    for(const [x,w] of [[this.p,12],[this.c,16],[this.u,8]]){if(!x.whole){if(x.updateRanges.length<200)x.addUpdateRange(i*w,w); else{x.clearUpdateRanges(); x.whole=true}} x.needsUpdate=true} this.i=(i+1)%this.n; this.used=Math.min(this.n,this.used+1); this.g.setDrawRange(0,this.used*6)}
  wheel(o,w,width){const g=w.ground, k=w.N>0&&g&&!g.wet?w.skid*(w.soft?1.3:1):0, was=w.mark; if(k<.12){if(was){const e=this.row(o,w,width,was.d); if(was.k>.05)this.add(was,e,was.k,0,was.soft)} w.mark=null; return} const d=was?Math.hypot(w.hit[0]-was.x,w.hit[2]-was.z):1; if(d<.14)return; const row=this.row(o,w,width,(was?.d??0)+d*2); row.k=was?clamp(k*.9,0,.92):0; row.soft=w.soft; if(was&&d<2.5)this.add(was,row,was.k,row.k,w.soft); w.mark=row}
  row(o,w,width,d){const a=w.rear?0:o.steer, c=Math.cos(a),s=Math.sin(a); let r=o.dir(c,0,-s); const n=w.ground?.n??[0,1,0], q=r[0]*n[0]+r[1]*n[1]+r[2]*n[2]; r=[r[0]-n[0]*q,r[1]-n[1]*q,r[2]-n[2]*q]; const e=width/2,[x,y,z]=w.hit; return {x,z,d,l:[x-r[0]*e,y-r[1]*e+.011,z-r[2]*e],r:[x+r[0]*e,y+r[1]*e+.011,z+r[2]*e]}}
}
// ---------------------------------------------------------------- smoke from the tyres, dust from the earth, crash smoke/sparks and tree foliage
// kind: 0 tyre grey, 1 earth/wash dust, 2 dark crash smoke, 3 glowing orange fire/sparks, 4 green tree leaves
class Smoke{
  constructor(){const n=this.n=340; this.i=0; this.active=false; this.P=Array.from({length:n},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:0,alpha:0,kind:0,life:0,age:0,seed:0,long:1})); const g=this.g=new X.BufferGeometry(); this.p=new X.BufferAttribute(new Float32Array(n*3),3); this.a=new X.BufferAttribute(new Float32Array(n*4),4); g.setAttribute('position',this.p); g.setAttribute('look',this.a);
    this.m=new X.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{px:{value:600},light:{value:1}},vertexShader:'attribute vec4 look; varying vec4 vL; uniform float px; void main(){vL=look; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(420.,look.x*px/max(.2,-p.z));}',
      fragmentShader:`varying vec4 vL; uniform float light; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec2 p=gl_PointCoord*2.-1.; float r=length(p); if(r>1.)discard; float q=n(p*2.2+vL.w*17.)*.65+n(p*5.+vL.w*31.)*.35; float a=vL.y*smoothstep(1.,.15,r+(.5-q)*.75); if(a<.004)discard; vec3 c;
        if(vL.z<1.5) c=mix(vec3(.80,.82,.85),vec3(.62,.50,.35),clamp(vL.z,0.,1.))*light*(.82+.3*q);
        else if(vL.z<2.5) c=vec3(.11,.10,.10)*max(.35,light)*(.72+.42*q);
        else if(vL.z<3.5) c=mix(vec3(.96,.30,.04),vec3(1.,.86,.35),clamp(q*1.25,0.,1.))*1.35;
        else c=vec3(.24,.44,.17)*light*(.72+.45*q);
        gl_FragColor=vec4(c,a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}); this.o=new X.Points(g,this.m); this.o.frustumCulled=false; this.o.renderOrder=6; this.o.visible=false; app.sc.add(this.o)}
  puff(x,y,z,vx,vy,vz,size,alpha,kind=0){const k=typeof kind==='number'?kind:(kind?1:0), p=this.P[this.i]; this.i=(this.i+1)%this.n; this.active=true;
    p.x=x; p.y=y; p.z=z; p.vx=vx; p.vy=vy; p.vz=vz; p.size=size; p.alpha=alpha; p.kind=k; p.life=1; p.age=0; p.seed=Math.random();
    p.long=k===3?.68:k===4?1.45:k===2?3.2:k===1?1.3:2.1}
  tick(dt){if(!this.active)return; let any=0; const A=this.p.array,L=this.a.array,P=this.P,k=Math.exp(-dt*1.6);
    for(let i=0;i<P.length;i++){const p=P[i]; if(p.life>0){p.age+=dt; p.life=1-p.age/p.long; const kd=p.kind===3?Math.exp(-dt*2.4):k; p.vx*=kd; p.vz*=kd; const ay=p.kind===3?1.2:p.kind===2?.88:p.kind===4?-2.6:p.kind===1?-.1:.32; p.vy=p.vy*kd+ay*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.z+=p.vz*dt; any++}
      const l=Math.max(0,p.life), sz=p.kind===3?p.size*(1.15-.55*(1-l)):p.kind===4?p.size*(.9+.25*(1-l)):p.size*(.5+(1-l)*2.3);
      A[i*3]=p.x; A[i*3+1]=p.y; A[i*3+2]=p.z; L[i*4]=sz; L[i*4+1]=p.alpha*l*Math.min(1,(1-l)*9); L[i*4+2]=p.kind; L[i*4+3]=p.seed}
    this.active=any>0; this.o.visible=any>0; if(any){this.p.needsUpdate=this.a.needsUpdate=true; this.m.uniforms.px.value=app.R.domElement.height*app.cam.projectionMatrix.elements[5]/2; this.m.uniforms.light.value=app.zone()==='out'?1.25*app.air():app.zone()==='park'?.62:.8}}
}

// ---------------------------------------------------------------- the things themselves
const skins=new Map(); let glass, clear, dark={};   // clear: the windows of the car you look out of
const skin=c=>rideSkin(X,c);
function pair(name){const g=G[name], far=new X.BufferGeometry(); for(const k in g.attributes)far.setAttribute(k,g.attributes[k]); far.setIndex(g.userData.far??g.index); far.boundingSphere=g.boundingSphere; far.boundingBox=g.boundingBox; return [g,far]}
const pairs={}; const part=(name,m)=>{const o=new X.Mesh((pairs[name]??=pair(name))[0],m); o.userData.pair=pairs[name]; o.receiveShadow=true; return o};
function build([kind,color,x,y,look,num]){const s=G[kind], r=new Ride(kind,s), o=new X.Group(), m=skin(color), v={r,o,m,kind,name:SPEC[kind].name,home:[x,kind==='heli'?HELI_PAD_Z:app.floor,-y,look*D2R],wheels:[],parts:[],num}; const own=(n,to=o,mt=m)=>{const p=part(n,mt); to.add(p); v.parts.push(p); return p};
  if(r.s.heli){
    // Kestrel K2 (PR #103): body and canopy out of lib/rides.bin (rides.py / rides_heli.py made them); the main rotor and the
    // tail rotor sit in their own groups so that they can spin. PIV comes from out/rides/heli_pivots.json (rides.mjs packs it).
    heli=v;
    own(kind+':body'); const g=own(kind+':glass',o,glass); g.renderOrder=3; o.add(g); v.panes=[g];   // no inside list: the Kestrel cockpit is part of the body and stays visible; its canopy keeps the glass look from every seat
    v.rotor=new X.Group(); v.rotor.position.set(...PIV.main); v.rotor.rotation.order='YXZ'; o.add(v.rotor); v.rotorMesh=own(kind+':rotor',v.rotor); v.rotorMesh.frustumCulled=false;
    // spinning motion-blur rotor disc (fades in smoothly above 35% RPM, vanishes on crash)
    v.blur=new X.Mesh(new X.CircleGeometry(2.65,32).rotateX(-Math.PI/2),new X.MeshBasicMaterial({map:rotorBlur(),transparent:true,opacity:0,depthWrite:false,side:X.DoubleSide})); v.blur.position.y=.04; v.blur.renderOrder=4; v.blur.visible=false; v.rotor.add(v.blur);
    // red anti-collision tail fin strobe beacon
    v.strobe=new X.Mesh(new X.SphereGeometry(.058,8,6),new X.MeshBasicMaterial({color:0xff2814})); v.strobe.position.set(0,2.34,4.46); v.strobe.visible=false; o.add(v.strobe);
    v.tail=new X.Group(); v.tail.position.set(...PIV.tail); v.tail.rotation.order='YXZ'; o.add(v.tail); v.tailMesh=own(kind+':tail',v.tail); v.tailMesh.frustumCulled=false; v.phase=0;
  }
  else if(r.s.two){own(kind+':frame'); const st=s.steer, A=V(0,st[1],-st[0]), B=V(0,st[3],-st[2]); v.fork=new X.Group(); v.fork.position.copy(A); const turn=new X.Group(); turn.position.copy(A).negate(); v.fork.add(turn); v.axis=A.clone().sub(B).normalize(); own(kind+':fork',turn); o.add(v.fork);
    for(const [n,z,to] of [['front',s.front,turn],['rear',s.rear,o]]){const w=own(kind+':'+n,to); w.position.set(0,s.r,-z); v.wheels.push(w)}
    if(s.bb){v.crank=own('bike:crank'); v.crank.position.set(0,s.bb[1],-s.bb[0])}
    const R=v.rider=new X.Group(); R.visible=false; o.add(R); own('rider:'+kind,R); v.legs=[-1,1].map(q=>({q,parts:['thigh','shin','foot'].map(n=>own('rider:'+n,R))}));}
  else if(!r.s.heli){own(kind+':body'); const g=part(kind+':glass',glass); g.renderOrder=3; o.add(g); v.parts.push(g); v.panes=[g]; v.inside=[]; if(G[kind+':cabin'])v.inside.push(own(kind+':cabin')); if(G[kind+':windows']){const p=v.windows=own(kind+':windows'); p.renderOrder=3; v.panes.push(p)}
    {const [x,y,z,a,k]=SEATS[kind].wheel, w=v.helm=own('cabin:wheel'); w.position.set(x,y,z); w.rotation.x=-a; w.scale.set(k,k,k); v.inside.push(w)}
    for(const q of r.wheels){const h=new X.Group(), w=own(kind+':wheel',h); h.position.set(q.x,s.r,q.z); if(q.side<0)w.rotation.y=Math.PI; o.add(h); v.wheels.push(h); h.userData.w=w}
    const mt=new X.MeshStandardMaterial({map:plate(num),roughness:.5}), pg=new X.PlaneGeometry(.5,.11); (s.plates??[]).forEach(([py,pz,tilt],i)=>{const p=new X.Mesh(pg,mt); p.position.set(0,pz,-py-(i?-.012:.012)); p.rotation.order='YXZ'; p.rotation.y=i?0:Math.PI; p.rotation.x=Math.abs(tilt)>.4?0:-Math.abs(tilt); o.add(p)})}
  const k=r.s.two; dark[k]??=new X.MeshBasicMaterial({map:drop(k),color:0,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}); v.shade=new X.Mesh(new X.PlaneGeometry(r.s.half[0]*2*(k?1.3:1.3),r.s.half[1]*2*1.13).rotateX(-Math.PI/2),dark[k]); v.shade.renderOrder=1; app.sc.add(v.shade,o);
  home(v); return v}
function home(v){const [x,y,z,a]=v.home; v.r.place(x,y,z,a); v.r.awake=false; for(const w of v.r.wheels){w.mark=null;w.comp=0} if(v.kind==='bike')v.r.lean=-.09; v.safe=[x,y,z,a]; pose(v,true)}
const q1=()=>new X.Quaternion(); let Q,E,A3,AX,AZ;
// two bones from the hip to the foot, the knee to the front
function leg(l,hip,foot,side){const [T,S,F]=l.parts, a=.43,b=.40, d=foot.clone().sub(hip), L=Math.min(a+b-.004,d.length()); d.normalize(); const k=Math.acos(clamp((a*a+L*L-b*b)/(2*a*L),-1,1)), ax=V(1,0,0), up=d.clone().applyAxisAngle(ax,k), knee=hip.clone().addScaledVector(up,a), low=foot.clone().sub(knee).normalize(); const set=(m,p,dir)=>{const y=dir.clone().negate(), z=ax.clone().cross(y).normalize(), x=y.clone().cross(z); m.position.copy(p); m.quaternion.setFromRotationMatrix(A3.makeBasis(x,y,z))}; set(T,hip,up); set(S,knee,low); F.position.copy(foot); F.rotation.set(l.tip||0,0,0); void side}
function pose(v,still){const {r,o}=v, s=G[v.kind]; const p=r.point(0,0,0); o.position.set(...p); o.quaternion.set(...r.q); if(r.s.two)o.quaternion.multiply(Q.setFromAxisAngle(AZ,r.lean));
  if(r.s.heli){if(r.pitch)o.quaternion.multiply(Q.setFromAxisAngle(AX,-r.pitch)); if(r.bank)o.quaternion.multiply(Q.setFromAxisAngle(AZ,-r.bank)); v.rotor.rotation.set(0,r.phase||0,0); v.tail.rotation.set((r.phase||0)*4,0,0);
    if(v.blur){const bo=r.crashed?0:clamp((r.rotor-.35)*1.45,0,.82); v.blur.visible=bo>.02; if(v.blur.visible)v.blur.material.opacity=bo}
    if(v.strobe){const ph=t%1.35; v.strobe.visible=!r.crashed&&(r.on||r.rotor>.1)&&(ph<.08||ph>.16&&ph<.23)}}
  if(r.s.two){v.fork.quaternion.setFromAxisAngle(v.axis,r.steer); v.wheels[0].rotation.x=-r.wheels[0].turn; v.wheels[1].rotation.x=-r.wheels[1].turn; if(v.crank)v.crank.rotation.x=-r.pedal;
    if(v.rider.visible)for(const l of v.legs){const q=l.q; if(v.kind==='bike'){const a=r.pedal+(q>0?0:Math.PI), c=V(q*.135,s.bb[1]+Math.cos(a)*.172+.075,-s.bb[0]-Math.sin(a)*.172+.045); leg(l,V(q*.1,.93,.52),c)} else {const down=clamp(1.6-Math.abs(r.speed),0,1)*(q<0?1:0); leg(l,V(q*.115,.80,.31),V(q*(.23+.09*down),.40-.31*down,.0+.02*down))}}}
  else if(!r.s.heli)v.helm.rotation.z=r.steer*TURN, r.wheels.forEach((w,i)=>{const h=v.wheels[i]; h.position.y=s.r+clamp(w.comp??0,-.1,.085); h.rotation.y=w.rear?0:r.steer; h.userData.w.rotation.set(w.side<0?w.turn:-w.turn,w.side<0?Math.PI:0,0,'YXZ')});
  if(r.s.heli){const sh=v.shade, gy=r.gy??0; sh.position.set(p[0],gy+.02,p[2]); sh.quaternion.set(...r.q); sh.visible=v.o.visible&&p[1]-gy<18; void still; return}
  // the shadow under it lies on the ground
  let n=[0,0,0],y=0,c=0; for(const w of r.wheels)if(w.ground){n=n.map((q,i)=>q+w.ground.n[i]);y+=w.ground.y;c++} if(!c){n=[0,1,0];y=p[1];c=1} const up=V(...n).normalize(), M=r.M; v.shade.position.set(p[0]+r.lean*-.2*M[0],y/c+.016,p[2]+r.lean*-.2*M[2]); const b=V(M[6],M[7],M[8]); b.addScaledVector(up,-b.dot(up)).normalize(); v.shade.quaternion.setFromRotationMatrix(A3.makeBasis(up.clone().cross(b),up,b)); v.shade.visible=p[1]-y/c<1.2; void still}

// ---------------------------------------------------------------- start
export async function open(a){app=a; X=a.X; Q=q1(); E=q1(); A3=new X.Matrix4(); AX=V(1,0,0); AZ=V(0,0,1); G=await readRides(X,a.bytes); G.m4.track=.755; if(G.heli_pivots)PIV=G.heli_pivots; const pane=opacity=>new X.MeshStandardMaterial({color:0x0a0d0f,roughness:.04,metalness:.1,transparent:true,opacity}); glass=pane(.5); clear=pane(.07); cabin=new Cabin(X,G,canvas);
  marks=new Marks(); smoke=new Smoke(); voice=new Voice(a.sound,a.clip); all=PARKED.map(build); cabin.put(all[0]); cabin.o.visible=false; world=()=>new World({solid:a.solid,extraSolid:a.extraSolid,soft,water:a.water,boxes:a.boxes,trees:a.trees,houses:a.houses}); const soft=softness(a.soft);
  // Rooftop H-circle helipad on the main building's north-west terrace
  const pad=new X.Mesh(new X.PlaneGeometry(8.4,8.4).rotateX(-Math.PI/2),new X.MeshStandardMaterial({map:helipad(),roughness:.88,metalness:.02,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})); pad.name='helipad'; pad.position.set(HELI_PAD_PLAN[0],HELI_PAD_Z+.012,-HELI_PAD_PLAN[1]); pad.receiveShadow=true; pad.renderOrder=0; app.sc.add(pad);
  const st=document.createElement('style'); st.textContent=css; document.head.append(st); dash(); for(const v of all)settle(v);
  const net=a.net??{id:()=>0,ids:()=>[],time:()=>0,now:()=>0,send(){}}; fleet=new Fleet(all,net,{mine:()=>me,side:()=>side,home,rider:seated,kick:()=>leave(true),out:()=>leave(true),joined,noise:heard,felt:(v,k)=>{if(v===me)ride.shake=Math.max(ride.shake,Math.min(1,k/9)); voice.crash(k,null,true,v.r.s.two)}}); net.join?.(fleet); see(); return api}
function settle(v){const w=v.w??=world(); w.gather(v.r,3.2); for(let i=0;i<200;i++)v.r.step(H,{park:true},w); v.r.v=[0,0,0]; v.r.w=[0,0,0]; if(v.kind==='bike')v.r.lean=-.09; pose(v)}

// ---------------------------------------------------------------- the dashboard and the buttons for fingers
function dash(){box=document.createElement('div'); box.id='dash'; box.hidden=true; box.innerHTML=`<div class="top"><b></b><span></span></div><div class="score" aria-live="off"><b>0</b><span>Drift</span></div>
<div class="dial"><svg viewBox="0 0 200 200" aria-hidden="true"><path class="bg" d="M42 158A82 82 0 1 1 158 158" pathLength="100"/><path class="red" d="M42 158A82 82 0 1 1 158 158" pathLength="100"/><path class="now" d="M42 158A82 82 0 1 1 158 158" pathLength="100"/></svg><b class="kmh">0</b><i>km/h</i><em class="gear">1</em></div>
<div class="keys"></div>
<div class="pads"><button data-k="cl" aria-label="Slide left">Left</button><button data-k="cr" aria-label="Slide right">Right</button><button data-k="hand" aria-label="Handbrake">Hand<br>brake</button><button data-k="full" aria-label="Full power">Drift</button><button data-k="stop" aria-label="Brake and reverse">Brake</button><button data-k="go" aria-label="Accelerate">Gas</button></div><div class="pick"><button data-a="engine">Engine</button><button data-a="wheel">Drive</button><button data-a="leave">Get out</button><button data-a="cam">Camera</button><button data-a="reset">Reset</button></div>`;
  document.body.append(box); const $=s=>box.querySelector(s); ui={name:$('.top b'),sub:$('.top span'),kmh:$('.kmh'),gear:$('.gear'),now:$('.now'),red:$('.red'),score:$('.score'),pts:$('.score b'),word:$('.score span'),keys:$('.keys'),eng:$('[data-a=engine]'),pad:{hand:$('[data-k=hand]'),full:$('[data-k=full]'),stop:$('[data-k=stop]'),go:$('[data-k=go]')},press:{}};
  for(const b of box.querySelectorAll('.pads button')){const k=b.dataset.k, on=q=>{ui.press[k]=q; b.classList.toggle('on',q)}; b.addEventListener('pointerdown',e=>{e.preventDefault(); try{b.setPointerCapture(e.pointerId)}catch{} on(true)}); for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>on(false)); b.addEventListener('contextmenu',e=>e.preventDefault())}
  for(const b of box.querySelectorAll('.pick button'))b.onclick=()=>{b.blur(); ({leave,cam:next,reset,wheel,engine:()=>key('KeyI')}[b.dataset.a])()}}
const KEYS=k=>k==='heli'?[['I','Engine on / off'],['Space Shift','Climb, descend'],['W S','Forward, back'],['A D','Turn'],['Z X','Slide left / right'],['C','Camera'],...fleet.net.id()?[['V','Talk']]:[['R','Reset']],['E','Get out']]:k==='bike'?[['W S','Pedal, brake'],['A D','Steer'],['Space','Rear brake'],['H','Bell'],['C','Camera'],['R','Reset'],['E','Get off']]:[['W S','Gas, brake, reverse'],['A D','Steer'],['Space','Handbrake'],['Shift','Full power for drifts and donuts'],['H','Horn'],['L','Lights'],['C','Camera'],['R','Reset'],...k!=='moto'&&fleet.net.id()?[['V','Talk']]:[],['E',k==='moto'?'Get off':'Get out']], GUEST=[['V','Talk'],['C','Camera'],['F','Drive, when the wheel is free'],['E','Get out']];

// ---------------------------------------------------------------- in and out
const cur=()=>me??side, busy=()=>cur()!==null, tell=(s,sec=2.5)=>{ui.sub.textContent=s; ui.till=t+sec}, touch=()=>document.body.classList.contains('touch'), name=id=>fleet.net.name?.(id)||'Somebody';
// may you sit down beside the driver? the car has to be slow, and the seat free
const open_=v=>fleet.driven(v)&&fleet.room(v)&&Math.hypot(v.r.v[0],v.r.v[2])<3, driver=v=>fleet.driven(v)?name(v.n.by):'';
// somebody sat down beside you, or beside somebody else, or got out again
function joined(v,who,was){if(v!==me)return; if(who)tell(`${name(who)} got in. ${touch()?'Tap the microphone':'Press V'} to talk`,6); else if(was)tell('You are alone in the car again')}
// the vehicle beside you, or null. x and z of three.js, y is the height of your feet
function nearby(x,y,z){let best=null,m=1.35; for(const v of all){if(fleet.driven(v)&&!open_(v))continue; const o=plan(v.r); if(Math.abs(o.y-y)>1)continue; const dx=x-o.c[0],dz=z-o.c[1], a=Math.max(0,Math.abs(dx*o.r[0]+dz*o.r[1])-o.w), b=Math.max(0,Math.abs(dx*o.f[0]+dz*o.f[1])-o.l), d=Math.hypot(a,b); if(d<m){m=d;best=v}} if(best)voice.ready(best.kind); return best}
// with a driver in it you ride along
const views={car:2,two:0,heli:0};
function enter(v){if(cur()||!v)return false; if(fleet.driven(v)){if(!open_(v))return false; side=v; fleet.hop(v)} else drives(v); view=views[v.r.s.heli?'heli':v.r.s.two?'two':'car']; ride.orbit=[0,0]; ride.yaw=v.r.yaw; begin(v); app.told(side?'vehicle_shared':'vehicle_driven',{vehicle:v.name}); return true}
function drives(v){me=v; side=null; fleet.take(v); v.sat=false; v.far_?.stop(); v.r.awake=true; v.r.still=0; v.r.free=9; voice.start(v.kind,v.r.s)}
// from the right seat to the wheel, as soon as nobody sits there
function wheel(){const v=side; if(!v)return false; if(fleet.driven(v)){tell(driver(v)+' is driving'); return false} drives(v); begin(v); app.told('vehicle_driven',{vehicle:v.name}); return true}
function begin(v){const c=app.cam; ride.from={p:c.position.clone(),q:c.quaternion.clone(),fov:c.fov}; ride.blend=0; ride.idle=9; ride.pts=0; ride.run=0; ride.go=ride.stop=ride.turn=0; ride.lights=null; ride.shake=0; ride.swing=ride.goal=ride.sway=0; ride.look=1; ride.up=ride.room=undefined; ride.slide=0; t=0; shown=[];
  if(v.rider)v.rider.visible=true; if(v.r.s.two)v.r.lean=0; document.body.classList.add('driving'); box.hidden=false; box.classList.toggle('two',!!v.r.s.two); box.classList.toggle('legs',!!v.r.s.legs); box.classList.toggle('heli',!!v.r.s.heli); box.classList.toggle('guest',v===side); box.classList.remove('free'); ui.score.classList.remove('on'); ui.name.textContent=v.name; ui.about=v===side?'With '+driver(v):v.r.s.heli?'Two-seat helicopter':v.num?`Plate 1337 | \u200eب\u200e | ${v.num}`:'Pedal hard'; ui.sub.textContent=ui.about; ui.till=0; ui.keys.innerHTML=(v===side?GUEST:KEYS(v.kind)).map(([k,s])=>`<span><kbd>${k.replace(' ','</kbd><kbd>')}</kbd>${s}</span>`).join(''); ui.keys.classList.remove('off');
  const hc=!!v.r.s.heli; ui.pad.hand.innerHTML=hc?'Climb':'Hand<br>brake'; ui.pad.full.textContent=hc?'Down':'Drift'; ui.pad.go.textContent=hc?'Fwd':'Gas'; ui.pad.stop.textContent=hc?'Back':'Brake'; ui.eng?.classList.toggle('on',hc&&!!v.r.on);
  ui.red.style.strokeDasharray=`${v.r.s.legs?0:9} 200`}
const ride={from:null,blend:1,yaw:0,orbit:[0,0],idle:9,pts:0,best:0,run:0,go:0,stop:0,turn:0,lights:null,shake:0,fov:72};
// a free spot beside the door, then the other side, then behind
// thrown: somebody else had the seat first
// whoever rides along cannot brake. so out of a moving car it takes the button twice
const heliFloor=(x,z,top,fb)=>{const a=app.solid.floor?.(x,z,top,-6), b=app.extraSolid?.floor?.(x,z,top,-6); return a!=null&&b!=null?Math.max(a,b):a??b??fb};
let jump=0; function leave(thrown){const v=cur(), guest=v===side; if(!v)return false; const r=v.r, s=r.s, o=plan(r), fl=r.s.heli?heliFloor(o.c[0],o.c[1],o.y+.5,r.hx):r.hx; if(r.s.heli&&thrown!==true&&(r.crashed===1||r.crashed===0&&o.y-fl>.35)){tell(r.crashed===1?'Crash landing!':'Land first'); return false} if(thrown!==true&&Math.hypot(...r.v)>4){if(!guest){tell('Stop first'); return false} if(performance.now()-jump>2500){jump=performance.now(); tell(touch()?'Still moving. Tap again to jump out':'Still moving. Press E again to jump out'); return false}} const w=v.w??=world(), q=(guest?-1:1)*(r.s.heli?-1:1); w.gather(r,5); let spot=null;
  for(let [a,b] of [[-s.half[0]-.55,-.2],[s.half[0]+.55,-.2],[-s.half[0]-.55,1.2],[s.half[0]+.55,1.2],[0,s.half[1]+.6],[0,-s.half[1]-.6],[-s.half[0]-.55,-1.4],[s.half[0]+.55,-1.4]]){a*=q; const x=o.c[0]+o.r[0]*a-o.f[0]*b, z=o.c[1]+o.r[1]*a-o.f[1]*b, g=w.ground(x,o.y+.6,z); if(!g||Math.abs(g.y-o.y)>.7||!app.free(x,g.y,z,o.c[0],o.y,o.c[1])||all.some(c=>c!==v&&inside(c,x,z,.3)))continue; spot=[x,g.y,z]; break}
  spot??=[o.c[0],r.s.heli&&o.y-fl>1.5?fl:o.y+1.6,o.c[1]]; if(guest){side=null; if(thrown!==true)fleet.off(v)} else{if(v.rider)v.rider.visible=false; v.m.userData.u.lamps.value.set(0,.12); if(v.r.s.heli)v.r.on=false; voice.stop(); me=null; if(thrown===true)seated(v); else fleet.give(v); if(v.beam)v.beam.visible=false} ride.inside=false; dress(); box.hidden=true; document.body.classList.remove('driving'); app.out(spot,ride.yaw+ride.orbit[0]); return true}
const inside=(v,x,z,e)=>{const o=plan(v.r),dx=x-o.c[0],dz=z-o.c[1]; return Math.abs(dx*o.r[0]+dz*o.r[1])<o.w+e&&Math.abs(dx*o.f[0]+dz*o.f[1])<o.l+e};
// you cannot walk through a car. returns how far to push you
function block(x,y,z,e){let X_=0,Z_=0; for(const v of all){if(v===cur())continue; const o=plan(v.r); if(y>o.y+1.3||y<o.y-1.6)continue; const dx=x+X_-o.c[0],dz=z+Z_-o.c[1]; if(dx*dx+dz*dz>12)continue; const w=o.w-(v.r.s.two?.12:0),a=dx*o.r[0]+dz*o.r[1],b=dx*o.f[0]+dz*o.f[1], na=clamp(a,-w,w),nb=clamp(b,-o.l,o.l), d=Math.hypot(a-na,b-nb); if(d>=e)continue; let pa,pb; if(d>1e-5){pa=(a-na)*(e-d)/d;pb=(b-nb)*(e-d)/d} else if(w-Math.abs(a)<o.l-Math.abs(b)){pa=Math.sign(a||1)*(w-Math.abs(a)+e);pb=0} else {pb=Math.sign(b||1)*(o.l-Math.abs(b)+e);pa=0} X_+=pa*o.r[0]+pb*o.f[0]; Z_+=pa*o.r[1]+pb*o.f[1]} return X_||Z_?[X_,Z_]:null}
const next=()=>{const k=cur()?.r.s; view=(view+1)%3; views[k?.heli?'heli':k?.two?'two':'car']=view; ride.orbit=[0,0]};
let twice=0; function reset(){if(!me)return;
  if(me.r.s.heli){
    if(fleet.net.id()){
      if(me.r.crashed===2){const v=me; fleet.net.send({t:'seat',i:v.i,on:false,reset:true}); leave(true); home(v); return}
      tell(me.r.crashed===1?'Wait for impact':'Land first'); return
    }
    home(me); me.r.awake=true; tell('Returned to helipad',2); return
  }
  const again=t-twice<2; twice=t; if(again){home(me); me.r.awake=true} else {const [x,y,z,a]=me.safe; me.r.place(x,y+.05,z,a)} for(const w of me.r.wheels)w.mark=null}
function key(c){if(side){if(c==='KeyE')leave(); else if(c==='KeyF')wheel(); else if(c==='KeyC')next(); else return /^(Space|Key[RGHLPXZI]|Digit|Numpad)/.test(c); return true} if(!me)return false; if(c==='KeyE'||c==='KeyF')leave(); else if(c==='KeyC')next(); else if(c==='KeyR')reset(); else if(c==='KeyH'){if(!me.r.s.heli)honk()} else if(c==='KeyL'){if(!me.r.s.heli)ride.lights=!(ride.lights??lit())} else if(c==='KeyI'&&me.r.s.heli){if(!me.r.on){if(me.r.at[1]-me.r.s.cg-me.r.hx<.08)me.r.on=true} else me.r.on=false} /* I starts the engine only on the ground, and always stops it (engine-off descent <= 4 m/s) */ else return /^(Space|Key[GPXZI]|Digit|Numpad)/.test(c); return true}
const honk=()=>{voice.horn(me.kind); fleet.loud(me,0)}, lit=(dark=app.dark())=>app.zone()==='park'||app.zone()==='tunnel'||dark;

// ---------------------------------------------------------------- one frame while you drive
function tick(dt,pad){if(side)return along(dt,pad); t+=dt; others(dt); const k=app.keys, touch=ui.press, r=me.r, s=r.s, paused=!!pad.pause;
  const go=paused?0:Math.max(k.KeyW||k.ArrowUp||touch.go?1:0,pad.go||0), stop=paused?0:Math.max(k.KeyS||k.ArrowDown||touch.stop?1:0,pad.stop||0), wish=paused?0:clamp((k.KeyA||k.ArrowLeft?1:0)-(k.KeyD||k.ArrowRight?1:0)-(app.mv.x||0)*1.1-(pad.x||0),-1,1), full=paused?false:!!(k.ShiftLeft||k.ShiftRight||touch.full||pad.full), hand=paused?!s.heli:!!(k.Space||touch.hand||pad.hand);
  if(s.heli){const sd=paused?0:clamp((touch.cl?1:0)-(touch.cr?1:0)+(k.KeyZ?1:0)-(k.KeyX?1:0),-1,1); r.sideIn+=(sd-r.sideIn)*Math.min(1,dt*6)}   // Z slides left, X right (touch cl/cr); E stays 'get out' for every vehicle
  const to=(a,b,up,down)=>a+clamp(b-a,-down*dt,up*dt); ride.go=to(ride.go,go,full?9:4.5,9); ride.stop=to(ride.stop,stop,6,10); ride.turn=to(ride.turn,wish,4.6,6.5);
  if(k.pick)k.pick=0; if(pad.leave)return leave(),true; if(pad.cam)next(); if(pad.reset)reset(); if(pad.horn&&!s.heli)honk();
  if(go||stop||wish)ui.keys.classList.toggle('off',t>9);
  move(dt,{go:ride.go,stop:ride.stop,turn:ride.turn,hand,full}); if(!me)return true;
  if(s.heli){r.phase=((r.phase||0)+dt*r.rotor*Math.PI*2*8)%(Math.PI*2); ui.eng?.classList.toggle('on',r.on)}   // main rotor 8 turns a second at 480 rpm
  if(r.at[1]<app.floor-15)home(me),me.r.awake=true;
  // stuck in the water or on the roof
  ride.lost=r.wetness||r.M[4]<.35?(ride.lost||0)+dt:0; if(ride.lost>2)tell(document.body.classList.contains('touch')?'Tap Reset to get back':'Press R to get back'); else if(ui.till&&t>ui.till){ui.till=0; ui.sub.textContent=ui.about}
  // a good place to come back to
  if(!s.heli&&r.M[4]>.97&&Math.abs(r.drift)<.2&&r.speed>1&&t-(me.kept||0)>1.2&&t-(me.hit||-9)>1.5&&r.wheels.every(w=>w.ground&&!w.ground.wet)){me.kept=t; const p=r.point(0,0,0); me.safe=[p[0],p[1],p[2],r.yaw]}
  const u=me.m.userData.u.lamps.value, on=ride.lights??lit(), brake=r.gear>0?ride.stop:ride.go; if(!s.legs&&!s.heli)u.set(on?3.2:.25,(on?.45:.12)+(brake>.1||hand?3:0)); glow(me,on&&!s.legs&&!s.heli); fleet.tell(s.heli?0:(ride.lights??lit(app.darkForAll())?LAMPS:0)|(brake>.1||hand?BRAKE:0));
  camera(dt); score(dt); see(); smoke.tick(dt); voice.tick(dt,r,ride,app.zone(),wish); gauge(); return true}
// one frame on the right seat: the car comes from the news, and only the camera is yours
function along(dt,pad){idle(dt); ride.go=ride.stop=ride.turn=0; if(pad.leave&&leave())return true; if(pad.cam)next(); if(pad.horn&&wheel()||!side)return true; const free=!fleet.driven(side), about=free?(touch()?'The wheel is free. Tap Drive':'The wheel is free. Press F to drive'):'With '+driver(side);
  if(about!==ui.about){ui.about=about; if(!ui.till)ui.sub.textContent=about; box.classList.toggle('free',free)} if(ui.till&&t>ui.till){ui.till=0; ui.sub.textContent=about} ui.keys.classList.toggle('off',t>12); camera(dt); see(); gauge(); return true}
// physics for you and for everything you have pushed
function move(dt,input){const n=Math.max(1,Math.ceil(dt/H)), h=dt/n, act=all.filter(v=>v===me||v.r.awake&&!fleet.theirs(v)); for(const v of act)v.w??=world(); let hard=0;
  for(let i=0;i<n;i++){for(const v of act){if(i%6===0)v.w.gather(v.r,v.r.s.heli?6.5:3.2); v.r.step(h,v===me?input:{park:true},v.w);
      if(i%2===0){if(v.r.s.heli){const bh=v.w.heliHit(v.r,h*2); if(bh&&bh.hard>.5&&!bh.crashed)hard=Math.max(hard,clash(v,null,bh.hard,[bh.at[0],bh.at[2]]))} else{const b=v.w.bump(v.r,h); if(b.hard>1.1&&b.at)hard=Math.max(hard,clash(v,null,b.hard,b.at))}}
      if(v.r.s.heli&&v.r.impact)heliImpact(v)}
    if(i%2===0)for(const a of act)if(!a.r.s.heli)for(const b of all){if(a===b||b.r.s.heli||b.r.awake&&all.indexOf(b)<all.indexOf(a)&&act.includes(b))continue; const c=meet(plan(a.r),plan(b.r)); if(!c)continue; const v=fleet.touch(a,b,()=>bounce(a.r,b.r,c.p,c.n,c.deep,h)); if(!act.includes(b)&&!fleet.theirs(b)){act.push(b); b.w??=world(); b.w.gather(b.r,3.2)} if(v>.8)hard=Math.max(hard,clash(a,b,v,[c.p[0],c.p[1]]))}}
  for(const v of act){if(v.r.s.heli)heliFx(v,dt); rubber(v,dt); wade(v); pose(v); if(v!==me&&v.r.still>.6){v.r.awake=false; v.r.v=[0,0,0]; v.r.w=[0,0,0]}}
  if(hard)ride.shake=Math.max(ride.shake,Math.min(1,hard/9))}
function clash(a,b,v,p){if(t-(a.rang??-9)>.16){a.rang=t; voice.crash(v,p,!!b,a.r.s.two); if(v>2.5)fleet.loud(a,v); api.log.crash++; if(v>4)for(let i=0;i<5;i++)smoke.puff(p[0],a.r.at[1]+.1,p[1],(Math.random()-.5)*2,.6,(Math.random()-.5)*2,.5,.16,true)} if(a===me){a.hit=t; ride.run=0; api.hard=Math.max(api.hard,v)} return v}
// dramatic helicopter impact: layered crash sound, shock camera shake, dark smoke, glowing sparks, tree leaves / ground dust, and cockpit alert
function heliImpact(v){
  const r=v.r, imp=r.impact; if(!imp)return; r.impact=null;
  api.log.crash++;
  const local=v===me||v===side;
  if(local){voice.heliCrash(imp.hard,imp.kind,imp.first); ride.shake=Math.max(ride.shake,imp.first?1.45:Math.min(1.25,imp.hard/6.5))}
  else{const c=app.cam.position, d=Math.hypot(r.at[0]-c.x,r.at[1]-c.y,r.at[2]-c.z); if(d<220){const f=farVoice(v); f.put(ear(v,d)); f.heliCrash(imp.hard,imp.kind,imp.first)}}
  if(v===me){fleet.loud(v,Math.max(9,imp.hard)); api.hard=Math.max(api.hard,imp.hard)}
  const [x,y,z]=imp.at, R=()=>Math.random()-.5;
  // dark crash smoke + glowing fire/sparks burst
  for(let i=0;i<18;i++)smoke.puff(x+R()*1.2,y+Math.random()*.8,z+R()*1.2,R()*5.5,1.2+Math.random()*3.2,R()*5.5,.85+Math.random()*.9,.55+Math.random()*.3,2);
  for(let i=0;i<20;i++){const a=Math.random()*6.283, sp=3+Math.random()*8; smoke.puff(x+R()*.6,y+Math.random()*.6,z+R()*.6,Math.cos(a)*sp,1.5+Math.random()*4.5,Math.sin(a)*sp,.28+Math.random()*.42,.95,3)}
  if(imp.kind==='tree')for(let i=0;i<16;i++){const a=Math.random()*6.283, sp=2+Math.random()*5; smoke.puff(x+R()*1.4,y+Math.random()*1.2,z+R()*1.4,Math.cos(a)*sp,1+Math.random()*3.5,Math.sin(a)*sp,.35+Math.random()*.45,.88,4)}
  if(imp.kind==='ground')for(let i=0;i<14;i++){const a=Math.random()*6.283, sp=3+Math.random()*6; smoke.puff(x+Math.cos(a)*.8,y+.15,z+Math.sin(a)*.8,Math.cos(a)*sp,.6+Math.random()*1.6,Math.sin(a)*sp,.8+Math.random()*.7,.42,1)}
  if(local){
    if(imp.first){const why=imp.kind==='tree'?'Tree strike':imp.kind==='rotor'?'Main rotor strike':imp.kind==='ground'?'Hard impact':'Building impact'; tell('MAYDAY — '+why+'!',4.5)}
    else if(r.crashed===2||imp.kind==='ground')tell(touch()?'Crashed! Tap Get out or Reset':'Crashed! Press E to get out or R to reset',6)
  }
}
// continuous helicopter FX: mid-air crash trail, smoldering wreck smoke, tree canopy brush, and low-altitude rotor downwash ground dust
function heliFx(v,dt){
  const r=v.r, R=()=>Math.random()-.5;
  if(r.impact)heliImpact(v);
  if(r.crashed===1){
    v.cFog=(v.cFog||0)+dt*28;
    while(v.cFog>1){v.cFog-=1; smoke.puff(r.at[0]+R()*.6,r.at[1]+.7+R()*.4,r.at[2]+R()*.6,r.v[0]*.25+R()*2.2,1.2+Math.random()*1.6,r.v[2]*.25+R()*2.2,.85+Math.random()*.6,.52,2); if(Math.random()<.6)smoke.puff(r.at[0]+R()*.5,r.at[1]+.6,r.at[2]+R()*.5,r.v[0]*.2+R()*4,1.5+Math.random()*3,r.v[2]*.2+R()*4,.32+Math.random()*.25,.9,3)}
  } else if(r.crashed===2&&r.crashT<16){
    v.cFog=(v.cFog||0)+dt*10;
    while(v.cFog>1){v.cFog-=1; smoke.puff(r.at[0]+R()*.7,r.at[1]+.5,r.at[2]+R()*.7,R()*.9,1.1+Math.random()*1.2,R()*.9,.95+Math.random()*.7,.45*(1-r.crashT/18),2); if(Math.random()<.28)smoke.puff(r.at[0]+R()*.5,r.at[1]+.4,r.at[2]+R()*.5,R()*1.8,1.8+Math.random()*2,R()*1.8,.25+Math.random()*.2,.85*(1-r.crashT/16),3)}
  } else if(!r.crashed){
    // tree canopy outer leaf brush
    if(r.brush>.05&&t-(v.brT??-9)>.22){
      v.brT=t;
      if(v===me){voice.foliage(r.brush); ride.shake=Math.max(ride.shake,r.brush*.25); if(r.brush>.35&&!ui.till)tell('Watch the trees!',1.4)}
      for(let i=0;i<4;i++)smoke.puff(r.at[0]+R()*2.4,r.at[1]+1.5+R()*1.2,r.at[2]+R()*2.4,R()*3.2,.4+Math.random()*1.4,R()*3.2,.32+Math.random()*.28,.82,4)
    }
    // rotor downwash radial ground dust when hovering low over land (skip water: nature.js makes pool mist + ripples)
    if(r.rotor>.45){
      const gy=r.gy??0, agl=r.at[1]-r.s.cg-gy;
      if(agl>-.2&&agl<8.5&&app.water(r.at[0],r.at[2])===null){
        const k=r.rotor*r.rotor*(1-Math.max(0,agl)/8.5);
        v.wFog=(v.wFog||0)+dt*k*24;
        while(v.wFog>1){v.wFog-=1; const a=Math.random()*6.283, rad=1.6+Math.random()*2.0, sp=2.4+k*4.2; smoke.puff(r.at[0]+Math.cos(a)*rad,gy+.12,r.at[2]+Math.sin(a)*rad,Math.cos(a)*sp,.25+Math.random()*.65,Math.sin(a)*sp,.55+k*.55,.15*k,1)}
      }
    }
  }
}
function rubber(v,dt){const r=v.r, width=G[v.kind].w*(r.s.two?.7:1); for(const w of r.wheels){marks.wheel(r,w,width); if(!w.N||!w.ground)continue; const rough=w.soft>0, sp=Math.hypot(r.v[0],r.v[2]), k=rough?(w.skid*1.2+(sp>4?.16:0)):w.skid; w.fog=(w.fog||0)+k*dt*(rough?22:30)*(r.s.two?.5:1); while(w.fog>1){w.fog-=1; const [x,y,z]=w.hit, R=()=>Math.random()-.5; if(!w.ground.wet)smoke.puff(x+R()*.2,y+.1,z+R()*.2,r.v[0]*.25+R()*.9,.35+Math.random()*.5,r.v[2]*.25+R()*.9,rough?.5:.6,(rough?.2:.24)*Math.min(1.2,.5+k),rough)}}}
function wade(v){const wet=v.r.wetness>0, sp=Math.hypot(...v.r.v); if(wet&&!v.was)app.splash(v.r.at[0],v.r.at[2],Math.max(1.2,sp),v.r.v[0],v.r.v[2]); else if(wet&&sp>1.5&&Math.random()<.12)app.splash(v.r.at[0],v.r.at[2],sp*.35,v.r.v[0],v.r.v[2]); v.was=wet}
// ---------------------------------------------------------------- the others at the wheel. fleet.js says where their vehicles are, here they touch the ground, mark it and sound
function others(dt){const L=all.filter(v=>fleet.theirs(v)), c=app.cam, near=[]; fleet.play(dt); for(const v of L){const r=v.r; if(r.s.heli&&r.rotor>0)r.phase=((r.phase||0)+dt*r.rotor*Math.PI*2*8)%(Math.PI*2); const p=r.at, d=Math.hypot(p[0]-c.position.x,p[1]-c.position.y,p[2]-c.position.z), look=[...p,...r.q,r.steer,r.lean], run=r.wheels.some(w=>Math.abs(w.spin)>.05)||!v.drawn||look.some((x,i)=>Math.abs(x-v.drawn[i])>2e-4)||!!r.s.heli&&(r.rotor>0||r.pitch||r.bank||r.crashed); if(run||!v.sat){v.drawn=look; if(r.s.heli){const fl=heliFloor(p[0],p[2],p[1]-r.s.cg+.3,null); if(fl!==null)r.gy=r.hx=fl} else{ground(v,d<90); if(d<90){rubber(v,dt); wade(v)}} pose(v)} v.sat=!run;
    if(r.s.heli&&r.crashed&&d<160){v.cFog=(v.cFog||0)+dt*(r.crashed===1?22:8); while(v.cFog>1){v.cFog-=1; const R=()=>Math.random()-.5; smoke.puff(p[0]+R()*.6,p[1]+.6,p[2]+R()*.6,R()*1.8,1.1+Math.random()*1.4,R()*1.8,.9,.45,2); if(r.crashed===1&&Math.random()<.5)smoke.puff(p[0]+R()*.4,p[1]+.5,p[2]+R()*.4,R()*3.5,1.5+Math.random()*2.5,R()*3.5,.3,.85,3)}}
    if(!r.s.legs&&!r.s.heli){const f=v.n.f, on=!!(f&LAMPS); v.m.userData.u.lamps.value.set(on?3.2:.25,(on?.45:.12)+(f&BRAKE?3:0)); glow(v,on)} if((fleet.driven(v)||r.s.heli&&r.rotor>0)&&d<(r.s.heli?140:75))near.push([d,v])}
  near.sort((a,b)=>a[0]-b[0]); near.forEach(([d,v],i)=>{if(i<3)hum(v,dt,d)}); const ok=new Set(near.slice(0,3).map(x=>x[1])); for(const v of all)if(v.far_?.on&&!ok.has(v))v.far_.stop()}
// where the wheels stand. the news leaves that out, because every page has the same ground
function ground(v,on){const r=v.r, w=v.w??=world(); if(r.s.heli){const fl=heliFloor(r.at[0],r.at[2],r.at[1]-r.s.cg+.3,null); if(fl!==null)r.gy=r.hx=fl; return} if(on)w.gather(r,3.2); let wet=0; for(const q of r.wheels){const p=r.point(q.x,0,q.z), g=on?w.ground(p[0],p[1]+.42,p[2],q):null; q.ground=g; q.comp=g?clamp((g.y-p[1])*g.n[1],-.11,.085):0; q.N=g&&(g.y-p[1])*g.n[1]>-q.rest?q.N0:0; q.soft=g?.soft||0; if(g){q.hit=[p[0],g.y,p[2]]; if(g.wet)wet++} else q.mark=null} r.wetness=wet}
// somebody sat down, got out or left
function seated(v){if(v===me)return; const on=fleet.driven(v); if(v.rider)v.rider.visible=on; if(!on){v.m.userData.u.lamps.value.set(0,.12); glow(v,false)} v.sat=false; ground(v,true); pose(v)}
// what you hear of them: loud beside you, softer and duller far away, higher as they come and lower as they go
const ear=(v,d)=>{const p=V(...v.r.at).applyMatrix4(app.cam.matrixWorldInverse), l=Math.max(.5,p.length()), q=app.cam.position, wall=Math.abs(q.y-v.r.at[1]-1)>2.8?.25:1; void d; return {g:wall/(1+(l/6)**1.5),pan:clamp(p.x/l,-1,1)*.75,tone:clamp(15000-l*230,wall<1?700:2200,15000)*(wall<1?.3:1)}};
const farVoice=v=>v.far_??=new Far(voice);
function hum(v,dt,d){const f=farVoice(v), r=v.r, c=app.cam.position, l=Math.max(1,d), to=((c.x-r.at[0])*r.v[0]+(c.y-r.at[1])*r.v[1]+(c.z-r.at[2])*r.v[2])/l; f.put(ear(v,d)); if(!f.on)f.start(v.kind,r.s); f.tick(dt,r,{inside:v===side&&!!ride.inside,go:r.s.legs?(r.cadence>0?1:0):r.load,stop:0},app.zone(),1+clamp(to/343,-.12,.12))}
function heard(v,x){const f=farVoice(v), c=app.cam.position, d=Math.hypot(v.r.at[0]-c.x,v.r.at[1]-c.y,v.r.at[2]-c.z); if(d>(v.r.s.heli?220:120))return; f.put(ear(v,d)); if(v===side&&x>0)ride.shake=Math.max(ride.shake,Math.min(1,x/9)); if(x>0){if(v.r.s.heli)f.heliCrash(x,'wall',true); else f.crash(x,null,false,v.r.s.two)} else f.horn(v.kind)}
// how much of each thing to draw + live rotor downwash feed for campus trees, fountains, and pools
function see(){const c=app.cam.position; for(const v of all){const p=v.o.position, d=Math.hypot(p.x-c.x,p.y-c.y,p.z-c.z), on=v===cur()||(p.y<-1.2?app.deep():d<(v.r.s.heli?380:160)); v.o.visible=on; if(!on)v.shade.visible=false; else if(!v.r.awake&&!fleet.theirs(v))v.shade.visible=!v.r.s.heli||p.y-(v.r.gy??0)<18; if(v.inside){const close=d<40; for(const m of v.inside)m.visible=close; if(d>14)v.helm.visible=false; if(v.windows&&v.close!==close){v.close=close; v.windows.material=close?glass:v.m}} const far=d>(v.r.s.two?9:13)?1:0; if(v.far!==far){v.far=far; for(const m of v.parts)m.geometry=m.userData.pair[far]}}
  if(heli){const r=heli.r, w=!r.crashed&&r.rotor>.12?r.rotor*r.rotor:0; app.wash?.(r.at[0],r.at[1]-r.s.cg+2.6,r.at[2],w)}}

// the lining, the dials and clear windows, only in the car you look out of
let worn=null; function dress(){const v=ride.inside?cur():null; if(v!==worn){for(const [c,m] of [[worn,glass],[v,clear]])if(c)for(const p of c.panes)p.material=m; worn?.m.emissive.setScalar(0); worn=v; cabin.put(v)} if(v){place.light=app.zone()==='out'?.24*(1-app.air()):.08; cabin.tick(place.light)}}

// light of the lamps on the ground in front
let beam=null; function glow(v,on){if(!on){if(v.beam)v.beam.visible=false;return} if(!beam){const map=canvas(64,128,(c,w,h)=>{const d=c.createImageData(w,h); for(let y=0;y<h;y++)for(let x=0;x<w;x++){const f=1-y/h,a=(x/w*2-1)/(.35+.65*f), e=Math.max(0,1-a*a)*Math.min(1,f*7)*(1-f)**1.3; d.data.set([255*e,248*e,228*e,255],(y*w+x)*4)} c.putImageData(d,0,0)}); beam=new X.Mesh(new X.PlaneGeometry(6.5,11).rotateX(-Math.PI/2).translate(0,0,-5.6),new X.MeshBasicMaterial({map,color:new X.Color(.34,.34,.34),transparent:true,blending:X.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-8})); } if(!v.beam){v.beam=new X.Mesh(beam.geometry,beam.material); v.beam.renderOrder=2; v.beam.frustumCulled=false; app.sc.add(v.beam)}
  const s=v.shade, b=v.beam; b.visible=s.visible&&v.o.visible; b.position.copy(s.position); b.position.y+=.012; b.quaternion.copy(s.quaternion); b.translateZ(-v.r.s.half[1]*.9)}

// ---------------------------------------------------------------- the camera
const RIG={car:[[5.3,1.75,.95],[3.9,1.45,.95]],two:[[3.7,1.75,1.1],[2.7,1.6,1.15]],heli:[[10.5,3.9,1.9],[7.2,2.9,1.9]]}, EYES={moto:[0,1.52,.02],bike:[0,1.58,.03]};
function hitAt(a,b){const T=[]; app.solid.getCapsuleTriangles({start:a,end:b,radius:.05},T); const d=b.clone().sub(a), L=d.length(); d.divideScalar(L); let best=L; for(const {a:p,b:q,c:s} of T){const e1=q.clone().sub(p),e2=s.clone().sub(p),h=d.clone().cross(e2),det=e1.dot(h); if(Math.abs(det)<1e-8)continue; const f=1/det,o=a.clone().sub(p),u=f*o.dot(h); if(u<0||u>1)continue; const g=o.cross(e1),v=f*d.dot(g); if(v<0||u+v>1)continue; const n=f*e2.dot(g); if(n>.02&&n<best)best=n} return best/L}
// how much of the way from a to b is free, 0 to 1. a lamp post or a trunk does not count, only what also blocks a view a little to the left or the right
function roomTo(a,b){const m=hitAt(a,b); if(m>=1)return 1; const x=b.x-a.x,z=b.z-a.z,l=Math.hypot(x,z)||1,k=.5/l; return Math.max(m,Math.min(hitAt(a,V(b.x+z*k,b.y,b.z-x*k)),1),Math.min(hitAt(a,V(b.x-z*k,b.y,b.z+x*k)),1))}
// with your back to a wall there is no room behind the car, so the camera looks from the side until there is
function aside(r,dt,d,h,ty){ride.look=(ride.look??1)+dt; if(ride.look>.12){ride.look=0; const base=V(r.at[0],r.at[1]-r.s.cg+ty,r.at[2]), room=a=>{const y=ride.yaw+ride.orbit[0]+a; return roomTo(base,V(base.x+Math.sin(y)*d,base.y+h-ty,base.z+Math.cos(y)*d))}, now=Math.sign(ride.goal||1); let best=0,m=room(0); if(m<.72)for(const a of [.45,.85,1.25,1.65,2.1])for(const q of [now,-now]){const k=room(a*q); if(best===0&&m<.72&&k>.9||best===0&&k>m+.45){best=a*q;m=k}} ride.goal=best} const w=4.2,e=Math.min(dt,.05),k=1/(1+w*e)**2; ride.sway=((ride.sway||0)+w*w*e*((ride.goal||0)-(ride.swing||0)))*k; ride.swing=(ride.swing||0)+ride.sway*e}   // a soft spring, so it starts and stops gently
function camera(dt){const v=cur(),r=v.r,c=app.cam, sp=Math.hypot(r.v[0],r.v[2]), kind=r.s.heli?'heli':r.s.two?'two':'car'; ride.idle+=dt; if(ride.idle>1.4&&sp>1.5&&!(side&&view===2)){const k=Math.exp(-dt*2.6); ride.orbit[0]*=k; ride.orbit[1]*=k}
  // in a slide it looks a little to where the car goes. during a helicopter crash spin-out, chase cam holds steady so you watch the tumble
  const slide=r.s.heli?0:clamp((r.speed-2)/3,0,1)*clamp(r.drift,-1.1,1.1)*.55; ride.slide=(ride.slide||0)+(slide-(ride.slide||0))*(1-Math.exp(-dt*4)); const aim=view!==2&&r.s.heli&&r.crashed===1?ride.yaw:near(ride.yaw,r.yaw-ride.slide); ride.yaw+=(aim-ride.yaw)*(1-Math.exp(-dt*7)); ride.shake*=Math.exp(-dt*5); const j=q=>app.calm_?0:Math.sin(t*(31+q*7)+q*2)*ride.shake*.07;   // a crash shakes it, nothing else does
  let pos,look; ride.up=(ride.up??r.at[1])+(r.at[1]-(ride.up??r.at[1]))*(1-Math.exp(-dt*(Math.abs(r.at[1]-(ride.up??0))>2?99:9)));
  if(view===2){const [x,y,z]=EYES[v.kind]??at(SEATS[v.kind].eyes,v===side), a=V(x,y,z).applyQuaternion(v.o.quaternion).add(v.o.position), f=V(Math.sin(-ride.orbit[0])*1,-.09-Math.sin(ride.orbit[1]),-Math.cos(ride.orbit[0])).applyQuaternion(v.o.quaternion); pos=a; look=a.clone().add(f)}
  else{const [d,h,ty]=RIG[kind][view]; aside(r,dt,d,h,ty); const yaw=ride.yaw+ride.orbit[0]+ride.swing, pit=clamp(.0+ride.orbit[1],-.5,1.1), D=d+Math.min(1.2,sp*.035), base=V(r.at[0],ride.up-r.s.cg+ty,r.at[2]); look=base.clone(); pos=V(base.x+Math.sin(yaw)*Math.cos(pit)*D,base.y+(h-ty)+Math.sin(pit)*D,base.z+Math.cos(yaw)*Math.cos(pit)*D); const f=roomTo(look,pos), free=f<1?Math.max(.12,f-.25/D):1; ride.room=(ride.room??free)+(free-(ride.room??free))*(1-Math.exp(-dt*(free<(ride.room??free)?12:2.6))); if(ride.room<.999)pos.lerpVectors(look,pos,ride.room); look.addScaledVector(V(-Math.sin(yaw),0,-Math.cos(yaw)),1.2)}
  pos.x+=j(0);pos.y+=j(1);pos.z+=j(2); const q=E.setFromRotationMatrix(A3.lookAt(pos,look,c.up)); if(view===2&&r.s.two)q.multiply(Q.setFromAxisAngle(AZ,r.lean*.45));
  ride.blend=Math.min(1,ride.blend+dt/.75); const b=ride.blend*ride.blend*(3-2*ride.blend), base=innerWidth<innerHeight?78:62, fov=(view===2?72:base)+Math.min(17,sp*.55); ride.fov=fov; ride.inside=view===2&&!r.s.two&&b>.7; if(!r.s.two)dress();
  if(b<1){c.position.lerpVectors(ride.from.p,pos,b); c.quaternion.slerpQuaternions(ride.from.q,q,b); c.fov=ride.from.fov+(fov-ride.from.fov)*b} else {c.position.copy(pos); c.quaternion.copy(q); c.fov+=(fov-c.fov)*(1-Math.exp(-dt*5))} if(v.rider)v.rider.visible=view!==2||b<.8; c.updateProjectionMatrix(); c.updateMatrixWorld()}
function look(dx,dy){ride.idle=0; ride.orbit[0]=clamp(ride.orbit[0]-dx,-3.1,3.1); ride.orbit[1]=clamp(ride.orbit[1]+dy,-.45,1.1)}

// ---------------------------------------------------------------- numbers on the screen
function score(dt){const r=me.r; if(r.s.heli){ui.score.classList.remove('on'); return} const sp=Math.hypot(r.v[0],r.v[2]), a=Math.abs(r.drift), on=!r.s.two&&!r.air&&(a>.2&&sp>3.2||Math.abs(r.w[1])>1.5&&r.wheels.some(w=>w.rear&&w.skid>.2)); if(on){ride.run+=dt*(40+Math.min(1,a)*sp*22+Math.abs(r.w[1])*30); ride.cool=0} else ride.cool=(ride.cool||0)+dt;
  if(ride.cool>1.1&&ride.run){const p=Math.round(ride.run); ride.pts+=p; ride.best=Math.max(ride.best,p); ride.run=0; ui.word.textContent=p>=ride.best?'Best drift':'Drift'; ui.end=t} const show=ride.run>60||t-(ui.end??-9)<1.8; ui.score.classList.toggle('on',show); if(ride.run>60){ui.pts.textContent=Math.round(ride.run/10)*10; ui.word.textContent=Math.abs(r.w[1])>1.7&&sp<7?'Donut':'Drift'}}
let shown=[]; function gauge(){const r=cur().r, k=Math.round(Math.hypot(r.v[0],r.v[2])*3.6), g=r.s.heli?(r.crashed?'ERR':r.rotor>=.999?'FLY':r.on?Math.round(r.rotor*100)+'%':'OFF'):r.s.legs?'':r.gear<0?'R':k<1&&!(side?r.load>.05:ride.go)?'N':String(r.gear), e=r.s.heli?r.rotor:r.s.legs?Math.min(1,k/45):clamp(r.engine/r.s.red*.91,0,1); if(shown[0]!==k)ui.kmh.textContent=k; if(shown[1]!==g)ui.gear.textContent=g; shown=[k,g]; ui.now.style.strokeDasharray=`${(e*100).toFixed(1)} 200`; ui.now.classList.toggle('hot',r.s.heli&&r.crashed?true:e>.88);
  if(r.s.heli&&!ui.till){const alt=Math.max(0,Math.round(r.at[1]-r.s.cg-(r.gy??0))), sub=r.crashed?(r.crashed===2?(touch()?'Wrecked · Tap Reset':'Wrecked · Press R to reset'):'MAYDAY · Engine failure'):`ALT ${alt} m · ${ui.about}`; if(ui.sub.textContent!==sub)ui.sub.textContent=sub}}
// standing beside them: pushed cars roll out, smoke drifts away
function idle(dt){t+=dt; others(dt); if(all.some(v=>v.r.awake)){const act=all.filter(v=>v.r.awake), n=Math.max(1,Math.ceil(dt/H)), h=dt/n; for(let i=0;i<n;i++)for(const v of act){if(i%6===0)v.w.gather(v.r,v.r.s.heli?6.5:3.2); v.r.step(h,{park:true},v.w); if(i%2===0){if(v.r.s.heli)v.w.heliHit(v.r,h*2); else v.w.bump(v.r,h)} if(v.r.s.heli&&v.r.impact)heliImpact(v)} for(const v of act){if(v.r.s.heli){v.r.phase=((v.r.phase||0)+dt*v.r.rotor*Math.PI*2*8)%(Math.PI*2); heliFx(v,dt)} rubber(v,dt); pose(v); if(v.r.still>.5||!v.r.s.two&&!v.r.s.heli&&Math.hypot(...v.r.v)<.05){v.r.awake=false; v.r.v=[0,0,0];v.r.w=[0,0,0]; if(v.kind==='bike'){v.r.lean=-.09;pose(v)}}}}   // a Kestrel goes to sleep only when its rotor has stopped (Ride.fly keeps still at 0 until then)
  if(heli&&heli.r.crashed===2&&!heli.r.awake&&heli.r.crashT<16){heli.r.crashT+=dt; heliFx(heli,dt)}
  fleet.tell(); smoke.tick(dt); see()}
// TEMPORARY TESTING ONLY (PR #112): reset Kestrel K2 straight to rooftop H-pad from any state (flying, crashed, online or offline)
function parkHeli(){if(!heli)return; if(cur()===heli||me===heli||side===heli)leave(true); fleet.net.send?.({t:'heliReset'}); fleet.fresh(heli); home(heli); seated(heli)}
// where you sit, for your own body in crowd.js. null on two wheels, where the rider belongs to the vehicle
const place={car:null,side:0,inside:false,light:0}, seat=()=>{const v=cur(); if(!v||v.r.s.two)return null; place.car=v; place.side=v===side?1:0; place.inside=!!ride.inside; return place};
const api={busy,near:nearby,enter,leave,wheel,driver,seat,block,key,tick,look,idle,reset,parkHeli,next,rest:()=>voice.rest(),where:()=>{const p=cur().r.point(0,0,0); return [p[0],-p[2],p[1]]},yaw:()=>cur()?cur().r.yaw+(ride.inside?ride.orbit[0]:0):0,log:{crash:0},hard:0,get all(){return all},get me(){return me},get side(){return side},get marks(){return marks},get smoke(){return smoke},get fleet(){return fleet},get ride(){return ride},get voice(){return voice},get view(){return view},set view(v){view=views.car=views.two=views.heli=v},move,camera,see,gauge};
