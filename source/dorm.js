// The inside of the student residence: five bars that share one interior, and the restaurant. dorm.py draws it once in the metres of a bar, u along it and v across.
// This file puts it into the bar you are at. A room is only drawn while its door is open or while you are in it, and every room has its own colour.
// Nobody at the school needs any of this, so it arrives when you come near. Until then the ways in are dark glass, and solid boxes stand for the buildings.
import * as THREE from 'three';
import {Reflector} from 'three/examples/jsm/objects/Reflector.js';
import {Triangle} from 'three';
import {Solid} from './solid.js';
import {LAYER,SELF} from './people.js';
const D2R=Math.PI/180, NEAR=110, SHOW=45, MOST=8, OPEN=95*D2R, SHUT=.35;   // metres where it loads and where you see it, rooms at once, how far a door opens, below this a door still stops you
// the colour of a room: wall paint and cloth. everybody sees the same one, because it follows from the number of the room
export const TINTS=['#2f8374','#c2603a','#2f5f8f','#c99a2e','#7a4b82','#5d7d3a','#b8465a','#1f6f86','#d07f5a','#4a55a0','#8a5a3c','#3f8f5f','#a8487f','#6f7f8c','#b3402e','#3a8f9f'];
export function colour(bar,level,slot){let last=-1, k=0; for(let i=0;i<=slot;i++){let h=(bar*73856093^(level+1)*19349663^(i+1)*83492791)>>>0; h=Math.imul(h^h>>>15,2246822519)>>>0; h=(h^h>>>13)>>>0; k=h%TINTS.length; if(k===last)k=(k+5)%TINTS.length; last=k} return k}   // never the same twice in a row
let app=null, D=null, sites=[], loaded=false, loading=false, bar=null, rest=null, wasBar=null, level=-1, plugs=null, plugKey=-1;
const P={}, parts={}, rooms=[], doors=[], seen=[], cam_=[0,0,0], V=()=>new THREE.Vector3();   // P: what stops you, by part

// ---------------------------------------------------------------- places
const local=(s,x,y,o)=>{const a=x-s.x, b=y-s.y; o[0]=a*s.c+b*s.s; o[1]=-a*s.s+b*s.c; return o};
const w2=[0,0], z2=[0,0], p2=[0,0], mA=V(), mB=V(), mFr=new THREE.Frustum(), mPm=new THREE.Matrix4(), mSp=new THREE.Sphere();
const world=(s,u,v,o)=>{const x=s.x+u*s.c-v*s.s, y=s.y+u*s.s+v*s.c; if(o){o[0]=x; o[1]=y; return o} return [x,y]};
const matrix=(s,u,v,z,turn=0,m=new THREE.Matrix4())=>{world(s,u,v,w2); return m.makeRotationY((s.deg+turn)*D2R).setPosition(w2[0],z,-w2[1])};
const site=(kind,name,k,[x,y,deg],w,d)=>{const s={kind,name,k,x,y,deg,c:Math.cos(deg*D2R),s:Math.sin(deg*D2R),w,d,pieces:[]}; [s.mx,s.my]=world(s,w/2,d/2); s.r=Math.hypot(w,d)/2+3; return s};
const q2=[0,0], away=(s,x,y)=>{local(s,x,y,q2); return Math.hypot(Math.max(-q2[0],0,q2[0]-s.w),Math.max(-q2[1],0,q2[1]-s.d))};   // metres to the walls
const floorOf=z=>{let k=0; for(let i=0;i<D.z.length;i++)if(z>D.z[i]-.25)k=i; return k};
// is x,y inside a bar or the restaurant (used by SPOT reload safety and guide.js)
export function inside(x,y){for(let i=0;i<sites.length;i++){const s=sites[i]; local(s,x,y,q2); if(s.kind==='bar'?q2[0]>-.3&&q2[0]<s.w+.3&&q2[1]>(q2[0]<34.3?1.2:.3)&&q2[1]<15.95:q2[0]>-.35&&q2[0]<s.w+.35&&q2[1]>-.35&&q2[1]<s.d+.35)return true} return false}
export const closed=(x,y)=>!loaded&&inside(x,y);   // do not spawn inside the hollow shut boxes before dorm loads
export function stairs(x,y){for(let i=0;i<sites.length;i++){const s=sites[i]; if(s.kind!=='bar')continue; local(s,x,y,q2); if(q2[0]>-4&&q2[0]<s.w+4&&q2[1]>-4&&q2[1]<s.d+4){world(s,31,5.5,w2); return [w2[0],w2[1]-2,w2[1]+2]}} return null}

