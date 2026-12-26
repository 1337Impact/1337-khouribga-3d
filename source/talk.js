// The security guard at the gates and the cook in the cantine, as you see them. staff.js holds their rounds and what they say, and the server keeps who talks to whom, so everybody online sees the same.
// Come close and they say hello by themselves. Look at one of them and press E. A small window asks what you want to say. Walk away and the talk is over.
// Their bodies come from people/, like the visitors, and only load when you come close. They are missing in out/walk2.html. test_talk.js checks them.
// crowd.js calls init(), sync() and news(), app2.js the rest: setup() once, update() and look() in every frame and block() while you walk.
import * as THREE from 'three';
import {Person,LAYER,groove} from './people.js';
import * as sound from './sound.js';
import {bubble,strike} from './npc.js';
import {Staff,STAFF,TALK,REACH,LEAVE,line} from './staff.js';
import {ask,words,darija,other,changed} from './lang.js';
const NEAR=30, GONE=60, SEES=2.8, HAIL=3.2, AGAIN=40;   // metres: they load, a phone forgets them again, they look at you, and they say hello. AGAIN: seconds until they say it once more
const LOOKS={guard:{look:14,style:{top:'field',legs:'pleat',shoes:'s3',hat:'none',hair:'crop',hairc:'#1c1614',skin:'#c8966f',topc:'#1d2747',legsc:'#1b1d22',shoesc:'#161616',print:0,glasses:0,beard:.45}},
  cook:{look:7,style:{top:'long',legs:'jeans',shoes:'s3',hat:'none',hair:'bun',hairc:'#241a17',topc:'#f2f2ee',legsc:'#26282c',shoesc:'#242321',print:0,glasses:0}}};
// where the arms point, as in npc.js: x to the side, y up, z to the front. two lists are left and right
const POSE={behind:{Arm:[.20,-.93,-.32],ForeArm:[-.62,-.76,-.20],Hand:[-.85,-.50,-.15]},
  talk:{Arm:[[.22,-.97,.06],[.25,-.80,.54]],ForeArm:[[.10,-.90,.42],[-.10,.30,.95]],Hand:[[.05,-.90,.42],[-.05,.38,.92]]},
  work:{Arm:[[.24,-.90,.36],[.22,-.86,.46]],ForeArm:[[-.28,-.10,.95],[-.30,.02,.95]],Hand:[[-.20,-.30,.93],[-.20,-.45,.87]]}};
const V=(x,y,z)=>new THREE.Vector3(x,y,z), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), around=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)), UP=V(0,1,0), FRONT=V(0,0,1), SIDE=V(1,0,0), able=/^https?:$/.test(location.protocol), $=s=>document.querySelector(s);
let app=null, net=null, box=null, target=-1, mine=null, picked=0, here=V(0,0,0);   // mine: {i,n,end}, your own talk. end: seconds until the window goes away after a goodbye
const rules=new Staff(), all=STAFF.map((q,i)=>({...q,...LOOKS[q.id],i,man:null,ready:false,yaw:null,x:0,y:0,t:0,have:{behind:0,talk:0,work:0},turns:new Map(),said:'',show:0,hail:0,sprite:null,walks:false}));
const live=()=>!!net?.live(), now=()=>live()?net.time():Date.now(), id=()=>live()?net.id():-1;

export function setup(a){app=a; box=$('#talk'); box.addEventListener('click',e=>{const b=e.target.closest('button'); if(b)b.dataset.k===undefined?swap():choose(+b.dataset.k)}); changed(()=>{for(const q of all)q.said=null; if(mine)paint()})}
export function init(n){net=n}   // send, live(), id(), time(), people()
export const aimed=()=>target>=0, on=()=>mine!==null;
export const call=()=>target<0?'':STAFF[target].call;

// ---------------------------------------------------------------- what the server says
export function sync(l){for(const m of l??[])rules.take(m); if(mine)end(true)}
export function news(m){rules.take(m)}
export function lost(){if(mine)end(true)}

