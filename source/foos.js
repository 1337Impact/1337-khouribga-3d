// The ball, the rods and the rules of table football. This file runs in the page and on the server, like lift.js, so test both after a change.
// The server moves the ball and counts the goals. The page moves its own copy a little ahead between two pieces of news, so the ball never stands still.
// A place is in metres from the middle of the table, x along the rods and y from goal to goal, like the template foosball in furn.py. Side 0 plays blue and shoots towards +y, side 1 plays red. Each side has two hands: 0 and 1 hold the two rods at their own goal, 2 and 3 the two in front. Alone you move both hands at once.
export const W=.31, H=.64, B=.017, GOAL=.1, WIN=5;   // half the field, the size of the ball, half a goal, and how many goals win. W and H copy furn.py
export const RODS=[[0,1,.13],[0,2,.17],[1,3,.1],[0,5,.055],[1,5,.055],[0,3,.1],[1,2,.17],[1,1,.13]].map(([side,n,far],k)=>({side,h:side+(k===0||k===1||k===6||k===7?0:2),n,far,y:-.55+k*.157,x:Array.from({length:n},(_,i)=>(i-(n-1)/2)*({2:.22,3:.19,5:.11}[n]??0))}));   // side, how many men, how far they slide
export const SWING=.24, REST=.3;   // seconds of one kick, and until the next one
const DT=1/240, TURN=7, FEW=1.4;   // how fast hands slide the rods, and the seconds before the ball comes in
const HX=.016, HY=.011, clamp=(v,a,b)=>v<a?a:v>b?b:v;

// b: the ball x,y,vx,vy. r: for each hand where its rods are, where the hand wants them, how fast they slide and the seconds since the last kick. wait: seconds until the ball comes in. to: which side it rolls to
export const begin=(to=0)=>({b:[0,0,0,0],r:[0,1,2,3].map(()=>({x:0,to:0,v:0,k:9,hit:true})),p:[0,0],wait:FEW,to,still:0});
export const kick=(g,h)=>{const r=g.r[h]; if(r.k<REST)return false; r.k=0; r.hit=false; return true};
// how far the men lean, in radians. a kick swings them back a little and then up to the front
export const lean=k=>k>=SWING?0:k<.05?-9*k:k<.12?-.45+(k-.05)*25:1.3*(1-(k-.12)/(SWING-.12));

