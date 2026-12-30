// Atlas Fighters. One against one, best of three rounds. Alone you fight your way through four opponents, and each one is better than the last.
// Hold away from the other one to block. A blow that lands may go straight into the next one. Punch and kick together is the special move, once the bar under your health is half full.
import {LEFT,RIGHT,UP,DOWN,A,B,rnd} from './run.js';
import {W,who,wins,text,count,box,figure,stand,white,once,Pic,put} from './pix.js';
import {CAST,POSE} from './cast.js';
import {place,places} from './scene.js';
import {fresh,choose,men,drawPick,MEN} from './pick.js';
export const about='Punch, kick, block and special moves', keys={cross:'Move and jump',a:'Punch',b:'Kick',both:'Special'}, diag=true, tip='Hold away from your rival to block. Hold down for low blows. Punch and kick together is your special move once the bar is yellow.';
const FLOOR=168, G=.27, WIDE=17, EDGE=16, CLOCK=60*50, MAX=100, COST=50, abs=Math.abs, clamp=(v,a,b)=>v<a?a:v>b?b:v;
// a blow: ticks before it, ticks it lasts, ticks after, how far it reaches, from which to which height, the damage, how far it pushes, how long it stuns. low: only a crouching block helps, over: only a standing one, fell: whoever is hit falls
const MV={punch:{a:4,b:4,c:7,r:27,y:[28,48],d:5,p:1.9,s:15},kick:{a:7,b:4,c:11,r:35,y:[20,44],d:8,p:2.8,s:18},cpunch:{a:4,b:4,c:7,r:26,y:[12,34],d:5,p:1.8,s:14},sweep:{a:7,b:4,c:15,r:35,y:[0,14],d:7,p:2,s:0,low:true,fell:true},
  apunch:{a:4,b:12,c:4,r:22,y:[-2,34],d:6,p:1.8,s:16,over:true,air:true},akick:{a:5,b:14,c:4,r:28,y:[-6,30],d:8,p:2.4,s:17,over:true,air:true},last:{a:7,b:5,c:14,r:36,y:[18,50],d:10,p:3.4,s:0,fell:true},
  ball:{a:13,b:1,c:20,r:0,y:[0,0],d:0,p:0,s:0},rise:{a:4,b:16,c:16,r:23,y:[6,66],d:17,p:2.2,s:0,fell:true},charge:{a:9,b:28,c:12,r:22,y:[6,50],d:18,p:4,s:0,fell:true},dash:{a:6,b:12,c:12,r:19,y:[4,46],d:15,p:1.2,s:0,fell:true}};