// ---------------------------------------------------------------- what stops you. every building asks the same few shapes, so five bars cost no more than one
const boxSolid=B=>{const s=new Solid(); for(const [x0,y0,x1,y1,z0,z1] of B){const p=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]].map(([x,y,z])=>new THREE.Vector3(x,z,-y)); for(const [a,b,c,d] of [[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])s.triangles.push(new Triangle(p[a],p[b],p[c]),new Triangle(p[a],p[c],p[d]))} return s.build()};
const shapeSolid=({v,f})=>{const s=new Solid(), p=[]; for(let i=0;i<v.length;i+=3)p.push(new THREE.Vector3(v[i],v[i+2],-v[i+1])); for(const q of f)for(let i=2;i<q.length;i++)s.triangles.push(new Triangle(p[q[0]],p[q[i-1]],p[q[i]])); return s.build()};
const piece=(solid,x=0,y=0,z=0,flip=false)=>{const n=solid.nodes; if(!n.length)return null; const k=flip?-1:1, a=[x+k*n[0],x+k*n[3]], b=[-y+k*n[2],-y+k*n[5]]; return {solid,x,h:z,z:-y,k,box:[Math.min(...a),n[1]+z,Math.min(...b),Math.max(...a),n[4]+z,Math.max(...b)]}};   // three.js metres of the building
const pool=[]; let at=0; const spare=()=>{const t=pool[at]??=new Triangle(V(),V(),V()); at=(at+1)%16000; return t};   // cars keep what they got for a moment, so it goes round slowly
const ask={start:V(),end:V(),radius:0}, found=[];
const annex={
  tris(c,out){const r=c.radius, x0=Math.min(c.start.x,c.end.x)-r, x1=Math.max(c.start.x,c.end.x)+r, y0=Math.min(c.start.y,c.end.y)-r, y1=Math.max(c.start.y,c.end.y)+r, z0=Math.min(c.start.z,c.end.z)-r, z1=Math.max(c.start.z,c.end.z)+r, mx=(x0+x1)/2, my=-(z0+z1)/2, hx=(x1-x0)/2, hz=(z1-z0)/2;
    for(const s of sites){if(Math.hypot(mx-s.mx,my-s.my)>s.r+Math.hypot(hx,hz))continue; local(s,mx,my,q2); const ex=hx*Math.abs(s.c)+hz*Math.abs(s.s), ez=hx*Math.abs(s.s)+hz*Math.abs(s.c), a0=q2[0]-ex, a1=q2[0]+ex, b0=-q2[1]-ez, b1=-q2[1]+ez;
      for(const p of s.pieces){const b=p.box; if(b[0]>a1||b[3]<a0||b[1]>y1||b[4]<y0||b[2]>b1||b[5]<b0)continue; const k=p.k;
        ask.start.set(k>0?a0-p.x:p.x-a1,y0-p.h,k>0?b0-p.z:p.z-b1); ask.end.set(k>0?a1-p.x:p.x-a0,y1-p.h,k>0?b1-p.z:p.z-b0); found.length=0; p.solid.getCapsuleTriangles(ask,found);
        for(const t of found){const o=spare(); for(const e of 'abc'){const f=t[e], u=p.x+k*f.x, w=-(p.z+k*f.z); o[e].set(s.x+u*s.c-w*s.s,f.y+p.h,-(s.y+u*s.s+w*s.c))} out.push(o)}}}},
  floor(x,z,top,low){let best=null; for(const s of sites){if(Math.hypot(x-s.mx,-z-s.my)>s.r)continue; local(s,x,-z,q2); const u=q2[0], w=-q2[1]; for(const p of s.pieces){const b=p.box; if(b[0]>u||b[3]<u||b[2]>w||b[5]<w||b[1]>top||b[4]<(best??low))continue; const y=p.solid.floor(p.k*(u-p.x),p.k*(w-p.z),top-p.h,(best??low)-p.h); if(y!==null&&(best===null||y+p.h>best))best=y+p.h}} return best}};
