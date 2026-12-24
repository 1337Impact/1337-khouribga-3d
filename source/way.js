// The pointers on the rim of the map.
// The big one shows the way to the other place: at the school it points to the student residence, there it points back to the school.
// In between it keeps showing where you were going, until you get there. The shapes sit in page2.html as #way, drawn round the point 0,0.
// The small ones show everybody online who is too far away for the map, in the colour of their dot. A dot that leaves the circle becomes such an arrow. Several people in one direction become one dark arrow with their number.
import {colour} from './looks.js';
const PLACES={
  school:{at:[22,-3],say:'The school is this way',here:[[-20,-66],[60,-66],[60,30],[-20,30]]},   // plan metres: the front door, and the ground from the pools to the back of the building
  dorms:{at:[165,-345],say:'The student residence is this way',here:[[103,-226],[103,-218],[116,-212],[172,-216],[228,-223],[213,-326],[250,-337],[241,-396],[213,-390],[192,-558],[76,-540],[97,-459],[114,-337],[119,-284]]}};   // the middle, and the ground inside the walls. INSIDE in site_plan/home.py has every corner
const inside=(x,y,P)=>{let on=false; for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[c,d]=P[j]; if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)on=!on} return on};
const still=matchMedia('(prefers-reduced-motion: reduce)'), turn=a=>Math.atan2(Math.sin(a),Math.cos(a)), deg=a=>(turn(a)*180/Math.PI).toFixed(1);
const set=(e,v)=>{if(e.was!==v)e.setAttribute('transform',e.was=v)};   // only what changed, or the browser draws the map's rim again in every frame
let el, pin, icon, others, o={}, to='', dir=0, last=0; const arrows=new Map();
// people() gives everybody else online, reach() how many metres the map shows
export function init(svg,options={}){el=svg; o=options; pin=svg.querySelector('.pin'); icon=svg.querySelector('.icon'); others=svg.querySelector('.others')}
const PIN=.245, ONE=.085, MANY=.14;   // radians on the rim: half the width of the big pointer, of one person and of a group
// people in the same direction share one bigger arrow with their number in it. NEAR is the gap that still counts as the same, WIDE the most a group may span. whoever is in a group leaves it a little later, so nothing flickers
const NEAR=[.15,.2], WIDE=[.3,.38];
function groups(P){P.sort((a,b)=>a.dir-b.dir); let cut=0, most=-1; P.forEach((p,i)=>{const q=P[(i||P.length)-1], gap=i?p.dir-q.dir:p.dir-q.dir+Math.PI*2; if(gap>most){most=gap; cut=i}});   // start behind the widest gap, so no group is torn where the circle closes
  const G=[]; let g=null; for(let i=0;i<P.length;i++){const p=P[(cut+i)%P.length], last=g?.at(-1), k=last&&team.get(p.id)!==undefined&&team.get(p.id)===team.get(last.id)?1:0; if(g&&turn(p.dir-last.dir)<NEAR[k]&&turn(p.dir-g[0].dir)<WIDE[k])g.push(p); else G.push(g=[p])}
  team.clear(); return G.map(g=>{const key=Math.min(...g.map(p=>p.id)); for(const p of g)team.set(p.id,key); return {key,n:g.length,look:g[0].look,true:Math.atan2(g.reduce((s,p)=>s+Math.sin(p.dir),0),g.reduce((s,p)=>s+Math.cos(p.dir),0))}})}
const team=new Map();
function arrow(){const g=document.createElementNS('http://www.w3.org/2000/svg','g'); g.innerHTML='<g class="size"><path stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><text text-anchor="middle" dy=".36em" fill="#fff"/></g>'; others.append(g); return {g,path:g.querySelector('path'),text:g.querySelector('text'),side:0,at:null,was:''}}
// arrows that would cover each other or the big pointer move aside along the rim. each one still points exactly at its people
function crowd(x,y,yaw,ease){const reach=o.reach?.()??0, sides={1:[],[-1]:[]}, P=[], here=new Set();
  for(const p of o.people?.()??[]){const dx=p.now.x-x, dy=p.now.y-y; if(Math.hypot(dx,dy)>reach)P.push({id:p.id,look:p.look,dir:Math.atan2(dx,dy)})}
  for(const q of groups(P)){let a=arrows.get(q.key); if(!a)arrows.set(q.key,a=arrow()); here.add(q.key); a.true=q.true; a.half=q.n>1?MANY:ONE;
    const is=q.n+'|'+q.look; if(a.was!==is){a.was=is; const many=q.n>1; a.path.setAttribute('d',many?'M0-16.5 7.2-5.4A9 9 0 1 1-7.2-5.4Z':'M0-12 4.9-3.5A6 6 0 1 1-4.9-3.5Z'); a.path.setAttribute('fill',many?'#16201b':colour(q.look)); a.text.textContent=many?q.n:''; a.g.dataset.n=q.n}
    const off=turn(a.true-dir); if(!a.side||Math.abs(off)>.43)a.side=off<0?-1:1; a.off=off*a.side; sides[a.side].push(a)}
  for(const [id,a] of arrows)if(!here.has(id)){a.g.remove(); arrows.delete(id)}
  for(const s of [1,-1]){let free=PIN; for(const a of sides[s].sort((a,b)=>a.off-b.off)){const off=Math.max(a.off,free+a.half), goal=dir+off*s; free=off+a.half; a.at=a.at===null?goal:a.at+turn(goal-a.at)*ease;
    set(a.g,`rotate(${deg(a.at+yaw)}) translate(0 -70) rotate(${deg(a.true-a.at)})`); set(a.text,`rotate(${deg(-a.true-yaw)})`)}}}
// after a frame. yaw is where you look, and that is always up on the map
export function show(x,y,yaw){if(!el)return; const now=performance.now(), dt=Math.min(.1,(now-last)/1000); last=now;
  const next=inside(x,y,PLACES.school.here)?'dorms':inside(x,y,PLACES.dorms.here)?'school':to||'school', p=PLACES[next], goal=Math.atan2(p.at[0]-x,p.at[1]-y), first=!to, ease=still.matches?1:1-Math.exp(-dt*7);
  if(next!==to){to=next; el.dataset.to=to; el.setAttribute('aria-label',p.say)}
  dir=first?goal:dir+turn(goal-dir)*ease;   // a new goal swings round the rim instead of jumping
  set(pin,`rotate(${deg(dir+yaw)}) translate(0 -64)`); set(icon,`rotate(${deg(-dir-yaw)})`); crowd(x,y,yaw,ease)}
