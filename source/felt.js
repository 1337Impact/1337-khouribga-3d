// The pool and football tables near you, with balls that roll and fall, a cue, and rods that turn. play.js says where everything is, and app2.js calls tick() in every picture.
// Far away a table keeps the still model of furn.py. Near you this file draws it again, whether somebody plays or not. The sizes copy furn.py, pool.js and foos.js.
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import * as pool from './pool.js'; import * as foos from './foos.js';
const NEAR=11, CLOTH=.83, RAIL=.884, NOSE=.036, FIELD=.875, ROD=.95, TOP=.948, FALL=.45;   // metres: from how near you see it, and the heights of the cloth, the rail, the edge of a cushion over the cloth, the football field, its rods and its frame. then the seconds a ball falls
let cam=null, tables=[]; const group=new THREE.Group(), M=new THREE.Matrix4(), Q=new THREE.Quaternion(), E=new THREE.Euler(), P=new THREE.Vector3(), ONE=new THREE.Vector3(1,1,1), AX=new THREE.Vector3();
// shapes in the space of furn.py: x, y and z up
const mid=(g,x0,y0,x1,y1,z0,z1)=>g.translate((x0+x1)/2,(z0+z1)/2,-(y0+y1)/2), box=(x0,y0,x1,y1,z0,z1)=>mid(new THREE.BoxGeometry(x1-x0,z1-z0,y1-y0),x0,y0,x1,y1,z0,z1), soft=(x0,y0,x1,y1,z0,z1,r=.006)=>mid(new RoundedBoxGeometry(x1-x0,z1-z0,y1-y0,3,r),x0,y0,x1,y1,z0,z1);
const disc=(x,y,z,r)=>new THREE.CircleGeometry(r,28).rotateX(-Math.PI/2).translate(x,z,-y), ring=(x,y,z,a,b)=>new THREE.RingGeometry(a,b,48).rotateX(-Math.PI/2).translate(x,z,-y), join=L=>mergeGeometries(L.map(g=>{const o=g.index?g.toNonIndexed():g; for(const n in o.attributes)if(!/^(position|normal|uv)$/.test(n))o.deleteAttribute(n); return o})), S=[-1,1], both=(a,f)=>a.flatMap(k=>f(k));
const round=(P_,w,h,r)=>{P_.moveTo(-w+r,-h); P_.lineTo(w-r,-h); P_.absarc(w-r,-h+r,r,-Math.PI/2,0); P_.lineTo(w,h-r); P_.absarc(w-r,h-r,r,0,Math.PI/2); P_.lineTo(-w+r,h); P_.absarc(-w+r,h-r,r,Math.PI/2,Math.PI); P_.lineTo(-w,-h+r); P_.absarc(-w+r,-h+r,r,Math.PI,Math.PI*1.5); return P_};
// a frame with a hole, like the rail of a table. bevel makes its edges round
const frame=(w,h,r,iw,ih,z0,z1,bevel=.005)=>{const s=round(new THREE.Shape(),w-bevel,h-bevel,r); s.holes.push(round(new THREE.Path(),iw+bevel,ih+bevel,.004)); return new THREE.ExtrudeGeometry(s,{depth:z1-z0-2*bevel,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,curveSegments:8}).rotateX(-Math.PI/2).translate(0,z0+bevel,0)};
export const debug={get tables(){return tables},group};