// a closed door pushes you back, like a parked car. lockedOnly is for guide.js, which can open unlocked doors
export function block(x,y,z,r,lockedOnly=false){if(!loaded)return null; let s=bar; if(lockedOnly){s=null; for(let i=0;i<sites.length;i++)if(sites[i].kind==='bar'&&away(sites[i],x,-z)<1){s=sites[i]; break}} if(!s)return null; local(s,x,-z,q2);
  for(let i=0;i<doors.length;i++){const d=doors[i]; if((lockedOnly?!d.lock:d.t>=SHUT)||Math.abs(d.z-y)>1.4)continue; const a=Math.max(d.u0,Math.min(q2[0],d.u1)), b=Math.max(d.v-.03,Math.min(q2[1],d.v+.03)), p=q2[0]-a, w=q2[1]-b, m=Math.hypot(p,w); if(m>=r)continue;
    let du,dv; if(m<1e-6){du=0; dv=(q2[1]<d.v?-1:1)*(r+.03-Math.abs(q2[1]-d.v))} else{const k=(r-m)/m; du=p*k; dv=w*k} return [du*s.c-dv*s.s,-(du*s.s+dv*s.c)]} return null}

// a: sc, cam, tree, data (what dorm.py wrote), files, model, dress, raise, warm, stream(names), crowd, seats(list), sound(door,'open'), refl(), still(root)
export function setup(a){app=a; D=a.data; if(!D)return;
  sites=D.bars.map(([n,...f],k)=>site('bar',n,k,f,69.2,15.65)); const [x,y,g,w,d,ways]=D.rest; sites.push(site('rest','R',5,[x,y,g],w,d));
  const shut=boxSolid([[0,1.5,34.3,15.65,-.1,14],[34.3,.6,69.2,15.65,-.1,14],...D.gates.map(([a,b,v,k])=>k<0?[a,v+.65,b,1.5,-.1,2.6]:[a,15.6,b,v-.65,-.1,2.6])]), rs=boxSolid([[-.15,-.15,w+.15,d+.15,-.1,4.5]]);
  const zEntry=(k,s,u,v,h)=>{const [X,Y]=world(s,u,v), q=[k,X,Y,h]; where_.set(k,q); return q};
  for(const s of sites){s.pieces=[piece(s.kind==='bar'?shut:rs)]; s.ways=s.kind==='bar'?D.gates.map(([a,b,v,k])=>[(a+b)/2,v-k*.65,b-a,k<0?0:180]):ways.map(([i,a,b])=>i===0?[(a+b)/2,-.14,b-a,0]:[w-(a+b)/2,d+.14,b-a,180]);
    if(s.kind==='rest')s.zRest=zEntry('dorm'+s.name+'rest',s,s.w/2,s.d/2,1.7);
    else{s.zRoom=[zEntry('dorm'+s.name+'room0',s,0,0,D.z[1]+1.6),zEntry('dorm'+s.name+'room1',s,0,0,D.z[1]+1.6)]; s.zHall=D.z.map((h,k)=>zEntry('dorm'+s.name+'hall'+k,s,35.4,9,h+1.6)); s.zArea=AREAS.map(([n,a0,b0,a1,b1])=>zEntry('dorm'+s.name+n,s,(a0+a1)/2,Math.max(b0,1)/2+b1/2,D.z[0]+1.6)); s.zUp=[1,2,3].map(k=>UP.map(([n,a0,b0,a1,b1])=>zEntry('dorm'+s.name+n+k,s,(a0+a1)/2,Math.max(b0,1)/2+b1/2,D.z[k]+1.6)))}}
  a.tree.annex.push(annex);
  // the ways in, as dark glass
  const n=sites.reduce((s,q)=>s+q.ways.length,0); plugs=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({color:'#1c2124',roughness:.14}),n); plugs.frustumCulled=false; plugs.name='dorm ways'; a.sc.add(plugs); glass()}
function glass(){let i=0; const m=new THREE.Matrix4(), k=new THREE.Matrix4(); for(const s of sites)for(const [u,v,w,t] of s.ways){matrix(s,u,v,1.3,t,m).multiply(k.makeScale(s.open?0:w,s.open?0:2.6,1)); plugs.setMatrixAt(i++,m)} plugs.instanceMatrix.needsUpdate=true}