// ---------------------------------------------------------------- their bodies
function arrive(q){ask(); const man=q.man=new Person(q.look,q.name,false,g=>app.warm(g).catch(()=>{}),q.style); man.root.visible=false; app.sc.add(man.root); q.sprite=bubble(); man.root.add(q.sprite); q.yaw=null;
  man.ready.then(()=>{if(!man.mesh||q.man!==man)return; man.act=(W,id,b,tilt)=>gesture(q,W,id,b,tilt); wearCap(q); q.ready=true})}
function forget(q){q.ready=false; app.sc.remove(q.man.root); q.cap?.traverse(o=>{o.geometry?.dispose(); o.material?.dispose()}); q.cap=null; q.apron?.geometry.dispose(); q.apron?.material.dispose(); q.apron=null; q.sprite.material.map?.dispose(); q.sprite.material.dispose(); q.man.free(); q.man=null; q.said=''}
function gesture(q,W,id,b,tilt){strike(W,id,b,q.have,POSE,q.turns); const t=q.t, w=q.have.work, k=q.have.talk;
  if(w>.02)for(const n of ['RightForeArm','RightHand']){tilt(id[n],UP,Math.sin(t*3.1)*.22*w); tilt(id[n],SIDE,Math.cos(t*3.1)*.10*w)}   // stirring
  if(w>.02)tilt(id.Head,SIDE,.28*w);
  if(k>.02){for(const n of ['RightForeArm','RightHand'])tilt(id[n],SIDE,(Math.sin(t*4.3)*.10+Math.sin(t*2.7)*.09)*k); tilt(id.Head,FRONT,Math.sin(t*1.4)*.05*k)}}
// a cap for the guard and a hat for the cook. nobody can wear them, so they are not in wear.json. the shape of the head says how big they are
function wearCap(q){const {man}=q, b=man.b, g=b.lod[0], P=g.attributes.position, I=g.index.array, J=b.h.joints[b.id.Head], of=k=>{const m=b.materials.indexOf(b.parts[k]), s=new Set(); for(const o of g.groups)if(o.materialIndex===m)for(let i=o.start;i<o.start+o.count;i++)s.add(I[i]); return [...s]};
  let eye=0; const E=of('eyes'); for(const i of E)eye+=P.getY(i)/E.length; const low=eye+.052; let x=0,z0=9,z1=-9,top=0; for(const i of [...of('skin'),...of('hair')]){const y=P.getY(i); if(y<low)continue; top=Math.max(top,y); if(y<low+.035){x=Math.max(x,Math.abs(P.getX(i))); z0=Math.min(z0,P.getZ(i)); z1=Math.max(z1,P.getZ(i))}}
  const c=(z0+z1)/2, rx=x+.005, rz=(z1-z0)/2+.005, high=top-low+.010, o=new THREE.Group(), mat=(color,roughness=.85)=>new THREE.MeshStandardMaterial({color,roughness,side:THREE.DoubleSide}), add=(geo,m)=>{const k=new THREE.Mesh(geo,m); o.add(k); return k};
  const spin=(P,m)=>add(new THREE.LatheGeometry(P.map(([r,y])=>new THREE.Vector2(r,y)),40).scale(rx,1,rz),m);
  if(q.id==='guard'){const blue=mat('#1a2342'), black=mat('#101114',.35); spin([[1,-.004],[1.01,.034]],black); spin([[1.01,.034],[1.13,.056],[1.14,.064],[1.06,high+.004],[.6,high+.012],[0,high+.014]],blue);
    const n=20, A=[], B=[]; for(let i=0;i<=n;i++){const a=(i/n-.5)*2.3, out=.058*Math.cos(a/2.3*Math.PI)**.7, sx=Math.sin(a), cz=Math.cos(a); A.push(sx*rx*1.01,.004,cz*rz*1.01, sx*(rx+out*.7),-.016,cz*(rz+out)); if(i)B.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)} const v=new THREE.BufferGeometry(); v.setAttribute('position',new THREE.BufferAttribute(new Float32Array(A),3)); v.setIndex(B); v.computeVertexNormals(); add(v,black);
    const s=add(new THREE.CylinderGeometry(.013,.013,.004,6),new THREE.MeshStandardMaterial({color:'#d9dde2',roughness:.25,metalness:.8})); s.rotation.x=Math.PI/2-.35; s.position.set(0,.050,rz*1.10+.003)}
  else{const white=mat('#f4f3ee'); spin([[1,-.004],[1.02,.050]],white); spin([[1.02,.046],[1.14,.062],[1.19,high*.75+.02],[1.10,high+.022],[.7,high+.036],[0,high+.040]],white)}
  if(q.id==='cook')apron(q);
  o.position.set(-J[0],low-J[1],c-J[2]); o.rotation.x=-.05; o.traverse(k=>k.layers.set(LAYER)); man.bones[b.id.Head].add(o); q.cap=o}