// ---------------------------------------------------------------- the light
// two soft lamps seem to hang over every table. the shader works them out for these materials alone, so nothing else on the campus gets slower: how they light a surface, how a glossy one mirrors them, and the shadows of balls and cue on the cloth
const HEAD=`varying vec3 vP_,vW_,vX_,vZ_; uniform float uGain,uGloss;
float h_(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n_(vec2 p){vec2 i=floor(p),f=fract(p); f*=f*(3.-2.*f); return mix(mix(h_(i),h_(i+vec2(1,0)),f.x),mix(h_(i+vec2(0,1)),h_(i+vec2(1,1)),f.x),f.y);}
const float LY=1.98;
#ifdef CLOTH_
uniform vec3 uBall[16]; uniform vec4 uCue;
float cover_(vec3 p,vec2 l){float o=1.; for(int i=0;i<16;i++){if(uBall[i].z<=0.)continue; float r=uBall[i].z; vec2 c=uBall[i].xy; c+=(c-l)*r/(LY-p.y-r); float d=length(p.xz-c); o*=1.-.62*(1.-smoothstep(r*.35,r*1.75,d));} return o;}
#endif
`, LIGHT=`{vec3 wn=inverseTransformDirection(normal,viewMatrix), wv=normalize(cameraPosition-vW_), n=vec3(dot(wn,vX_),wn.y,dot(wn,vZ_)), v=vec3(dot(wv,vX_),wv.y,dot(wv,vZ_)), r=reflect(-v,n); float e=0., s=0., ao=1.;
#ifdef CLOTH_
for(int i=0;i<16;i++)if(uBall[i].z>0.)ao*=1.-.6*(1.-smoothstep(0.,uBall[i].z*1.15,length(vP_.xz-uBall[i].xy)));
{vec2 a=uCue.xy,b=uCue.zw,d=b-a; float l=dot(d,d); if(l>.0001){float t=clamp(dot(vP_.xz-a,d)/l,0.,1.); ao*=1.-.42*(1.-smoothstep(.002,.012+.03*t,length(vP_.xz-a-d*t)));}}
#endif
for(int k=0;k<2;k++){vec2 l=vec2(0.,k==0?-.62:.62); vec3 d=vec3(l.x-vP_.x,LY-vP_.y,l.y-vP_.z); float q=length(d); d/=q; float g=max(dot(n,d)*.85+.15,0.)*max(d.y,0.)/(q*q);
#ifdef CLOTH_
g*=cover_(vP_,l);
#endif
e+=g; if(r.y>.02){vec2 m=abs(vP_.xz+r.xz*(LY-vP_.y)/r.y-l); s+=(1.-smoothstep(.10,.10+uSoft,m.x))*(1.-smoothstep(.40,.40+uSoft,m.y));}}
diffuseColor.rgb*=ao; float f=.045+.955*pow(1.-clamp(dot(n,v),0.,1.),5.); totalEmissiveRadiance+=diffuseColor.rgb*e*uGain*vec3(1.,.965,.9)+s*f*uGloss*vec3(1.,.97,.92);}
`;
// what: '' plain, 'cloth' with fibres and shadows, 'field' with the stripes of a mown field, 'wood', 'ball' with the pictures of the balls
const TINT={'':'',cloth:`{float w=fwidth(vP_.x)+fwidth(vP_.z), k=1.-smoothstep(.0008,.004,w); diffuseColor.rgb*=1.+.10*(n_(vP_.xz*vec2(1700.,900.))-.5)*k+.16*(n_(vP_.xz*vec2(420.,260.))-.5)*k+.09*(n_(vP_.xz*9.)-.5);}`,
  field:`{float k=smoothstep(-.02,.02,sin((vP_.z+.08)*19.635)); diffuseColor.rgb*=mix(.86,1.08,k)*(1.+.07*(n_(vP_.xz*600.)-.5));}`,
  wood:`{vec2 q=vec2(vUv_.x*24.,vUv_.y*5.); float g=n_(q*vec2(1.,.6)+n_(q*.7)*2.); diffuseColor.rgb*=.78+.34*g+.12*(n_(q*vec2(9.,1.))-.5);}`,
  ball:`diffuseColor.rgb*=texture2D(uSkin,(vTile_+vec2(fract(vUv_.x)*.98+.01,vUv_.y*.98+.01))*.25).rgb;`};
