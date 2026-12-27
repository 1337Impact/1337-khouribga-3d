// Playing pool and table football at the tables of the campus. Come close and a popup shows above the table. E starts a game alone, whoever presses E there next plays against you, and two more can join as partners.
// While you play, your eyes hang over the real table. pool.js, foos.js and tables.js hold the rules, the server works out every shot and every goal, and felt.js draws the balls. This file only shows and asks.
// app2.js and crowd.js reach this file through games.js.
import * as THREE from 'three';
import * as felt from './felt.js'; import * as stance from './stance.js'; import * as pool from './pool.js'; import * as foos from './foos.js';
import {AWAY,HOLD,SHOT,isPool,side,mate,place,hands} from './tables.js';
const $=s=>document.querySelector(s), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), now=()=>performance.now(), REACH=1.15, GONE=2.6, SEND=50, ALL=[0,1,2,3];   // metres: how near you play and how far you may walk off. milliseconds between two pieces of news of your rods
let app=null, net=null, box=null, tables=[], rows=new Map(), target=null, open=false, E={}, sure=0, poked=0, asked=0, foe='';
export const debug={get tables(){return tables},get rows(){return rows},get me(){return me()},get target(){return target},get aim(){return A},get frame(){const q=me(); return q&&tables[q.i].L},shoot:()=>shoot(),point:(x,y,p,s)=>{A.rest=0; A.x=x; A.y=y; if(p!==undefined)A.p=p; if(s!==undefined)A.s=s},feel:felt.debug,project:(i,x,y)=>{const v=local(tables[i],x,y).project(app.cam); return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]}};

// app: cam, solid, popup, touch, still, say, sound(kind,place,force), open() and close() for the mouse
export function setup(a){app=a; tables=felt.debug.tables.map((t,i)=>({i,t,pool:isPool(i),x:t.at.x,y:-t.at.z,z:t.at.y,L:null,sim:null,note:null,live:null,shown:[0,0]})); a.popup.onclick=()=>join(); build(); for(const r of rows.values())lay(r)}
export function init(n){net=n}   // send, id(), live()
const me=()=>{const id=net?.live()?net.id():0; if(id)for(const [i,r] of rows)for(const s of ALL)if(r.s[s]?.[0]===id)return {i,s,k:side(s)}; return null};
// told: what the server knows of you: 0 you look at the game, 1 you look around beside the table, 2 you walked away, and left since when
let told=0, left=0, shownAt=0;
const beside=q=>{const t=tables[q.i], y=app.cam.position.y-t.z; return y>0&&y<2.6&&off(t,app.cam.position)<=(told===2?GONE-.3:GONE)};
// on: you play, or you stand beside your table. whoever walked away still has the place for a while, but is free for everything else
export const shown=()=>open, on=()=>{const q=me(); return !!q&&(open||beside(q))}, aimed=()=>target!==null;

// ---------------------------------------------------------------- what the server says
const until=r=>{if(r.g?.ms!==undefined)r.due=now()+r.g.ms; r.since=now(); return r};
export function sync(l){rows=new Map((l??[]).map(r=>[r.i,until(r)])); for(const t of tables){t.sim=null; t.note=null; if(!rows.has(t.i))clear(t)} for(const r of rows.values())lay(r); if(open&&!me())hide(); paint()}
export function lost(){rows.clear(); told=0; for(const t of tables)clear(t); paint()}
function clear(t){t.L=null; t.hc=null; t.sim=null; t.live=null; t.note=null; if(t.pool){felt.tidy(t.t); felt.balls(t.t,pool.rack()); felt.cue(t.t,null); felt.lines(t.t,null); felt.hand(t.t,null)} else{t.goal=null; felt.score(t.t,[0,0]); felt.field(t.t,[0,0],foos.begin(),false)}}
// a table looks like its row says
function lay(r){const t=tables[r.i]; if(!t)return; if(!r.g)return clear(t); if(t.pool){t.L=r.g.f.b; t.hc=null; if(!t.sim)felt.balls(t.t,t.L)} else{t.live??=foos.begin(me()?.i===t.i?me().k:0); t.live.p=r.g.p.slice(); felt.score(t.t,r.g.p); fresh(t,r.g.m)}}
// the server sends where the ball is. from there this page goes on alone until the next news, with your own rods where your hand is
function fresh(t,m){const g=t.live, q=me(), own=q?.i===t.i?hands(rows.get(t.i).s,q.s):[]; if(own.length&&rows.get(t.i).g?.solo)return;   // alone your own page moves the ball
  const keep=own.length&&!m.w&&now()<(t.trust??0), x=g.b[0], y=g.b[1]; if(!keep)g.b=m.b.slice(); g.wait=m.w; m.r.forEach((r,h)=>{const o=g.r[h]; if(own.includes(h))return; o.w=!!r[3]; o.p=r[4]; o.to=r[1]; o.x=r[0]; if(r[2]<o.k||r[2]>=foos.SWING)o.k=r[2]});
  if(own.length&&hold.asks){const k=m.r[own[0]][2]; if(k<.25){trip+=(clamp(now()-hold.asks-k*1000,0,250)-trip)*.4; hold.asks=0} else if(now()-hold.asks>600)hold.asks=0}
  // your kick reaches the server a little later, so you play the ball where it will be then
  if(own.length&&!keep&&!m.w&&trip>8){const f={b:g.b.slice(),r:g.r.map(r=>({...r,hit:true})),p:g.p,wait:0,to:g.to,still:0}; if(foos.move(f,trip/1000)<0)g.b=f.b}
  // what the news changed is a small step for the eye, which fades. the ball itself is never late
  if(!keep&&t.err){t.err[0]+=x-g.b[0]; t.err[1]+=y-g.b[1]}}