// the apron is the front of the shirt and the trousers once more, one centimetre further out, so it bends with the body
function apron(q){const {man}=q, b=man.b, g=b.lod[0], P=g.attributes.position, N=g.attributes.normal, I=g.index.array, J=b.h.joints, knee=J[b.id.LeftLeg][1]+.05, chest=J[b.id.Spine2][1]+.10, waist=J[b.id.Hips][1]+.08, out=[];
  for(const k of ['top','legs']){const m=b.materials.indexOf(b.parts[k]); for(const o of g.groups)if(o.materialIndex===m)for(let i=o.start;i<o.start+o.count;i+=3){const T=[I[i],I[i+1],I[i+2]]; if(T.every(v=>{const y=P.getY(v); return y>knee-.06&&y<chest+.06&&Math.abs(P.getX(v))<.2&&N.getZ(v)>-.1}))out.push(...T)}}
  const n=new THREE.BufferGeometry(), at=new Float32Array(P.count*3); for(let i=0;i<P.count;i++)at.set([P.getX(i)+N.getX(i)*.011,P.getY(i)+N.getY(i)*.011,P.getZ(i)+N.getZ(i)*.011],i*3); n.setAttribute('position',new THREE.BufferAttribute(at,3)); for(const k of ['normal','skinIndex','skinWeight'])n.setAttribute(k,g.attributes[k]); n.setIndex(out); n.boundingSphere=g.boundingSphere;
  // the triangles end in a zigzag, so the shader cuts the edge
  const f=v=>v.toFixed(4), cloth=new THREE.MeshStandardMaterial({color:'#2f6b52',roughness:.9,side:THREE.DoubleSide}); cloth.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRest;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRest=position;'); s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vRest;').replace('#include <map_fragment>',`float side=vRest.y>${f(waist)}?mix(.155,.095,smoothstep(${f(waist)},${f(chest)},vRest.y)):.155; if(vRest.y>${f(chest)}||vRest.y<${f(knee)}||abs(vRest.x)>side)discard;`)}; cloth.customProgramCacheKey=()=>'apron'+[knee,waist,chest].map(f);
  const m=new THREE.SkinnedMesh(n,cloth); m.boundingSphere=man.mesh.boundingSphere; m.receiveShadow=true; m.layers.set(LAYER); m.bind(man.mesh.skeleton,man.mesh.bindMatrix); man.mesh.add(m); q.apron=m}

