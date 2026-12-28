// The vending machines and your bag. You aim at a product or a coffee button and buy it, it comes out of the machine and stays in your bag until you eat or drink it.
// items.json says what the machines sell, for how much and where every button sits. furn.py builds the machines from the same file, so a picture and its button never drift apart.
// wallet.js holds the money. A machine only asks it to pay.
// app2.js calls setup() once, models() when the furniture is there, step() in every small step of time and follow() when the camera stands where it should.
import * as THREE from 'three';
import CAT from './items.json';
import ART from './tex/items.json';
import * as files from './files.js';
import * as sound from './sound.js';
import * as wallet from './wallet.js';
import * as reward from './reward.js';
export const ITEMS=CAT.items;
const $=s=>document.querySelector(s), REACH=2.3, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), ease=t=>{t=clamp(t,0,1); return t*t*(3-2*t)};
let sc, cam, hooks, touch=false, by=null, busy=null; export const machines=[]; const flying=[], crumbs=[];
export let aimed=null;   // the slot you look at: {m,s,d}

// ---------------------------------------------------------------- the bag. the browser keeps it, so it is still there on your next visit
// what you paid for is saved at once, so a reload while it still falls costs you nothing. until it is out of the machine count() leaves it out
let bag={}, keeps=true;
const whole=(n,max)=>Number.isInteger(n)&&n>0?Math.min(n,max):0;
// another tab can have changed the bag, so load before every change
function load(){if(!keeps)return; let d; try{d=JSON.parse(localStorage.getItem('bag'))}catch{return} if(!d)return; bag={}; for(const id in ITEMS){const n=whole(d.items?.[id],999); if(n)bag[id]=n}}
function save(){try{localStorage.setItem('bag',JSON.stringify({items:bag})); keeps=true}catch{keeps=false}}
export const count=id=>id?Math.max(0,(bag[id]||0)-flying.filter(f=>f.id===id).length):Object.keys(bag).reduce((n,id)=>n+count(id),0);

// ---------------------------------------------------------------- the machines
export function setup(o){({sc,cam,hooks,touch}=o); load();
  for(const [n,,x,y,z,rot] of o.inst){const d=CAT.machines[n]; if(!d)continue; const at=new THREE.Group(); at.position.set(x,z,-y); at.rotation.y=rot*Math.PI/180; at.updateMatrixWorld(true); sc.add(at); const slots=[];
    if(d.kind==='coffee')CAT.coffees.forEach((L,c)=>L.forEach((id,r)=>slots.push({id,y:d.cols[c],z:d.rows[r],w:d.w,h:d.h})));
    else for(const [sz,high,L] of d.rows){const w=(d.to-d.from)/L.length; L.forEach((id,j)=>slots.push({id,y:d.from+(j+.5)*w,z:sz+high/2,w,h:high,floor:sz}))}
    machines.push({n,d,at,x,y,z,slots,back:at.matrixWorld.clone().invert(),work:null,pending:null})}
  // a frame around the slot you look at
  const m=new THREE.MeshBasicMaterial({color:'#ffffff',toneMapped:false,fog:false}); frame=new THREE.Group(); for(let i=0;i<4;i++)frame.add(new THREE.Mesh(new THREE.BoxGeometry(1,1,1),m)); frame.visible=false; sc.add(frame);
  wallet.on(()=>{if(shown)list()}); addEventListener('storage',e=>{if(e.key!=='bag')return; load(); badge(); if(shown)list()});
  $('#bag').onclick=()=>open(); $('#inv .x').onclick=()=>close(); $('#inv').addEventListener('pointerdown',e=>{if(e.target.id==='inv')close()}); badge()}