let trip=0;
export function news(m){const t=tables[m.i], q=me();
  if(m.no)return app?.say('Four people play here already'); if(m.idle)return app?.say('You did not play for a while, so the table is free again');
  if(m.m&&!m.s){if(t&&rows.get(m.i)?.g){t.live??=foos.begin(); fresh(t,m.m); for(const k of m.ev??[])if(k!=='kick'||now()-(t.heard??-9e3)>300)noise(t,k)} return}
  if(m.aim){if(t&&m.n===rows.get(m.i)?.g?.f?.n)t.other={n:m.n,to:m.aim,c:m.c??null,at:t.other?.n===m.n?t.other.at:null}; return}
  if(m.shot){const r=until(m.row), old=rows.get(m.i); rows.set(m.i,r); if(!t)return; const from=t.L??old?.g?.f.b; t.note={foul:m.foul,why:m.why,by:m.by,n:r.g.f.n}; if(!from)return lay(r);
    const b=from.map(p=>p&&p.slice()); if(m.shot.c)b[0]=m.shot.c; const mine=q?.i===m.i&&q.s===m.by; t.sim={g:pool.begin(b,m.shot),b,shot:m.shot,by:m.by,t0:now()+(mine?90:480),mine}; t.L=r.g.f.b; if(q?.i===m.i){A.sent=0; A.p=.5; A.s=A.e=0; A.pull=0; A.c=null} return paint()}
  if(!m.s)return; const old=rows.get(m.i); if(m.s.some(Boolean))rows.set(m.i,until(m)); else rows.delete(m.i);
  const p=me(), mine=p?.i===m.i; if(mine){foe=team(m,1-p.k)||foe; A.sent=0}
  if(open&&!mine&&!p)hide(); if(!t)return; if(m.slow!==undefined)t.note={foul:'slow',why:'',by:m.slow,n:m.g.f.n}; else if(!old?.g||m.g&&t.pool&&m.g.f.n!==t.note?.n)t.note=null;
  if(!m.g)clear(t); else{const begun=!old?.g||old.g.over&&!m.g.over||old.g.solo!==m.g.solo; if(begun){t.sim=null; t.live=null; t.note=null; if(t.pool)felt.tidy(t.t); if(mine)start(p)} lay(m); if(m.goal!==undefined){noise(t,'goal'); t.scored={t:now(),k:m.goal}; t.goal={t:now(),x:clamp(t.shown[0],-.075,.075),k:m.goal?-1:1}}
    if(mine&&q?.i!==m.i){if(!begun)start(p); show()} if(mine&&begun){sure=0; show(); if(!m.g.solo)app.sound('start',at(t,0,0),1)}}
  paint()}
const at=(t,x,y)=>{const v=local(t,x,y); return [v.x,-v.z,v.y]}, noise=(t,k,x=0,y=0,f=1,late=0)=>{const p=at(t,x,y); if(Math.hypot(p[0]-app.cam.position.x,p[1]+app.cam.position.z)<14)app.sound(k,p,f,late)};

// the names of one side of a table
const team=(r,k)=>ALL.filter(s=>side(s)===k&&r.s[s]).map(s=>r.s[s][1]).join(' and ');

// ---------------------------------------------------------------- the popup
const V=new THREE.Vector3(), W=new THREE.Vector3(), L0=new THREE.Vector3(), dir=new THREE.Vector3(), ray=new THREE.Raycaster(), up=new THREE.Vector3(0,1,0), plane=new THREE.Plane(), M=new THREE.Matrix4(), Q=new THREE.Quaternion(); let said='', spotted=0;
const top=t=>t.pool?.86:.9, local=(t,x,y,z=top(t),o=L0)=>o.set(x,z,-y).applyMatrix4(t.t.m);
// how far you stand from the edge of a table
const off=(t,p)=>{const q=W.set(p.x,t.z,p.z).applyMatrix4(t.t.inv), [a,b]=t.pool?[.7,1.3]:[.37,.7]; return Math.hypot(Math.max(0,Math.abs(q.x)-a),Math.max(0,Math.abs(q.z)-b))};
export function look(free){if(!app)return; const c=app.cam.position; let b=null, v=9; if(free&&net?.live()){app.cam.getWorldDirection(dir); const l=Math.hypot(dir.x,dir.z)||1; for(const t of tables){const y=c.y-t.z; if(y<.9||y>2.1||!t.t.on.visible)continue; const d=off(t,c); if(d>REACH||d>=v)continue; const x=t.x-c.x, z=-t.y-c.z; if((x*dir.x+z*dir.z)/Math.hypot(x,z)/l<.55)continue; v=d; b=t}}
  // while the campus still loads, the furniture blinks for a picture now and then. a table you looked at stays yours for a moment, or E would do nothing
  if(b)spotted=now(); else if(free&&target&&net?.live()&&now()-spotted<200)return;
  if(b&&app.solid.blocked(c,V.set(b.x,b.z+1.05,-b.y)))b=null; let text='', full=false; if(b){const r=rows.get(b.i), s=r?.s??[null,null,null,null], n=b.pool?'pool':'babyfoot', L=s.filter(Boolean), to=place(s,stands(b)); full=to<0; text=full?`${team(r,0)} play ${team(r,1)}`:!L.length?`Play ${n}`:L.length===1?`Play ${n} against ${L[0][1]}`:`Play with ${s[mate(to)][1]}`}
  target=b&&{t:b,full}; if(text!==said){said=text; const [e,k]=app.popup.children; app.popup.classList.toggle('on',!!text); if(text){e.textContent=text; k.hidden=full}}}
export function point(){if(!target)return; const t=target.t; V.set(t.x,t.z+1.08,-t.y).project(app.cam); app.popup.style.transform=`translate(${clamp((V.x+1)/2*innerWidth,130,innerWidth-130).toFixed(1)}px,${clamp((1-V.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`}
// the side where you stand counts at football. at pool it makes no difference
function stands(t){return t.pool?0:W.copy(app.cam.position).applyMatrix4(t.t.inv).x>0?0:1}
function join(){if(!target||target.full||now()-asked<1200)return !!target; asked=now(); const t=target.t; window.watch?.('table_joined',{game:t.pool?'pool':'babyfoot'}); net.send({t:'play',do:'sit',i:t.i,s:stands(t)}); return true}
export function click(nx,ny){if(!target||target.full)return false; const t=target.t; ray.setFromCamera(V.set(nx,ny,0),app.cam); plane.setFromNormalAndCoplanarPoint(up,local(t,0,0)); const p=ray.ray.intersectPlane(plane,W); if(!p)return false; p.applyMatrix4(t.t.inv); return Math.abs(p.x)<.75&&Math.abs(p.z)<1.35&&join()}
// E. true means nothing else hears the key
export function act(){if(open)return true; if(on()){show(); return true} return join()}
export function hint(){if(open||!on())return ''; const r=rows.get(me().i), k=app.touch?'Tap here':'Press E'; return (r.g?.over?'The game is over. ':'')+k+` to play on. If you walk away, your place waits ${HOLD/1000} seconds`}
function leave(){const q=me(), r=q&&rows.get(q.i); if(r&&!r.g.solo&&!r.g.over&&!r.s[mate(q.s)]&&sure<now()){sure=now()+4000; return paint()} sure=0; net.send({t:'play',do:'up'}); hide()}

