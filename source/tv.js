// The live TVs of the playgrounds. While somebody plays on a PlayStation, everybody in the same playground sees the game on that screen. Whoever stands outside gets nothing, neither the buttons nor the program.
// The page asks the server for a screen as soon as you stand in its playground, and the server looks where you are, see watch in couch.js. ps/view.js works out the picture. ps.js brings the news here.
import * as THREE from 'three';
import {get,card} from './files.js';
import {inside} from './couch.js';
const AGAIN=5, OUT=2;   // seconds until we ask again, in case the server forgot us, and until the program goes when nobody plays any more
let app=null, list=[], rows=null, send=null, film=null, live=new Map(), code=null, loading=false, beat=9, idle=0; const at={x:0,y:0,z:0}, box=new THREE.Box3(), view=new THREE.Frustum(), M=new THREE.Matrix4();
export const debug={get live(){return live},get code(){return code}};
// l: the screens of ps.js, r(): who plays where, s: a message to the server, w and h: the size of the picture on the screen, f(i): whether a video of jukebox.js lies on it, which covers the game
export function setup(a,l,r,s,w,h,f){app=a; list=l; rows=r; send=s; film=f; for(const t of l)t.size=[w,h]}
function open(t){const c=t.c, i=t.i, p=code.watch({scale:card.lean?1:2,note:n=>{const q=code.NOTE[n]; if(q)app.sound([c.x,-c.z,c.y],q[0],q[1],q[2],q[3]*.7,q[4]??'triangle')}}), map=new THREE.CanvasTexture(p.canvas); map.colorSpace=THREE.SRGBColorSpace; map.generateMipmaps=false; map.minFilter=THREE.LinearFilter; map.magFilter=THREE.LinearFilter;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(...t.size),new THREE.MeshBasicMaterial({map,toneMapped:false,fog:false})); m.name='tv'; m.position.set(c.x+t.fx*.004,c.y,c.z+t.fz*.004); m.rotation.y=t.to; m.visible=false; m.updateMatrixWorld(); box.setFromObject(m); const o={p,m,map,box:box.clone(),since:AGAIN}; live.set(i,o); p.row(rows().get(i)); app.sc.add(m); return o}
function shut(i,tell){const o=live.get(i); if(!o)return; live.delete(i); if(tell)send({do:'watch',i,on:false}); app.sc.remove(o.m); o.m.geometry.dispose(); o.m.material.dispose(); o.map.dispose(); o.p.close()}
// you play yourself, or the line broke
export function stop(tell=true){for(const i of [...live.keys()])shut(i,tell)}
export function news(m){const o=live.get(m.i); if(!o)return; if(m.s){if(m.s.some(Boolean))o.p.row(m); else shut(m.i,false)} else if(m.log)o.p.log(m.log); else if(m.run)o.p.run(m.run); else if(m.by!==undefined)o.p.key(m)}
// one frame. on: whether you can watch now
export function tick(dt,on){if(!app)return; beat+=dt; const c=app.cam.position;
  if(beat>.3){beat=0; at.x=c.x; at.y=-c.z; at.z=c.y-1.6; let any=false; for(const t of list){const yes=on&&rows().has(t.i)&&!film(t.i)&&inside(t.i,at,live.has(t.i)?.4:0); any||=yes; if(!yes)shut(t.i,true); else if(code&&!live.has(t.i))open(t)}
    if(any){idle=0; if(!code&&!loading){loading=true; get('ps').then(b=>{code=new Function(new TextDecoder().decode(b)+';return PS')()}).catch(e=>window.watchError?.(e)).finally(()=>{loading=false})}} else if(code&&(idle+=.3)>OUT)code=null}
  if(!live.size)return; view.setFromProjectionMatrix(M.multiplyMatrices(app.cam.projectionMatrix,app.cam.matrixWorldInverse));
  for(const [i,o] of live){o.since+=dt; if(o.since>AGAIN){o.since=0; send({do:'watch',i,on:true})} const t=list[i], seen=(c.x-t.c.x)*t.fx+(c.z-t.c.z)*t.fz>0&&view.intersectsBox(o.box); if(o.p.tick(dt,seen)){o.map.needsUpdate=true; o.m.visible=true} else if(!o.p.state.on)o.m.visible=false}}
