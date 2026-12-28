// The cats. They walk their rounds on the campus, stop, sit down, wash and look at you. One lives in the bocal.
// This is a program of its own, like drive.js: app2.js loads it after the cars, hands over what it needs in open() and calls tick() for every picture.
// Where a cat is and what it does follows from the clock alone, so everybody online sees the same cat at the same place and the server knows nothing about it.
// In disco mode every cat stops where it is and dances on its hind legs. Its own time stands still for that, and afterwards it runs a little fast or slow until the cat is back where the clock says.
// Somebody can pet a cat, see pet.js and stroke.js. It stops for that, turns its side to the person and lifts its back into the hand, and its own time stands still again.
// Only two things belong to your own page: a cat looks at you when you come close, and it steps aside for you and for cars.
// cats/cats.json says who they are and where they walk. x and y are plan metres, z is the floor. A place with a word is a stop: what the cat does there and how long. bright lifts a cat in a dim room. After a change run cats_way.py.
import CATS from './cats/cats.json';
import {HALT,STROKE} from './pet.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=t=>{t=clamp(t,0,1); return t*t*(3-2*t)}, turnTo=a=>Math.atan2(Math.sin(a),Math.cos(a));
const TYPES={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array}, NEAR=[3.2,9], SEEN=60, PUSH=.16;   // metres to the camera for the three weights of a cat
// what the recordings hold, in their own seconds. play: from here to there. rest: slowly back and forth while the cat sits or stands, that many times. look says how much the head may follow you
const REST=5.2, ACTS={
  kitten:{sit:n=>[['play',2.25,3.75,.4],['rest',3.75,4.15,1,n],['play',3.75,4.3,.6],['play',4.3,9.6,.1]], play:n=>[['play',2.25,4.3,.3],['back',4.35,5.75,0,n],['play',4.35,9.6,.1]]},
  slim:{look:n=>[['rest',0,2.6,1,n],['play',0,2.6,1]], groom:n=>[['play',2.3,3.05,.3],['back',3.05,4.35,0,n],['play',3.05,5.2,0],['play',6.4,9.6,.5]]},
  fold:{sit:n=>[['play',1.25,2.8,.4],['rest',2.8,3.15,1,n],['play',6.1,8,.7],['play',8,9.8,.2]], wash:n=>[['play',1.25,3.4,.2],['back',3.5,5.5,0,n],['play',3.5,5.8,0],['play',5.8,8,.7],['play',8,9.8,.2]]}};
const span=([k,a,b,,n])=>k==='play'?b-a:k==='rest'?n*REST:n*2*(b-a);
const RAMP=2.2, BEATS=8;   // seconds until everybody dances, like in disco.js, and how many beats the dance has, like in cats.py
const PACE={walk:1.75,trot:2.5}, START=.55;   // steps a second, and how long a cat takes to reach that

// ---------------------------------------------------------------- the files
function read(b){const n=new DataView(b.buffer,b.byteOffset).getUint32(0,true), h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))), o={h}; let at=4+n;
  for(const [k,t,w,count] of h.arrays){const T=TYPES[t], q=w*T.BYTES_PER_ELEMENT, d=new Uint8Array(count*q); for(let j=0;j<q;j++)for(let i=0;i<count;i++)d[i*q+j]=b[at+j*count+i]; at+=count*q; o[k]=new T(d.buffer)} return o}
// every picture of a clip holds a turn and a place for each bone. a bone that is not in the file never moves in there
function unfold(o){const B=o.h.up.length, C={}; for(const n in o.h.clips){const c=o.h.clips[n], F=c.frames, q=new Float32Array(F*B*4), p=new Float32Array(F*B*3), add=(src,W,list,out,k)=>list.forEach((b,i)=>{for(let x=0;x<W;x++){let v=0; for(let f=0;f<F;f++){v=(v+src[(i*F+f)*W+x])<<16>>16; out[(f*B+b)*W+x]=v*k}}});
    for(let i=3;i<q.length;i+=4)q[i]=1; add(o[n+'Q'],4,c.turn,q,1/16000); if(c.slide)add(o[n+'T'],3,c.slide,p,1/3e4); if(c.move)for(let f=0;f<F;f++)for(let x=0;x<3;x++)p[(f*B+o.h.root)*3+x]=c.move[f*3+x]; C[n]={F,q,p,stride:c.stride,loop:n!=='acts'}} return C}

