// The pointer on the rim of the map. It shows the way to the other place: at the school it points to the student residence, there it points back to the school.
// In between it keeps showing where you were going, until you get there. The shapes sit in page2.html as #way, drawn round the point 0,0.
const PLACES={
  school:{at:[22,-3],say:'The school is this way',here:[[-20,-66],[60,-66],[60,30],[-20,30]]},   // plan metres: the front door, and the ground from the pools to the back of the building
  dorms:{at:[165,-345],say:'The student residence is this way',here:[[103,-226],[103,-218],[116,-212],[172,-216],[228,-223],[213,-326],[250,-337],[241,-396],[213,-390],[192,-558],[76,-540],[97,-459],[114,-337],[119,-284]]}};   // the middle, and the ground inside the walls. INSIDE in site_plan/home.py has every corner
const inside=(x,y,P)=>{let on=false; for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[c,d]=P[j]; if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)on=!on} return on};
const still=matchMedia('(prefers-reduced-motion: reduce)'), turn=a=>Math.atan2(Math.sin(a),Math.cos(a));
let el, pin, icon, to='', dir=0, last=0;
export function init(svg){el=svg; pin=svg.querySelector('.pin'); icon=svg.querySelector('.icon')}
// after a frame. yaw is where you look, and that is always up on the map
export function show(x,y,yaw){if(!el)return; const now=performance.now(), dt=Math.min(.1,(now-last)/1000); last=now;
  const next=inside(x,y,PLACES.school.here)?'dorms':inside(x,y,PLACES.dorms.here)?'school':to||'school', p=PLACES[next], goal=Math.atan2(p.at[0]-x,p.at[1]-y), first=!to;
  if(next!==to){to=next; el.dataset.to=to; el.setAttribute('aria-label',p.say)}
  dir=first||still.matches?goal:dir+turn(goal-dir)*(1-Math.exp(-dt*7));   // a new goal swings round the rim instead of jumping
  const a=turn(dir+yaw)*180/Math.PI; pin.setAttribute('transform',`rotate(${a.toFixed(1)}) translate(0 -64)`); icon.setAttribute('transform',`rotate(${(-a).toFixed(1)})`)}
