import * as THREE from 'three';
import {TV,nearTV} from './dj-rules.js';
let app,box,form,password,next,status,pending=false,timer;
const ray=new THREE.Raycaster(), point=new THREE.Vector3(), plane=new THREE.Plane(new THREE.Vector3(1,0,0),-TV.x);
export const on=()=>!!box?.open;
export function aimed(nx=0,ny=0){
  if(!app||on()||!app.can())return false;
  const c=app.cam.position;
  if(!nearTV({x:c.x,y:-c.z,z:c.y-1.6}))return false;
  ray.setFromCamera(new THREE.Vector2(nx,ny),app.cam);
  return !!ray.ray.intersectPlane(plane,point)&&Math.abs(point.z+TV.y)<=TV.w/2&&Math.abs(point.y-TV.z)<=TV.h/2&&!app.blocked(c,point.clone().addScaledVector(ray.ray.direction,-.12));
}
export function click(nx=0,ny=0){if(!aimed(nx,ny))return false; app.stop(); app.free(); form.hidden=false; next.hidden=true; password.value=''; status.textContent='Enter the password to control music for everyone.'; box.showModal(); password.focus(); return true}
function wait(){pending=true; next.disabled=true; form.querySelector('button').disabled=true; clearTimeout(timer); timer=setTimeout(()=>reply({ok:false,error:'No response. Check your connection and try again.'}),8000)}
export function reply(m){if(!on())return; clearTimeout(timer); pending=false; next.disabled=false; form.querySelector('button').disabled=false; if(!m.ok){status.textContent=m.error; return} form.hidden=true; next.hidden=false; password.value=''; status.textContent=m.action==='next'?'Song changed for everyone.':'Unlocked. Next song changes the music for everyone.'; next.focus()}
export function init(a){app=a; box=document.createElement('dialog'); box.id='music-control'; box.setAttribute('aria-labelledby','music-title'); box.style.cssText='color:#fff;background:#14221d;border:1px solid #658673;border-radius:18px;padding:26px;width:min(360px,85vw);font:16px Quicksand,sans-serif';
  box.innerHTML='<h2 id="music-title" style="margin:0 0 12px">G3T music</h2><p role="status" aria-live="polite"></p><form><label for="music-password">Password</label><input id="music-password" type="password" autocomplete="off" required maxlength="64" style="display:block;box-sizing:border-box;width:100%;margin:10px 0;padding:10px"><button type="submit">Unlock</button></form><button type="button" data-next hidden>Next song</button> <button type="button" data-close>Close</button>';
  document.body.append(box); form=box.querySelector('form'); password=box.querySelector('input'); next=box.querySelector('[data-next]'); status=box.querySelector('[role=status]');
  box.addEventListener('keydown',e=>e.stopPropagation()); box.addEventListener('keyup',e=>e.stopPropagation());
  form.onsubmit=e=>{e.preventDefault(); if(pending)return; if(!app.live())return status.textContent='Connect to the campus before changing music.'; wait(); app.send({t:'dj',action:'unlock',password:password.value})};
  next.onclick=()=>{if(pending)return; if(!app.live())return status.textContent='Connection lost. Reconnect and reopen the TV.'; wait(); app.send({t:'dj',action:'next'})};
  box.querySelector('[data-close]').onclick=()=>box.close(); box.onclose=()=>{clearTimeout(timer); pending=false; next.disabled=false; form.querySelector('button').disabled=false; app.lock()};
}
