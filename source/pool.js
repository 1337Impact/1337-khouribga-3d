// The balls and the rules of 8-ball pool, with seven solid and seven striped balls. This file runs in the page and on the server, like lift.js, so test both after a change.
// Both work out every shot from the same numbers. So here are only + - * / and Math.sqrt: every computer rounds those the same way, but not Math.sin, Math.pow or Math.hypot.
// A place is in metres from the middle of the table, x across and y along, like the template billiard in furn.py. The cue ball starts at -y.
export const R=.027, W=.58, H=1.18, HEAD=-.6, FOOT=.6;   // the size of a ball, half the cloth, the line where the cue ball starts and the point of the triangle. R, W and H copy furn.py
export const POCKETS=[[-W-.012,-H-.012,.054],[W+.012,-H-.012,.054],[-W-.024,0,.044],[W+.024,0,.044],[-W-.012,H+.012,.054],[W+.012,H+.012,.054]], SIDE=.052, CORNER=.062;   // middle, and how near the middle of a ball has to come. SIDE and CORNER: how far the cushions stop before the pockets
const JAWS=[-1,1].flatMap(x=>[-1,1].flatMap(y=>[[x*W,y*SIDE],[x*W,y*(H-CORNER)],[x*(W-CORNER),y*H]]));   // the tips of the cushions. a ball that hits one rattles
export const FAST=6.6;   // metres a second of the hardest shot
const DT=1/400, SLIDE=2, ROLL=.13, EDGE=.78, BOUNCE=.95, LONG=20/DT;   // how strongly a sliding and a rolling ball slows down, and what is left after a cushion and after a ball
// balls: 0 is the cue ball, 1 to 7 are solid, 8 is black, 9 to 15 are striped. a ball in a pocket is null
export const colour=i=>i===0||i===8?-1:i<8?0:1;
export const near=v=>Math.round(v*1e5)/1e5;

// the triangle. the black one lies in the middle, and the two corners at the back have different colours
const SPOT=[1,9,2,10,8,3,4,11,5,12,6,13,14,7,15];
export function rack(){const b=Array(16).fill(null); b[0]=[0,HEAD]; let k=0; for(let r=0;r<5;r++)for(let c=0;c<=r;c++)b[SPOT[k++]]=[near((c-r/2)*(2*R+.0004)),near(FOOT+r*(R*1.7321+.0004))]; return b}