function dye(m,what,o){const own={uGain:{value:o.gain??1},uGloss:{value:o.gloss??0},uSoft:{value:o.soft??.03},...(o.u??{})}; m.defines={...m.defines,...(o.u?.uBall&&{CLOTH_:1})};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,own); s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP_,vW_,vX_,vZ_; varying vec2 vUv_,vTile_;'+(what==='ball'?' attribute vec2 tile;':'')).replace('#include <project_vertex>',`#include <project_vertex>
vec4 p_=vec4(transformed,1.);
#ifdef USE_INSTANCING
p_=instanceMatrix*p_;
#endif
vP_=p_.xyz; vW_=(modelMatrix*p_).xyz; vX_=normalize((modelMatrix*vec4(1.,0.,0.,0.)).xyz); vZ_=normalize((modelMatrix*vec4(0.,0.,1.,0.)).xyz); vUv_=uv; vTile_=${what==='ball'?'tile':'vec2(0.)'};`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vUv_,vTile_; uniform float uSoft;'+(what==='ball'?' uniform sampler2D uSkin;':'')+'\n'+HEAD).replace('#include <color_fragment>','#include <color_fragment>\n'+TINT[what]).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+LIGHT)}; m.customProgramCacheKey=()=>'felt'+what; return m}
const paint=(color,rough=.4,o={},what='')=>dye(new THREE.MeshStandardMaterial({color,roughness:rough,metalness:o.metal??0,side:o.side??THREE.FrontSide}),what,o);

// the fifteen balls and the white one as pictures, wrapped around the ball. the numbers stand on two sides
const TONE=['','#f0b515','#1a3f9c','#cf2027','#5a2a82','#e8641b','#06402a','#7c1d22','#101012'];
function skins(size){const c=document.createElement('canvas'); c.width=size*4; c.height=size*2; const g=c.getContext('2d'), w=size, h=size/2; for(let i=0;i<16;i++){const x=i%4*w, y=Math.floor(i/4)*h, col=TONE[i>8?i-8:i]; g.save(); g.beginPath(); g.rect(x,y,w,h); g.clip(); g.fillStyle='#f6f0df'; g.fillRect(x,y,w,h);
    if(i===0){g.fillStyle='#c8282c'; for(const u of [0,.25,.5,.75,1]){g.beginPath(); g.arc(x+u*w,y+h/2,h*.045,0,7); g.fill()} for(const v of [0,1])g.fillRect(x,y+v*h-h*.035,w,h*.07)} else{g.fillStyle=col; if(i<9)g.fillRect(x,y,w,h); else g.fillRect(x,y+h*.24,w,h*.52);
      for(const u of [.25,.75]){g.fillStyle='#f6f0df'; g.beginPath(); g.arc(x+u*w,y+h/2,h*.17,0,7); g.fill(); g.fillStyle='#141414'; g.font=`700 ${h*(i>9?.19:.23)}px Quicksand,Arial,sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(String(i),x+u*w,y+h*.51)}} g.restore()}
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.flipY=false; t.anisotropy=8; return t}
// a football of the table: white with dark patches
function patches(){const c=document.createElement('canvas'); c.width=128; c.height=64; const g=c.getContext('2d'); g.fillStyle='#f4f1e6'; g.fillRect(0,0,128,64); g.fillStyle='#2b2d31'; for(const [u,v] of [[.1,.5],[.3,.3],[.5,.55],[.7,.28],[.9,.6],[.3,.75],[.7,.78]]){g.beginPath(); g.ellipse(u*128,v*64,7,5.5,0,0,7); g.fill()} g.fillRect(0,0,128,4); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t}
function smudge(){const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), a=g.createRadialGradient(32,32,2,32,32,32); a.addColorStop(0,'rgba(0,0,0,.75)'); a.addColorStop(.5,'rgba(0,0,0,.34)'); a.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=a; g.fillRect(0,0,64,64); return new THREE.CanvasTexture(c)}

// lods: how app2.js draws the furniture. lean: a phone, where pictures have to be small
export function setup(o){cam=o.cam; const flat=(opacity)=>new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity,depthWrite:false});
  const X={white:paint('#e9e8e3',.28,{gain:.62,gloss:.9,soft:.25}),trim:paint('#141517',.35,{gain:.7,gloss:.8,soft:.2}),edge:u=>paint('#174f35',.95,{gain:1.35,u},'cloth'),cloth:u=>paint('#1b5f40',.96,{gain:1.35,u},'cloth'),leather:paint('#0b0a0a',.7,{gain:.3,gloss:.3,soft:.3,side:THREE.DoubleSide}),pit:new THREE.MeshBasicMaterial({color:'#020202'}),line:paint('#bfe3c6',.9,{gain:1}),pearl:paint('#f3efe2',.2,{gain:.9,gloss:1}),
    ball:paint('#ffffff',.09,{gain:1.25,gloss:7,u:{uSkin:{value:skins(o.lean?256:512)}}},'ball'),wood:paint('#d7ac6c',.3,{gain:1,gloss:1.4,soft:.1},'wood'),butt:paint('#3a1c10',.22,{gain:1.1,gloss:2,soft:.08},'wood'),wrap:paint('#16181c',.75,{gain:1}),ivory:paint('#efe9d8',.3,{gain:1,gloss:1}),chalk:paint('#2e7fc2',.95,{gain:1.1}),brass:paint('#c79a3c',.25,{metal:1,gain:.5,gloss:5}),
    chrome:paint('#d4d8dc',.13,{metal:1,gain:.35,gloss:9,soft:.05}),black:paint('#17181b',.3,{gain:.8,gloss:1.2,soft:.15}),wall:paint('#2a2c30',.45,{gain:.9,gloss:.6,soft:.2}),field:u=>paint('#1f8c3f',.5,{gain:1.05,gloss:.6,soft:.3,u},'field'),mark:paint('#eef5ee',.5,{gain:1}),grip:paint('#101113',.55,{gain:1,gloss:.6,soft:.2}),men:[paint('#1f62c0',.22,{gain:1.15,gloss:2.2,soft:.08}),paint('#c9252b',.22,{gain:1.15,gloss:2.2,soft:.08})],skin:paint('#dcae86',.4,{gain:1.1,gloss:.8}),foot:paint('#f4f1e6',.3,{gain:1.2,gloss:3}),beads:[paint('#2f78d8',.2,{gain:1.1,gloss:3}),paint('#d8343a',.2,{gain:1.1,gloss:3})],
    smudge:new THREE.MeshBasicMaterial({map:smudge(),transparent:true,depthWrite:false,opacity:.8}),trail:new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}),aim:flat(.62),ghost:flat(.95)}; X.foot.map=patches();
  const G={billiard:poolShapes(),foosball:foosShapes()};
  tables=['billiard','foosball'].flatMap(n=>{const L=o.lods.find(g=>g.name===n); return L.m.map((m,i)=>{const on=L.on[i], t={name:n,m,inv:m.clone().invert(),at:new THREE.Vector3().setFromMatrixPosition(m),on,live:false,root:new THREE.Group()}; L.on[i]={get visible(){return on.visible&&!t.live}}; t.root.applyMatrix4(m); t.root.visible=false; group.add(t.root); (n==='billiard'?poolTable:foosTable)(t,G[n],X); return t})});
  return group}