// the ground of the residence runs on below the buildings, in the same height as their floors. where you see an inside, it is left out
export const HOLES={uHoleA:{value:[new THREE.Vector4(),new THREE.Vector4()]},uHoleB:{value:[new THREE.Vector4(),new THREE.Vector4()]}};   // corner and direction, then the size and how far the front of the longer half steps back
export const DIG={head:'uniform vec4 uHoleA[2],uHoleB[2];\n',cut:'if(abs(vW.y)<.3)for(int i=0;i<2;i++){vec2 d=vec2(vW.x,-vW.z)-uHoleA[i].xy, q=vec2(dot(d,uHoleA[i].zw),dot(d,vec2(-uHoleA[i].w,uHoleA[i].z))); if(q.x>(i>0?.02:.18)&&q.x<uHoleB[i].x-(i>0?.02:.12)&&q.y>(q.x<34.35?uHoleB[i].z:uHoleB[i].w)&&q.y<uHoleB[i].y)discard;}\n'};
// leaving pixels out costs every picture a little, so the ground only learns it once the inside is here
export const ground=[]; const shovel=()=>{for(const m of ground){m.defines={...m.defines,DIG:''}; m.needsUpdate=true}};
const unshovel=()=>{for(const m of ground)if(m.defines?.DIG!==undefined){const d={...m.defines}; delete d.DIG; m.defines=d; m.needsUpdate=true}};
function dig(){for(let i=0;i<2;i++){const s=i?sites[5]:bar, b=HOLES.uHoleB.value[i]; if(!s?.open){b.set(0,0,0,0); continue} HOLES.uHoleA.value[i].set(s.x,s.y,s.c,s.s); i?b.set(s.w,s.d,0,0):b.set(s.w,15.6,1.55,.66)}}

// ---------------------------------------------------------------- arriving
export const ready=()=>loaded, wants=n=>!/^(light|night):(room|dorm)$/.test(n)||loaded;   // the light of the inside comes with the inside
let next=0; function maybe(x,y,now){if(loading||!D||now<next||!app.go())return; next=now+500; if(sites.some(s=>away(s,x,y)<NEAR))load().catch(e=>{next=now+2e4; app.fail(e)})}
// everything is made on the side first, and counts only once all of it has worked. otherwise the next try starts from nothing
export async function load(){if(loading)return; loading=true; const made={P:{},parts:{},rooms:[],doors:[],glass:[],scene:null,root:null,sheet:null,ink:null}; try{await make(made)}catch(e){scrap(made); loading=false; throw e}
  Object.assign(P,made.P); Object.assign(parts,made.parts); rooms.push(...made.rooms); doors.push(...made.doors); GL.push(...made.glass); sheet=made.sheet; ink=made.ink; for(const s of sites)s.pieces=made.pieces[s.kind]; app.sc.add(made.root); loaded=true; app.done?.()}
// the pictures stay, they belong to files.js
function scrap({scene,root,glass,sheet}){const free=o=>{if(!o.isMesh)return; o.geometry.dispose(); for(const m of [o.material].flat())m.dispose(); if(o.isInstancedMesh)o.dispose()}; root?.traverse(free); scene?.traverse(free); for(const m of glass)m.dispose(); sheet?.dispose()}
async function make(made){const {P,parts,rooms,doors}=made, F=app.files, [glb,col]=await Promise.all([F.get('dorm').then(F.unzip),F.get('dormcol').then(F.unzip)]), g=await app.model(glb), C=JSON.parse(new TextDecoder().decode(col)), root=made.root=new THREE.Group(); root.name='dorm'; made.scene=g.scene; app.dress(g.scene);
  for(const o of [...g.scene.children])app.raise(o);
  const by={}; g.scene.traverse(o=>{if(!o.isMesh)return; let p=o; while(p.parent&&p.parent!==g.scene)p=p.parent; const n=/^6[_ ](\w+)\|/.exec(p.name)?.[1]; if(n){o.castShadow=false; (by[n]??=[]).push(o)}});
  const plain=(n,z=0)=>{const q=new THREE.Group(); q.visible=false; q.position.y=z; for(const o of by[n]??[]){const m=new THREE.Mesh(o.geometry,o.material); m.receiveShadow=false; q.add(m)} return q};
  const many=(n,max)=>{const L=(by[n]??[]).map(o=>{const m=new THREE.InstancedMesh(o.geometry,o.material,max); m.frustumCulled=false; m.count=0; m.receiveShadow=false; m.userData.tint=/^(o_d_tintc?$|img:o_d_swirl)/.test(o.material.name); if(m.userData.tint)m.setColorAt(0,new THREE.Color(1,1,1)); return m}); L.forEach(m=>root.add(m)); return L};
  const Z=D.z; parts.bar=new THREE.Group(); parts.floor=[plain('Ground'),...[1,2,3].map(k=>plain('Floor',Z[k]))]; parts.stair=[null,plain('Stair',Z[1]),plain('Stair',Z[2]),plain('Top',Z[3])]; parts.bar.add(...parts.floor,...parts.stair.slice(1)); parts.rest=plain('Rest'); parts.room=[many('RoomA',MOST),many('RoomB',MOST)]; parts.door=many('Door',63); root.add(parts.bar,parts.rest);
  for(const n in C)P[n]={...C[n],solid:shapeSolid(C[n])};
  // rooms and doors, in metres of a bar. they are the same in all five
  const gone=(k,i)=>D.gone.some(([a,b])=>a===k&&b===i);
  for(let k=1;k<4;k++)D.slots.forEach(([kind,x,y],i)=>{const [w,d,at]=D.size[kind], s=kind?-1:1, r={k,i,kind,x,y,z:Z[k],box:[Math.min(x,x+s*w),Math.min(y,y+s*d),Math.max(x,x+s*w),Math.max(y,y+s*d)],gone:gone(k,i)}, u=x+s*at, v=y+s*(d+.065);
    r.d={dorm:true,man:true,k:'swing',room:r,z:Z[k],u,v,u0:Math.min(u,u+s*.9),u1:Math.max(u,u+s*.9),turn:kind?180:0,t:0,on:false,lock:r.gone,c:[0,0,0],b:[0,0,Z[k],0,0,Z[k]+2.1],n:rooms.length}; rooms.push(r); doors.push(r.d)});
  const S=[piece(P.Ground.solid),piece(P.Stair.solid,0,0,Z[1]),piece(P.Stair.solid,0,0,Z[2]),piece(P.Top.solid,0,0,Z[3]),...[1,2,3].map(k=>piece(P.Floor.solid,0,0,Z[k])),...rooms.filter(r=>!r.gone).map(r=>piece(P[r.kind?'RoomB':'RoomA'].solid,r.x,r.y,r.z,!!r.kind))].filter(Boolean);
  plates(made); if(app.mirrors)glasses(made);
  await app.stream(['room','dorm']); await app.warm(root); shovel(); try{await app.warmGround(ground)}catch(e){unshovel(); throw e} made.pieces={bar:S,rest:[piece(P.Rest.solid)]}}