// ---------------------------------------------------------------- one shot
// shot: {x,y,p,s,e}: the direction, the power from 0 to 1, the spin from -1, which comes back, to 1, which follows, and the side spin from -1, left, to 1, right, which bends the way off a cushion.
// a ball has a speed (vx,vy) and rolls as if it went (ux,uy). while the two differ it slides over the cloth, and that makes a ball follow or come back
export function begin(b,shot){const L=b.map(q=>q&&{x:q[0],y:q[1],vx:0,vy:0,ux:0,uy:0,w:0,on:false}), l=Math.sqrt(shot.x*shot.x+shot.y*shot.y), v=(.12+.88*shot.p*shot.p)*FAST, c=L[0]; c.vx=shot.x/l*v; c.vy=shot.y/l*v; c.ux=c.vx*shot.s*1.7; c.uy=c.vy*shot.s*1.7; c.w=(shot.e??0)*v*.75; c.on=true; return {b:L,n:0,first:-1,down:[],rail:0,over:false,ev:[]}}
// ev collects what one can hear: ['hit'|'edge'|'drop', how hard, x, y]
export function step(g){if(g.over)return; const L=g.b; g.n++;
  for(const q of L){if(!q?.on)continue; const sx=q.vx-q.ux, sy=q.vy-q.uy, s=Math.sqrt(sx*sx+sy*sy);
    if(s>.02){const a=SLIDE*DT/s; q.vx-=sx*a; q.vy-=sy*a; q.ux+=sx*a*2.5; q.uy+=sy*a*2.5}
    else{const v=Math.sqrt(q.vx*q.vx+q.vy*q.vy), k=v>ROLL*DT?1-ROLL*DT/v:0; q.vx*=k; q.vy*=k; q.ux=q.vx; q.uy=q.vy; if(!k){q.on=false; continue}}
    q.w*=1-.55*DT; q.x+=q.vx*DT; q.y+=q.vy*DT}
  for(let i=0;i<16;i++){const a=L[i]; if(!a)continue; for(let j=i+1;j<16;j++){const b=L[j]; if(!b||!a.on&&!b.on)continue; const dx=b.x-a.x, dy=b.y-a.y, d2=dx*dx+dy*dy; if(d2>=4*R*R||d2===0)continue;
    const wx=b.vx-a.vx, wy=b.vy-a.vy, dot=dx*wx+dy*wy; if(dot>=0)continue;
    // go back to the moment when they touched, or a thin hit would leave in a wrong direction
    const w2=wx*wx+wy*wy, root=dot*dot-w2*(d2-4*R*R), t=Math.min(DT,(dot+Math.sqrt(root>0?root:0))/w2+0), back=t>0?t:0, ax=a.x-a.vx*back, ay=a.y-a.vy*back, bx=b.x-b.vx*back, by=b.y-b.vy*back;
    let nx=bx-ax, ny=by-ay; const l=Math.sqrt(nx*nx+ny*ny); nx/=l; ny/=l; const v=(wx*nx+wy*ny)*(1+BOUNCE)/2; a.vx+=nx*v; a.vy+=ny*v; b.vx-=nx*v; b.vy-=ny*v; a.x=ax+a.vx*back; a.y=ay+a.vy*back; b.x=bx+b.vx*back; b.y=by+b.vy*back; a.on=b.on=true;
    if(i===0&&g.first<0)g.first=j; g.ev.push(['hit',-v,a.x,a.y])}}
  let any=false; for(let i=0;i<16;i++){const q=L[i]; if(!q)continue; if(!q.on)continue; any=true;
    let gone=false; for(const [x,y,r] of POCKETS){const dx=q.x-x, dy=q.y-y; if(dx*dx+dy*dy<r*r){gone=true; break}}
    if(gone){g.down.push(i); g.ev.push(['drop',Math.sqrt(q.vx*q.vx+q.vy*q.vy),q.x,q.y,i,q.vx,q.vy]); L[i]=null; continue}
    // the cushions have gaps at the pockets
    const ex=W-R, ey=H-R, ax=q.x<0?-q.x:q.x, ay=q.y<0?-q.y:q.y;
    if(ax>ex&&ay>=SIDE&&ay<=H-CORNER&&q.x*q.vx>0){g.ev.push(['edge',ax===q.x?q.vx:-q.vx,q.x,q.y]); q.x=q.x<0?-ex:ex; const k=q.x<0?1:-1; q.vy+=k*q.w*.38-.06*q.vy; q.w*=.55; q.vx*=-EDGE; q.ux*=-.4; g.rail++}
    if(ay>ey&&ax<=W-CORNER&&q.y*q.vy>0){g.ev.push(['edge',ay===q.y?q.vy:-q.vy,q.x,q.y]); q.y=q.y<0?-ey:ey; const k=q.y<0?1:-1; q.vx-=k*q.w*.38+.06*q.vx; q.w*=.55; q.vy*=-EDGE; q.uy*=-.4; g.rail++}
    if(ax>W-CORNER-R&&ay>H-CORNER-R||ax>W-R-.02&&ay<SIDE+R)for(const [jx,jy] of JAWS){const dx=q.x-jx, dy=q.y-jy, d2=dx*dx+dy*dy; if(d2>=R*R||d2===0)continue; const d=Math.sqrt(d2), nx=dx/d, ny=dy/d, v=q.vx*nx+q.vy*ny; q.x=jx+nx*R; q.y=jy+ny*R; if(v<0){g.ev.push(['edge',-v,q.x,q.y]); q.vx-=nx*v*1.62; q.vy-=ny*v*1.62; q.ux=q.vx*.5; q.uy=q.vy*.5; g.rail++}}
    // nothing gets out past a pocket
    if(ax>W+.03){q.x=q.x<0?-W-.03:W+.03; q.vx*=-.5; q.ux=q.vx} if(ay>H+.03){q.y=q.y<0?-H-.03:H+.03; q.vy*=-.5; q.uy=q.vy}}
  if(!any||g.n>LONG)g.over=true}
export const lie=g=>g.b.map(q=>q&&[near(q.x),near(q.y)]);
// the whole shot at once. t: how many seconds it takes
export function play(b,shot){const g=begin(b,shot); while(!g.over){step(g); g.ev.length=0} return {b:lie(g),first:g.first,down:g.down,rail:g.rail,t:g.n*DT}}
export const STEP=DT;