const add=(t,g,m)=>{const o=new THREE.Mesh(g,m); o.receiveShadow=!m.transparent; t.root.add(o); return o}, many=(t,g,m,n)=>{const o=new THREE.InstancedMesh(g,m,n); o.frustumCulled=false; o.receiveShadow=!m.transparent; o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); t.root.add(o); return o};

// ---------------------------------------------------------------- pool
const HOLE=[[pool.W+.012,pool.H+.012,.0555],[pool.W+.024,0,.0465]], holes=[...both(S,x=>S.map(y=>[x*HOLE[0][0],y*HOLE[0][1],HOLE[0][2]])),...S.map(x=>[x*HOLE[1][0],0,HOLE[1][2]])];
// a cushion from a to b along one side. its nose hangs over the cloth, and its ends open towards the pockets
function cushion(a,b,at,out,ca,cb){const D=.0705, z=CLOTH+NOSE, lay=(u,d,h)=>out==='x'?[at+Math.sign(at)*d,h,-u]:[u,h,-(at+Math.sign(at)*d)], A=[lay(a,0,z),lay(b,0,z),lay(b+cb,D,RAIL-.002),lay(a-ca,D,RAIL-.002)], B=[lay(a,.012,CLOTH-.004),lay(b,.012,CLOTH-.004),lay(b+cb,D,CLOTH-.004),lay(a-ca,D,CLOTH-.004)], N=[lay(a,.0015,z-.007),lay(b,.0015,z-.007)], pos=[], c=new THREE.Vector3();
  for(const p of [...A,...B])c.add(P.fromArray(p)); c.divideScalar(8); const u=new THREE.Vector3(), v=new THREE.Vector3(), quad=(...q)=>{const p=q.map(k=>new THREE.Vector3(...k)), n=u.subVectors(p[1],p[0]).cross(v.subVectors(p[2],p[0])), m=p.reduce((s,k)=>s.add(k),new THREE.Vector3()).divideScalar(p.length).sub(c); if(n.dot(m)<0)p.reverse(); for(let i=1;i<p.length-1;i++)pos.push(...p[0].toArray(),...p[i].toArray(),...p[i+1].toArray())};
  quad(...A); quad(A[0],A[1],N[1],N[0]); quad(N[0],N[1],B[1],B[0]); quad(A[0],N[0],B[0],B[3],A[3]); quad(A[1],N[1],B[1],B[2],A[2]); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(pos.length/3*2),2)); g.computeVertexNormals(); return g}
// the leather behind a pocket, from the cloth up over the rail
function collar(x,y,r){const out=y?Math.atan2(Math.sign(y),Math.sign(x)):x>0?0:Math.PI, half=y?1.2:1.15, top=RAIL+.0012; return [new THREE.CylinderGeometry(r,r,top-CLOTH,24,1,true,out+Math.PI/2-half,half*2).translate(x,(top+CLOTH)/2,-y),new THREE.RingGeometry(r,r+(y?.036:.026),28,1,out-half,half*2).rotateX(-Math.PI/2).translate(x,top,-y)]}
function poolShapes(){const w=pool.W, h=pool.H, c=pool.CORNER, s=pool.SIDE;
  const bed=new THREE.Shape(); bed.moveTo(-w-.075,-h-.075); bed.lineTo(w+.075,-h-.075); bed.lineTo(w+.075,h+.075); bed.lineTo(-w-.075,h+.075); for(const [x,y,r] of holes){const p=new THREE.Path(); p.absarc(x,y,r,0,Math.PI*2,true); bed.holes.push(p)}
  const leg=()=>new THREE.LatheGeometry([[.062,0],[.075,.004],[.078,.03],[.07,.045],[.09,.3],[.118,.5],[.125,.56]].map(p=>new THREE.Vector2(...p)),24);
  return {white:join([frame(.7,1.3,.035,w+.07,h+.07,.55,RAIL,.007),...both(S,x=>S.map(y=>leg().translate(x*.52,0,-y*1.08)))]),trim:join([frame(.7025,1.3025,.036,.69,1.29,.782,.79,.002),box(-.66,-1.26,.66,1.26,.552,.56),...both(S,x=>S.map(y=>new THREE.CylinderGeometry(.072,.078,.022,24).translate(x*.52,.011,-y*1.08)))]),
    cloth:new THREE.ShapeGeometry(bed,24).rotateX(-Math.PI/2).translate(0,CLOTH,0),edge:join([...both(S,x=>[cushion(s,h-c,x*w,'x',.022,.062),cushion(-h+c,-s,x*w,'x',.062,.022)]),...S.map(y=>cushion(-w+c,w-c,y*h,'y',.062,.062))]),
    leather:join(holes.flatMap(([x,y,r])=>[new THREE.CylinderGeometry(r,r*.92,.13,28,1,true).translate(x,CLOTH-.065,-y),ring(x,y,CLOTH+.0009,r-.001,r+.0045),...collar(x,y,r)])),pit:join(holes.map(([x,y,r])=>disc(x,y,CLOTH-.128,r))),
    line:join([box(-w,pool.HEAD-.001,w,pool.HEAD+.001,CLOTH,CLOTH+.0004),disc(0,pool.FOOT,CLOTH+.0005,.005)]),pearl:join(both(S,x=>[-.885,-.59,-.295,.295,.59,.885].map(y=>disc(x*.675,y,RAIL+.0006,.0062))).concat(both(S,y=>[-.29,0,.29].map(x=>disc(x,y*1.275,RAIL+.0006,.0062)))))}}