// a fighter. x and y in pixels, y goes up. d: where it looks, st: what it does, t: since when, mv: the blow, did: it has landed, n: blows in a row, q: a button that waits, e: strength for the special move, lag: the health the bar still shows
const man=(c,i)=>({c,x:i?212:108,y:0,vx:0,vy:0,d:i?-1:1,st:'idle',t:0,mv:'',did:false,n:0,q:0,w:0,hp:CAST[c].life,lag:CAST[c].life,e:0,safe:0,inv:0,hits:0});
export const begin=(seed,two)=>({r:seed,two,ph:'pick',n:0,q:fresh(two),f:null,won:[0,0],rd:1,clock:CLOCK,stop:0,shake:0,shots:[],bits:[],place:seed%4,s:[0,0],lv:0,row:[],say:'',ai:{m:0,w:0},over:null});
function round(g){g.ph='intro'; g.n=0; g.clock=CLOCK; g.shots=[]; g.bits=[]; g.stop=0; const e=g.f?g.f.map(f=>f.e):[0,0], c=g.two?men(g.q):[g.q.c[0],g.row[g.lv]]; g.f=c.map((m,i)=>({...man(m,i),e:e[i]}))}
const free=f=>f.st==='idle'||f.st==='walk'||f.st==='crouch', air=f=>f.y>0||f.vy>0, body=f=>f.st==='crouch'||f.mv==='cpunch'||f.mv==='sweep'||f.st==='block'&&f.low||f.st==='hit'&&f.low?36:air(f)?46:54;
const set=(f,st)=>{f.st=st; f.t=0; f.mv=''; f.did=false};
const strike=(f,mv,ev)=>{f.st='blow'; f.t=0; f.mv=mv; f.did=false; ev.push(mv==='punch'||mv==='cpunch'||mv==='apunch'?'swish':'swosh')};
const bits=(g,x,y,n,k)=>{for(let i=0;i<n;i++)g.bits.push([x,y,(rnd(g)-.5)*4.4,(rnd(g)-.3)*3.6,12+Math.floor(rnd(g)*10),k])};
export function step(g,k,hit,ev){g.n++;
  if(g.ph==='pick'){if(choose(g.q,hit,ev,g.two)){if(!g.two){const me=g.q.c[0]; g.row=[1,2,3].map(i=>(me+i)%MEN); g.row.push(me+MEN)} round(g)} return}
  for(const b of g.bits){b[0]+=b[2]; b[1]+=b[3]; b[3]-=.16; b[4]--} g.bits=g.bits.filter(b=>b[4]>0); if(g.shake)g.shake--; for(const f of g.f)if(f.lag>f.hp&&f.st!=='hit'&&f.st!=='fall')f.lag=Math.max(f.hp,f.lag-.8);
  if(g.ph==='intro'){if(g.n===1)ev.push('bell'); for(const f of g.f)f.t++; if(g.n>=80){g.ph='fight'; g.n=0; ev.push('go')} return}
  g.f.forEach((f,i)=>{const h=hit[i]&(A|B); if(h){f.q|=h; f.w=9} else if(f.w&&--f.w===0)f.q=0});
  if(g.stop){g.stop--; return}
  const live=g.ph==='fight'; if(live&&g.clock>0)g.clock--; g.f.forEach((f,i)=>act(g,f,g.f[1-i],live?k[i]:0,live,ev)); move(g); g.f.forEach((f,i)=>land(g,f,g.f[1-i],i,ev)); fly(g,ev);
  if(live&&(g.f.some(f=>f.hp<=0)||g.clock<=0)){g.ph='ko'; g.n=0; const [a,b]=g.f, p=a.hp/CAST[a.c].life, q=b.hp/CAST[b.c].life; g.last=p===q?-1:p>q?0:1; g.say=g.clock<=0?'Time is up':a.hp<=0&&b.hp<=0?'Double K.O.':'K.O.!'; if(g.clock>0){g.stop=26; g.shake=26} if(g.last>=0)g.won[g.last]++; ev.push('ko')}
  else if(g.ph==='ko'){if(g.n===70)for(const [i,f] of g.f.entries())if(i===g.last&&f.hp>0)set(f,'win'); if(g.n===72&&g.last===0){const f=g.f[0]; g.s[0]+=Math.round(f.hp*5)+(f.hp>=CAST[f.c].life?500:0)+Math.floor(g.clock/60)*5}
    if(g.n>=170){const w=g.won.findIndex(v=>v>=2); if(w<0&&g.rd<5){g.rd++; round(g); return} if(w<0){const [a,b]=g.won; g.over={won:a>b?0:b>a?1:-1}; return}   // nobody draws for ever
     if(g.two||w===1){g.over={won:w}; return} g.s[0]+=1000*(g.lv+1); if(++g.lv>=g.row.length){g.over={won:0}; return} g.won=[0,0]; g.rd=1; g.place=(g.place+1)%4; round(g); ev.push('level')}}}