// ---------------------------------------------------------------- the number beside each door, on the colour of the room
let sheet=null, ink=null; function plates(made){const {rooms,parts}=made, W=8, n=rooms.length, pos=[], uv=[], idx=[], nor=[]; rooms.forEach((r,i)=>{const s=r.kind?-1:1, u=r.kind?r.d.u0-.2:r.d.u-.2, v=r.d.v+s*.071, a=i%W, b=Math.floor(i/W), h=r.z+1.55; for(const [p,q] of [[-1,-1],[1,-1],[1,1],[-1,1]]){pos.push(u-s*p*.12,h+q*.08,-v); nor.push(0,0,-s); uv.push((a+(p+1)/2)/W,1-(b+(1-q)/2)/W)} const k=i*4; idx.push(k,k+1,k+2,k,k+2,k+3)});
  const c=document.createElement('canvas'); c.width=1024; c.height=680; made.ink=c.getContext('2d'); const sheet=made.sheet=new THREE.CanvasTexture(c); sheet.colorSpace=THREE.SRGBColorSpace; sheet.anisotropy=4;
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setIndex(idx); parts.plates=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:sheet,side:THREE.DoubleSide,color:'#cfcac2'})); parts.plates.frustumCulled=false; parts.plates.visible=false; parts.bar.add(parts.plates); void n}
export const number=r=>`${bar?.name??''}${r.k}${String(r.i+1).padStart(2,'0')}`;
function letter(){const W=8, w=ink.canvas.width/W, h=ink.canvas.height/W; ink.textAlign='center'; ink.textBaseline='middle'; rooms.forEach((r,i)=>{const x=i%W*w, y=Math.floor(i/W)*h; ink.fillStyle=TINTS[colour(bar.k,r.k,r.i)]; ink.fillRect(x,y,w,h); ink.fillStyle='rgba(15,17,19,.55)'; ink.fillRect(x,y+h-h*.1,w,h*.1); ink.fillStyle='#fff'; ink.font=`700 ${h*.52}px Quicksand,system-ui,sans-serif`; ink.fillText(number(r),x+w/2,y+h*.48)}); sheet.needsUpdate=true}

