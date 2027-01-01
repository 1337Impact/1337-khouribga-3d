// The PlayStations of the playgrounds on floor 1 and floor 2. Look at a screen or its chairs and a popup shows. E sits you down before it and brings your eyes to the screen, and whoever presses E there next takes the chair beside you and plays against you.
// The games themselves are ps/main.js, and so is the panel for YouTube. That program only loads when you press E, and it goes away with its pictures when you leave, so nobody pays for games they do not play.
// It comes as a plain script and not as a module, because a browser never forgets a module. couch.js holds who plays where, and app2.js and crowd.js reach this file through games.js.
import * as THREE from 'three';
import {get} from './files.js';
import * as tv from './tv.js';
import * as chair from './chair.js'; import * as gamer from './gamer.js'; import * as jukebox from './jukebox.js';
const REACH=3.3, NEAR=2, W=1.426, H=.792, X=.05, Y=.002, LAYER=2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=k=>k*k*(3-2*k);   // metres: how near you have to stand to the screen, or to a chair. then the picture on the screen as furn.py draws it, and the layer of the people
let app=null, net=null, list=[], rows=new Map(), target=null, said='', cur=null, k=0, box=null, prog=null, seated=false, size='', rect=null, turn=0, eyes=0, last=null, byChair=null;
export const debug={tv:tv.debug,get list(){return list},get rows(){return rows},get prog(){return prog},get at(){return k},get rect(){return rect},get box(){return box}};
export const shown=()=>cur!==null, aimed=()=>target!==null;
// nothing in the 3D picture moves while you play, so app2.js draws none. a video on this screen is part of that picture, see jukebox.js
export const rests=()=>prog!==null&&k===1&&!prog.clear;

// app: cam, inst, solid, popup, touch, still, say, sound(place,from,to,seconds,volume,wave), open() and close() for the mouse
export function setup(a){app=a; for(const [n,lv,x,y,z,r] of a.inst){if(n!=='tvgame')continue; const t=r*Math.PI/180, fx=Math.cos(t), fz=-Math.sin(t); list.push({i:list.length,fx,fz,c:new THREE.Vector3(x+fx*X,z+Y,-y+fz*X),front:new THREE.Vector3(x+fx*(X+.12),z+Y,-y+fz*(X+.12)),to:Math.atan2(fx,fz)})} const C=chair.all().filter(s=>s.g?.name==='pschair'); for(const t of list)t.seats=[C[t.i*2],C[t.i*2+1]]; a.popup.onclick=()=>join(); tv.setup(a,list,()=>rows,send,W,H,jukebox.shows); jukebox.setup(list,W,H)}
export function init(n){net=n}   // send, id(), live()
const live=()=>!!net?.live(), send=o=>{if(live())net.send({t:'ps',...o})};

// ---------------------------------------------------------------- what the server says
export function sync(l){rows=new Map((l??[]).map(r=>{r.at=performance.now(); return [r.i,r]})); if(cur){seated=false; send({do:'sit',i:cur.i})}}   // the line is back, so you sit down again
export function lost(){rows.clear(); eyes=0; tv.stop(false); seated=false; prog?.row(null,0)}
export function news(m){const mine=cur?.i===m.i; if(m.eyes!==undefined){if(mine){eyes=m.eyes; prog?.eyes(eyes)} return} if(m.ask){if(mine)prog?.ask(m.ask); return} if(m.by!==undefined&&mine)return prog?.heard(m); if(m.log||m.run||m.by!==undefined)return tv.news(m); if(m.no){if(cur?.i===m.i)hide('Two people play here already'); return}
  m.at=performance.now(); if(m.s.some(Boolean))rows.set(m.i,m); else rows.delete(m.i); tv.news(m); if(!mine)return; const s=m.s.findIndex(q=>q?.[0]===net.id()); if(s>=0){seated=true; settle(s); prog?.row(m,net.id())} else if(seated)hide('You left the screen')}