// ---------------------------------------------------------------- your talk
function say(n){const {i}=mine, l=line(i,n); mine.n=n; mine.end=l.length===1?2.6:null; picked=0; if(live())net.send({t:'npc',i,n}); rules.want(id(),i,n,()=>here,now()); paint()}   // the page does not wait for the server, or every answer would come late
function start(){if(target<0)return false; all[target].hail=AGAIN; mine={i:target,n:'hi',end:null,t:0}; target=-1; document.body.classList.add('talks'); say('hi'); window.watch?.('staff_talked',{who:STAFF[mine.i].id}); return true}
export function end(quiet){if(!mine)return; all[mine.i].hail=AGAIN; mine=null; if(live()&&!quiet)net.send({t:'npc',no:true}); if(!quiet||!live())rules.stop(id(),now()); document.body.classList.remove('talks'); if(box.contains(document.activeElement))document.activeElement.blur()}
export function choose(k){if(!mine||mine.end!==null)return; const a=line(mine.i,mine.n)[k+1]; if(a)say(a[1])}
// for the first moment your eyes turn to the face, and it goes above the window. whoever looks around keeps their own way. gives the new yaw and pitch, or null
let held=null; export function pull(yaw,pitch,dt){if(!mine||mine.t>.9){held=null; return null} if(held&&Math.hypot(around(held[0],yaw),pitch-held[1])>.02){mine.t=9; held=null; return null} mine.t+=dt; const q=all[mine.i], c=app.cam.position, x=q.x-c.x, z=-q.y-c.z, k=1-Math.exp(-dt*7), down=app.cam.fov*Math.PI/180*(innerHeight>innerWidth?.13:.24), to=Math.atan2(q.z+1.58-c.y,Math.hypot(x,z))-down; held=[yaw+around(yaw,Math.atan2(-x,-z))*k,pitch+(to-pitch)*k]; return held}
// a game controller: up and down, and the button that takes the answer
export function step(d){if(!mine)return; const n=line(mine.i,mine.n).length-1; if(n){picked=(picked+d+n)%n; paint(true)}}
export const press=()=>choose(picked);
export function swap(){if(mine)other()}   // Darija or English, only for you
function paint(marked){const l=words(mine.i,mine.n), [who,text,list,tongue]=box.firstElementChild.children; box.lang=darija()?'ary-Latn':'en'; tongue.firstChild.data=darija()?'English':'Darija'; who.textContent=STAFF[mine.i].name; text.textContent=l[0];
  list.replaceChildren(...l.slice(1).map(([t],k)=>{const b=document.createElement('button'), n=document.createElement('kbd'), s=document.createElement('span'); b.type='button'; b.dataset.k=k; b.classList.toggle('at',!!marked&&k===picked); n.textContent=k+1; s.textContent=t; b.append(n,s); return b}))}