let lit=null; export const models=o=>{by=o; o['T|snack'].traverse(m=>{if(/^img:items/.test(m.material?.name))lit=m.material})};   // lit: how a product looks under the lamps of the machine
let frame=null; const V=new THREE.Vector3(), W=new THREE.Vector3();
// what a line from the eye hits first: the front of a machine is one flat plane, so this is a little sum and no search through triangles
export function find(from,dir,foot){let best=null; if(!by)return null; for(const m of machines){if(Math.abs(foot-m.z)>1.2||Math.hypot(from.x-m.at.position.x,from.z-m.at.position.z)>REACH+1)continue; V.copy(from).applyMatrix4(m.back); W.copy(dir).transformDirection(m.back); if(W.x>-.05)continue; const t=(m.d.x-V.x)/W.x; if(t<0||t>REACH)continue; const y=-(V.z+W.z*t), z=V.y+W.y*t, s=m.slots.find(s=>Math.abs(y-s.y)<s.w/2&&Math.abs(z-s.z)<s.h/2); if(s&&(!best||t<best.d))best={m,s,d:t}} return best}
export function aim(hit){aimed=hit; frame.visible=!!hit; if(!hit)return; const {m,s}=hit, p=.004, w=s.w/2-p, h=s.h/2-p, x=m.d.x+.008; frame.position.copy(m.at.position); frame.quaternion.copy(m.at.quaternion); frame.children.forEach((b,i)=>{const up=i<2, k=i%2?1:-1; b.position.set(x,s.z+(up?0:k*h),-(s.y+(up?k*w:0))); b.scale.set(.002,up?h*2+p:p,up?p:w*2+p)}); frame.children[0].material.color.set(m.work||m.pending?'#ffb020':'#ffffff')}
export function hint(foot,x,y){if(aimed){const {m,s}=aimed, i=ITEMS[s.id]; if(m.work||m.pending)return `Your ${ITEMS[m.work||m.pending.id].name.toLowerCase()} is on its way`; if(!wallet.ready())return `${i.name} costs ${wallet.money(i.price)}. Your wallet has no connection right now`; if(!wallet.can(i.price))return `${i.name} costs ${wallet.money(i.price)}, you have ${wallet.money(wallet.balance())}`; return (touch?'Tap here':'Press E or click')+` to buy ${i.name}, ${wallet.money(i.price)}`}
  const m=by&&machines.find(m=>Math.abs(foot-m.z)<1.2&&near(m,x,y)); return m?(touch?'Look at or tap ':'Look at ')+(m.d.kind==='coffee'?'a coffee button':'a snack or a drink')+' to buy it':''}
const near=(m,x,y)=>{V.set(x,m.z,-y).applyMatrix4(m.back); return V.x>.3&&V.x<1.7&&Math.abs(V.z)<.7};
const place=(m,x,y,z)=>{V.set(x,z,-y).applyMatrix4(m.at.matrixWorld); return [V.x,-V.z,V.y]};
const dressUp=o=>{o.traverse(q=>{if(q.isMesh){q.receiveShadow=true; q.frustumCulled=false}}); return o};
const model=id=>{const o=by['T|item_'+id].clone(); o.position.set(0,0,0); return dressUp(new THREE.Group().add(o))};
export function buy(hit=aimed){if(!hit||!by)return false; const {m,s}=hit, i=ITEMS[s.id]; if(m.work||m.pending)return true;
  const at=place(m,m.d.x,s.y,s.z); if(!wallet.pay(i.price,i.name,s.id)){sound.treat('refuse',at); wallet.refuse(); say(wallet.ready()?`Not enough money. You have ${wallet.money(wallet.balance())}`:'Your wallet has no connection right now. Try again in a moment'); return true}
  const serve=()=>{load(); bag[s.id]=(bag[s.id]||0)+1; save(); sound.treat('coin',at); window.watch('item_bought',{item:i.name,price:i.price,kind:i.kind}); if(i.kind==='coffee')brew(m,s,i); else drop(m,s)};
  if(wallet.local())serve();   // no server: the page takes the money and gives the item at once
  else{const q=wallet.ticket(), stop=wallet.bought((id,ok,when)=>{if(when!==q)return; stop(); if(m.pending?.q!==q)return; m.pending=null; if(ok&&id===s.id)serve()}); m.pending={q,id:s.id}}   // with a server the item comes once the money has really left
  return true}
