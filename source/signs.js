// The road signs you travel with. One stands left of the start and points to the dormitory and the school, one stands in the middle of the dormitory and points back.
// Aim at an arrow and click, or press E, and you stand at the other place. At a sign with a single arrow it is enough to stand near it and press E.
// app2.js calls setup() once, look() in every frame, act() for E, click() for the mouse and a finger, and block() so nobody walks through a post.
import * as THREE from 'three';
// plan metres. to: where you land, x, y, z, heading and pitch, like START in app2.js. signs: arrows from top to bottom, tip 1 points right and -1 left when you stand in front, turn tips the arrow away from you. tall: the height of the post
export const GOALS={
  school:{name:'School',hint:'go to the school',color:'#00734f',to:[22,-13.4,0,0,5]},
  dorms:{name:'Dormitory',hint:'go to the dormitory',color:'#3d4bb0',to:[161,-373,0,80,4]}};
export const SIGNS=[
  {x:17.9,y:-59.6,tall:3.12,face:[21.5,-59],arrows:[{goal:'dorms',tip:-1,turn:.3},{goal:'school',tip:1,turn:.1}]},   // on the paving beside the pool, left of START in app2.js
  {x:157.9,y:-373.4,tall:2.62,face:[161,-373],arrows:[{goal:'school',tip:1,turn:.3}]}];
const REACH=8, NEAR=3.6, POST=.045, W=1.5, H=.37, TAIL=.36, TIP=.27, D2R=Math.PI/180;   // metres. W and H: an arrow, TAIL: how far it reaches past the post, TIP: the length of its point
let app=null, target=null, going=false, veil=null, signs=[], boards=[], paint=[];
export const aimed=()=>target, busy=()=>going, all=()=>signs;

// ---------------------------------------------------------------- the shapes
// an arrow with its tip at the right (k=1) or the left, x=0 is the post
function outline(k,d=0){const s=new THREE.Shape(), a=-TAIL+d, b=W-TAIL-d*1.35, t=b-TIP+d*.35, h=H/2-d, r=Math.max(.01,.05-d), P=(x,y)=>[x*k,y]; s.moveTo(...P(a+r,-h)); s.lineTo(...P(t,-h)); s.lineTo(...P(b,0)); s.lineTo(...P(t,h)); s.lineTo(...P(a+r,h)); s.quadraticCurveTo(...P(a,h),...P(a,h-r)); s.lineTo(...P(a,-h+r)); s.quadraticCurveTo(...P(a,-h),...P(a+r,-h)); return s}
const ICON={school(c){c.fill(new Path2D('M0-7 10-2.4 0 2.2-10-2.4Z')); c.fill(new Path2D('M-5.6 1.6 0 4.2 5.6 1.6V5C3.6 7.6-3.6 7.6-5.6 5Z')); c.lineWidth=1.5; c.stroke(new Path2D('M8.6-1.6V4.4'))},   // the same drawings as #way in page2.html
  dorms(c){c.lineWidth=2; c.stroke(new Path2D('M-9-6V6.4M9 .6V6.4M-9 3H9')); c.beginPath(); c.arc(-5,-2,2.3,0,7); c.fill(); c.fill(new Path2D('M-1.4 1.4V-4H4.6A4.4 4.4 0 0 1 9 .4V1.4Z'))}};
// the picture on one side: a white line round the edge, the icon before the post and the word behind it, so the post never covers a letter
function face(goal,k){const G=GOALS[goal], S=680, c=document.createElement('canvas'), g=c.getContext('2d'); c.width=Math.round(W*S); c.height=Math.round(H*S); const map=new THREE.CanvasTexture(c); map.colorSpace=THREE.SRGBColorSpace; map.anisotropy=app.aniso;
  const trace=(d)=>{g.beginPath(); outline(k,d).getPoints(6).forEach((p,i)=>g[i?'lineTo':'moveTo'](p.x*S,-p.y*S)); g.closePath()};
  paint.push(()=>{g.setTransform(1,0,0,1,0,0); g.fillStyle=G.color; g.fillRect(0,0,c.width,c.height); g.translate((k>0?TAIL:W-TAIL)*S,c.height/2); g.strokeStyle=g.fillStyle='#fff'; g.lineJoin=g.lineCap='round'; g.lineWidth=.011*S; trace(.026); g.stroke();
    g.save(); g.translate(-.19*k*S,0); g.scale(.0105*S,.0105*S); ICON[goal](g); g.restore();
    const room=W-TAIL-TIP-.06; let size=.2; do g.font=`700 ${size*S}px Quicksand, sans-serif`; while(g.measureText(G.name).width>room*S&&(size-=.005)>.08); g.textAlign='center'; g.textBaseline='alphabetic'; g.fillText(G.name,(.075+room/2)*k*S,size*.35*S); map.needsUpdate=true});
  const q=new THREE.ShapeGeometry(outline(k),6), p=q.attributes.position, u=q.attributes.uv; for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+(k>0?TAIL:W-TAIL))/W,p.getY(i)/H+.5);
  return new THREE.Mesh(q,new THREE.MeshStandardMaterial({map,emissive:'#fff',emissiveMap:map,emissiveIntensity:0,roughness:.42,metalness:0}))}