// ---------------------------------------------------------------- the round of a cat
// a closed soft line through the places. cats_way.py draws the same one
function line(P,step=.05){const n=P.length, out=[], stop=[]; P.forEach((_,i)=>{const [a,b,c,d]=[-1,0,1,2].map(k=>P[(i+k+n)%n]), t=[0]; stop.push(out.length); for(const [u,v] of [[a,b],[b,c],[c,d]])t.push(t.at(-1)+Math.sqrt(Math.hypot(v[0]-u[0],v[1]-u[1])));
    const m=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/step)); for(let k=0;k<m;k++){const s=t[1]+(t[2]-t[1])*k/m, l=(p,q,i,j)=>[0,1].map(x=>p[x]*(t[j]-s)/(t[j]-t[i])+q[x]*(s-t[i])/(t[j]-t[i])), x=l(a,b,0,1), y=l(b,c,1,2), z=l(c,d,2,3); out.push(l(l(x,y,0,2),l(y,z,1,3),1,2))}}); return {out,stop}}
function round(c,clips,floor){const {out,stop}=line(c.way), n=out.length, S=[0], y=out.map(p=>floor(p[0],p[1],c.z)??c.z); for(let i=0;i<n;i++){const a=out[i], b=out[(i+1)%n]; S.push(S[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))} const L=S[n];
  const at=s=>{s=((s%L)+L)%L; let a=0,b=n; while(b-a>1){const m=a+b>>1; if(S[m]<=s)a=m; else b=m} const k=(s-S[a])/(S[a+1]-S[a]), p=out[a], q=out[(a+1)%n]; return [p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,y[a]+(y[(a+1)%n]-y[a])*k]};
  const stops=c.way.map((p,i)=>p[2]&&{s:S[stop[i]],act:ACTS[c.kind][p[2]](p[3]??1),name:p[2]}).filter(Boolean), plan=[]; let t=0;
  stops.forEach((a,i)=>{const T=a.act.reduce((x,p)=>x+span(p),0), b=stops[(i+1)%stops.length], far=((b.s-a.s)%L+L)%L||L; plan.push({t,T,act:a.act,s:a.s,name:a.name}); t+=T;
    const gait=c.kind==='kitten'&&far>9&&stops.length>1&&i%2===0?'trot':'walk', v=clips[gait].stride*c.size*PACE[gait], go=far/v+START; plan.push({t,T:go,gait,s:a.s,far,v}); t+=go});
  return {at,L,plan,T:t}}
// what the cat does at that time: how far it is, how fast, and which picture of which clip
function when(r,time){const t=((time%r.T)+r.T)%r.T; let p=r.plan[0]; for(const q of r.plan)if(q.t<=t)p=q; let u=t-p.t;
  if(p.gait){const a=p.v/START, e=p.T-u, s=u<START?a*u*u/2:e<START?p.far-a*e*e/2:p.v*(u-START/2), v=u<START?a*u:e<START?a*e:p.v; return {s:p.s+s,v,run:s,full:p.v,gait:p.gait,look:.55}}
  let k=0; while(k<p.act.length-1&&u>=span(p.act[k])){u-=span(p.act[k]); k++} const [kind,a,b,look]=p.act[k], x=t-p.t, sec=kind==='play'?a+u:kind==='rest'?a+(b-a)*(.5-.5*Math.cos(2*Math.PI*u/REST)):a+(b-a)*(.5-.5*Math.cos(Math.PI*u/(b-a)));
  // two pieces that do not fit end to end flow into each other
  const last=p.act[k-1], from=last&&(last[0]==='play'?last[2]:last[1]), gap=last&&Math.abs(from-a)>.12&&u<.45?1-smooth(u/.45):0; return {s:p.s,v:0,sec,from,gap,full:1,w:smooth(x/.4)*smooth((p.T-x)/.4),look:last&&u<.5?last[3]+(look-last[3])*u/.5:look,name:p.name}}