// a snack: the spiral pushes it over the edge, it falls into the tray and you take it
function drop(m,s){const o=model(s.id); o.traverse(q=>{if(q.isMesh)q.material=lit}); const a=ART[s.id], flat=s.w>.25, tall=a.size[0], up=!flat&&a.long==='x'; if(up)o.children[0].rotation.x=Math.PI/2; if(flat)o.scale.setScalar(1.3); const z0=s.floor+(flat?.107:tall/2); o.position.set(.27,z0,-s.y); m.at.add(o); sound.treat('spiral',place(m,.3,s.y,z0));
  flying.push({o,m,id:s.id,t:0,z:z0,v:0,phase:'push'})}
// a coffee: the cup drops, the machine fills it
function brew(m,s,i){const [y0,y1,z0]=m.d.niche, y=(y0+y1)/2, o=cup(s.id,0); o.position.set(.24,z0+.012+.05,-y); m.at.add(o); m.work=s.id; const pipes=[-1,1].map(k=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.0022,.0018,1,8),new THREE.MeshStandardMaterial({color:'#4a2412',roughness:.15})); p.position.set(.24,0,-y+k*.014); p.visible=false; m.at.add(p); return p});
  flying.push({o,m,id:s.id,t:0,phase:'brew',sec:i.sec,fill:i.fill,pipes,base:z0+.012,y,done:{}})}
const CUP={h:.086,r0:.026,r1:.037}, card=new THREE.MeshStandardMaterial({color:'#f6f1e6',roughness:.75}), sleeve=new THREE.MeshStandardMaterial({color:'#7a4a2b',roughness:.9});
function cup(id,fill){const g=new THREE.Group(), {h,r0,r1}=CUP, v=(r,y)=>new THREE.Vector2(r,y), r=y=>r0+(r1-r0)*y/h; g.add(new THREE.Mesh(new THREE.LatheGeometry([v(.0001,.003),v(r0-.002,.003),v(r1-.0012,h),v(r1+.0016,h+.0008),v(r1+.0016,h-.002),v(r1,h-.0025),v(r0,0),v(.0001,0)].reverse(),32),card));
  g.add(new THREE.Mesh(new THREE.LatheGeometry([v(r(h*.24)+.0009,h*.24),v(r(h*.72)+.0009,h*.72)],32),sleeve)); const c=new THREE.Mesh(new THREE.CircleGeometry(1,32),new THREE.MeshStandardMaterial({color:ITEMS[id].top,roughness:.3})); c.rotation.x=-Math.PI/2; g.add(c); for(const q of g.children)if(q!==c)q.material.side=THREE.DoubleSide; g.userData.level=f=>{const y=.006+(h-.014)*f; c.position.y=y; c.scale.setScalar(r(y)-.0014); c.visible=f>.02}; g.userData.level(fill); return dressUp(g)}
function deliver(f){sc.remove(f.o); badge(true); say(`${ITEMS[f.id].name} is in your bag`); if(shown)list()}

