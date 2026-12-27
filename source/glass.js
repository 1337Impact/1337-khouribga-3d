// The mirrors over the basins. One real mirror moves to the wall you look at and shows the room, the people and yourself. All others wait with the blurry surroundings.
import * as THREE from 'three';
import {Reflector} from 'three/examples/jsm/objects/Reflector.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LAYER,SELF} from './people.js';
import {card} from './files.js';
// the mirror of the model `sink` in furn.py: how far in front of its middle, half its width, its lower and upper edge. FAR is where it falls asleep, in metres
const OFF=-.201, HALF=.42, LOW=1.2, HIGH=1.9, FAR=9, THIN=25;
// the standard shader of three.js makes the picture paler. a mirror only takes a little light away
const PLAIN={...Reflector.ReflectorShader,name:'glass',fragmentShader:Reflector.ReflectorShader.fragmentShader.replace('blendOverlay( base.rgb, color )','base.rgb * color')};
const walls=[], eye=new THREE.PerspectiveCamera(), flip=new THREE.Matrix4(), turn=new THREE.Matrix4().makeScale(-1,1,1), fr=new THREE.Frustum(), behind=new THREE.Frustum(), pm=new THREE.Matrix4(), v=new THREE.Vector3(), size=new THREE.Vector2(); let glass=null, shoot=null, now=null, solid=null;
export function setup({sc,inst,tree}){solid=tree; const by={};
  for(const [n,,x,y,z,rot] of inst)if(n==='sink'){const a=rot*Math.PI/180, nx=Math.round(Math.cos(a)), ny=Math.round(Math.sin(a)), d=x*nx+y*ny+OFF; (by[[nx,ny,z.toFixed(2),d.toFixed(2)]]??=[]).push({x:x+nx*OFF,y:y+ny*OFF,z,a})}
  for(const A of Object.values(by)){const o=new THREE.Object3D(), f=A[0]; o.position.set(f.x,f.z+(LOW+HIGH)/2,-f.y); o.rotation.y=f.a+Math.PI/2; o.updateMatrixWorld(true); const see=[];   // mirrors side by side on one wall share a picture
    const geo=mergeGeometries(A.map(q=>{const c=o.worldToLocal(v.set(q.x,f.z+(LOW+HIGH)/2,-q.y)).x; for(const s of [-.95,0,.95])for(const t of [-.9,.9])see.push(new THREE.Vector3(c+s*HALF,t*(HIGH-LOW)/2,.02).applyMatrix4(o.matrixWorld)); return new THREE.PlaneGeometry(HALF*2,HIGH-LOW).translate(c,0,0)}));
    walls.push({o,geo,see,n:new THREE.Vector3(0,0,1).transformDirection(o.matrixWorld),box:new THREE.Box3().setFromPoints(see).expandByScalar(.05)})}
  if(!walls.length)return; glass=new Reflector(walls[0].geo,{textureWidth:512,textureHeight:512,clipBias:.003,color:0xe9eeee,shader:PLAIN}); place(walls[0]); glass.visible=false; shoot=glass.onBeforeRender; glass.onBeforeRender=()=>{}; sc.add(glass)}   // it takes its picture in draw(), because the furniture behind you has to be listed first
function place(w){glass.geometry=w.geo; glass.position.copy(w.o.position); glass.quaternion.copy(w.o.quaternion); glass.updateMatrixWorld(true)}
export const on=()=>!!now;
export const hide=()=>{if(glass)glass.visible=false};
export const show=()=>{if(glass)glass.visible=!!now};
// the nearest mirror in view that no wall hides. one that you see almost from the side is only a thin line, so it stays still
function find(cam){fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)); let best=null, near=FAR; for(const w of walls){const d=w.box.distanceToPoint(cam.position), front=v.copy(cam.position).sub(w.o.position).dot(w.n); if(d>=near||front<.01||v.lengthSq()>front*THIN||!fr.intersectsBox(w.box)||w.see.every(p=>solid.blocked(cam.position,p)))continue; near=d; best=w} return best}
// picks the mirror for this picture and gives back the space it shows, so lod in app2.js lists the furniture for both at once. real is false while the page still starts
export function look(cam,real){now=glass&&real?find(cam):null; if(!now)return null;
  if(glass.geometry!==now.geo)place(now);
  const n=now.n, d=-n.dot(now.o.position); flip.set(1-2*n.x*n.x,-2*n.x*n.y,-2*n.x*n.z,-2*n.x*d, -2*n.x*n.y,1-2*n.y*n.y,-2*n.y*n.z,-2*n.y*d, -2*n.x*n.z,-2*n.y*n.z,1-2*n.z*n.z,-2*n.z*d, 0,0,0,1);
  eye.matrixAutoUpdate=eye.matrixWorldAutoUpdate=false; eye.matrixWorld.multiplyMatrices(flip,cam.matrixWorld).multiply(turn); eye.position.setFromMatrixPosition(eye.matrixWorld); eye.projectionMatrix.copy(cam.projectionMatrix); return behind.setFromProjectionMatrix(pm.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse.copy(eye.matrixWorld).invert()))}
export function draw(R,sc,cam){if(!now)return;
  R.getDrawingBufferSize(size); const k=Math.min(1,(card.lean?800:1600)/Math.max(size.x,size.y)), w=Math.round(size.x*k), h=Math.round(size.y*k), t=glass.getRenderTarget(), smooth=card.lean?0:4; if(t.samples!==smooth){t.samples=smooth; t.dispose()} if(t.width!==w||t.height!==h)t.setSize(w,h);
  const q=glass.getReflectionCamera(cam).layers; q.enable(LAYER); q.enable(SELF); shoot.call(glass,R,sc,cam); glass.visible=false}
export const T={walls,find};