// ---------------------------------------------------------------- your eyes over the table
// from above you see everything. from behind the cue you see what a player sees
const HIGH=[1.72,1.45], eyes={p:new THREE.Vector3(),to:new THREE.Vector3(),up:new THREE.Vector3(),fov:72,new:true,near:0}, aim3={p:new THREE.Vector3(),to:new THREE.Vector3(),up:new THREE.Vector3()}; let low=false, seen=null;
function show(){if(open||!on())return; open=true; shownAt=now(); eyes.new=true; seen=null; const t=tables[me().i]; box.dataset.game=t.pool?'pool':'foos'; A.c=null; A.sent=0; A.x=0; A.y=1; document.body.classList.add('plays'); app.popup.classList.remove('on'); said=''; target=null; app.open(); paint()}
function start(q){const t=tables[q.i]; Object.assign(A,{c:null,pull:0,p:.5,s:0,e:0,sent:0,x:0,y:1}); hold.x=hold.a=hold.more=0; if(!t.pool)t.live=foos.begin(q.k)}
export function hide(){if(!open)return; open=false; loose(false); A.pull=0; edge=0; keys.clear(); document.body.classList.remove('plays'); if(box.contains(document.activeElement))document.activeElement.blur(); for(const t of tables)if(t.pool){felt.lines(t.t,null); felt.hand(t.t,null); if(!t.sim){felt.cue(t.t,null); if(t.hc&&t.L){t.hc=null; felt.balls(t.t,t.L)}}} app.cam.fov=innerWidth<innerHeight?84:72; app.cam.updateProjectionMatrix(); app.close()}
function swap(){low=!low; edge=0; A.rest=0; paint()}
// at football you stand at your own handles, look down over them and shoot to the right
const BEHIND=.82, OVER=1.12; function foosView(t,U,D){local(t,0,0,top(t),D.to); D.p.copy(D.to).addScaledVector(U,-BEHIND); D.p.y+=OVER; D.to.addScaledVector(U,-.09)}
const foosFov=cam=>{const far=Math.hypot(BEHIND,OVER), H=innerHeight; return 2*Math.atan(Math.max(.47/(H<480?.8:(H-130)/H),.9/((innerWidth-(app.touch?200:60))/innerWidth)/cam.aspect)/far)*180/Math.PI};
// app2.js calls this after it has put the camera into your head
export function view(cam,dt){if(!open||!on())return; const q=me(), t=tables[q.i], tall=innerWidth<innerHeight, D=aim3; let fov;
  if(t.pool&&low){if(may()||!seen){const w=white()??[0,pool.HEAD]; seen={x:w[0],y:w[1],dx:A.x,dy:A.y,far:.82+A.pull*.12,h:1.19,over:0}} else{seen.h=1.55; seen.over=1; seen.far=1}
    const s=seen; local(t,s.x-s.dx*s.far,s.y-s.dy*s.far,s.h,D.p); local(t,s.over?s.x*.3+s.dx*.3:s.x+s.dx*.42,s.over?s.y*.3+s.dy*.3:s.y+s.dy*.42,.84,D.to); D.up.set(0,1,0); fov=tall?74:54}
  else{const along=dir.set(0,0,!t.pool&&q.k?1:-1).transformDirection(t.t.m), U=D.up.copy(along); if(!tall)U.set(along.z,0,-along.x);   // on a wide screen the table lies on its side
    if(!t.pool&&!tall){foosView(t,U,D); fov=foosFov(cam)} else{const h=HIGH[t.pool?0:1]; local(t,0,0,top(t),D.to); D.p.copy(D.to).addScaledVector(U,tall?-.3:-.5); D.p.y+=h; const [a,b]=t.pool?[.74,1.34]:[tall?.58:.5,.75], [hx,hy]=tall?[a,b]:[b*1.06,a], H=innerHeight, X=innerWidth, ph=H<480?.74:tall?(H-250)/H:(H-190)/H, pw=(X-(tall?t.pool?100:16:t.pool||app.touch?200:60))/X; fov=2*Math.atan(Math.max(hy/ph,hx/pw/cam.aspect)/h)*180/Math.PI}}
  if(eyes.new){eyes.new=false; eyes.p.copy(cam.position); cam.getWorldDirection(V); eyes.to.copy(cam.position).addScaledVector(V,1.4); eyes.up.set(0,1,0); eyes.fov=cam.fov}
  // the way down behind the cue is slow, and from then on the eyes stay on the stick
  eyes.near=t.pool&&low&&may()?Math.min(1,eyes.near+dt/1.1):0; const k=app.still?1:1-Math.exp(-dt*(eyes.near?4.5+30*eyes.near**3:5.5)); eyes.p.lerp(D.p,k); eyes.to.lerp(D.to,k); eyes.up.lerp(D.up,k); eyes.fov+=(fov-eyes.fov)*k; cam.position.copy(eyes.p); cam.quaternion.setFromRotationMatrix(M.lookAt(eyes.p,eyes.to,V.copy(eyes.up).normalize())); if(Math.abs(cam.fov-eyes.fov)>.01){cam.fov=eyes.fov; cam.updateProjectionMatrix()}}
// a point of the screen on the table
function spot(e,t){ray.setFromCamera(V.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2,0),app.cam); plane.setFromNormalAndCoplanarPoint(up,local(t,0,0,t.pool?top(t):.89)); const p=ray.ray.intersectPlane(plane,W); if(!p)return [0,0]; p.applyMatrix4(t.t.inv); return [p.x,-p.z]}