const ball=new THREE.SphereGeometry(pool.R,32,22);
function poolTable(t,G,X){t.u={uBall:{value:Array.from({length:16},()=>new THREE.Vector3())},uCue:{value:new THREE.Vector4(0,0,0,0)}}; for(const k of ['white','trim','leather','pit','line','pearl'])add(t,G[k],X[k]); add(t,G.cloth,X.cloth(t.u)); add(t,G.edge,X.edge({uBall:{value:Array.from({length:16},()=>new THREE.Vector3())},uCue:{value:new THREE.Vector4(0,0,0,0)}}));
  const g=ball.clone(); g.setAttribute('tile',new THREE.InstancedBufferAttribute(Float32Array.from({length:32},(_,i)=>i%2?Math.floor((i>>1)/4):(i>>1)%4),2)); t.balls=many(t,g,X.ball,16); t.turn=Array.from({length:16},(_,i)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(i*2.4,i*1.7,i*.9))); t.fall=[];
  // the stick lies along -x with its tip at 0
  t.cue=new THREE.Group(); const rod=(r0,r1,a,b,m)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,b-a,18).rotateZ(-Math.PI/2).translate(-(a+b)/2,0,0),m); t.cue.add(o)}; rod(.0052,.0058,0,.007,X.chalk); rod(.0058,.006,.007,.03,X.ivory); rod(.006,.0098,.03,.74,X.wood); rod(.0101,.0101,.74,.752,X.brass); rod(.0099,.012,.752,.98,X.butt); rod(.0122,.0135,.98,1.24,X.wrap); rod(.0134,.0145,1.24,1.4,X.butt); rod(.0146,.013,1.4,1.42,X.grip); t.cue.visible=false; t.root.add(t.cue);
  const flat=(g,m)=>{const o=new THREE.Mesh(g,m); o.visible=false; o.renderOrder=3; t.root.add(o); return o}, long=new THREE.PlaneGeometry(1,.0036).rotateX(-Math.PI/2).translate(.5,0,0); t.line=flat(long,X.aim); t.next=flat(long,X.ghost); t.ghost=flat(new THREE.RingGeometry(pool.R-.003,pool.R,40).rotateX(-Math.PI/2),X.ghost); t.may=flat(new THREE.RingGeometry(pool.R*1.4,pool.R*1.58,40).rotateX(-Math.PI/2),X.ghost); balls(t,pool.rack())}
// L: sixteen places, or null for a ball in a pocket. with dt the balls roll on the way
export function balls(t,L,dt=0){const B=t.u.uBall.value; for(let i=0;i<16;i++){const q=L[i]; let y=CLOTH+pool.R, x=0, z=0; B[i].z=0;
    if(q){x=q.x??q[0]; z=-(q.y??q[1]); if(dt&&q.on){const l=Math.hypot(q.ux,q.uy); if(l>1e-4)t.turn[i].premultiply(Q.setFromAxisAngle(AX.set(-q.uy/l,0,-q.ux/l),Math.min(l*dt/pool.R,2.6))); if(q.w)t.turn[i].premultiply(Q.setFromAxisAngle(AX.set(0,1,0),clampTurn(q.w*dt/pool.R)))} B[i].set(x,z,pool.R)}
    else{const f=t.fall[i], s=f?(performance.now()-f.t)/1000:9; if(s<FALL){const k=Math.min(1,s/.12); x=f.x+(f.px-f.x)*k+f.vx*Math.min(s,.05); z=-(f.y+(f.py-f.y)*k+f.vy*Math.min(s,.05)); y-=Math.max(0,s-.02)**2*4.9*1.15; if(y<CLOTH-.1)y=-9} else y=-9}
    t.balls.setMatrixAt(i,M.compose(P.set(x,y,z),t.turn[i],ONE))} t.balls.instanceMatrix.needsUpdate=true}