// ---------------------------------------------------------------- mirrors that really mirror. the two that are nearest, and only on a fast machine
const GL=[]; let own=false; function glasses({root,glass}){for(let i=0;i<2;i++){const m=new Reflector(new THREE.PlaneGeometry(1,1),{textureWidth:1024,textureHeight:640,clipBias:0,color:0xe6ecec}), q=m.getReflectionCamera(app.cam).layers; q.enable(LAYER); q.enable(SELF); const show=m.onBeforeRender; m.onBeforeRender=(R,s,c)=>{if(c!==app.cam)return; for(const o of GL)o.visible=false; app.calmly(()=>show.call(m,R,s,c)); for(const o of GL)o.visible=o.userData.on}; m.matrixAutoUpdate=false; m.visible=false; glass.push(m); root.add(m)}}
const M1=new THREE.Matrix4(), M2=new THREE.Matrix4(), M3=new THREE.Matrix4(), cand=[], SAMPLE=[-.42,0,.42]; let nc=0;
function offer(s,list,u,v,z,turn,cu,cv){if(!list)return; const k=turn?-1:1, eye=app.cam.position; for(let j=0;j<list.length;j++){const [x,y,h,w,t,deg]=list[j], a=u+k*x, b=v+k*y, g=(deg+turn)*D2R, cg=Math.cos(g), sg=Math.sin(g), du=cu-a, dv=cv-b, n=du*cg+dv*sg, d=Math.hypot(Math.max(0,Math.abs(-du*sg+dv*cg)-w/2),n); if(n<.02||d>9)continue;
  world(s,a,b,w2); mSp.center.set(w2[0],z+h,-w2[1]); mSp.radius=Math.hypot(w,t)*.52; if(!mFr.intersectsSphere(mSp))continue;
  let seen_=false; const off=Math.min(.03,n*.5); for(let e=0;e<3;e++){const f=SAMPLE[e]*w; world(s,a+cg*off-sg*f,b+sg*off+cg*f,w2); mB.set(w2[0],z+h,-w2[1]); if(!app.tree.blocked(eye,mB)){seen_=true; break}} if(!seen_)continue;
  const c=cand[nc]??={}; nc++; c.s=s; c.d=d; c.a=a; c.b=b; c.h=z+h; c.w=w; c.t=t; c.deg=deg+turn}}
function shine(cu,cv){nc=0; own=false; if(!GL.length)return; const on=app.refl(); if(on){mFr.setFromProjectionMatrix(mPm.multiplyMatrices(app.cam.projectionMatrix,app.cam.matrixWorldInverse.copy(app.cam.matrixWorld).invert())); if(bar&&level===0)offer(bar,P.Ground.mirrors,0,0,0,0,cu,cv); for(let i=0;i<seen.length;i++){const r=seen[i]; offer(bar,P[r.kind?'RoomB':'RoomA'].mirrors,r.x,r.y,r.z,r.kind?180:0,cu,cv)}}
  for(let j=0;j<GL.length;j++){const m=GL[j]; let b=null; for(let i=0;i<nc;i++)if(cand[i].d<(b?.d??99))b=cand[i]; m.visible=m.userData.on=!!b; if(!b)continue; matrix(b.s,b.a,b.b,b.h,b.deg+90,m.matrix).multiply(M3.makeScale(b.w,b.t,1)); m.matrixWorld.copy(m.matrix); own||=b.d<5; b.d=100}}
export const mirror=()=>own, hush=on=>{for(const m of GL)m.visible=!on&&!!m.userData.on};   // not in the pictures of the surroundings