// ---------------------------------------------------------------- the popup
const V=new THREE.Vector3(), dir=new THREE.Vector3(), ray=new THREE.Raycaster(), plane=new THREE.Plane(), ball=new THREE.Sphere(new THREE.Vector3(),.5), E3=new THREE.Euler(0,0,0,'YXZ'), Q=new THREE.Quaternion();
const words=t=>{const L=rows.get(t.i)?.s.filter(Boolean)??[]; return L.length===2?`${L[0][1]} and ${L[1][1]} are playing`:L.length?`Play against ${L[0][1]}`:'Play on the PlayStation'}, full=t=>(rows.get(t.i)?.s.filter(Boolean).length??0)>1;
export function look(free){if(!app)return; const c=app.cam.position; let b=null, v=9; byChair=null; if(free&&!cur&&k===0){app.cam.getWorldDirection(dir); for(const t of list){if(Math.abs(c.y-t.c.y)>1.1)continue; const x=t.c.x-c.x, z=t.c.z-c.z, d=Math.hypot(x,z); if(d>REACH||d>=v||-(x*t.fx+z*t.fz)<d*.35||d<.25)continue; if(V.copy(t.c).sub(c).normalize().dot(dir)<.86)continue; v=d; b=t}
    if(!b)for(const t of list)for(const s of t.seats){const x=s.x-c.x, y=s.z+.75-c.y, z=-s.y-c.z, d=Math.hypot(x,z); if(Math.abs(y+.95)>.65||d>NEAR||d>=v||(x*dir.x+y*dir.y+z*dir.z)<Math.hypot(d,y)*.93||app.solid.blocked(c,V.set(s.x,s.z+.8,-s.y)))continue; v=d; b=t; byChair=s}}
  if(b&&!byChair&&app.solid.blocked(c,b.front))b=null; target=b; const text=b?words(b):''; if(text!==said){said=text; const [e,key]=app.popup.children; app.popup.classList.toggle('on',!!text); if(text){e.textContent=text; key.hidden=full(b)}}}
export function point(){if(!target)return; if(byChair)V.set(byChair.x,byChair.z+1.25,-byChair.y); else{V.copy(target.c); V.y+=H/2+.07} V.project(app.cam); app.popup.style.transform=`translate(${clamp((V.x+1)/2*innerWidth,130,innerWidth-130).toFixed(1)}px,${clamp((1-V.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`}
export function click(nx,ny){if(!target)return false; const t=target; ray.setFromCamera(V.set(nx,ny,0),app.cam); if(byChair){ball.center.set(byChair.x,byChair.z+.65,-byChair.y); return ray.ray.intersectsSphere(ball)&&join()} plane.setFromNormalAndCoplanarPoint(dir.set(t.fx,0,t.fz),t.c); const p=ray.ray.intersectPlane(plane,V); if(!p||Math.abs(p.y-t.c.y)>H/2+.05||Math.hypot(p.x-t.c.x,p.z-t.c.z)>W/2+.05)return false; return join()}
export const act=()=>cur!==null||join();

// ---------------------------------------------------------------- sitting down and leaving
// the chair of your place, left or right, as the server counts. your body looks at the middle of the screen, also while your eyes are close to it
function settle(s){const q=cur?.seats[s]; if(!q||chair.seated()===q)return; chair.swap(q,Math.atan2(cur.c.y-q.z-Math.max(1.12,q.h+.66),Math.hypot(cur.c.x-q.x,cur.c.z+q.y)),true)}
// who plays, for crowd.js. it puts a controller into their hands
export const plays=id=>{for(const r of rows.values())if(r.s.some(q=>q?.[0]===id))return true; return false}, hold=gamer.step;
function join(){if(!target)return false; if(full(target))return true; const t=cur=target; target=null; said=''; app.popup.classList.remove('on'); seated=false; size=''; const me=++turn; eyes=0; tv.stop(); document.body.classList.add('gaming'); app.open(); settle(rows.get(t.i)?.s[0]?1:0); send({do:'sit',i:t.i}); addEventListener('keyup',up); addEventListener('blur',off);
  get('ps').then(b=>{if(turn===me)mount(new Function(new TextDecoder().decode(b)+';return PS')(),t)}).catch(e=>{if(turn===me){window.watchError?.(e); hide('The games did not load. Try again')}}); return true}