// ---------------------------------------------------------------- the aim
// where the cue ball goes on its way straight ahead: {x,y,i,nx,ny}: its place when it touches, which ball, and where that ball goes. i is -1 for a cushion
export function aim(b,x,y){const [cx,cy]=b[0]; let t=1e9, i=-1; for(let j=1;j<16;j++){const q=b[j]; if(!q)continue; const dx=q[0]-cx, dy=q[1]-cy, along=dx*x+dy*y; if(along<=0)continue; const off=dx*dx+dy*dy-along*along, h=4*R*R-off; if(h<=0)continue; const d=along-Math.sqrt(h); if(d<t){t=d; i=j}}
  const ex=W-R, ey=H-R, tx=x>1e-9?(ex-cx)/x:x<-1e-9?(-ex-cx)/x:1e9, ty=y>1e-9?(ey-cy)/y:y<-1e-9?(-ey-cy)/y:1e9, e=Math.min(tx,ty); if(e<t){t=e; i=-1}
  const o={x:cx+x*t,y:cy+y*t,i}; if(i>=0){const q=b[i]; o.nx=(q[0]-o.x)/(2*R); o.ny=(q[1]-o.y)/(2*R)} return o}
// may the cue ball lie here? after a foul you put it where you want, before the first shot only behind the line
export const fits=(b,x,y,brk)=>typeof x==='number'&&typeof y==='number'&&Math.abs(x)<=W-R&&Math.abs(y)<=H-R&&(!brk||y<=HEAD)&&b.every((q,i)=>!i||!q||(q[0]-x)*(q[0]-x)+(q[1]-y)*(q[1]-y)>=4*R*R);
// a free place for the cue ball, as near as possible to where it starts
export function free(b){for(let k=0;k<400;k++){const x=((k%20)>>1)*(k%2?.055:-.055), y=HEAD+(Math.floor(k/20)>>1)*(Math.floor(k/20)%2?.07:-.07); if(fits(b,x,y))return [near(x),near(y)]} return [0,HEAD]}

// ---------------------------------------------------------------- the rules
// a frame is {b,turn,col,hand,brk,n}: the balls, which side shoots, which balls side 0 plays (0 solid, 1 striped) or -1, whether the cue ball may be moved, whether this is the first shot, and how many shots there were
export const start=turn=>({b:rack(),turn,col:-1,hand:true,brk:true,n:0});
export const mine=(f,s)=>f.col<0?-1:s?1-f.col:f.col;
export const left=(b,c)=>b.reduce((n,q,i)=>n+(q&&colour(i)===c?1:0),0);
// what one shot does to a frame. solo: somebody practises alone. it gives {f,t,won,why,foul}: the next frame, the seconds, who won or -1, and what happened
export function after(f,shot,solo){const b=f.b.slice(); if(f.hand&&shot.c)b[0]=[near(shot.c[0]),near(shot.c[1])]; const r=play(b,shot), s=f.turn, my=mine(f,s), o={f:{b:r.b,turn:s,col:f.col,hand:false,brk:false,n:f.n+1},t:r.t,won:-1,why:'',foul:''}, down=r.down.filter(i=>i&&i!==8), clear=my>=0&&!left(f.b,my), white=r.down.includes(0), eight=r.down.includes(8);
  if(f.brk&&eight)return {...o,f:{...start(s),n:f.n+1},why:'again'};   // the black one on the first shot: put everything up again
  if(white)o.foul='white'; else if(r.first<0)o.foul='none'; else if(!solo&&!f.brk&&(my<0?r.first===8:clear?r.first!==8:colour(r.first)!==my))o.foul='wrong';
  if(eight){o.won=solo?s:clear&&!o.foul?s:1-s; o.why=solo?'done':o.won===s?'black':'early'; return o}
  if(solo){if(white)o.f.hand=true; if(white)o.f.b[0]=free(o.f.b); return o}
  if(!f.brk&&f.col<0&&!o.foul&&down.length){const c=colour(down[0]); o.f.col=s?1-c:c; o.why='colour'}   // the first ball after the first shot decides who has which colour
  const good=!o.foul&&down.some(i=>mine(o.f,s)<0||colour(i)===mine(o.f,s)); if(!good)o.f.turn=1-s; if(o.foul){o.f.hand=true; if(white)o.f.b[0]=free(o.f.b)} return o}
// did somebody send a real shot?
export const real=(f,o)=>{const num=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b; return !!o&&num(o.x,-1,1)&&num(o.y,-1,1)&&o.x*o.x+o.y*o.y>.5&&num(o.p,0,1)&&num(o.s,-1,1)&&(o.e===undefined||num(o.e,-1,1))&&(o.c===undefined||f.hand&&Array.isArray(o.c)&&typeof o.c[0]==='number'&&typeof o.c[1]==='number'&&fits(f.b,near(o.c[0]),near(o.c[1]),f.brk))};