// ---------------------------------------------------------------- in your hand
const COL=(c,r=.7)=>new THREE.MeshStandardMaterial({color:c,roughness:r,side:THREE.DoubleSide}), M={};
const mat=(c,r)=>M[c]??=COL(c,r);
// the biscuit itself. left goes from 1 to 0, every bite takes a third
function biscuit(id,left){const g=new THREE.Group(), add=(q,c,r,x=0,y=0,z=0)=>{const m=new THREE.Mesh(q,mat(c,r)); m.position.set(x,y,z); g.add(m); return m}, arc=Math.PI*2*left, from=Math.PI*.5;
  const disc=(r,h,c,z)=>add(new THREE.CylinderGeometry(r,r,h,Math.max(6,Math.round(40*left)),1,false,from,arc),c,.8,0,0,z).rotation.x=Math.PI/2;
  if(id==='eyoo'){disc(.027,.005,'#1d1512',-.0065); disc(.0255,.006,'#f8f4ec',0); disc(.027,.005,'#1d1512',.0065)}
  else if(id==='king'){disc(.032,.010,'#c78a45',0); for(let i=0;i<16;i++){const f=(i*.618)%1, a=from+f*Math.PI*2, r=.028*Math.sqrt((i+.5)/16); if(f<left-.03)add(new THREE.SphereGeometry(.0032,8,6),'#3a1c0e',.4,Math.sin(a)*r,-Math.cos(a)*r,.005)}}
  else if(id==='betop'){const t=add(new THREE.TorusGeometry(.020,.0105,14,Math.max(6,Math.round(36*left)),arc),'#4a2212',.28); t.rotation.z=from; if(left<1)for(const a of [from,from+arc])add(new THREE.CircleGeometry(.0088,14),'#d99a4c',.8,Math.cos(a)*.020,Math.sin(a)*.020,0).rotation.set(Math.PI/2,a+(a===from?Math.PI:0),0,'ZXY')}
  else{const w=.085*left, x=-.0425+w/2, H={capri:.03,genova:.034,bono:.024}[id], coat=id!=='capri', n=id==='genova'?5:7; for(let i=0;i<n;i++){const y=-H/2+(i+.5)*H/n, dark=i%2; add(new THREE.BoxGeometry(w-(coat?.002:0),H/n,.026),dark?'#4a2616':id==='genova'?'#eec95f':'#e0b36d',.85,x,y,0)}
    if(coat){for(const y of [-1,1])add(new THREE.BoxGeometry(w,.003,.032),'#5a2b16',.3,x,y*(H/2+.0015),0); for(const z of [-1,1])add(new THREE.BoxGeometry(w,H+.006,.003),'#5a2b16',.3,x,0,z*.0145); add(new THREE.BoxGeometry(.003,H+.006,.032),'#5a2b16',.3,-.0425,0,0)}}
  g.rotation.set(.3,/eyoo|king|betop/.test(id)?.35:-.6,.1); return dressUp(g)}
const spill=(c,p)=>{for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.003,.003,.003),mat(c,.8)); m.scale.setScalar(.5+Math.random()); m.position.copy(p); sc.add(m); crumbs.push({m,t:0,v:new THREE.Vector3((Math.random()-.5)*.5,Math.random()*.35,(Math.random()-.5)*.5)})}};
export const using=()=>busy?.id??null, active=()=>!!(busy||flying.length||crumbs.length);   // active: something of ours still moves
export function use(id){const i=ITEMS[id]; load(); if(!count(id)||!by)return false; if(busy){say(`Finish your ${ITEMS[busy.id].name} first`); return false}
  if(--bag[id]<=0)delete bag[id]; save(); badge(); close(); const g=new THREE.Group(), o=i.kind==='coffee'?cup(id,i.fill):model(id); if(i.kind==='coffee')o.position.y=-CUP.h/2; else o.rotation.y=-Math.PI/2; g.add(o); sc.add(g); busy={id,i,g,o,t:0,n:0,mouth:0,tilt:0}; window.watch('item_used',{item:i.name,kind:i.kind}); return true}
const TINT={eyoo:'#1d1512',king:'#c78a45',betop:'#4a2212',capri:'#e0b36d',genova:'#eec95f',bono:'#46200f'};
function hand(dt){const b=busy, t0=b.t; b.t+=dt; const at=x=>t0<x&&b.t>=x, eat=b.i.kind==='eat', T=eat?[1.5,2.15,2.8]:[1.1,1.75,2.4], end=eat?3.2:3.3;
  if(eat){if(at(.55))sound.treat('wrapper'); if(at(1)){b.g.remove(b.o); b.o=biscuit(b.id,1); b.g.add(b.o)}} else if(b.i.kind==='drink'&&at(.55))sound.treat('cap');
  for(const x of T)if(at(x)){b.n++; if(eat){sound.treat('bite'); b.g.remove(b.o); spill(TINT[b.id],b.g.position); if(b.n<3){b.o=biscuit(b.id,1-b.n/3); b.g.add(b.o)}} else {sound.treat('gulp'); if(b.i.kind==='coffee')b.o.userData.level(b.i.fill*(1-b.n/3))}}
  let m=0; for(const x of T)m=Math.max(m,1-Math.abs(b.t-x)/.34); m=ease(m); b.mouth+=(m-b.mouth)*(1-Math.exp(-dt*14)); if(!eat)b.tilt+=((b.t>T[0]-.4&&b.t<T[2]+.3?.55+.5*m:0)-b.tilt)*(1-Math.exp(-dt*9));
  if(b.t>=end){sc.remove(b.g); busy=null; say(`${b.i.name}, finished. Bsaha!`)}}