function mount(code,t){box=document.createElement('div'); box.id='ps'; box.className='ph-no-capture'; box.setAttribute('role','application'); box.setAttribute('aria-label','PlayStation'); document.body.append(box); const at=[t.c.x,-t.c.z,t.c.y];
  prog=code.open(box,{touch:app.touch,send,leave:hide,tube:{now:()=>jukebox.now(t.i),play:s=>jukebox.play(t.i,s),turn:jukebox.turn,louder:n=>jukebox.louder(t.i,n),hush:jukebox.hush},blip:(...a)=>app.sound(at,...a),told:(game,two)=>window.watch?.('playstation_played',{game,two})}); const r=rows.get(t.i); if(seated&&r)prog.row(r,net.id()); prog.eyes(eyes); size=''}   // view() shows it with the next frame
// everything of the games goes, so the browser can take its memory back
export function hide(why){if(!cur)return; turn++; if(seated||live())send({do:'up'}); last=cur; cur=null; seated=false; chair.stand(); removeEventListener('keyup',up); removeEventListener('blur',off); prog?.close(); prog=null; box?.remove(); box=null; rect=null; app.cam.layers.enable(LAYER); document.body.classList.remove('gaming'); if(app.still)k=0; app.close(); if(typeof why==='string')app.say(why)}


// ---------------------------------------------------------------- your eyes before the screen
// where the screen lies in the window. a phone needs room for the thumbs, beside the screen or under it
function frame(){const w=innerWidth, h=innerHeight, tall=w<h, side=app.touch&&!tall?160:w*.03, top=app.touch&&!tall?6:tall?Math.max(64,h*.13):30, room=h-top-(app.touch&&!tall?54:60), tw=Math.min(w-2*side,room*W/H), th=tw*H/W; return {x:(w-tw)/2,y:tall?top:top+(room-th)/2,w:tw,h:th,tall}}
// app2.js calls this after it has put the camera into your head
export function view(cam,dt){if(!cur&&k===0)return; k=app.still?+!!cur:clamp(k+(cur?dt/.6:-dt/.4),0,1); const t=cur??last, f=frame(), u=smooth(k), px=f.w/W, d=innerHeight/(2*px*Math.tan(cam.fov*Math.PI/360)); E3.set(0,t.to,0); Q.setFromEuler(E3); V.set(t.c.x+t.fx*d,t.c.y+(f.y+f.h/2-innerHeight/2)/px,t.c.z+t.fz*d);
  if(k===1){cam.position.copy(V); cam.quaternion.copy(Q)} else{cam.position.lerp(V,u); cam.quaternion.slerp(Q,u)}
  if(!cur)return; if(k>.6)cam.layers.disable(LAYER); if(k<1||!prog)return; box.classList.add('on'); const s=[innerWidth,innerHeight,devicePixelRatio].join(); if(s!==size){size=s; rect=f; prog.fit(f)}}   // whoever stands between you and the screen would hide it
// one frame of the game itself. still: the page is in its menu
export function tick(dt,still){if(prog&&k===1)prog.tick(dt,still); tv.tick(dt,!cur&&live())}

// ---------------------------------------------------------------- keys. true means nobody else hears it
export function key(e){if(!cur||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return false; if(prog)return prog.key(e,true); if(e.code==='Escape'){if(!e.repeat)hide(); return true} return e.code!=='KeyV'}
function up(e){prog?.key(e,false)} function off(){prog?.blur()}
// a controller. on says whether a button is down, x and y are the left stick
let menu=false; export function pad(on,x,y){if(!prog)return; const m=+(x<-.5||on(14))|(x>.5||on(15))<<1|(y>.5||on(12))<<2|(y<-.5||on(13))<<3|(on(0)||on(7))<<4|(on(1)||on(2))<<5, s=on(9); prog.pad(m,s&&!menu); menu=s}