// ---------------------------------------------------------------- pool: the aim
const A={x:0,y:1,p:.5,s:0,e:0,c:null,pull:0,sent:0,rest:0,slow:1}, keys=new Set();   // rest: how far the stick still has to turn. slow: less than 1 while it points at a ball. direction, power, spin up and sideways, where you put the cue ball, how far you pull the stick back right now, and when you sent a shot
const cur=()=>{const q=me(), r=q&&rows.get(q.i); return r?.g?{q,r,g:r.g,t:tables[q.i]}:null}, may=()=>{const c=cur(); return !!c&&c.t.pool&&!c.t.sim&&!c.g.over&&c.g.who===c.q.s&&!(A.sent&&now()-A.sent<2500)&&!stuck(c.r)};
const stuck=r=>[0,1].some(k=>{const L=ALL.filter(s=>side(s)===k&&r.s[s]); return L.length&&L.every(s=>r.gone[s])});
const white=()=>{const c=cur(); return c&&(A.c??c.t.L?.[0])}, set=(x,y)=>{const l=Math.hypot(x,y); A.rest=0; if(l>.004){A.x=x/l; A.y=y/l}}, turn=a=>{const c=Math.cos(a), s=Math.sin(a), r=A.rest; set(A.x*c-A.y*s,A.x*s+A.y*c); A.rest=r};
// behind the cue: a slow hand aims finely and a fast one looks around, and the stick glides to where the hand wants it. px: how far the pointer went, k: more for a finger
let went=0, pace=0; const steer=(e,px,k=1)=>{const ms=clamp(e.timeStamp-went,4,60); went=e.timeStamp; pace+=(Math.abs(px)/ms-pace)*(1-Math.exp(-ms/40)); const f=clamp((pace-.08)/1.3,0,1); A.rest=clamp(A.rest-px*k*(.00035+.00165*f*f*(3-2*f))*mix(A.slow,1,f),-1.2,1.2)}, mix=(a,b,k)=>a+(b-a)*k;
function shoot(){if(!may())return; const c=cur(), f=c.g.f; A.rest=0; A.sent=now(); net.send({t:'play',do:'shot',n:f.n,x:A.x,y:A.y,p:clamp(A.p,0,1),s:A.s,e:A.e,...(f.hand&&A.c&&{c:A.c})}); A.pull=0; paint()}
function put(x,y){const c=cur(), f=c.g.f, b=c.t.L; x=clamp(x,-pool.W+pool.R,pool.W-pool.R); y=clamp(y,-pool.H+pool.R,f.brk?pool.HEAD:pool.H-pool.R); if(pool.fits(b,x,y,f.brk))A.c=[Math.round(x*1e5)/1e5,Math.round(y*1e5)/1e5]}

// ---------------------------------------------------------------- football: your hand
const hold={x:0,a:0,more:0,asks:0,sent:0,at:0};   // x: where your hand is. a: the same with a little help, which is what counts. asks: when a kick went to the server
// when the ball lies in front of one of your men and he almost stands behind it, he moves half of the rest. so you still decide where the ball goes
function help(g,own,dt){let to=0; if(g.wait<=0)for(const q of foos.RODS){if(!own.includes(q.h))continue; const e=(g.b[1]-q.y)*(q.side?-1:1); if(e<-.02||e>.085)continue; let best=.045; for(const m of q.x){const dx=g.b[0]-m-hold.x*q.far; if(Math.abs(dx)<Math.abs(best))best=dx} if(best!==.045)to=clamp(best*.5/q.far,-.35,.35)}
  hold.more+=(to-hold.more)*(1-Math.exp(-dt*16)); hold.a=clamp(hold.x+hold.more,-1,1)} const slide=x=>{busy=true; hold.x=clamp(x,-1,1); const c=cur(); if(c&&!c.t.pool&&c.t.live)for(const h of hands(c.r.s,c.q.s))c.t.live.r[h].to=hold.a=clamp(hold.x+hold.more,-1,1)};
// a press shoots at once. the right button draws the men back, and letting go shoots. the longer, the harder
let drawn=0; const tell=o=>{busy=true; if(!cur()?.g.solo)net.send({t:'play',do:'rod',...o})}; function draw(){const c=cur(); if(!c||c.t.pool||c.g.over||!c.t.live)return; drawn=now(); for(const h of hands(c.r.s,c.q.s))c.t.live.r[h].w=true; tell({x:hold.a,w:true}); hold.sent=hold.a; hold.at=now(); E.kick.classList.add('on')}
function loose(kick=true){if(!drawn)return; const p=foos.TAP+(1-foos.TAP)*clamp((now()-drawn-90)/1000/foos.DRAW,0,1); drawn=0; E.kick.classList.remove('on'); if(kick)return hit(Math.round(p*100)/100); const c=cur(); if(!c||c.t.pool||!c.t.live)return; for(const h of hands(c.r.s,c.q.s))c.t.live.r[h].w=false; tell({x:hold.a,w:false})}
function hit(p=foos.TAP){const c=cur(); if(!c||c.t.pool||c.g.over||!c.t.live)return; const did=hands(c.r.s,c.q.s).map(h=>foos.kick(c.t.live,h,p)).some(Boolean); tell({x:hold.a,w:false,...(did&&{k:p})}); hold.sent=hold.a; if(did)hold.asks=now(); hold.at=now(); if(did){if(app.touch)navigator.vibrate?.(12); E.kick.classList.add('on'); setTimeout(()=>E.kick.classList.remove('on'),120)}}