const clampTurn=a=>Math.max(-2,Math.min(2,a));
// ball i went into a pocket at x,y
export function drop(t,i,x,y,vx,vy){let b=holes[0], d=9; for(const h of holes){const e=Math.hypot(h[0]-x,h[1]-y); if(e<d){d=e; b=h}} const l=Math.max(1,Math.hypot(vx,vy)/.5); t.fall[i]={x,y,px:b[0],py:b[1],vx:vx/l*.3,vy:vy/l*.3,t:performance.now()}}
export const falling=t=>t.fall.some(f=>f&&performance.now()-f.t<FALL*1000);
// the white side up, so a new rack looks tidy
export function tidy(t){t.fall=[]; t.turn.forEach((q,i)=>q.setFromEuler(E.set((i*7%5-2)*.35,Math.PI/2+(i*5%7-3)*.4,Math.PI/2,'YXZ')))}
// the stick behind the cue ball. x,y is the direction of the shot, back how far the tip is away from the ball, s and e where it hits. null puts it away
export function cue(t,c,x,y,back,s=0,e=0){t.cue.visible=!!c; const U=t.u.uCue.value; if(!c)return U.set(0,0,0,0); const up=.07, d=pool.R+back, side=e*pool.R*.5, cx=c[0]+y*side, cy=c[1]-x*side, h=CLOTH+pool.R+s*pool.R*.5+.002; t.cue.position.set(cx-x*d,h+Math.sin(up)*back,-(cy-y*d)); t.cue.quaternion.setFromEuler(E.set(0,Math.atan2(y,x),-up,'YZX')); U.set(cx-x*d,-(cy-y*d),cx-x*(d+.7),-(cy-y*(d+.7)))}
// a cue for somebody else, see stance.js. table is the first pool table, whose cue it copies
export function stick(){const o=tables.find(t=>t.cue).cue.clone(); o.visible=true; group.add(o); return o}
const HOLD={ball:new THREE.Vector3(),tip:new THREE.Vector3(),dir:new THREE.Vector3(),floor:CLOTH}, H0={p:new THREE.Vector3(),roll:0};
// where that cue is, in the space of the campus: its tip and where it points
export function hold(t,c,x,y,back,s=0,e=0){const side=e*pool.R*.5, up=.07, d=pool.R+back, h=CLOTH+pool.R+s*pool.R*.5+.002; HOLD.ball.set(c[0],CLOTH+pool.R,-c[1]).applyMatrix4(t.m); HOLD.tip.set(c[0]+y*side-x*d,h+Math.sin(up)*back,-(c[1]-x*side-y*d)).applyMatrix4(t.m); HOLD.dir.set(x*Math.cos(up),-Math.sin(up),-y*Math.cos(up)).transformDirection(t.m); return HOLD}
export function shade(t,c,x,y,back){const U=t.u.uCue.value, d=pool.R+back; c?U.set(c[0]-x*d,-(c[1]-y*d),c[0]-x*(d+.7),-(c[1]-y*(d+.7))):U.set(0,0,0,0)}
// the middle of a handle of table football, and how far its rod is turned
export function handle(t,g,i,o=H0){const q=foos.RODS[i], r=g.r[q.h]; o.p.set(r.x*q.far+(q.side?-.6:.6),ROD_,-q.y).applyMatrix4(t.m); o.roll=-foos.lean(r.k)-t.lift[i]; return o}
// the way of the balls, from aim() in pool.js. null takes the lines away
export function lines(t,c,a){for(const o of [t.line,t.ghost])o.visible=!!a; t.next.visible=!!a&&a.i>=0; if(!a)return; const z=CLOTH+.0016, put=(o,x,y,ux,uy,l)=>{o.position.set(x,z,-y); o.rotation.set(0,Math.atan2(uy,ux),0); o.scale.set(l,1,1); o.visible=l>.001}, dx=a.x-c[0], dy=a.y-c[1], l=Math.sqrt(dx*dx+dy*dy)||1;
  put(t.line,c[0]+dx/l*pool.R,c[1]+dy/l*pool.R,dx,dy,Math.max(0,l-2*pool.R)); t.ghost.position.set(a.x,z,-a.y); if(a.i>=0){const cut=Math.max(.05,(dx*a.nx+dy*a.ny)/l); put(t.next,a.x+a.nx*pool.R*3,a.y+a.ny*pool.R*3,a.nx,a.ny,.3*cut)}}