// what a fighter does with its buttons
function act(g,f,o,k,live,ev){f.t++; if(f.inv)f.inv--; const w=CAST[f.c], on=f.y===0&&f.vy===0, ahead=f.d>0?RIGHT:LEFT, back=f.d>0?LEFT:RIGHT, both=(f.q&(A|B))===(A|B);
  if(f.st==='blow'){const m=MV[f.mv], a=f.t-m.a;
    // punch and kick a moment apart still count as both
    if(both&&f.t<6&&!m.fell&&f.e>=COST&&on){special(f,w,ev); return}
    if(f.mv==='ball'&&f.t===m.a){g.shots.push({x:f.x+f.d*24,y:37,v:f.d*3.4,o:g.f.indexOf(f),t:0}); ev.push('fire')}
    if(f.mv==='rise'&&f.t===m.a){f.vy=5.4; f.vx=f.d*1.1; f.inv=10} if(f.mv==='charge'&&a>=0&&a<m.b&&!f.did)f.vx=f.d*3.3; if(f.mv==='dash'&&a>=0&&a<m.b)f.vx=f.d*6.4;
    // a blow that landed goes on into the next one
    if(f.did==='hit'&&f.q&&f.n<3&&a>=1&&!m.air&&on&&!m.fell){const q=f.q; f.q=0; f.n++; strike(f,f.n>=3||f.n===2&&q&B?'last':q&B?'kick':'punch',ev); f.vx=f.d*1.4; return}
    if(m.air||f.mv==='rise'){if(on&&f.t>m.a+2)set(f,'idle')} else if(f.t>=m.a+m.b+m.c)set(f,'idle'); return}
  if(f.st==='hit'||f.st==='block'){if(f.t>=f.stun&&on)set(f,'idle'); return}
  if(f.st==='fall'){if(on&&f.t>4){set(f,'lie'); g.shake=Math.max(g.shake,5); ev.push('thud')} return}
  if(f.st==='lie'){if(f.hp>0&&f.t>34){set(f,'idle'); f.inv=26} return} if(f.st==='win')return;
  if(!on){if(f.q){const q=f.q; f.q=0; strike(f,q&B?'akick':'apunch',ev)} return}
  // hold away: you guard yourself. while a blow is on its way you stand still behind your fists
  f.back=live&&!!(k&back); f.guard=f.back&&(o.st==='blow'&&abs(o.x-f.x)<64||g.shots.some(s=>g.f[s.o]===o&&abs(s.x-f.x)<60));
  if(f.st==='jump')set(f,'idle'); f.d=o.x>f.x?1:o.x<f.x?-1:f.d; f.n=0;
  if(f.q){const q=f.q; f.q=0; if(both&&f.e>=COST)return special(f,w,ev); return strike(f,k&DOWN?q&B?'sweep':'cpunch':q&B?'kick':'punch',ev)}
  if(!live){if(f.st!=='idle')set(f,'idle'); return}
  const go=f.guard?0:(k&RIGHT?1:0)-(k&LEFT?1:0); if(k&UP){set(f,'jump'); f.vy=w.hop; f.vx=go*w.run*1.15; ev.push('jump'); return}
  if(k&DOWN){if(f.st!=='crouch')set(f,'crouch'); return} if(go){if(f.st!=='walk')set(f,'walk'); f.vx=go*w.run*(go===f.d?1:.78); f.go=go*f.d} else if(f.st!=='idle')set(f,'idle')}
function special(f,w,ev){f.e-=COST; f.q=0; strike(f,w.special,ev); f.inv=w.special==='dash'?16:6; ev.push('super')}
function move(g){for(const f of g.f){const on=f.y===0&&f.vy===0; f.x+=f.vx; if(on)f.vx*=f.st==='walk'?0:f.st==='blow'&&(f.mv==='charge'||f.mv==='dash')?.86:.8; else{f.y+=f.vy; f.vy-=G; if(f.y<=0){f.y=0; f.vy=0; f.vx*=.4}} f.x=clamp(f.x,EDGE,W-EDGE)}
  // nobody stands inside the other one
  const [a,b]=g.f, d=b.x-a.x; if(abs(d)<WIDE&&abs(a.y-b.y)<40&&![a,b].some(f=>f.mv==='dash'||f.st==='lie'||f.st==='fall')){const p=(WIDE-abs(d))/2*(d===0?a.d:d>0?1:-1); a.x=clamp(a.x-p,EDGE,W-EDGE); b.x=clamp(b.x+p,EDGE,W-EDGE); const r=b.x-a.x; if(abs(r)<WIDE){if(a.x<=EDGE||a.x>=W-EDGE)b.x=a.x+(r>0?WIDE:-WIDE); else a.x=b.x-(r>0?WIDE:-WIDE)}}}
