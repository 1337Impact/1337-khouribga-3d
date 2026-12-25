// Player punches are accepted by the server before anybody animates or gets pushed.
import * as THREE from 'three';
import {canPunch,COOLDOWN,SWING,RECOIL} from './fight-rules.js';
import {makeFist,poseFist} from './fist.js';
import * as sound from './sound.js';
let h,button,target=null,fist=null,last=-Infinity,ownSwing=-Infinity,side=1;
const swings=new Map(), hits=new Map(), ray=new THREE.Raycaster(), ball=new THREE.Sphere(new THREE.Vector3(),.48), tip=new THREE.Vector3();
const self=()=>{const s=h.me(); return {...s,f:(s.wet?2:0)|(s.cab?4:0)|(s.sit?16:0)|(s.desk?32:0)}};
export const aimed=()=>target!==null;
export function init(hooks){h=hooks; button=document.createElement('button'); button.id='fight'; button.type='button'; button.hidden=true; button.style.cssText='position:fixed;left:50%;bottom:145px;transform:translateX(-50%);z-index:3;border:1px solid #ffffff55;border-radius:24px;background:#17241fe6;color:white;padding:10px 18px;font:15px Quicksand,sans-serif'; button.onclick=()=>act(); document.body.append(button)}
export function look(free=true,nx=0,ny=0){
  target=null; if(!h||!free||!h.can()||!h.id()){if(button)button.hidden=true; return}
  ray.setFromCamera(new THREE.Vector2(nx,ny),h.cam); let best=Infinity; const me=self();
  for(const p of h.all()){
    const q=p.now; if(!q||p.drives||p.body.pet||p.body.hand||!canPunch(me,q))continue;
    ball.center.set(q.x,q.z+Math.min(1.2,p.body.height*.7),-q.y);
    if(!ray.ray.intersectSphere(ball,tip)||h.wall(h.cam.position,tip))continue;
    const d=tip.distanceTo(h.cam.position); if(d<best){best=d;target=p}
  }
  button.hidden=!target; if(target)button.textContent=(h.touch?'Tap to punch ':'F or click to punch ')+target.name;
}
export function act(nx=0,ny=0){look(true,nx,ny); if(!target)return false; const now=performance.now(); if(now-last<COOLDOWN)return true; last=now; const q=target.now; sound.punch(q.x,q.y,q.z+1.2,'swing'); h.send({t:'punch',to:target.id}); return true}
export function news(m){
  if(!h)return; const now=performance.now(); swings.set(m.a,now); hits.set(m.b,now);
  if(m.a===h.id()){ownSwing=now;side*=-1;if(!fist){fist=makeFist(h.self());h.sc.add(fist)}}
  if(m.b===h.id())h.push(m.dx,m.dy);
  sound.punch(m.x,m.y,m.z+1.2,'hit');
}
export function update(){if(!h)return; if(!h.can()){button.hidden=true;target=null} const now=performance.now();
  for(const [id,t] of swings)if(now-t>=SWING)swings.delete(id);
  for(const [id,t] of hits)if(now-t>=RECOIL)hits.delete(id);
  for(const p of h.all()){const a=swings.get(p.id), b=hits.get(p.id); p.body.combat={punch:a===undefined?0:Math.sin(Math.PI*Math.min(1,(now-a)/SWING)),hurt:b===undefined?0:Math.sin(Math.PI*Math.min(1,(now-b)/RECOIL))}}
}
export function follow(){if(fist)poseFist(fist,h.cam,(performance.now()-ownSwing)/1000,side)}
export function lost(){target=null;swings.clear();hits.clear();last=ownSwing=-Infinity;if(button)button.hidden=true;if(fist)fist.visible=false}