// how many seconds a cat lost by dancing, after so many seconds of disco. it slows down softly first
const lost=(t,R=RAMP)=>{const u=clamp(t/R,0,1); return t<R?R*(u*u*u-u*u*u*u/2):t-R/2};

// ---------------------------------------------------------------- open
export async function open({X,R,files,cam,solid,near,breathe}){
  const V=()=>new X.Vector3(), kinds=[...new Set(CATS.map(c=>c.kind))], coats=[...new Set(CATS.map(c=>c.coat))], K={}, M={};
  await Promise.all([...kinds.map(async k=>{const o=read(await files.unzip(await files.get('cats:'+k))); const lod=shape(o); K[k]={h:o.h,clips:unfold(o),lod,back:spine(o.h,lod[0].attributes.position.array)}}),...(files.best?coats.map(async k=>{const t=new X.Texture(await files.decode(await files.best('cats:'+k+':pic'))); t.colorSpace=X.SRGBColorSpace; t.flipY=false; t.anisotropy=4; t.needsUpdate=true; M[k]=t}):[])]);
  function shape(o){const {h}=o, n=o.wet.length, pos=new Float32Array(n*3), g=new X.BufferGeometry(); for(let i=0;i<n*3;i++)pos[i]=o.pos[i]/65535*h.size+h.lo[i%3]; for(const [k,a,w,norm] of [['position',pos,3],['normal',o.nor,3,true],['uv',o.uv,2,true],['skinIndex',o.si,4],['skinWeight',o.sw,4,true],['wet',o.wet,1]])g.setAttribute(k,new X.BufferAttribute(a,w,!!norm));
    let at=0; return h.lod.map(c=>{const l=new X.BufferGeometry(); for(const k in g.attributes)l.setAttribute(k,g.attributes[k]); l.setIndex(new X.BufferAttribute(o.idx.slice(at,at+c),1)); at+=c; return l})}
  // the line a hand follows, from the top of the head to the hips: which bone, how high the hair lies over it, and how far along
  function spine(h,P){const L=[h.head,...[...h.neck].reverse()]; for(let b=h.up[h.neck[0]];b>=0&&L.at(-1)!==h.root;b=h.up[b])L.push(b); let far=0; return L.map((b,k)=>{const [,y,z]=h.at[b]; let top=0; for(let i=0;i<P.length;i+=3)if(Math.abs(P[i])<.014&&Math.abs(P[i+2]-z)<.014)top=Math.max(top,P[i+1]-y); if(k)far+=Math.hypot(y-h.at[L[k-1]][1],z-h.at[L[k-1]][2]); return {b,top,far}})}
  // hair is dull and a little brighter where you look along it. the eyes shine
  function fur(map,bright=1){const m=new X.MeshStandardMaterial({map,roughness:.92,metalness:0}); m.color.setScalar(bright); m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float wet; varying float vWet;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWet=wet;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vWet;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.12,vWet);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\ndiffuseColor.rgb*=1.+(1.-vWet)*.55*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);')}; m.customProgramCacheKey=()=>'cat'; return m}
  // the floor under a place, from the shape you walk on
  const A=V(), B=V(), hit=[]; function floor(x,y,z){A.set(x,z+.35,-y); B.set(x,z-.35,-y); hit.length=0; solid.getCapsuleTriangles({start:A,end:B,radius:0},hit); let best=null; for(const {a,b,c} of hit){const d=(b.x-a.x)*(c.z-a.z)-(c.x-a.x)*(b.z-a.z); if(Math.abs(d)<1e-9)continue; const u=((A.x-a.x)*(c.z-a.z)-(c.x-a.x)*(A.z-a.z))/d, v=((b.x-a.x)*(A.z-a.z)-(A.x-a.x)*(b.z-a.z))/d; if(u<-1e-6||v<-1e-6||u+v>1+1e-6)continue; const h=a.y+(b.y-a.y)*u+(c.y-a.y)*v; if(h<=A.y&&h>=B.y&&(best===null||h>best))best=h} return best}
  const shade=(()=>{const p=new X.PlaneGeometry(1,1); p.rotateX(-Math.PI/2); if(typeof document==='undefined')return [p,new X.MeshBasicMaterial({transparent:true,depthWrite:false})]; const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), q=g.createRadialGradient(32,32,3,32,32,32); q.addColorStop(0,'rgba(0,0,0,.55)'); q.addColorStop(.5,'rgba(0,0,0,.25)'); q.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=q; g.fillRect(0,0,64,64); return [p,new X.MeshBasicMaterial({map:new X.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-8})]})();
  const root=new X.Group();
  const cats=CATS.map((c,i)=>{const k=K[c.kind], h=k.h, g=new X.Group(), bones=h.at.map(()=>new X.Bone()); h.up.forEach((p,b)=>{if(p>=0)bones[p].add(bones[b])});
    // the bones live in the space of the cat and not in the scene, so nobody works them out while the cat is out of sight
    const skel=new X.Skeleton(bones,h.at.map(p=>new X.Matrix4().makeTranslation(-p[0],-p[1],-p[2]))), m=new X.SkinnedMesh(k.lod[0],fur(M[c.coat],c.bright)); m.bindMode='detached'; m.bind(skel,new X.Matrix4()); m.boundingSphere=new X.Sphere(new X.Vector3(0,.22,0),.75); m.receiveShadow=true; m.scale.setScalar(c.size);
    const blob=new X.Mesh(...shade); g.add(m,blob); g.traverse(o=>o.layers.set(2)); root.add(g); const n=h.up.length;
    return {c,k,g,m,blob,bones,round:round(c,k.clips,floor),start:i*37.3,q:new Float32Array(n*4),p:new Float32Array(n*3),off:[0,0],vel:[0,0],get_up:0,turn:null,paw:0,see:[0,0,0],late:0,base:0,pull:0,joy:0,swing:false,phase:0,pos:V(),yaw:0,doing:''}});
  // ------------------------------------------------------------ a pose
  const mix=(cat,clip,f,w)=>{if(w<=0)return; const {q,p}=cat, n=q.length/4, F=clip.F; let i=Math.floor(f), k=f-i, j=i+1; if(clip.loop){i=((i%F)+F)%F; j=(i+1)%F} else{i=clamp(i,0,F-1); j=Math.min(j,F-1)}
    for(let b=0;b<n;b++){const a=(i*n+b)*4, c=(j*n+b)*4, o=b*4; const Q=clip.q, s=Q[a]*Q[c]+Q[a+1]*Q[c+1]+Q[a+2]*Q[c+2]+Q[a+3]*Q[c+3]<0?-1:1; let x=Q[a]*(1-k)+Q[c]*k*s, y=Q[a+1]*(1-k)+Q[c+1]*k*s, z=Q[a+2]*(1-k)+Q[c+2]*k*s, v=Q[a+3]*(1-k)+Q[c+3]*k*s; const d=x*q[o]+y*q[o+1]+z*q[o+2]+v*q[o+3]<0?-w:w; x=q[o]*(1-w)+x*d; y=q[o+1]*(1-w)+y*d; z=q[o+2]*(1-w)+z*d; v=q[o+3]*(1-w)+v*d; const l=1/Math.hypot(x,y,z,v); q[o]=x*l; q[o+1]=y*l; q[o+2]=z*l; q[o+3]=v*l;
      for(let e=0;e<3;e++)p[b*3+e]+=((clip.p[(i*n+b)*3+e]*(1-k)+clip.p[(j*n+b)*3+e]*k)-p[b*3+e])*w}};
  const qa=new X.Quaternion(), qb=new X.Quaternion(), qc=new X.Quaternion(), UP=new X.Vector3(0,1,0), SIDE=new X.Vector3(1,0,0);
  // the head follows you: half of it comes from the neck. bone turns count against the parent, so the parents come off first
  function nod(cat,yaw,pitch){const {bones}=cat, h=cat.k.h, list=[...h.neck,h.head]; qa.setFromAxisAngle(UP,yaw/list.length).multiply(qc.setFromAxisAngle(SIDE,-pitch/list.length)); for(const b of list){qb.identity(); for(let p=h.up[b];p>=0;p=h.up[p])qb.premultiply(bones[p].quaternion); const o=bones[b].quaternion; o.premultiply(qb).premultiply(qa).premultiply(qb.invert())}}
  function show(cat,look){const {q,p,bones,k:{h}}=cat; for(let b=0;b<bones.length;b++){const o=bones[b], u=h.up[b], a=h.at[b], z=u<0?[0,0,0]:h.at[u]; o.quaternion.set(q[b*4],q[b*4+1],q[b*4+2],q[b*4+3]); o.position.set(a[0]-z[0]+p[b*3],a[1]-z[1]+p[b*3+1],a[2]-z[2]+p[b*3+2])} if(look[2]>.004)nod(cat,look[0]*look[2],look[1]*look[2]); bones[h.up.indexOf(-1)].updateMatrixWorld(true);
    // the shadow reaches from the hips to the neck, so it gets short when the cat sits
    const r=bones[h.root].matrixWorld.elements, n=bones[h.neck[0]].matrixWorld.elements, s=cat.c.size; cat.blob.position.set((r[12]+n[12])/2*s,.006,(r[14]+n[14])/2*s); cat.blob.scale.set(.34*s,1,(Math.abs(n[14]-r[14])+.42)*s)}
  // ------------------------------------------------------------ stepping aside. who: [x, y, z, how much room they need, how fast the cat runs away]
  const C1=V(), C2=V(), free=(x,y,z,ox,oy)=>{C1.set(ox,z+.2,-oy); C2.set(x,z+.2,-y); return !solid.blocked(C1,C2)&&floor(x,y,z)!==null};
  function aside(cat,at,who,dt){const o=cat.off, v=cat.vel; let gx=0, gy=0, fast=.7, back=true; for(const [x,y,z,r,s] of who){if(Math.abs(z-at[2])>1.2)continue; const dx=at[0]+o[0]-x, dy=at[1]+o[1]-y, d=Math.hypot(dx,dy)||.01; if(d<r+.45&&Math.hypot(at[0]-x,at[1]-y)<r+.6)back=false; if(d<r){const k=(r-d)/r; gx+=dx/d*(k*3+.4)*s; gy+=dy/d*(k*3+.4)*s; fast=Math.max(fast,s)}}
    const far=Math.hypot(...o); if(back&&far>0){const k=Math.min(.5,far*1.6)/far; gx=-o[0]*k; gy=-o[1]*k} else if(far>1.6){const k=(gx*o[0]+gy*o[1])/far; if(k>0){gx-=o[0]/far*k; gy-=o[1]/far*k}} const g=Math.hypot(gx,gy); if(g>fast){gx*=fast/g; gy*=fast/g} const e=1-Math.exp(-dt*7); v[0]+=(gx-v[0])*e; v[1]+=(gy-v[1])*e;
    if(far<.004&&back&&Math.hypot(...v)<.03){o[0]=o[1]=v[0]=v[1]=0; return} const n=[o[0]+v[0]*dt,o[1]+v[1]*dt], sx=Math.sign(v[0])*PUSH, sy=Math.sign(v[1])*PUSH, x=at[0], y=at[1], z=at[2]; if(back||free(x+n[0]+sx,y+n[1]+sy,z,x+o[0],y+o[1])){cat.off=n; return} if(free(x+n[0]+sx,y+o[1],z,x+o[0],y+o[1]))o[0]=n[0],v[1]=0; else if(free(x+o[0],y+n[1]+sy,z,x+o[0],y+o[1]))o[1]=n[1],v[0]=0; else v[0]=v[1]=0}

  // held: who pets which cat, see stroke.js: i the cat, at when it began, out when it was over or null, and late, off, yaw and phase
  // ------------------------------------------------------------ every picture. shared: the seconds everybody online has in common, or null when you walk alone. party: groove in people.js, for says how long the disco goes on already. who: see pets() in app2.js
  // how late a cat is. everybody works out the same from the start of the disco. after it the cat takes the shorter way back to its time
  let party_=false; function delay(cat,dt,party,q,time){if(q&&q.out===null){const u=Math.max(0,time-q.at); cat.late=q.late+lost(u,HALT); cat.pull=-smooth(u/HALT); return} const t=party?.for; if(t!=null){if(!party_&&t>1)cat.base=0; /* you join in the middle, or come back with your own button: the same as for a page that just opened */ cat.late=cat.base+lost(t); cat.pull=-smooth(t/RAMP); return} const T=cat.round.T; if(party_){cat.late-=Math.round(cat.late/T)*T} if(!cat.late)return cat.pull=cat.base=0;
    cat.pull+=(clamp(cat.late*.5,-.35,.45)-cat.pull)*(1-Math.exp(-dt*1.6)); cat.late-=cat.pull*dt; if(Math.abs(cat.late)<.01&&Math.abs(cat.pull)<.02)cat.late=cat.pull=0; cat.base=cat.late}
  const eye=V(); function tick(dt,shared=null,party=null,held=[]){const time=shared??(api.clock+=dt); api.now=time; eye.copy(cam.position); let who=null; for(const [i,cat] of cats.entries()){const q=held.find(q=>q.i===i), pet=!!q&&q.out===null, {round:r,g,m,k:{clips,lod,h},c}=cat; delay(cat,dt,party,q,time); const w=when(r,time+cat.start-cat.late), at=r.at(w.s), d=Math.hypot(at[0]-eye.x,at[2]-eye.y,-at[1]-eye.z), seen=d<SEEN&&(d<14||Math.abs(at[2]-eye.y+1.6)<4.4); g.visible=seen; w.v*=1+cat.pull; const jig=party?.on??0; if(c.bright)m.material.color.setScalar(c.bright+(1-c.bright)*jig); cat.doing=pet?'purr':jig>.5?'dance':w.gait??w.name; cat.at=at; if(!seen){if(party?.for==null&&!pet)cat.late=cat.pull=cat.base=0; cat.joy=0; cat.swing=false; cat.off[0]=cat.off[1]=cat.vel[0]=cat.vel[1]=0; cat.turn=null; g.position.set(at[0],at[2],-at[1]); continue}
      who??=near(); if(pet){const f=dt?1-Math.exp(-dt*3):1; for(const n of [0,1]){cat.off[n]+=(q.off[n]-cat.off[n])*f; cat.vel[n]=0}} else if(dt)aside(cat,at,who,dt); const x=at[0]+cat.off[0], y=at[1]+cat.off[1], z=cat.off[0]||cat.off[1]?floor(x,y,at[2])??at[2]:at[2]; g.position.set(x,z,-y);
      // it looks where it goes. away from its round it looks where it runs
      const a=r.at(w.s-.14*c.size), b=r.at(w.s+.14*c.size), shy=Math.hypot(...cat.vel), up=smooth((shy-.06)/.3); let to=Math.atan2(b[0]-a[0],-(b[1]-a[1])); const px=Math.sin(to)*w.v+cat.vel[0], pz=Math.cos(to)*w.v-cat.vel[1]; if(shy>.08)to+=turnTo(Math.atan2(px,pz)-to)*up; if(pet){to=q.yaw; cat.phase=q.phase??0; cat.swing=true} else cat.phase+=dt/STROKE;
      // for a hand it turns on the spot with small steps, and only once it stands
      const fresh=cat.turn===null||!dt; cat.joy=fresh?+pet:cat.joy+(+pet-cat.joy)*(1-Math.exp(-dt*3.2)); if(cat.joy<.003&&!pet)cat.joy=0; const joy=cat.joy, old=cat.turn, most=cat.swing?(pet?3.2*smooth(joy*2.2):3.4)*dt:9; cat.turn=fresh?to:old+clamp(turnTo(to-old)*(1-Math.exp(-dt*(cat.swing?6:shy>.05?9:18))),-most,most); if(!pet&&Math.abs(turnTo(to-cat.turn))<.05)cat.swing=false; const spin=fresh||!cat.swing?0:Math.abs(cat.turn-old)/dt; cat.yaw=g.rotation.y=cat.turn; g.rotation.x=0;
      cat.get_up+=((up>.05?1:0)-cat.get_up)*(1-Math.exp(-dt*8)); const e=cat.get_up<.01?0:cat.get_up; cat.paw+=(shy+spin*.13)*dt;
      cat.q.fill(0); for(let i=3;i<cat.q.length;i+=4)cat.q[i]=1; cat.p.fill(0);
      if(w.sec!==undefined&&e<1){mix(cat,clips.acts,w.sec*h.fps,1); if(w.gap)mix(cat,clips.acts,w.from*h.fps,w.gap); still(cat,1-w.w*(1-e)*(1-smooth(joy*1.3)))}
      const gait=clips[w.gait??'walk'], fun=jig*(1-e), amount=Math.max(w.gait?smooth(w.v/w.full*1.15):0,e*smooth(shy/.35),smooth((spin-.2)/1.4)*.75); if(amount){const phase=((w.run??0)+cat.paw)/(gait.stride*c.size); mix(cat,gait,phase*gait.F,amount)} if(fun>.002)mix(cat,clips.dance,(party.beat+cats.indexOf(cat)*2)/BEATS*clips.dance.F,fun); if(joy)mix(cat,clips.purr,cat.phase*clips.purr.F,smooth(joy)*(1-amount));
      // the nearest one of you. a cat only turns its head as far as a cat can
      let best=null, dist=4.2; for(const q of who){if(q[3]>1||Math.abs(q[2]-z)>1.5)continue; const l=Math.hypot(q[0]-x,q[1]-y); if(l<dist){dist=l; best=q}} let ly=0, lp=0, lw=0; if(best){const dx=best[0]-x, dz=-(best[1]-y), s=Math.sin(cat.turn), o=Math.cos(cat.turn); ly=Math.atan2(dx*o-dz*s,dx*s+dz*o); lp=Math.atan2(best[2]+(best[5]??1.55)-z-.3,Math.max(.5,dist)); lw=((w.look*(1-fun)+.6*fun)*(1-joy)+.38*joy*(1-Math.exp(-Math.pow((((cat.phase+.43)%1)-.5)/.2,2))))*(1-e)*smooth((4.2-dist)/1)*smooth((2.7-Math.abs(ly))/.6)} const f=1-Math.exp(-dt*4.5), L=cat.see; if(lw>.01){L[0]+=(clamp(ly,-1.15,1.15)-L[0])*f; L[1]+=(clamp(lp,-.2,.75)-L[1])*f} L[2]+=(lw-L[2])*f;
      show(cat,L); const near_=d<NEAR[0]?0:d<NEAR[1]?1:2; if(m.geometry!==lod[near_])m.geometry=lod[near_]} party_=party?.for!=null}
  function still(cat,w){if(w<=0)return; const {q,p}=cat; for(let b=0;b<q.length;b+=4){const s=q[b+3]<0?-1:1; let x=q[b]*(1-w), y=q[b+1]*(1-w), z=q[b+2]*(1-w), v=q[b+3]*(1-w)+s*w; const l=1/Math.hypot(x,y,z,v); q[b]=x*l; q[b+1]=y*l; q[b+2]=z*l; q[b+3]=v*l} for(let i=0;i<p.length;i++)p[i]*=1-w}
  for(const k in M){await breathe(); R?.initTexture?.(M[k])}
  // where a cat stops when somebody begins to pet it at that time, without what it stands beside its round
  const stop=(i,late,time)=>{const k=cats[i], r=k.round; return r.at(when(r,time+k.start-late+HALT/2).s)};
  // the hair under a hand: s from the head to the hips. false when nobody sees that cat
  const P1=V(), P2=V(); function touch(i,s,out){const k=cats[i], B=k?.k.back; if(!k?.g.visible)return false; const f=clamp(s,0,1)*B.at(-1).far; let n=1; while(n<B.length-1&&B[n].far<f)n++; const a=B[n-1], b=B[n], on=(q,v)=>v.set(0,q.top,0).applyMatrix4(k.bones[q.b].matrixWorld); on(a,P1).lerp(on(b,P2),clamp((f-a.far)/(b.far-a.far||1),0,1)); k.g.updateMatrixWorld(); out.copy(P1.multiplyScalar(k.c.size)).applyMatrix4(k.g.matrixWorld); return true}
  const api={root,tick,cats,when,floor,stop,touch,clock:0,now:0}; tick(0); return api}