// ---------------------------------------------------------------- the hands: mouse, fingers, keys and a controller
function build(){box=$('#play'); const q=k=>box.querySelector('.'+k); E=Object.fromEntries(['field','one','two','mid','say','power','spin','kick','again','leave','eye','hide'].map(k=>[k,q(k)])); let d=null;   // d: what the pointer is doing
  const F=E.field; F.addEventListener('contextmenu',e=>e.preventDefault()); F.addEventListener('pointerleave',()=>{edge=0});
  F.addEventListener('pointerdown',e=>{edge=0; const c=cur(); if(!c||d&&d.id!==e.pointerId&&c.t.pool)return; document.activeElement?.blur?.(); const m=e.pointerType==='mouse', p=spot(e,c.t); if(!c.t.pool){if(m){if(e.button===2){try{F.setPointerCapture(e.pointerId)}catch{} draw()} else if(e.button===0)hit(); return} try{F.setPointerCapture(e.pointerId)}catch{} d={id:e.pointerId,p,x:hold.x}; return}
    if(!may()||e.button>0)return; try{F.setPointerCapture(e.pointerId)}catch{} const w=white(), near=w&&Math.hypot(p[0]-w[0],p[1]-w[1])<(m?.05:.1); d={id:e.pointerId,p,sx:e.clientX,sy:e.clientY,far:0,do:c.g.f.hand&&near?'put':m?'pull':'turn'}; A.rest=0; if(d.do==='pull'&&!low)set(p[0]-w[0],p[1]-w[1])});
  F.addEventListener('pointermove',e=>{const c=cur(); if(!c)return; const m=e.pointerType==='mouse', p=spot(e,c.t); if(!c.t.pool){if(m)slide(p[0]/.2); else if(d?.id===e.pointerId)slide(d.x+(p[0]-d.p[0])/.13); return} const w=white(); if(!w||!may())return;
    if(!d){if(m&&low)steer(e,e.movementX); else if(m)set(p[0]-w[0],p[1]-w[1]); const u=e.clientX/innerWidth; edge=m&&low?clamp((.06-u)/.06,0,1)-clamp((u-.94)/.06,0,1):0; return} if(d.id!==e.pointerId)return; d.far=Math.max(d.far,Math.hypot(e.clientX-d.sx,e.clientY-d.sy));
    if(d.do==='put')put(...p); else if(d.do==='pull'){A.pull=low?clamp((e.clientY-d.sy)/(innerHeight*.32),0,1):clamp(((d.p[0]-p[0])*A.x+(d.p[1]-p[1])*A.y)/.55,0,1); A.p=A.pull||A.p; power()}
    else if(low){if(d.far>8)steer(e,e.clientX-(d.lx??d.sx),1.9); d.lx=e.clientX}
    else{if(d.far>8){const a=Math.atan2(p[1]-w[1],p[0]-w[0]), b=Math.atan2(d.p[1]-w[1],d.p[0]-w[0]); let t=a-b; t-=Math.round(t/2/Math.PI)*2*Math.PI; if(Math.hypot(p[0]-w[0],p[1]-w[1])>.06)turn(clamp(t,-.3,.3))} if(d.far>8)d.p=p}});
  const end=e=>{const c=cur(); if(e.pointerType==='mouse'&&drawn&&(e.button===2||e.type==='pointercancel'))return loose(e.type==='pointerup'); if(d?.id!==e.pointerId)return; const o=d; d=null; if(!c||e.type==='pointercancel'){A.pull=0; return} if(!c.t.pool)return; if(o.do==='pull'){if(A.pull>.04)shoot(); A.pull=0; power()} else if(o.do==='turn'&&o.far<=8){const w=white(); if(w)set(o.p[0]-w[0],o.p[1]-w[1])}}; for(const n of ['pointerup','pointercancel'])F.addEventListener(n,end);
  // pull the bar down and let go
  const B=E.power; let b=null; const bar=e=>{const r=B.getBoundingClientRect(); A.pull=clamp((e.clientY-b.y)/(r.height*.8),0,1); if(A.pull>0)A.p=A.pull; power()}; B.addEventListener('pointerdown',e=>{if(!may())return; e.preventDefault(); B.setPointerCapture(e.pointerId); b={y:e.clientY}}); B.addEventListener('pointermove',e=>{if(b)bar(e)}); B.addEventListener('pointerup',()=>{if(!b)return; b=null; if(A.pull>.04)shoot(); A.pull=0; power()}); B.addEventListener('pointercancel',()=>{b=null; A.pull=0; power()});
  // where the stick hits the cue ball: above the middle it follows, below it comes back, and the sides bend its way off a cushion
  const S=E.spin, tip=e=>{const r=S.getBoundingClientRect(); let x=clamp((e.clientX-r.left)/r.width*2-1,-1,1)*1.2, y=clamp(1-(e.clientY-r.top)/r.height*2,-1,1)*1.2; if(Math.abs(x)<.14)x=0; if(Math.abs(y)<.14)y=0; const l=Math.max(1,Math.hypot(x,y)); A.e=x/l; A.s=y/l; spin()}; S.addEventListener('pointerdown',e=>{S.setPointerCapture(e.pointerId); tip(e)}); S.addEventListener('pointermove',e=>{if(S.hasPointerCapture(e.pointerId))tip(e)}); S.addEventListener('keydown',e=>{const v={ArrowUp:[0,.25],ArrowDown:[0,-.25],ArrowLeft:[-.25,0],ArrowRight:[.25,0]}[e.code]; if(v){A.e=clamp(A.e+v[0],-1,1); A.s=clamp(A.s+v[1],-1,1); spin(); e.preventDefault(); e.stopPropagation()}});
  E.kick.addEventListener('pointerdown',e=>{e.preventDefault(); hit()}); E.again.onclick=()=>net.send({t:'play',do:'again'}); E.leave.onclick=leave; E.eye.onclick=swap; E.hide.onclick=hide; for(const k of ['again','leave','eye','hide'])E[k].addEventListener('click',e=>{if(e.detail)E[k].blur()});
  addEventListener('keyup',e=>{keys.delete(e.code)}); addEventListener('blur',()=>{keys.clear(); loose(false); edge=0})}
