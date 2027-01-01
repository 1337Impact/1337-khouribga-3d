// The sound panel: how loud everything around you is, one slider for each kind of sound, and how loud and how far away you hear people.
// sound.js has one channel for each name in KINDS, voice.js asks for the radius and the reach and disco.js and jukebox.js for the music. The settings stay in this browser. The volumes and how far you hear change nothing for others. Only your own slider 'reach' lets people hear you from further away than NEAR, and WIDE is the limit.
export const KINDS=[['steps','Steps'],['water','Water'],['wind','Wind and leaves'],['weather','Rain'],['birds','Birds'],['cats','Cats'],['doors','Doors and elevator'],['things','Machines and objects'],['cars','Vehicles'],['disco','Disco music'],['music','Playground music']];
export const NEAR=50, WIDE=90;   // metres: how far everybody hears and is heard at first, and the furthest anybody can choose. the server reads WIDE too
// name: [start, least, most, step]
const LIMIT={voices:[100,0,200,5],chat:[100,0,100,5],radius:[NEAR,10,WIDE,2],reach:[NEAR,10,WIDE,2],all:[100,0,100,5],...Object.fromEntries(KINDS.map(([k])=>[k,[100,0,100,5]]))}, KEY='mix';
const fresh=()=>Object.fromEntries(Object.entries(LIMIT).map(([k,l])=>[k,l[0]])), M=fresh(), hears=[];
// what an older page or somebody by hand left there may be anything
try{const o=JSON.parse(localStorage.getItem(KEY)); for(const k in LIMIT)if(Number.isFinite(o?.[k]))M[k]=Math.max(LIMIT[k][1],Math.min(LIMIT[k][2],o[k]))}catch{}
const loud=v=>v>100?v/100:(v/100)**2;   // a quarter of the gain sounds about half as loud
export const level=k=>loud(M[k])*(k==='voices'||k==='chat'?1:loud(M.all)), radius=()=>M.radius, reach=()=>M.reach;
// f runs after every change
export const on=f=>{hears.push(f)};
export function set(k,v){M[k]=Math.max(LIMIT[k][1],Math.min(LIMIT[k][2],v)); changed()}
export function reset(){Object.assign(M,fresh()); changed()}
function changed(){try{localStorage.setItem(KEY,JSON.stringify(M))}catch{} draw(); for(const f of hears)f()}

const rows=new Map(); let again=null;
const far=k=>k==='radius'||k==='reach', text=k=>far(k)?M[k]+' m':M[k]+'%';
function draw(){for(const [k,{range,out}] of rows){const [,a,b]=LIMIT[k]; range.value=M[k]; range.style.setProperty('--at',(M[k]-a)/(b-a)); range.setAttribute('aria-valuetext',far(k)?M[k]+' metres':text(k)); out.textContent=text(k)} if(again)again.disabled=Object.entries(LIMIT).every(([k,l])=>M[k]===l[0])}
function slider(k,name){const row=document.createElement('label'), label=document.createElement('span'), out=document.createElement('small'), range=document.createElement('input'), [,min,max,step]=LIMIT[k];
  row.className='slide'; label.textContent=name; Object.assign(range,{type:'range',min,max,step}); range.dataset.mix=k; range.oninput=()=>set(k,+range.value); range.onchange=()=>window.watch?.('sound_changed',{what:k,to:M[k]}); row.append(label,out,range); rows.set(k,{range,out}); return row}
export function panel(box){const head=t=>{const h=document.createElement('h3'); h.textContent=t; return h}, end=document.createElement('div'); again=document.createElement('button'); again.type='button'; again.textContent='Reset'; again.onclick=reset; end.className='undo'; end.append(again);
  const people=document.createElement('div'); people.className='net'; people.append(head('People'),slider('voices','Voices'),slider('radius','Hear people within'),slider('reach','My voice reaches'),slider('chat','Chat messages'));
  box.append(people,head('Around you'),slider('all','All surroundings'),...KINDS.map(([k,n])=>slider(k,n)),end);
  box.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.type==='range')e.stopPropagation()});   // Enter in a text field starts the walk, but not here
  box.addEventListener('pointerup',e=>{if(e.target.type==='range')e.target.blur()});   // so M and V work again after you moved one
  draw()}
