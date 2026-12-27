// Choosing a fighter, for Atlas Fighters and Rooftop Rumble. It is a part of the round, so both players see each other choose.
import {LEFT,RIGHT,A} from './run.js';
import {W,H,text,box,figure,stand,who} from './pix.js';
import {CAST,POSE} from './cast.js';
export const MEN=4, TIME=60*15;
// c: whom each side marks, ok: who took somebody, n: ticks
export const fresh=two=>({c:[0,1],ok:[false,!two],n:0});
// true when both are there
export function choose(q,hit,ev,two){q.n++; for(const i of two?[0,1]:[0]){if(q.ok[i])continue; const go=(hit[i]&RIGHT?1:0)-(hit[i]&LEFT?1:0); if(go){q.c[i]=(q.c[i]+go+MEN)%MEN; ev.push('move')} if(q.n>20&&hit[i]&A||q.n>=TIME){q.ok[i]=true; q.n=Math.max(0,Math.min(q.n,TIME-60)); q.at=q.n; ev.push('pick')}} return q.ok[0]&&q.ok[1]&&q.n-(q.at??0)>40}
// the second of two times the same one wears something else
export const men=q=>[q.c[0],q.c[1]===q.c[0]?q.c[1]+MEN:q.c[1]];
const STAT=[['SPEED',w=>w.run/2.05],['POWER',w=>w.power/1.25],['HEALTH',w=>w.life/120]];
export function drawPick(c,q,o,two){box(c,0,0,W,H,'#120f2c'); for(let y=0;y<H;y+=4)box(c,0,y,W,1,'#1a1640'); for(let i=0;i<12;i++){const x=(i*31+q.n*.5)%(W+40)-20; box(c,x,0,9,H,'#1d1948')}
  text(c,'Choose your fighter',W/2,4,{size:2,col:'#ffe08a'});
  for(let i=0;i<MEN;i++){const x=22+i*70, w=CAST[i], on=[0,1].filter(s=>(two||!s)&&q.c[s]===i); box(c,x-1,33,68,96,on.length?on.length>1&&q.n%16<8?o.tone[1]:o.tone[on[0]]:'#3c3870'); box(c,x+1,35,64,92,on.length?'#38346c':'#241f50'); box(c,x+1,112,64,15,'#1a1640'); const took=on.some(s=>q.ok[s]&&(two||!s)); c.save(); c.beginPath(); c.rect(x+1,35,64,77); c.clip(); const nm=took?'win0':on.length?Math.floor(q.n/12)%2?'idle1':'idle0':'idle0'; stand(c,figure(w,nm,POSE[nm]),x+31,109); c.restore(); text(c,w.name,x+33,116,{col:on.length?'#ffffff':'#8c88c0'});
    on.forEach((s,j)=>{const t=who(o,s); text(c,t.slice(0,on.length>1?5:10),x+33+(on.length>1?j?17:-17:0),24,{col:o.tone[s]})})}
  const me=Math.max(0,o.me), w=CAST[q.c[me]]; STAT.forEach(([n,f],i)=>{const x=22+i*98; text(c,n,x,140,{align:-1,col:'#b8b4e8'}); box(c,x,150,80,6,'#2c2860'); box(c,x,150,Math.round(80*f(w)),6,'#5fe8a8'); box(c,x,150,Math.round(80*f(w)),2,'#b8ffd8')});
  text(c,o.me<0?'They choose':q.ok[o.me]?'Wait for the other one':'Left and right, then punch',W/2,165,{col:q.n%50<34?'#ffffff':'#8c88c0'})}