// ---------------------------------------------------------------- time
export function step(dt){
  for(const f of [...flying]){f.t+=dt; const p=f.o.position;
    if(f.phase==='push'){p.x=.27+.062*ease(f.t/.6); if(f.t>.6)f.phase='fall'}
    else if(f.phase==='fall'){f.v+=9.8*dt; p.y-=f.v*dt; f.o.rotation.z-=dt*1.1; if(p.y<.3){sound.treat('drop',place(f.m,.4,-p.z,.2)); f.phase='tray'; f.t=0; f.o.visible=false}}
    else if(f.phase==='tray'){if(f.t>.4){p.set(f.m.d.x+.05,f.m.d.tray,p.z); f.o.rotation.z=0; f.o.visible=true; take(f)}}
    else if(f.phase==='brew'){const d=f.done, k=(f.t-.55)/f.sec; p.y=f.base+.05*(1-Math.min(1,(f.t/.22)**2)); if(f.t>.22&&!d.a){d.a=1; sound.treat('cup',place(f.m,.3,f.y,f.base))} if(k>=0&&!d.b){d.b=1; sound.treat('pour',place(f.m,.3,f.y,f.base+.1),f.sec)}
      const lv=f.fill*clamp(k,0,1), top=f.m.d.niche[3]-.06, low=f.base+.006+(CUP.h-.014)*lv; f.o.userData.level(lv); for(const q of f.pipes){q.visible=k>0&&k<1; q.scale.y=top-low; q.position.y=(top+low)/2; q.scale.x=q.scale.z=.85+.3*Math.random()}
      if(k>=1&&!d.c){d.c=1; sound.treat('ready',place(f.m,.3,f.y,f.base))} if(f.t>.55+f.sec+.55){f.pipes.forEach(q=>{f.m.at.remove(q); q.geometry.dispose()}); f.m.work=null; take(f)}}
    else if(f.phase==='take'&&f.t>=.55){flying.splice(flying.indexOf(f),1); deliver(f)}}
  for(const c of [...crumbs]){c.t+=dt; c.v.y-=9.8*dt; c.m.position.addScaledVector(c.v,dt); if(c.t>.7){sc.remove(c.m); crumbs.splice(crumbs.indexOf(c),1)}}
  if(busy)hand(dt)}
function take(f){f.phase='take'; f.t=0; sc.attach(f.o); f.from=f.o.position.clone(); f.k=f.o.scale.x}
// things in the hand hang on the camera, so they move after it has moved
const X=new THREE.Vector3();
export function follow(){for(const f of flying)if(f.phase==='take'){const k=ease(f.t/.55); X.set(.16,-.26,-.42).applyMatrix4(cam.matrixWorld); f.o.position.lerpVectors(f.from,X,k); f.o.position.y+=.08*Math.sin(k*Math.PI); f.o.scale.setScalar(f.k*(1-.45*k))}
  if(busy){const b=busy, i=ease(b.t/.35)*(1-(b.i.kind==='eat'?0:ease((b.t-2.95)/.35))), m=b.mouth, drink=b.i.kind!=='eat'; X.set(.11-.09*m,-.42+.31*i+(drink?-.035:.02)*m,-.36+.12*m).applyMatrix4(cam.matrixWorld); b.g.position.copy(X); b.g.quaternion.copy(cam.quaternion); if(drink)b.g.rotateX(b.tilt)}}