export function hand(t,c,s=1){t.may.visible=!!c; if(c){t.may.position.set(c[0],CLOTH+.0016,-c[1]); t.may.scale.set(s,1,s)}}

// ---------------------------------------------------------------- table football
function foosShapes(){const w=foos.W, h=foos.H, g=foos.GOAL, z=FIELD+.0006, L=(p,n=14)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n);
  // a player hangs on the rod with the chest and kicks with one wide foot
  const man=join([L([[.0001,-.03],[.0085,-.03],[.0105,-.012],[.0135,.006],[.0145,.016],[.0125,.022],[.005,.0255],[.0001,.026]]).scale(1,1,.78),new RoundedBoxGeometry(.017,.034,.012,2,.004).translate(0,-.043,0),new RoundedBoxGeometry(.032,.0145,.022,2,.004).translate(0,-.0585,0)]), head=new THREE.SphereGeometry(.0088,14,10).translate(0,.0335,0);
  const wall=[...S.map(x=>soft(x>0?w:-w-.06,-h-.06,x>0?w+.06:-w,h+.06,.62,TOP)),...both(S,y=>S.map(x=>soft(x>0?g:-w-.01,y>0?h:-h-.06,x>0?w+.01:-g,y>0?h+.06:-h,.62,TOP)))];
  return {man,head,frame:join([...wall,...S.map(y=>soft(-g-.01,y>0?h+.046:-h-.06,g+.01,y>0?h+.06:-h-.046,.62,TOP)),...S.map(y=>soft(-g-.01,y>0?h:-h-.02,g+.01,y>0?h+.02:-h,FIELD+.047,TOP)),box(-w-.05,-h-.05,w+.05,h+.05,.62,.74)]),legs:join(both(S,x=>S.map(y=>soft(x*.31-.042,y*.62-.042,x*.31+.042,y*.62+.042,.02,.63,.012)))),feet:join(both(S,x=>S.map(y=>new THREE.CylinderGeometry(.028,.034,.022,20).translate(x*.31,.011,-y*.62)))),
    cloth:box(-w,-h,w,h,.8,FIELD),pit:join(S.map(y=>box(-g,y>0?h+.0005:-h-.046,g,y>0?h+.046:-h-.0005,.76,.8))),line:join([box(-w,-.0016,w,.0016,FIELD,z),ring(0,0,z,.0945,.0977),disc(0,0,z,.006),...both(S,y=>[box(-.16,Math.min(y*.47,y*.4732),.16,Math.max(y*.47,y*.4732),FIELD,z),...S.map(x=>box(x*.158-.0016,Math.min(y*.47,y*h),x*.158+.0016,Math.max(y*.47,y*h),FIELD,z))])]),
    bush:join(foos.RODS.flatMap(q=>S.map(x=>new THREE.CylinderGeometry(.0165,.0165,.008,20).rotateZ(Math.PI/2).translate(x*(w+.0625),ROD-.012,-q.y)))),wire:join(S.map(y=>new THREE.CylinderGeometry(.0022,.0022,.2,8).rotateZ(Math.PI/2).translate(0,TOP+.014,-y*(h+.034)))),post:join(both(S,y=>S.map(x=>new THREE.CylinderGeometry(.003,.003,.018,8).translate(x*.1,TOP+.007,-y*(h+.034)))))}}
const ROD_=ROD-.012;
// the streak behind a fast ball, one metre long along -x and clear at its end
const streak=()=>{const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,foos.B*.8,0,0,-foos.B*.8,-1,0,0],3)); g.setAttribute('color',new THREE.Float32BufferAttribute([1,1,1,.5,1,1,1,.5,1,1,1,0],4)); return g};
function foosTable(t,G,X){t.u={uBall:{value:Array.from({length:16},()=>new THREE.Vector3())},uCue:{value:new THREE.Vector4(0,0,0,0)}}; for(const [k,m] of [['frame','black'],['legs','black'],['feet','chrome'],['pit','trim'],['line','mark'],['bush','grip'],['wire','chrome'],['post','chrome']])add(t,G[k],X[m]); add(t,G.cloth,X.field(t.u));
  t.rods=many(t,new THREE.CylinderGeometry(.0078,.0078,1.12,18).rotateZ(Math.PI/2),X.chrome,8); t.grips=many(t,join([new THREE.CylinderGeometry(.0155,.0175,.115,18).rotateZ(Math.PI/2),new THREE.SphereGeometry(.0175,16,10).scale(.5,1,1).translate(-.0575,0,0),new THREE.SphereGeometry(.0155,16,10).scale(.5,1,1).translate(.0575,0,0)]),X.grip,8); t.stops=many(t,new THREE.CylinderGeometry(.0125,.0125,.018,16).rotateZ(Math.PI/2),X.grip,16);
  t.men=[0,1].map(s=>many(t,G.man,X.men[s],11)); t.heads=many(t,G.head,X.skin,22); t.spots=many(t,new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),X.smudge,22); t.ball=many(t,new THREE.SphereGeometry(foos.B,24,16),X.foot,1); t.trail=add(t,streak(),X.trail); t.trail.visible=false; t.trail.renderOrder=3; t.run=0; t.way=[0,0]; t.spin=new THREE.Quaternion(); t.lift=Array(8).fill(0); t.was=[0,0]; t.beads=[0,1].map(s=>many(t,new THREE.SphereGeometry(.0085,16,12).scale(.8,1,1),X.beads[s],foos.WIN)); score(t,[0,0]); field(t,[0,0],foos.begin(),false)}