// does a blow arrive?
function land(g,f,o,i,ev){if(f.st!=='blow'||f.did)return; const m=MV[f.mv], a=f.t-m.a; if(a<0||a>=m.b||!m.r||g.ph!=='fight')return; const dx=(o.x-f.x)*f.d; if(dx<-10||dx>m.r+8)return; if(f.y+m.y[1]<o.y||f.y+m.y[0]>o.y+body(o))return; hurt(g,f,o,i,m,f.x+f.d*Math.min(m.r,dx),f.y+(m.y[0]+m.y[1])/2,ev)}
function hurt(g,f,o,i,m,x,y,ev){if(o.inv||o.st==='fall'||o.st==='lie')return; const w=CAST[f.c], away=f.x<o.x?1:-1, big=m.d>=10;
  const guard=o.y===0&&(free(o)&&o.back||o.st==='block')&&!(m.low&&o.st!=='crouch'&&!o.low)&&!(m.over&&(o.st==='crouch'||o.low)); if(f)f.did='hit'; y=clamp(y,o.y+6,o.y+50);
  if(guard){if(f)f.did='block'; o.hp=Math.max(1,o.hp-(big?2:0)); o.low=o.st==='crouch'||o.st==='block'&&o.low; const low=o.low; set(o,'block'); o.low=low; o.stun=13; o.vx=away*m.p*.9; o.e=Math.min(MAX,o.e+4); f.vx-=away*1.2; g.stop=4; bits(g,x,y,4,1); ev.push('block'); return}
  let d=m.d*w.power*(f.n>1?.8:1); o.hp=Math.max(0,o.hp-d); f.hits=o.st==='hit'?f.hits+1:1; f.e=Math.min(MAX,f.e+(m===MV[w.special]?0:12)); o.e=Math.min(MAX,o.e+7); if(!g.two&&i===0)g.s[0]+=Math.round(d)*10; const low=body(o)<40, fell=m.fell||o.hp<=0||o.y>0; set(o,fell?'fall':'hit'); o.low=low; o.stun=m.s; o.d=-away; o.vx=away*m.p*(fell?1.15:1); if(fell)o.vy=o.hp<=0?4.2:m===MV.rise?5.2:3.2; g.stop=big?10:6; if(big)g.shake=10; bits(g,x,y,big?14:8,0); ev.push(big?'heavy':'hit')}
function fly(g,ev){for(const s of g.shots){s.x+=s.v; s.t++; const o=g.f[1-s.o], f=g.f[s.o]; if(g.ph==='fight'&&!s.off&&abs(o.x-s.x)<13&&o.y<46&&o.y+body(o)>30&&!o.inv&&o.st!=='fall'&&o.st!=='lie'){s.off=true; const keep=f.did, vx=f.vx; hurt(g,f,o,s.o,{d:15,p:3.2,s:0,fell:true},s.x,38,ev); f.did=keep; f.vx=vx}
    for(const q of g.shots)if(q!==s&&q.o!==s.o&&abs(q.x-s.x)<10&&!s.off&&!q.off){s.off=q.off=true; bits(g,s.x,s.y,16,2); ev.push('hit')}} g.shots=g.shots.filter(s=>!s.off&&s.x>-20&&s.x<W+20)}
export const score=g=>g.s[0];
// the computer. it looks at the other one, thinks for a moment and presses buttons like you do. later opponents think faster and block more
export function bot(g){if(g.ph!=='fight')return 0; const a=g.ai, f=g.f[1], o=g.f[0]; if(a.w-->0)return a.w<a.up?0:a.m; const lv=g.lv, d=abs(o.x-f.x), to=o.x>f.x?RIGHT:LEFT, off=to===RIGHT?LEFT:RIGHT, r=rnd(g), do_=(m,w,up=0)=>{a.m=m; a.w=w; a.up=up; return m};
  const danger=o.st==='blow'&&d<52||g.shots.some(s=>s.o===0&&(f.x-s.x)*s.v>0&&abs(f.x-s.x)<70); if(danger&&r<.24+lv*.17)return g.shots.length&&r<.12+lv*.04?do_(UP|to,4):do_(off|(o.mv==='sweep'||o.mv==='cpunch'?DOWN:0),12);
  if(f.did==='hit'&&rnd(g)<.35+lv*.17)return do_(rnd(g)<.6?A:B,5,2);
  if(o.st==='lie'||o.st==='fall')return do_(d<60?off:0,14); if(f.e>=COST&&r<.1+lv*.06&&(CAST[f.c].special==='ball'?d>70:d<60))return do_(A|B,6,2);
  if(o.y>10&&d<44&&r<.3+lv*.15)return do_(B,5,2); if(d>46)return r<.12?do_(UP|to,5):r<.78+lv*.05?do_(to,8+Math.floor(rnd(g)*10)):do_(0,10+Math.floor(rnd(g)*(20-lv*4)));
  if(r<.42+lv*.1){const q=rnd(g); return do_(q<.45?A:q<.72?B:q<.86?DOWN|B:DOWN|A,7,3)} if(r<.75)return do_(off,10); if(r<.84)return do_(UP|to,5); return do_(0,Math.max(4,26-lv*6))}