// ---------------------------------------------------------------- every frame, before the picture
const eq=(a,b)=>{if(a.length!==b.length)return false; for(let i=0;i<a.length;i++)if(a[i]!==b[i])return false; return true}, paint=new THREE.Color(), list=[]; let sat=false, satBar=null, satLevel=-1, satRest=null; const chairs=new Map();
function furnish(){for(const kind of [0,1]){const L=parts.room[kind]; let n=0; for(const r of seen){if(r.kind!==kind)continue; matrix(bar,r.x,r.y,r.z,kind?180:0,M1); paint.set(TINTS[colour(bar.k,r.k,r.i)]); for(const m of L){m.setMatrixAt(n,M1); if(m.userData.tint)m.setColorAt(n,paint)} n++} for(const m of L){m.count=n; m.instanceMatrix.needsUpdate=true; if(m.userData.tint)m.instanceColor.needsUpdate=true}}}
function swing(d){matrix(bar,d.u,d.v,d.z,d.turn-OPEN/D2R*d.t*d.t*(3-2*d.t),M2); for(const m of parts.door){m.setMatrixAt(d.n,M2); m.instanceMatrix.needsUpdate=true}}
function move(){matrix(bar,0,0,0,0,parts.bar.matrix); parts.bar.matrixAutoUpdate=false; parts.bar.updateMatrixWorld(true); for(const d of doors){d.t=0; d.on=false; const a=world(bar,(d.u0+d.u1)/2,d.v); d.c=[a[0],a[1],d.z]; swing(d)} for(const m of parts.door)m.count=doors.length; letter(); seen.length=0; sat=false}
function seats(){if(sat&&bar===satBar&&level===satLevel&&rest===satRest)return; sat=true; satBar=bar; satLevel=level; satRest=rest; const o=[], put=(s,L,u,v,z,turn)=>{const k=turn?-1:1; for(const [x,y,f,h,deg,kind] of L??[]){const [X,Y]=world(s,u+k*x,v+k*y); const id=`${X.toFixed(1)},${Y.toFixed(1)},${(z+f).toFixed(1)}`; let c=chairs.get(id); if(!c)chairs.set(id,c={x:X,y:Y,z:z+f,h,off:0,kind,yaw:(deg+turn+s.deg-90)*D2R,now:''}); o.push(c)}}; if(bar&&level>=0){put(bar,P[level?'Floor':'Ground'].seats,0,0,D.z[level],0); if(level===1||level===2)put(bar,P.Stair.seats,0,0,D.z[level],0); for(const r of seen)put(bar,P[r.kind?'RoomB':'RoomA'].seats,r.x,r.y,r.z,r.kind?180:0)} if(rest)put(rest,P.Rest.seats,0,0,0,0); app.seats(o)}
// foot: where you stand. auto: walking to somebody, so doors open by themselves. lift: fists.low(), so falling in a fight does not hide your floor
export function tick(dt,foot,auto,lift=0){if(!D)return; const c=app.cam.position, x=c.x, y=-c.z, z=c.y; maybe(x,y,performance.now()); if(!loaded)return;
  let b=null, best=1e9; for(let i=0;i<sites.length;i++){const s=sites[i]; if(s.kind!=='bar')continue; const d=away(s,x,y)-(s===bar?4:0); if(d<best){best=d;b=s}} if(b!==wasBar){wasBar=bar=b; move()}
  const r=sites[5]; local(bar,x,y,cam_); const u=cam_[0], v=cam_[1], inn=u>-.1&&u<bar.w+.1&&v>.5&&v<15.7&&z<13.5, k=inn?floorOf(z+lift-1.2):-1; level=k;
  local(r,x,y,q2); const inRest=q2[0]>-.2&&q2[0]<r.w+.2&&q2[1]>-.2&&q2[1]<r.d+.2&&z<4.5, near=!inRest&&(inn||best<SHOW), core=inn&&u>26&&u<37&&v<11.5;
  for(let i=0;i<parts.floor.length;i++)parts.floor[i].visible=i===k||core&&Math.abs(i-k)<2||!inn&&!i&&near;
  for(let i=1;i<parts.stair.length;i++)parts.stair[i].visible=inn&&(i===k||core);
  parts.plates.visible=k>0; for(let i=0;i<parts.door.length;i++)parts.door[i].visible=k>0;
  rest=!inn&&(inRest||away(r,x,y)<SHOW&&z<8)?r:null; parts.rest.visible=!!rest; if(rest&&!parts.rest.userData.set){matrix(r,0,0,0,0,parts.rest.matrix); parts.rest.matrixAutoUpdate=false; parts.rest.updateMatrixWorld(true); parts.rest.userData.set=true}
  const key=(near?bar.k+1:0)|(rest?16:0); if(key!==plugKey){plugKey=key; for(let i=0;i<sites.length;i++){const s=sites[i]; s.open=s===bar&&near||s===rest} glass(); dig()}
  // doors: yours, and those somebody else walks through
  if(near)for(let i=0;i<doors.length;i++){const d=doors[i]; if(d.k&&Math.abs(d.z-foot[2])>5&&!d.t)continue; const m=Math.hypot(foot[0]-d.c[0],foot[1]-d.c[1]), same=Math.abs(foot[2]-d.z)<1.4; if(d.on&&(m>5||!same))d.on=false; if(auto&&same&&m<1.1&&!d.lock)d.on=true; const go=d.on||!d.lock&&app.crowd.near(d.c,.95), t=Math.max(0,Math.min(1,d.t+(go?1:-1)*dt/.55)); if(t===d.t)continue; if(!d.t)app.sound(d,'open'); else if(!t)app.sound(d,'shut'); d.t=t; swing(d)}
  // rooms you can look into
  list.length=0; if(inn&&k>0){for(let i=0;i<rooms.length;i++){const q=rooms[i]; if(q.k!==k||q.gone)continue; const w=q.box; if(u>w[0]-.15&&u<w[2]+.15&&v>w[1]-.2&&v<w[3]+.2)list.unshift(q); else if(q.d.t>0)list.push(q)} if(list.length>MOST)list.length=MOST} if(!eq(list,seen)){seen.length=0; for(let i=0;i<list.length;i++)seen.push(list[i]); furnish(); sat=false}
  shine(u,v); if(rest&&!inn)own=false; seats()}