// the beads at your own goal count your goals
export function score(t,p){for(const s of [0,1]){for(let k=0;k<foos.WIN;k++)t.beads[s].setMatrixAt(k,M.makeTranslation(k<p[s]?.088-k*.0145:-.088+(foos.WIN-1-k)*.0145,TOP+.014,(s?-1:1)*(foos.H+.034))); t.beads[s].instanceMatrix.needsUpdate=true}}
// b: where you see the ball. g: the game, with the rods of the four hands. deep: how far the ball fell into a goal
export function field(t,b,g,on=true,deep=0,dt=0){const n=[0,0]; let h=0, d=0; foos.RODS.forEach((q,i)=>{const s=q.side, r=g.r[q.h], x=r.x*q.far, dir=s?-1:1, e=(b[1]-q.y)*dir;
    // men lift their feet when the ball of a partner comes from behind, and lean back while the hand draws them back
    const up=on&&g.b[3]*dir>.45&&e>-.13&&e<.03&&r.k>foos.SWING?1.25:on&&r.w?-.5:0; t.lift[i]+=(up-t.lift[i])*(dt?1-Math.exp(-dt*(up>0?45:up?9:r.k<foos.SWING?70:14)):1); const a=(foos.lean(r.k)+t.lift[i])*dir;
    t.rods.setMatrixAt(i,M.compose(P.set(x,ROD_,-q.y),Q.setFromEuler(E.set(a,0,0,'XYZ')),ONE)); t.grips.setMatrixAt(i,M.makeTranslation(x+(s?-.6:.6),ROD_,-q.y)); const far=q.x.at(-1); for(const k of S)t.stops.setMatrixAt(d++,M.makeTranslation(x+k*Math.min(far+.034,foos.W-q.far-.012),ROD_,-q.y));
    for(const m of q.x){M.compose(P.set(m+x,ROD_,-q.y),Q,ONE); t.men[s].setMatrixAt(n[s]++,M); t.heads.setMatrixAt(h,M); const l=Math.sin(-a)*.05; t.spots.setMatrixAt(h++,M.makeScale(.05,1,.05+Math.abs(l)).setPosition(m+x,FIELD+.0011,-q.y+l*.6))}});
  // the streak grows with the way since the last bounce, so it never points through a wall
  {const x=g.b[2], y=g.b[3], v=Math.hypot(x,y), fast=on&&dt>0&&!deep&&g.wait<=0&&v>1.1; if(fast){const c=(x*t.way[0]+y*t.way[1])/v; t.run=c>.97?t.run+v*dt:0; t.way[0]=x/v; t.way[1]=y/v; t.trail.position.set(b[0],FIELD+foos.B*.8,-b[1]); t.trail.rotation.y=Math.atan2(y,x); t.trail.scale.x=Math.max(.001,Math.min(t.run,(v-1.1)*.13))} else t.run=0; t.trail.visible=fast}
  if(dt){const x=b[0]-t.was[0], y=b[1]-t.was[1], l=Math.hypot(x,y); if(l>1e-5&&l<.3)t.spin.premultiply(Q.setFromAxisAngle(AX.set(-y/l,0,-x/l),Math.min(l/foos.B,2.6)))} t.was=[b[0],b[1]]; t.ball.setMatrixAt(0,M.compose(P.set(b[0],on?FIELD+foos.B-deep:-9,-b[1]),t.spin,ONE)); t.u.uBall.value[0].set(b[0],-b[1],on&&!deep?foos.B:0);
  for(const o of [t.rods,t.grips,t.stops,t.heads,t.spots,t.ball,...t.men])o.instanceMatrix.needsUpdate=true}
// which tables you see. eye: with a game open the camera hangs over its table
export function tick(){for(const t of tables){const d=t.at.distanceTo(cam.position); t.live=t.on.visible&&d<(t.live?NEAR+1:NEAR); t.root.visible=t.live}}