// ---------------------------------------------------------------- the picture
function look(f,g){const t=f.t, s=f.st; if(s==='walk')return 'walk'+(Math.floor(t/6)%4*(f.go<0?3:1))%4; if(f.guard&&(s==='idle'||s==='crouch'))return s==='idle'?'block':'cblock'; if(s==='crouch')return 'crouch'; if(s==='jump')return f.vy>0?'up':'down'; if(s==='hit')return f.low?'chit':t<5?'hit0':t<f.stun-4?'hit1':'hit0'; if(s==='block')return f.low?'cblock':'block'; if(s==='fall')return f.vy>1?'fall0':'fall1'; if(s==='lie')return t>24&&f.hp>0?'crouch':'lie'; if(s==='win')return 'win'+Math.floor(t/12)%2; if(s==='idle')return 'idle'+Math.floor((t+f.c*5)/16)%2;
  const m=MV[f.mv], a=t-m.a; switch(f.mv){case 'punch':return a<0?'punch0':a<m.b+2?'punch1':'punch2'; case 'kick':case 'last':return a<0?'kick0':a<m.b+2?'kick1':'kick2'; case 'cpunch':return a<0||a>m.b+2?'cpunch0':'cpunch1'; case 'sweep':return a<0||a>m.b+4?'sweep0':'sweep1'; case 'apunch':return 'apunch'; case 'akick':return 'akick'; case 'ball':return a<0?'cast0':'cast1'; case 'rise':return a<0?'upper0':f.vy>-2?'upper1':'down'; case 'charge':return 'charge'+Math.floor(t/4)%2; case 'dash':return a<0?'crouch':a<m.b?'dash':'crouch'} return 'idle0'}
