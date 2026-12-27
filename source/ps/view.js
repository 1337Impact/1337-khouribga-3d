// The live picture on the TV for everybody else in the playground. It gets the buttons of whoever plays, never a picture, and works out the same round from them, see run.js. So a whole fight is a few numbers a second.
// It stays a moment behind, so a button that comes late rarely changes what somebody has already seen.
import {GAMES,HZ} from '../couch.js';
import {Run} from './run.js';
import {W,H,text,plain,forget,size} from './pix.js';
import * as fight from './fight.js'; import * as rumble from './rumble.js'; import * as boom from './boom.js'; import * as mine from './mine.js';
export const PLAY=[fight,rumble,boom,mine], TONE=['#5db4ff','#ff7eb0'];
const LAG=20, LATE=24, SLICE=5, now=()=>performance.now();   // ticks behind somebody who plays alone, and behind two. then milliseconds of catching up in one picture
// small sounds: from this tone to that one, seconds, how loud, and the shape of the wave
export const NOTE={move:[330,330,.03,.1,'square'],pick:[440,880,.12,.12,'square'],bell:[660,660,.25,.12],go:[880,880,.22,.14,'square'],count:[440,440,.09,.12,'square'],swish:[700,320,.05,.05],swosh:[460,170,.09,.09],hit:[240,80,.09,.3,'square'],heavy:[170,40,.22,.36,'square'],block:[520,410,.05,.14,'square'],jump:[230,480,.12,.09,'square'],thud:[110,45,.12,.32],fire:[320,1100,.2,.11,'square'],super:[220,1320,.3,.12,'sawtooth'],ko:[420,48,.75,.3,'square'],
  level:[523,1047,.4,.15,'square'],lose:[330,110,.5,.15,'square'],tea:[660,1320,.16,.13],back:[330,660,.14,.1,'square'],boom:[300,32,.5,.3,'sawtooth'],put:[180,130,.06,.2],item:[620,1240,.13,.12,'square'],blast:[160,30,.42,.32,'sawtooth'],die:[520,70,.5,.16,'square'],gem:[1050,1570,.09,.09,'square'],stomp:[320,110,.1,.22,'square'],spring:[180,900,.24,.13,'square'],brick:[200,70,.09,.24,'square'],bump:[150,110,.06,.18,'square'],won:[523,1047,.45,.18,'square'],lost:[330,165,.5,.16,'square']};
// both names and the seconds until a round for two starts
export function versus(c,names,n){c.fillStyle='#120f2cd8'; c.fillRect(0,0,W,H); for(const s of [0,1])text(c,names[s],s?W*.77:W*.23,H/2-8,{size:2,col:TONE[s]}); text(c,n>3?'VS':n,W/2,H/2-18,{size:5,col:'#ffe08a'})}
// o: scale, how many dots of the canvas one pixel gets. note(name): a sound
export function watch(o){
  const pic=document.createElement('canvas'), cv=document.createElement('canvas'); pic.width=W; pic.height=H; cv.width=W*o.scale; cv.height=H*o.scale; const g=pic.getContext('2d',{alpha:false}), c=cv.getContext('2d',{alpha:false}); g.imageSmoothingEnabled=c.imageSmoothingEnabled=false;
  // top: the last tick that we know everything of, buf: the buttons of this round for two since we watch, parts: a round that still arrives
  let row=null, run=null, n=-1, k=-1, top=0, buf=[], parts=null, off=Infinity, clock=0, rest=0, wait=0, shown='', keep={}, names=['','']; const pair=()=>row?.s.every(Boolean);
  function start(m,L){k=m.k; n=m.n; run=new Run(PLAY[k],m.seed,m.two); run.log=L; top=m.two?0:m.q; clock=Math.max(0,top-LAG); rest=0; shown=''; keep={}; forget()}
  return {canvas:cv,
    get state(){return {k,n,run,top,on:!!run,t:run?.t??0,pics:size()}},
    // the server says who sits there and what is on. at: when that came. a round for two that has not begun needs nothing else
    row(r){row=r; off=Math.min(off,r.at-r.now); names=r.s.map((q,i)=>plain(q?.[1]??'','P'+(i+1))); if(!pair()&&r.s[1])names[0]=names[1]; if(r.k<0){run=null; n=-1; return} if(pair()&&!(run?.two&&n===r.n)){run=null; if(n!==r.n)buf=[]; n=r.n; if(now()-off<r.go)start({k:r.k,n:r.n,seed:r.seed,two:true},[])}},
    // the round so far, from the page of whoever plays. it comes in pieces
    log(m){if(m.first)parts=[]; if(!parts||parts.length>2e5){parts=null; return} for(let i=0;i<m.L.length;i+=3)parts.push({t:m.L[i+1],side:m.L[i],c:m.L[i+2],guess:false}); if(!m.last)return; const L=parts; parts=null; if(m.two!==!!pair()||m.two&&m.n!==row.n)return; start(m,L); if(m.two){const had=new Set(L.map(e=>[e.side,e.t,e.c].join())); for(const e of buf)if(!had.has(e.join()))run.press(...e)}},
    // what somebody who plays alone did since the last time, up to tick q
    run(m){if(!run||run.two||m.n!==n||m.q<top)return; for(let i=0;i<m.L.length;i+=2)run.press(0,Math.max(run.t,m.L[i]),m.L[i+1]); top=m.q; rest=0},
    // a button in a round for two
    key(m){off=Math.min(off,now()-m.now); if(m.n!==n)return; buf.push([m.by,m.q,m.c]); if(run?.two)run.press(m.by,m.q,m.c)},
    // one frame. true when the canvas has a new picture. seen: whether anybody looks at it
    tick(dt,seen){if(!run)return false; let goal, late=0; if(run.two){goal=Math.floor((now()-off-row.go)*HZ/1000)-LATE; if(goal<0)late=goal} else{rest+=dt; const far=top-LAG-clock; clock=Math.min(top,Math.max(clock+dt*HZ*(1+Math.max(-.6,Math.min(1,far/40))),top-240)); goal=Math.floor(clock)}
      if(goal-run.t>30){const stop=now()+SLICE; while(run.t<goal&&now()<stop)run.to(Math.min(goal,run.t+30)); run.ev.length=0; if(run.t<goal)return false} else run.to(Math.max(0,goal)); for(const e of new Set(run.ev.splice(0)))if(seen)o.note(e);
      wait+=dt; if(!seen||wait<1/32)return false; const over=run.over, still=!run.two&&!over&&rest>1.2, now_=[run.t,Math.ceil(-late/HZ),still,!!over].join(); if(now_===shown)return false; shown=now_; wait=0;
      g.setTransform(1,0,0,1,0,0); g.globalAlpha=1; PLAY[k].draw(g,run.g,{me:-1,tone:TONE,names,keep}); if(late)versus(g,names,Math.ceil(-late/HZ)); else if(still||over&&!run.two){g.fillStyle='#120f2caa'; g.fillRect(0,0,W,H); text(g,still?'Pause':over.won===0?'Beat them all':'Game over',W/2,H/2-14,{size:3,col:'#ffe08a'})} c.drawImage(pic,0,0,cv.width,cv.height); return true},
    close(){run=null; buf=[]; parts=null; keep={}; pic.width=pic.height=cv.width=cv.height=0}}}