// moves everything on by dt seconds. ev collects what one can hear: 'kick','wall','man' or 'goal'. it gives the side that scored, or -1
export function move(g,dt,ev=[]){if(dt<=0)return -1; let won=-1; for(let n=Math.max(1,Math.round(dt/DT)),h=dt/n;n>0&&won<0;n--)won=tick(g,h,ev); return won}
function tick(g,h,ev){const b=g.b;
  for(const r of g.r){const x=r.x+clamp(r.to-r.x,-TURN*h,TURN*h); r.v=(x-r.x)/h; r.x=x; r.k+=h}
  if(g.wait>0){g.wait-=h; b[0]=b[1]=b[2]=b[3]=0; if(g.wait<=0){b[2]=(g.p[0]+g.p[1])%2?.16:-.16; b[3]=g.to?.42:-.42} return -1}
  const px=b[0], py=b[1]; b[0]+=b[2]*h; b[1]+=b[3]*h; const v=Math.sqrt(b[2]*b[2]+b[3]*b[3]); if(v>0){const k=Math.max(0,1-(.1+.12*v)*h/v); b[2]*=k; b[3]*=k}
  for(const q of RODS){const r=g.r[q.h], dir=q.side?-1:1, dy=(b[1]-q.y)*dir; if(dy>.08||dy<-.05)continue;
    for(const x of q.x){const m=x+r.x*q.far, dx=b[0]-m;
      if(r.k>.03&&r.k<.14){if(!r.hit&&dy>-.034&&dy<.066&&Math.abs(dx)<HX+B+.004){r.hit=true; const e=clamp(dx/(HX+B),-1,1); b[3]=dir*(2.5-.5*Math.abs(e)); b[2]=e*.95+clamp(r.v*q.far,-1,1)*.55; ev.push('kick'); break} continue}
      if(r.k<SWING||b[3]*dir>.45)continue;   // the feet are up. the men of whoever shoots let the ball pass
      const ox=HX+B-Math.abs(dx), oy=HY+B-Math.abs(dy); if(ox<=0||oy<=0)continue;
      if(Math.abs(b[3])>.3)ev.push('man');
      if(ox<oy&&Math.abs(py-q.y)<HY+B-.001){b[0]=m+(dx<0?-1:1)*(HX+B); b[2]=(dx<0?-1:1)*Math.max(Math.abs(b[2])*.4,Math.abs(r.v*q.far)*.9)}
      else{const up=b[1]>=q.y?1:-1; b[1]=q.y+up*(HY+B); if(b[3]*up<0)b[3]*=-.3; b[2]=b[2]*.7+r.v*q.far*.35}}}
  if(Math.abs(b[0])>W-B){b[0]=b[0]<0?B-W:W-B; b[2]*=-.72; if(Math.abs(b[2])>.25)ev.push('wall')}
  if(Math.abs(b[1])>H-B){if(Math.abs(b[0])<GOAL-B*.4){if(Math.abs(b[1])>H+B*.6){const s=b[1]>0?0:1; ev.push('goal'); return s}} else{b[1]=b[1]<0?B-H:H-B; b[3]*=-.72; if(Math.abs(b[3])>.25)ev.push('wall')}}
  // the field rises a little at the edges, so a slow ball always rolls to somebody
  if(v<.22){let q=null, d=9; for(const o of RODS){const e=o.y+(o.side?-1:1)*.024-b[1]; if(Math.abs(e)<Math.abs(d)){d=e; q=o}} b[3]+=clamp(d*30,-.5,.5)*h; if(Math.abs(b[1])>.45&&Math.abs(b[0])>.12)b[2]-=Math.sign(b[0])*.6*h; else if(Math.abs(b[0])>.27)b[2]-=Math.sign(b[0])*.4*h; if(Math.abs(d)<.012)b[3]*=1-4*h}
  g.still=v<.06?g.still+h:0; if(g.still>5){g.still=0; b[2]=b[0]>0?-.5:.5; b[3]=b[1]>0?-.5:.5}
  return -1}
// a goal: the ball comes in again, towards the side that got it
export function goal(g,s){g.p[s]++; g.b=[0,0,0,0]; g.wait=FEW; g.to=1-s; g.still=0; return g.p[s]>=WIN}

// the computer plays while you wait for somebody. it sees the ball late, moves slower than you and does not hit every ball. mem belongs to one hand
export function robot(g,h,dt,mem,rnd=Math.random){const [x,y,,vy]=g.b, dir=h%2?-1:1, r=g.r[h]; mem.t=(mem.t??0)-dt; if(mem.t<=0){mem.t=.09+rnd()*.1; mem.x=x+(rnd()-.5)*.03; mem.y=y+vy*.04}
  let q=null, d=9; for(const o of RODS)if(o.h===h){const e=(mem.y-o.y)*dir; const w=e>-.04?e:.3-e; if(w<d){d=w; q=o}}
  let to=0, best=9; for(const m of q.x){const w=(mem.x-m)/q.far, c=clamp(w,-1,1), miss=Math.abs(w-c)*q.far*20+Math.abs(c-r.x); if(miss<best){best=miss; to=c}} const go=2.4*dt; r.to=clamp(to,r.x-go,r.x+go);
  mem.k=(mem.k??0)-dt; if(mem.k<=0&&g.wait<=0){const e=(y-q.y)*dir; if(e>-.02&&e<.05&&q.x.some(m=>Math.abs(x-m-r.x*q.far)<HX+B)){mem.k=.35+rnd()*.5; if(rnd()<.6)kick(g,h)}}}