const orb=(col,n)=>once(`o|${col}|${n}`,()=>{const p=new Pic(25,21); for(let i=4;i>0;i--)p.ball(12-i*2.2,10+(i+n)%2,5-i,col,false); p.ball(12,10,6.4,col,false); p.ball(13,10,4+n%2,'#ffffff',false); return p.canvas()});
const spark=(k,n)=>once(`k|${k}|${n}`,()=>{const p=new Pic(33,33), C=[['#ffffff','#ffe070','#ff9030'],['#ffffff','#a8d8ff','#5080e0'],['#ffffff','#c8ffe0','#50e0a0']][k], r=[7,12,15][n]; for(let i=0;i<8;i++){const a=i*Math.PI/4+.2, l=i%2?r:r*.62; for(let q=n*4;q<l;q+=.5){const w=(1-q/l)*(4-n); for(let e=-w;e<=w;e+=.5)p.set(16+Math.cos(a)*q-Math.sin(a)*e,16+Math.sin(a)*q+Math.cos(a)*e,q<l*.4?C[0]:q<l*.75?C[1]:C[2])}} return p.canvas()});
export function draw(c,g,o){if(g.ph==='pick')return drawPick(c,g.q,o,g.two); const [a,b]=g.f, sh=g.shake?((g.n>>1)%2?1:-1)*Math.min(3,g.shake>>2):0; c.save(); c.translate(0,sh); if(sh)box(c,0,-4,W,8,'#120f2c'); place(c,g.place,((a.x+b.x)/2-160)*.18,150);
  for(const f of g.f){box(c,f.x-13,FLOOR-2,26,3,'#00000048'); box(c,f.x-9,FLOOR-3,18,5,'#00000030')}
  // whoever strikes stands in front
  const L=a.st==='blow'?[b,a]:[a,b]; for(const f of L){const w=CAST[f.c], n=look(f,g), img=figure(w,n,POSE[n]), y=FLOOR-f.y; if(f.inv&&f.st!=='blow'&&g.n%6<3)continue; if(f.st==='blow'&&(f.mv==='dash'||f.mv==='charge')&&f.t>MV[f.mv].a)for(let i=3;i>0;i--){c.globalAlpha=.16*(4-i); stand(c,img,f.x-f.d*i*9,y,f.d<0)} c.globalAlpha=1; if(f.st==='blow'&&w.special===f.mv&&f.t<MV[f.mv].a+3&&f.t%4<2)stand(c,white(w.id+n,img),f.x,y,f.d<0); else stand(c,g.stop>3&&(f.st==='hit'||f.st==='fall')&&g.stop%4>1?white(w.id+n,img):img,f.x+(g.stop&&(f.st==='hit'||f.st==='fall')?g.stop%2*2-1:0),y,f.d<0)}
  for(const s of g.shots)put(c,orb(CAST[g.f[s.o].c].glow,s.t>>2&1),s.x-12,FLOOR-s.y-10,s.v<0);
  for(const [x,y,,,t,k] of g.bits)box(c,x,FLOOR-y,t>10?2:1,t>10?2:1,k===1?'#a8d8ff':k===2?'#c8ffe0':t%4<2?'#ffffff':'#ffd040'); if(g.stop>1)for(const f of g.f)if(f.st==='blow'&&f.did||f.st==='hit'||f.st==='fall'||f.st==='block'){if(f.st==='blow')continue; const y=f.st==='fall'?34:f.low?22:38; put(c,spark(f.st==='block'?1:0,g.stop>7?0:g.stop>4?1:2),f.x+f.d*9-16,FLOOR-f.y-y-16)}
  if(!g.two&&a.hits>1&&b.st==='hit')text(c,a.hits+' hits',52,62,{size:1,col:'#ffe08a'}); c.restore();
  g.f.forEach((f,i)=>{const w=CAST[f.c], X=i?W-10-124:10, full=w.life, L=Math.round(120*f.hp/full), G_=Math.round(120*f.lag/full), at=n=>i?X+2:X+2+120-n; box(c,X,10,124,11,'#120f2c'); box(c,X+1,11,122,9,'#e8e4ff'); box(c,X+2,12,120,7,'#5c1838'); box(c,at(G_),12,G_,7,'#ffffff'); const col=L>60?['#58e070','#b8ffb0','#2ca050']:L>28?['#ffc83c','#fff0a0','#d08820']:g.n%14<7?['#ff5848','#ffb0a0','#c02838']:['#ffa090','#ffd8c8','#ff5848']; box(c,at(L),12,L,7,col[0]); box(c,at(L),12,L,2,col[1]); box(c,at(L),17,L,2,col[2]);
    const e=Math.round(60*f.e/MAX), ex=i?W-12-60:12; box(c,ex-1,24,62,5,'#120f2c'); box(c,ex,25,60,3,'#2c2860'); const ok=f.e>=COST; box(c,i?ex:ex+0,25,e,3,ok&&g.n%10<5?'#ffffff':ok?'#ffd040':'#5a9cff'); if(ok&&(g.two?i===o.me:!i))text(c,'Special',i?ex-4:ex+66,23,{align:i?1:-1,col:g.n%20<12?'#ffd040':'#ffffff'});
    text(c,!g.two&&i?w.name:who(o,i),i?W-12:12,31,{align:i?1:-1,col:o.tone[i]}); for(let q=0;q<2;q++){const x=i?X+2+q*9:X+116-q*9; box(c,x,23,6,6,'#120f2c'); box(c,x+1,24,4,4,g.won[i]>q?'#ffd040':'#4a4680')}});
  box(c,W/2-13,7,26,17,'#120f2c'); const T=Math.ceil(g.clock/60); count(c,T<10?'0'+T:T,W/2+1,8,{size:2,col:T<=10&&g.n%20<10?'#ff5848':'#ffffff'}); if(!g.two){text(c,'Points',W/2,28,{col:'#b8b4e8'}); count(c,g.s[0],W/2,38,{})}
  if(g.ph==='intro'){const t=g.n; if(t<54){text(c,'Round '+g.rd,W/2,70,{size:4,col:'#ffe08a'}); text(c,g.two||g.rd>1?places[g.place]:`Fight ${g.lv+1} of ${g.row.length}`,W/2,108,{size:2})} else text(c,'Fight!',W/2,72,{size:5,col:t%8<4?'#ffffff':'#ff6848'})}
  if(g.ph==='ko'){if(g.n<96)text(c,g.say,W/2,70,{size:g.say.length>8?3:5,col:g.n%10<5?'#ffffff':'#ff5848'}); else text(c,g.last<0?'Draw':g.two?wins(o,g.last):g.last?CAST[g.f[1].c].name+' wins':g.f[0].hp>=CAST[g.f[0].c].life?'Perfect!':wins(o,0),W/2,70,{size:3,col:'#ffe08a'})}}
// the picture in the menu, 96 x 60
export function cover(c){c.translate(-112,-112); place(c,0,0,150); const s=(i,n,x,l)=>{const w=CAST[i]; stand(c,figure(w,n,POSE[n]),x,FLOOR,l)}; s(1,'hit1',186,true); s(0,'kick1',142,false); put(c,spark(0,1),158,118)}
