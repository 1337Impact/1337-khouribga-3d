// Shared first-person fist for the bocal staff and player punches.
import * as THREE from 'three';
import {LAYER} from './people.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z), ease=t=>t*t*(3-2*t);
export function makeFist(self={}){const g=new THREE.Group(), skin=new THREE.MeshStandardMaterial({color:self.style?.skin??'#c99672',roughness:.7}), cloth=new THREE.MeshStandardMaterial({color:self.style?.topc??'#26282c',roughness:.9}), add=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.rotation.set(rx,ry,rz); g.add(o)};
  add(new THREE.SphereGeometry(.043,20,14).scale(1,.86,.95),skin,0,0,.012); for(let i=0;i<4;i++){const x=-.0315+i*.021; add(new THREE.CapsuleGeometry(.0118,.030,5,12),skin,x,.012,-.030,.25); add(new THREE.CapsuleGeometry(.0112,.022,5,12),skin,x,.024,-.012,1.35)} add(new THREE.CapsuleGeometry(.0125,.036,5,12),skin,-.012,-.022,-.036,0,0,1.25);
  add(new THREE.CylinderGeometry(.027,.031,.09,20),skin,0,-.004,.075,Math.PI/2); add(new THREE.CylinderGeometry(.040,.056,.34,24),cloth,0,-.008,.27,Math.PI/2); g.traverse(o=>o.layers.set(LAYER)); g.visible=false; return g}
const at=V(0,0,0), spin=new THREE.Quaternion(), e=new THREE.Euler();
export function poseFist(fist,cam,seconds,side=1){if(!fist)return; const t=seconds/.36; fist.visible=t<1; if(t>=1)return; const k=t<.3?ease(t/.3):1-ease((t-.3)/.7), i=side; at.set(i*(.30-.24*k),-.36+.25*k,-.22-.42*k); fist.position.copy(at.applyMatrix4(cam.matrixWorld)); fist.quaternion.copy(cam.quaternion).multiply(spin.setFromEuler(e.set(.35-.25*k,i*(.1+.25*k),i*-.5*k))); fist.scale.set(-i,1,1)}