// a key while you play. true means nothing else hears it
export function key(e){if(!open||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return false; if(e.code==='Escape'){if(!e.repeat)hide(); return true} if(/^(KeyE|KeyI|KeyC)$/.test(e.code))return true; if(e.code==='KeyF'){if(!e.repeat&&cur()?.t.pool)swap(); return true} const inside=box.contains(e.target)&&e.target.tagName==='BUTTON';
  if(/^(Arrow(Left|Right|Up|Down)|Key[WASD]|Shift(Left|Right))$/.test(e.code)){keys.add(e.code); if(e.code.startsWith('Arrow'))e.preventDefault(); return true} if(e.code==='Space'){if(inside)return true; e.preventDefault(); if(!e.repeat)press(); return true} return /^(Tab|Enter|NumpadEnter)$/.test(e.code)&&inside}
export function press(){const c=cur(); if(!c)return; if(c.g.over)return net.send({t:'play',do:'again'}); c.t.pool?shoot():hit()}
export function step(x,y){const c=cur(); if(!c)return; if(c.t.pool){turn(-x*.02); A.p=clamp(A.p+y*.1,.05,1); power()} else slide(hold.x+(innerWidth<innerHeight?x:-y)*.4*(c.q.k?-1:1))}
let last=0, edge=0; let held=0, wait=0; function typed(dt){const c=cur(); if(!c)return; if(A.rest){if(!c.t.pool||!may())A.rest=0; else{const a=A.rest*(1-Math.exp(-dt*17)); turn(a); A.rest=Math.abs(A.rest-a)<1e-5?0:A.rest-a}}
  // the edge of the screen and the keys start gently, so a short touch turns the stick only a little
  wait=edge&&low&&may()?Math.min(1,wait+dt/.8):0; if(wait)turn(edge*Math.abs(edge)*wait*dt*1.1); if(!keys.size){held=0; return} const k=(...n)=>n.some(n=>keys.has(n))?1:0, x=k('ArrowRight','KeyD')-k('ArrowLeft','KeyA'), y=k('ArrowUp','KeyW')-k('ArrowDown','KeyS'), slow=k('ShiftLeft','ShiftRight')?.2:1;
  if(c.t.pool){held=x?Math.min(1,held+dt/1.1):0; if(x&&may())turn(-x*dt*(.05+.75*held*held)*slow); if(y&&may()){A.p=clamp(A.p+y*dt*.7*slow,.02,1); power()}} else{const v=innerWidth<innerHeight?x*(c.q.k?-1:1):(x||-y)*(c.q.k?-1:1); if(v)slide(hold.x+v*dt*4.5)}}

// ---------------------------------------------------------------- every picture, also behind the menu
export function update(){const T=now(), dt=Math.min(.1,(T-last)/1000); last=T; if(!app||!net?.live())return; const c=cur();
  for(const t of tables){const seen=t.t.live; if(t.pool)roll(t,T,dt,c?.t===t?c:null); else if(t.live&&rows.get(t.i)?.g)kickabout(t,dt,c?.t===t?c:null,seen)}
  stance.tidy(); if(!c){told=0; return} if(open)typed(dt); const {r,g}=c;
  // where you are. a game against the computer waits, and goes on when your eyes are back over the table
  const v=open?told&&g.solo&&!c.t.pool&&T-shownAt<700?told:0:beside(c.q)?1:2; if(v!==told){if(v===2){left=T; app.say(`Your place at the table waits ${HOLD/1000} seconds for you`)} told=v; net.send({t:'play',do:'rest',v})}
  if(told===2&&T-left>HOLD&&T-asked>1500){asked=T; net.send({t:'play',do:'up'}); app.say('You were away too long, so the table is free again')}
  if(!c.t.pool&&!g.over&&!g.solo&&Math.abs(hold.a-hold.sent)>.004&&T-hold.at>SEND){hold.sent=hold.a; hold.at=T; net.send({t:'play',do:'rod',x:Math.round(hold.a*1e3)/1e3})}
  if(T-poked>1500){if(lostFor(r,1-c.q.k)>=AWAY){poked=T; net.send({t:'play',do:'gone'})} else if(c.t.pool&&!g.solo&&!g.over&&!stuck(r)&&T>r.due+400){poked=T; net.send({t:'play',do:'time'})}}
  if(open)paint()}
// how long a whole side has been away, or 0
const lostFor=(r,k)=>{const L=ALL.filter(s=>side(s)===k&&r.s[s]); return L.length&&L.every(s=>r.gone[s])?Math.min(...L.map(s=>r.gone[s]))+now()-r.since:0};
const withCue=(t,w)=>{const v=t.view??=Array(16); v[0]=w; for(let i=1;i<16;i++)v[i]=t.L[i]; return v}, RH=[{p:new THREE.Vector3(),roll:0},{p:new THREE.Vector3(),roll:0}];
// the cue at the ball. mine lies on the table alone. somebody else holds theirs, and as long as nobody sees that body the cue lies there alone too
function stick(t,mine,w,x=0,y=1,back=0,s=0,e=0){t.act=w&&{w,x,y,back,s,e}; const h=t.holder; if(mine||!w||!h||now()-h.at>300)return felt.cue(t.t,w,x,y,back,s,e); felt.cue(t.t,null); if(h.k>.7)felt.shade(t.t,w,x,y,back)}
// somebody else aims. it comes a few times a second, so the cue glides between two pieces of news
function others(t,T,dt){const r=rows.get(t.i), g=r?.g; if(!g||g.over||r.gone[g.who]||me()?.i===t.i&&me().s===g.who)return stick(t,false,null); if(t.other?.n!==g.f.n){const w=g.f.b[0]; let best=9, to=[0,1]; g.f.b.forEach((q,i)=>{if(!q||!i)return; const l=Math.hypot(q[0]-w[0],q[1]-w[1]); if(l<best){best=l; to=[(q[0]-w[0])/l,(q[1]-w[1])/l]}}); t.other={n:g.f.n,to:[...to,0,0,0],c:null,at:null}}
  const o=t.other, k=1-Math.exp(-dt*11), w=o.c??g.f.b[0]; if(!o.at)o.at={to:o.to.slice(),w:w.slice(),bx:g.f.b[0][0],by:g.f.b[0][1]}; const q=o.at, a=Math.atan2(q.to[1],q.to[0]), d=Math.atan2(o.to[1],o.to[0])-a, b=a+Math.atan2(Math.sin(d),Math.cos(d))*k; q.to[0]=Math.cos(b); q.to[1]=Math.sin(b); for(let i=2;i<5;i++)q.to[i]+=(o.to[i]-q.to[i])*k; for(const i of [0,1])q.w[i]+=(w[i]-q.w[i])*k;
  if(Math.abs(q.w[0]-q.bx)>1e-5||Math.abs(q.w[1]-q.by)>1e-5){q.bx=q.w[0]; q.by=q.w[1]; felt.balls(t.t,withCue(t,q.w))} stick(t,false,q.w,q.to[0],q.to[1],.02+q.to[2]*.28+.012*Math.sin(T/420),q.to[3],q.to[4])}
// what the others need for that
function tellAim(c,T){const f=c.g.f, m={n:f.n,x:+A.x.toFixed(4),y:+A.y.toFixed(4),p:+A.pull.toFixed(2),s:+A.s.toFixed(2),e:+A.e.toFixed(2),...(f.hand&&A.c&&{c:A.c.map(v=>+v.toFixed(3))})}, key=JSON.stringify(m); if(key===A.key||T-(A.told??0)<110)return; A.key=key; A.told=T; net.send({t:'play',do:'aim',...m})}
// what somebody else does at a table, for stance.js. q is where they stand, and all are the people of crowd.js
export function stand(p,q,dt,all){if(!app)return; let i=-1, s=-1; for(const [n,r] of rows){const k=ALL.find(k=>r.s[k]?.[0]===p.id); if(k!==undefined&&r.g&&tables[n]?.t.live){i=n; s=k; break}}
  if(i<0||q.seat||q.wet||rows.get(i).rest?.[s]===2)return stance.step(p,q,dt,null,null); const t=tables[i], r=rows.get(i);
  if(t.pool){const a=t.act, mine=!!t.sim&&t.sim.by!==undefined?t.sim.by===s:r.g.who===s, foot=a&&stance.feet(a.w,a.x,a.y), w=t.sim?.g.b[0]??t.L?.[0], see=w?[w.x??w[0],w.y??w[1]]:[0,0]; stance.step(p,q,dt,{t:t.t,E:[.7,1.3],pool:true,keep:!t.sim,feet:mine&&a?foot:null,busy:mine?null:foot,see:mine&&a?[a.w[0]-a.x*.3,a.w[1]-a.y*.3]:see,cue:mine&&a?felt.hold(t.t,a.w,a.x,a.y,a.back,a.s,a.e):null},all); if(mine&&p.stance&&p.body.mesh)t.holder={at:now(),k:p.stance.k}; return}
  // football: a partner holds two rods. whoever plays alone holds the two nearest to the ball
  if(!t.live)return stance.step(p,q,dt,null,null); const k=side(s), own=hands(r.s,s), R=foos.RODS.flatMap((o,n)=>own.includes(o.h)?[n]:[]); let two=R; if(R.length>2){const y=t.shown[1], away=n=>Math.abs((foos.RODS[R[n]].y+foos.RODS[R[n+1]].y)/2-y); let b=0; for(const n of [1,2])if(away(n)<away(b))b=n; const was=p.pair??b; if(away(was)>away(b)+.07)p.pair=b; else p.pair=was; two=[R[p.pair],R[p.pair+1]]}
  const y=(foos.RODS[two[0]].y+foos.RODS[two[1]].y)/2, m=k?-1:1; if(k===1)two=[two[1],two[0]]; felt.handle(t.t,t.live,two[0],RH[0]); felt.handle(t.t,t.live,two[1],RH[1]); stance.step(p,q,dt,{t:t.t,E:[.68,.72],feet:[m*1.02,y+(own.length<2?Math.sign(y)*.05:0)],see:[0,y],rods:RH},all)}
function roll(t,T,dt,c){const s=t.sim; if(s){const wait=s.t0-T; if(wait>0){felt.balls(t.t,s.b); const l=Math.hypot(s.shot.x,s.shot.y), k=s.mine?clamp(wait/90,0,1):wait>130?clamp((480-wait)/350,0,1):clamp(wait/130,0,1); stick(t,s.mine,s.b[0],s.shot.x/l,s.shot.y/l,.004+(.02+s.shot.p*.28)*k,s.shot.s,s.shot.e); felt.lines(t.t,null); felt.hand(t.t,null); return}
    if(!s.hit){s.hit=true; noise(t,'cue',...s.b[0],.3+s.shot.p*.7)} {const e=T-s.t0, l=Math.hypot(s.shot.x,s.shot.y); stick(t,s.mine,e<420?s.b[0]:null,s.shot.x/l,s.shot.y/l,.004-.13*s.shot.p*clamp(e/110,0,1),s.shot.s,s.shot.e)} const n=Math.min(40000,(T-s.t0)/1000/pool.STEP); while(s.g.n<n&&!s.g.over)pool.step(s.g); let loud=0; for(const [k,f,x,y,i,vx,vy] of s.g.ev.splice(0)){if(k==='drop')felt.drop(t.t,i,x,y,vx,vy); if(k==='drop'||f>.04&&loud++<7)noise(t,k,x,y,clamp(f/3.5,.02,1),k==='drop'?0:Math.max(0,loud-1)*.004)}
    felt.balls(t.t,s.g.b,dt); if(!s.g.over||felt.falling(t.t))return; t.sim=null; t.hc=null; stick(t,true,null); if(t.L)felt.balls(t.t,t.L); if(c)paint(); return}
  if(!c||!open||!t.L){t.act=null; if(t.L)others(t,T,dt); return} const w=white(), ok=may(); if(A.c){if(t.hc!==A.c){t.hc=A.c; felt.balls(t.t,withCue(t,A.c))}} else if(t.hc){t.hc=null; felt.balls(t.t,t.L)} if(!ok||!w){felt.lines(t.t,null); felt.hand(t.t,null); stick(t,true,null); others(t,T,dt); return}
  const to=pool.aim(withCue(t,w),A.x,A.y); A.slow=to.i>=0?clamp(.5/Math.hypot(to.x-w[0],to.y-w[1]),.4,1):1; felt.lines(t.t,w,to); stick(t,true,w,A.x,A.y,.02+A.pull*.28,A.s,A.e); tellAim(c,T); felt.hand(t.t,c.g.f.hand?w:null,1+(app.still?0:.08*Math.sin(T/260)))}
const NONE=[], heard=[], mind=[{},{}]; let busy=false, passed=0; const round=v=>Math.round(v*1e3)/1e3;
// you play the computer: this page moves everything, and tells the server for those who watch
function alone(t,g,dt,c,ev){const k=1-c.q.k; foos.robot(g,k,dt,mind[0]); foos.robot(g,k+2,dt,mind[1]); const b=g.b.map(round), won=foos.move(g,dt,ev); for(const e of ev)if(!rang.includes(e))rang.push(e); for(const e of new Set(ev))if(e!=='goal')noise(t,e,g.b[0],g.b[1]); if(won>=0){g.b=[0,0,0,0]; g.wait=1.4; g.to=1-won}
  if(won<0&&now()-passed<SEND)return; passed=now(); net.send({t:'play',do:'ball',m:{b:won<0?g.b.map(round):b,r:g.r.map(r=>[round(clamp(r.x,-1,1)),round(clamp(r.to,-1,1)),round(Math.min(r.k,9)),r.w?1:0,round(r.p)]),w:round(Math.max(0,g.wait))},ev:rang.splice(0),...(busy&&{on:true}),...(won>=0&&{goal:won})}); busy=false}
const rang=[]; function kickabout(t,dt,c,seen){const g=t.live, r=rows.get(t.i), d=t.shown; const own=c?hands(r.s,c.q.s):NONE; if(c){help(g,own,dt); for(const h of own)g.r[h].to=hold.a} heard.length=0; if(!r.g.over&&!stuck(r)&&!(r.g.solo&&(c?told||!open:r.rest?.some(Boolean)))){if(c&&r.g.solo)alone(t,g,dt,c,heard); else foos.move(g,dt,heard)} if(!seen)return;
  // your own shot counts at once. for a moment the older news of the ball would pull it back
  const by=!r.g.solo&&heard.includes('kick')?own.find(h=>g.r[h].hit&&!g.r[h].told&&g.r[h].k<.2):undefined; if(by!==undefined){g.r[by].told=true; net.send({t:'play',do:'hit',h:by,b:g.b.map(round)}); t.trust=now()+120+trip; t.heard=now(); noise(t,'kick',g.b[0],g.b[1])}
  if(t.goal){const s=(now()-t.goal.t)/1000; if(s<.5){d[1]+=(t.goal.k*(foos.H+.024)-d[1])*(1-Math.exp(-dt*22)); return felt.field(t.t,d,g,true,Math.min(.07,4.9*Math.max(0,s-.05)**2),dt)} t.goal=null; d[0]=d[1]=0}
  const e=t.err??=[0,0], k=Math.hypot(...e)>.25?0:Math.exp(-dt*26); e[0]*=k; e[1]*=k; d[0]=clamp(g.b[0]+e[0],foos.B-foos.W,foos.W-foos.B); d[1]=g.b[1]+e[1]; felt.field(t.t,d,g,!r.g.over&&g.wait<.5,0,dt)}

// ---------------------------------------------------------------- what you read. names come from strangers, so they are only ever set as text
const text=(e,s)=>{if(e.textContent!==s)e.textContent=s}, NAME=['solid','striped'], TONE=['#f0b515','#2348b0','#d5262d','#6a3398','#ec6a20','#0b5a3a','#8c2329'];
const power=()=>{const v=A.pull||A.p; E.power.style.setProperty('--p',v.toFixed(3)); E.power.setAttribute('aria-valuenow',Math.round(v*100))}, spin=()=>{E.spin.style.setProperty('--s',(-A.s*.33).toFixed(3)); E.spin.style.setProperty('--e',(A.e*.33).toFixed(3)); E.spin.setAttribute('aria-valuenow',Math.round(A.s*100))};
const FOUL={white:'The white ball went down',none:'No ball was hit',wrong:'The wrong ball was hit first',slow:'The shot took too long'};
function status(c){const {r,g,q,t}=c, n=foe||'The other side', away=lostFor(r,1-q.k), pal=r.s[mate(q.s)]?.[1]; if(away)return [`${n} lost the connection`,`${Math.max(0,Math.ceil((AWAY-away)/1000))} seconds left to come back`];
  if(!g.solo&&!g.over&&ALL.every(s=>side(s)===q.k||!r.s[s]||r.rest?.[s]===2))return [`${n} walked away`,'They have a moment to come back'];
  if(t.sim)return ['','']; if(g.over){const I=g.over.won===q.k, w=g.over.why; if(g.solo)return t.pool?['Table cleared',`${g.f.n} shots`]:[I?'You won':'The computer won','']; return [I?'You won':`${n} won`,w==='left'?`${n} left the table`:w==='gone'?`${n} did not come back`:w==='early'?'The black ball went down too early':w==='slow'?'Three shots took too long':'']}
  if(!t.pool&&t.scored&&now()-t.scored.t<1500)return ['Goal!',t.scored.k===q.k?pal?'Your side scored':'You scored':g.solo?'The computer scored':`${n} scored`];
  if(!t.pool)return g.solo?['You play the computer',app.touch?'Up to three people can join':'Hold the right button for a harder shot']:[pal?q.s<2?'You play the defence':'You play the attack':'',pal?`${pal} plays ${q.s<2?'in front of':'behind'} you`:''];
  const f=g.f, my=pool.mine(f,q.k), you=g.who===q.s, o=t.note?.n===f.n?t.note:null, foul=o?.foul?FOUL[o.foul]:''; if(g.solo)return ['Practice',foul||(f.brk?'Up to three people can join':`${f.b.filter((b,i)=>b&&i&&i!==8).length} balls, then the black one`)];
  const goal=my<0?'':pool.left(f.b,my)?`Your balls are ${NAME[my]}`:'Now the black ball'; return [you?'Your shot':`${r.s[g.who]?.[1]??n} plays`,foul||(o?.why==='again'?'Black on the first shot, so start again':you&&f.hand?'Move the white ball where you want':goal)]}
// the balls a side still has to sink, as small pictures
function rack(e,b,k){const L=k<0?[]:b.flatMap((q,i)=>q&&pool.colour(i)===k?[i]:[]), key=L.join(); if(e.dataset.k===key)return; e.dataset.k=key; e.replaceChildren(...L.map(i=>{const u=document.createElement('u'); u.style.setProperty('--c',TONE[(i>8?i-8:i)-1]); u.className=i>8?'half':''; return u}))}
function paint(){if(!open||!box)return; const c=cur(); if(!c){text(E.say.children[0],net.live()?'':'The connection broke'); text(E.say.children[1],net.live()?'':'Looking for the server'); return} const {q,r,g,t}=c, p=t.pool, left=Math.ceil((r.due-now())/1000), f=g.f, pal=r.s[mate(q.s)]?.[1];
  [[E.one,q.k],[E.two,1-q.k]].forEach(([e,k],j)=>{e.hidden=p&&g.solo&&j===1; text(e.querySelector('span'),j?team(r,k)||(g.solo&&!p?'Computer':foe):pal?`You and ${pal}`:'You'); e.dataset.c=p?-1:k; const col=p?t.sim?+(e.dataset.p??-1):pool.mine(f,k):-1; e.dataset.p=col; rack(e.querySelector('em'),t.sim?t.sim.g.b:f?.b??[],col); e.classList.toggle('on',p&&!g.over&&!t.sim&&!g.solo&&f.turn===k)});
  const clock=p&&!g.solo&&!g.over&&!t.sim&&left<=SHOT/1000?String(Math.max(0,left)):''; text(E.mid,p?clock:`${g.p[q.k]} : ${g.p[1-q.k]}`); E.mid.hidden=p&&!clock; E.mid.classList.toggle('low',p&&left<=10);
  const [a,b]=status(c); text(E.say.children[0],a); text(E.say.children[1],b); E.say.hidden=!a; const my=may(); box.classList.toggle('mine',my); box.classList.toggle('over',!!g.over&&!t.sim); power(); spin(); text(E.eye.firstChild,low?'From above':'Behind the cue');
  const others=[0,1].map(k=>ALL.some(s=>side(s)===k&&g.again[s])); E.again.hidden=!g.over||!!t.sim||g.again[q.s]; text(E.again,!g.solo&&!team(r,1-q.k)&&!pal?'Play on alone':others[1-q.k]?`Play again, ${foe} want${foe.includes(' and ')?'':'s'} to`:'Play again'); text(E.leave,sure>now()?'Really? You lose':'Leave')}