// ---------------------------------------------------------------- what app2.js asks
export function nearDoor(x,y,z,most){if(!bar||level<1)return null; let b=null; mA.set(x,z+1.1,-y); for(let i=0;i<doors.length;i++){const d=doors[i]; if(Math.abs(z-d.z)>=1)continue; const q=Math.hypot(x-d.c[0],y-d.c[1]); if(q>=most)continue; mB.set(d.c[0],d.z+1.1,-d.c[1]); if(app.tree.blocked(mA,mB))continue; most=q; b=d} return b}
export const toggle=d=>{if(!d.lock)d.on=!d.on};
// the door a ray hits, for a click
export function pick(ray,far){if(!bar||level<1)return null; const o=ray.origin; local(bar,o.x,-o.z,p2); const u=p2[0], v=p2[1], dx=ray.direction.x, dy=-ray.direction.z, du=dx*bar.c+dy*bar.s, dv=-dx*bar.s+dy*bar.c; let b=null; for(let i=0;i<doors.length;i++){const d=doors[i]; if(d.room.k!==level||d.t>.5||Math.abs(dv)<1e-4)continue; const t=(d.v-v)/dv, h=o.y+ray.direction.y*t-d.z, a=u+du*t; if(t>0&&t<far&&h>0&&h<2.1&&a>d.u0&&a<d.u1){mB.copy(o).addScaledVector(ray.direction,Math.max(0,t-.02)); if(app.tree.blocked(o,mB))continue; far=t; b=d}} return b}
// each big room has its own surroundings, for things that shine: name, from u, from v, to u, to v
const AREAS=[['gym',0,0,27,8.4],['lobby',34.4,0,46.5,7.5],['study',46.6,0,69.2,7.5],['cinema',0,10.4,12,16],['games',12,10.4,23.7,16],['lounge',23.7,10.4,34.3,18],['laundry',34.4,10.4,43.05,16],['prayer',43.1,10.4,51.5,16],['kitchen',51.5,10.4,69.2,16]], UP=[['common',34.4,0,46.5,7.5],['reading',23.7,10.4,34.3,16]], where_=new Map();
export const spot=n=>where_.get(n);
export function zone(x,y,z){if(!loaded)return null;
  if(rest){local(rest,x,y,z2); if(z2[0]>-.05&&z2[0]<rest.w+.05&&z2[1]>-.05&&z2[1]<rest.d+.05&&z<4)return rest.zRest}
  if(!bar||z>13.6)return null; local(bar,x,y,z2); const u=z2[0], v=z2[1], k=floorOf(z-1.2);
  if(!k&&z<2.7)for(let i=0;i<D.gates.length;i++){const g=D.gates[i]; if(u>g[0]&&u<g[1]&&(g[3]<0?v>g[2]&&v<2:v<g[2]&&v>14))return D.gates[0][0]-1<u?bar.zArea[1]:bar.zArea[5]}
  if(u<0||u>bar.w||v<.55||v>15.65)return null;
  for(let i=0;i<seen.length;i++){const r=seen[i], w=r.box; if(u>w[0]&&u<w[2]&&v>w[1]&&v<w[3]){const q=bar.zRoom[r.kind]; world(bar,r.kind?r.x-1.9:r.x+1.7,r.kind?r.y-2.3:r.y+2.9,w2); q[1]=w2[0]; q[2]=w2[1]; q[3]=r.z+1.6; return q}}
  const A=k?UP:AREAS, Z=k?bar.zUp[k-1]:bar.zArea; for(let i=0;i<A.length;i++){const a=A[i]; if(u>a[1]&&u<a[3]&&v>a[2]&&v<a[4])return Z[i]}
  return bar.zHall[k]}
// what the page calls the place you are in
export function name(x,y,z){const q=zone(x,y,z+1.6); if(!q)return null; if(q===sites[5]?.zRest)return 'Restaurant of the residence'; const k=floorOf(z+.4); return `Residence ${bar.name}, `+(k>0?'floor '+k:'ground floor')}
export const debug={get app(){return app},get mirrors(){return GL},get sites(){return sites},get rooms(){return rooms},get doors(){return doors},get bar(){return bar},get level(){return level},get seen(){return seen},parts,world:(n,u,v,z=0)=>{const s=sites.find(q=>q.name===n); return [...world(s,u,v),z]},turn:n=>sites.find(q=>q.name===n).deg,local:(n,x,y)=>local(sites.find(q=>q.name===n),x,y,[0,0])};