// E. true means nothing else hears the key
export const act=()=>on()||start();
export function key(e){if(!mine||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return false; const d=/^(?:Digit|Numpad)([1-9])$/.exec(e.code); if(d){if(!e.repeat)choose(+d[1]-1); return true} if(e.code==='KeyL'){if(!e.repeat)swap(); return true} if(e.code==='KeyX'||e.code==='Escape'){if(!e.repeat)end(); return true} return /^(Enter|Space)$/.test(e.code)&&box.contains(e.target)}

// ---------------------------------------------------------------- every frame. me: where you stand
// a door that opens by itself opens for them too
export const near=(c,r)=>all.some(q=>q.man?.root.visible&&Math.abs(c[2]-q.z)<.5&&Math.hypot(q.x-c[0],q.y-c[1])<r+.2);
export function update(dt,me){if(!app)return; here=me; const T=now();
  if(mine){const p=rules.at(mine.i,T); if(mine.end!==null&&(mine.end-=dt)<=0||Math.hypot(p.x-me.x,p.y-me.y)>LEAVE||Math.abs(p.z-me.z)>1.5||!rules.busy(mine.i,T))end()}
  for(const q of all){const p=rules.at(q.i,T), s=rules.s[q.i], d=Math.hypot(p.x-me.x,p.y-me.y,(p.z-me.z)*2.5), jump=q.yaw===null||Math.hypot(p.x-q.x,p.y-q.y)>1.5, f=jump?1:1-Math.exp(-dt*12); q.x+=(p.x-q.x)*f; q.y+=(p.y-q.y)*f; q.walks=p.does==='walk'&&!rules.busy(q.i,T);
    if(!q.man){if(able&&d<NEAR)arrive(q); continue} if(d>GONE){forget(q); continue} const M=q.man.root; M.visible=q.ready&&d<NEAR+15; if(!M.visible)continue;
    q.t+=dt; const talks=rules.busy(q.i,T);
    // whom they look at: who talks to them, or else whoever is nearest. at work they only look up for a talk
    let to=null, best=SEES; const at=(x,y,z,k)=>{const l=Math.hypot(x-q.x,y-q.y); if(Math.abs(z-q.z)<1.2&&(talks&&s.who===k||l<best)){best=talks&&s.who===k?-1:l; to=[x,y]}};
    // whoever comes close hears the first line without a key. only on your own page, so nobody waits for it
    if((q.hail-=dt)<=0&&!talks&&!mine&&p.does!=='walk'&&d<HAIL&&!app.blocked(q.x,q.y,q.z+1.55,me.x,me.y,me.z+1.5)){q.hail=AGAIN; const h=words(q.i,'hi')[0]; q.sprite.userData.say(h); q.said=''; q.show=Math.max(4,h.length*.09)}
    if(talks||p.does==='stand'||q.show>0){at(me.x,me.y,me.z,id()); if(live())for(const o of net.people())if(o.now)at(o.now.x,o.now.y,o.now.z,o.id)}
    const face=to?Math.atan2(-(to[0]-q.x),to[1]-q.y):p.yaw; q.yaw=q.yaw===null?face:q.yaw+around(q.yaw,face)*(1-Math.exp(-dt*6));
    // the newest line stands over their head, for everybody
    const l=talks&&words(q.i,s.n)?.[0]||'', key=l&&s.n+s.to; if(key!==q.said){q.said=key; q.show=l?Math.max(3.2,l.length*.075):0; if(l)q.sprite.userData.say(l)} q.show-=dt;
    const want={behind:q.id==='guard'&&p.does==='stand'&&!talks&&q.show<=0?1:0,talk:q.show>0?1:0,work:p.does==='work'&&!talks&&q.show<=0?1:0}, still=1-Math.min(1,groove.on*1.5); for(const k in want)q.have[k]+=(want[k]*still-q.have[k])*(1-Math.exp(-dt*6));   // in disco mode they dance
    if(q.man.pose(dt,{x:q.x,y:q.y,z:q.z,yaw:q.yaw,pitch:0,ground:true,wet:false},app.cam))sound.walker(q.x,q.y,q.z,false,'stepsin');
    // your own window already shows the line, so the bubble over the head is for the others
    q.sprite.visible=q.show>0&&q.man.tag.visible&&mine?.i!==q.i; if(q.sprite.visible){const h=q.man.tag.scale.y*1.25; q.sprite.scale.set(h*q.sprite.userData.ratio,h,1); q.sprite.position.y=q.man.tag.position.y+h*1.05}}}
// free: you stand on your feet and nothing else is open. else_: you point at a button, a door or a screen, and E belongs to that
const dir=V(0,0,0); export function look(free,else_){target=-1; if(!app||!free||else_||mine)return; const c=app.cam.position; app.cam.getWorldDirection(dir); const l=Math.hypot(dir.x,dir.z)||1; let best=REACH;
  for(const q of all){if(!q.man?.root.visible)continue; const x=q.x-c.x, z=-q.y-c.z, d=Math.hypot(x,z); if(d<best&&Math.abs(c.y-1.6-q.z)<1.2&&(x*dir.x+z*dir.z)/(d||1)/l>.9&&dir.y>-.93&&!app.blocked(q.x,q.y,q.z+1.55,c.x,-c.z,c.y)){best=d; target=q.i}}}
const ray=new THREE.Raycaster(), ball=new THREE.Sphere(V(0,0,0),.6);
export function click(nx,ny){if(target<0)return false; if(nx||ny){ray.setFromCamera(new THREE.Vector2(nx,ny),app.cam); const q=all[target]; ball.center.set(q.x,q.z+1.3,-q.y); if(!ray.ray.intersectsSphere(ball))return false} return start()}
// they are as solid as you are. on their way they push you aside only softly, so nobody ends up in a wall
export function block(x,y,z,r){for(const q of all){if(!q.man?.root.visible||Math.abs(y-q.z)>1.5)continue; const dx=x-q.x, dz=z+q.y, d=Math.hypot(dx,dz), m=r+.2, k=q.walks?.15:1; if(d<m&&d>1e-4)return [dx/d*(m-d)*k,dz/d*(m-d)*k]} return null}
export const debug={rules,all,now,TALK,paint,get mine(){return mine},get target(){return target}};