function arrow({goal,tip,turn},steel){const o=new THREE.Group(), T=.024, z=POST+.012, body=new THREE.Mesh(new THREE.ExtrudeGeometry(outline(tip),{depth:T,bevelEnabled:true,bevelSize:.005,bevelThickness:.004,bevelSegments:2,curveSegments:6}),steel), a=face(goal,tip), b=face(goal,-tip); body.position.z=z; a.position.z=z+T+.0055; b.position.z=z-.0055; b.rotation.y=Math.PI;
  o.add(body,a,b); for(const y of [-.1,.1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(POST+.007,POST+.007,.035,20),steel); c.position.y=y; o.add(c)} o.rotation.y=turn; o.userData={goal,faces:[a.material,b.material],glow:0}; boards.push(o); return o}
function build(s){const o=new THREE.Group(), steel=new THREE.MeshStandardMaterial({color:'#2b3134',roughness:.5,metalness:.35}), TALL=s.tall, add=(g,y,m=steel)=>{const q=new THREE.Mesh(g,m); q.position.y=y; o.add(q); return q};
  add(new THREE.CylinderGeometry(POST,POST,TALL,20),TALL/2); add(new THREE.SphereGeometry(POST*1.25,20,12),TALL+.02); add(new THREE.CylinderGeometry(.13,.145,.035,28),.0175);
  s.arrows.forEach((a,i)=>{const q=arrow(a,steel); q.position.y=TALL-.28-i*.46; q.userData.sign=s; o.add(q)});
  // the light on the ground is baked without the sign, so it brings its own soft shadow
  const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), r=g.createRadialGradient(32,32,5,32,32,32); r.addColorStop(0,'#000b'); r.addColorStop(.45,'#0004'); r.addColorStop(1,'#0000'); g.fillStyle=r; g.fillRect(0,0,64,64); const m=add(new THREE.PlaneGeometry(.8,.8),.006,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-10,polygonOffsetUnits:-10})); m.rotation.x=-Math.PI/2;
  o.position.set(s.x,app.floor(s.x,s.y),-s.y); o.rotation.y=Math.atan2(s.face[0]-s.x,-(s.face[1]-s.y)); o.name='sign'; s.o=o; s.z=o.position.y; return o}

// a: sc, cam, touch, aniso, solid, floor(x,y), can(goal) is it there yet, ready() may you leave now, go(place), say, told(goal)
export function setup(a){app=a; signs=SIGNS; for(const s of signs)a.sc.add(build(s)); for(const f of paint)f();
  document.fonts?.load('700 64px Quicksand').then(()=>paint.forEach(f=>f()),()=>{});   // the writing of the page arrives a moment later
  veil=document.createElement('div'); veil.style.cssText='position:fixed;inset:0;z-index:2;background:#0a130e;opacity:0;pointer-events:none;transition:opacity .2s'; document.body.append(veil)}

// ---------------------------------------------------------------- aim
const ray=new THREE.Raycaster(), at=new THREE.Vector2(), dir=new THREE.Vector3(), tip=new THREE.Vector3();
function find(nx,ny){const c=app.cam; if(!signs.some(s=>Math.hypot(s.x-c.position.x,s.y+c.position.z)<REACH+2))return null; ray.setFromCamera(at.set(nx,ny),c); ray.far=REACH; const h=ray.intersectObjects(boards,true)[0]; if(!h||app.solid.blocked(c.position,h.point))return null; let o=h.object; while(o&&!o.userData.goal)o=o.parent; return o}
// the only arrow of a sign you stand at, when you do not turn your back on it
function close(){const c=app.cam; for(const o of boards){const s=o.userData.sign; if(s.arrows.length>1)continue; const x=s.x-c.position.x, z=-s.y-c.position.z, d=Math.hypot(x,z); if(d>NEAR||Math.abs(c.position.y-s.z-1.6)>1)continue; c.getWorldDirection(dir); if((x*dir.x+z*dir.z)/(d||1)/(Math.hypot(dir.x,dir.z)||1)>.35)return o} return null}
// lamps: how far the lamps of the campus are on. in the dark the arrows shine a little, so you can read them
export function look(free,nx,ny,lamps,dt){if(!app)return; const o=free&&!going?find(nx,ny)??close():null; target=o; for(const b of boards){const u=b.userData; u.glow+=((b===o?1:0)-u.glow)*(1-Math.exp(-dt*14)); b.scale.setScalar(1+.045*u.glow); for(const m of u.faces)m.emissiveIntensity=.3*lamps+(.1+.12*(1-lamps))*u.glow}}
export const hint=()=>target?(app.touch?'Tap here to ':'Press E or click to ')+GOALS[target.userData.goal].hint:'';

// ---------------------------------------------------------------- go
function travel(goal){if(going)return; if(!app.can(goal))return app.say(`The ${GOALS[goal].name.toLowerCase()} is still loading. Try again in a moment`); going=true; target=null; veil.style.opacity=1;
  setTimeout(()=>{if(app.ready()){app.go(GOALS[goal].to); app.told(goal)} setTimeout(()=>{veil.style.opacity=0; going=false},90)},220)}
export function act(){if(!target)return going; travel(target.userData.goal); return true}
export function click(nx,ny){const o=app&&!going?find(nx,ny):null; if(!o)return false; travel(o.userData.goal); return true}
// how far to step back out of a post, like block() in npc.js. x, y, z of three.js
export function block(x,y,z,r){for(const s of signs){const dx=x-s.x, dz=z+s.y, d=Math.hypot(dx,dz), m=r+POST+.03; if(d<m&&d>1e-4&&Math.abs(y-s.z)<2)return [dx/d*(m-d),dz/d*(m-d)]} return null}
export const boxes=(x,z)=>signs.filter(s=>Math.abs(s.x-x)<6&&Math.abs(s.y+z)<6).map(s=>[s.x-POST,-s.y-POST,s.z,s.x+POST,-s.y+POST,s.z+s.tall]);   // for the cars