// ---------------------------------------------------------------- the bag on the screen
export let shown=false; let art=null, tell=0;
function badge(pop){const n=count(), e=$('#bag'), q=$('#bag i'); q.textContent=n>99?'99+':n; q.hidden=!n; e.setAttribute('aria-label',`Open your bag. ${n===1?'1 thing':n+' things'} inside`); if(pop){e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop')}}
export function say(s){const e=$('#note'); e.textContent=s; e.classList.add('on'); clearTimeout(tell); tell=setTimeout(()=>e.classList.remove('on'),2600)}
const CUPSVG=c=>`<svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true"><path d="M13 14h34l-5 40a3 3 0 0 1-3 2.6H21a3 3 0 0 1-3-2.6z" fill="#f6f1e6" stroke="#d8cdb8"/><path d="M14.7 25h30.600l-2.200 18H16.900z" fill="#7a4a2b"/><ellipse cx="30" cy="14" rx="17.5" ry="5.5" fill="#fffaf0" stroke="#d8cdb8"/><ellipse cx="30" cy="14.6" rx="14.8" ry="3.9" fill="${c}"/></svg>`;
// a product cut out of the picture on the shelf
function icon(id){const e=document.createElement('span'); e.className='pic'; if(ITEMS[id].kind==='coffee'){e.innerHTML=CUPSVG(ITEMS[id].top); return e}
  const [a,b,c,d]=ART[id].cell, w=(c-a)*1536, h=(d-b)*1024, k=Math.min(84/w,84/h), s=document.createElement('span'); Object.assign(s.style,{width:w*k+'px',height:h*k+'px',backgroundSize:`${1536*k}px ${1024*k}px`,backgroundPosition:`${-a*1536*k}px ${-b*1024*k}px`}); if(art)s.style.backgroundImage=`url(${art})`; s.className='cut'; e.append(s); return e}
function list(){const L=$('#inv ul'), ids=Object.keys(ITEMS).filter(count), was=document.activeElement?.dataset?.id; L.replaceChildren(...ids.map(id=>{const i=ITEMS[id], li=document.createElement('li'), t=document.createElement('b'), b=document.createElement('button'); t.textContent=i.name; const n=document.createElement('small'); n.textContent='× '+count(id); b.type='button'; b.textContent=i.kind==='eat'?'Eat':'Drink'; b.setAttribute('aria-label',`${b.textContent} ${i.name}, you have ${count(id)}`); b.dataset.id=id; b.onclick=()=>use(id); li.append(icon(id),t,n,b); return li}));
  $('#inv .none').hidden=!!ids.length; $('#inv .sum').textContent=`You have ${wallet.money(wallet.balance())} in your wallet.`; {const T=reward.list(); $('#inv .earn').hidden=!T.length; $('#inv .earn div').replaceChildren(...T)} if(was)L.querySelector(`[data-id=${was}]`)?.focus()}
export function open(){if(shown||!hooks.open())return; shown=true; $('#inv').hidden=false; document.body.classList.add('bagged'); list(); ($('#inv li button')??$('#inv .x')).focus({preventScroll:true});
  if(!art)files.get('items').then(b=>{art=URL.createObjectURL(new Blob([b],{type:'image/avif'})); if(shown)document.querySelectorAll('#inv .cut').forEach(e=>e.style.backgroundImage=`url(${art})`)}).catch(e=>console.warn('no product pictures',e))}
export function close(){if(!shown)return; shown=false; $('#inv').hidden=true; document.body.classList.remove('bagged'); document.activeElement?.blur?.(); hooks.close()}
export const toggle=()=>shown?close():open();
// the keyboard while the bag is open. true means the walk does not hear the key
export function key(e){if(!shown)return false; if(!e.repeat&&(e.code==='Escape'||e.code==='KeyI'))close(); else if(/^Arrow/.test(e.code)){move(/Left|Up/.test(e.code)?-1:1); e.preventDefault()} else if(e.code==='Tab'){move(e.shiftKey?-1:1); e.preventDefault()} return true}
export function move(d){const B=[...document.querySelectorAll('#inv button')], i=B.indexOf(document.activeElement); B[(i+d+B.length)%B.length]?.focus()}
export const pressed=()=>document.activeElement?.closest?.('#inv')&&document.activeElement.click();
