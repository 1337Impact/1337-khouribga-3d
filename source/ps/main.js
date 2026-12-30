// What runs on a PlayStation of the playgrounds: the menu, the games, the buttons and the talk with the other player. ps.js loads this file when you press E at a screen and throws all of it away when you leave.
// Nothing in here may outlive close(): no timer, no listener on the window, no picture. test_ps.js looks whether the browser really gets the memory back.
// The games paint a small picture of 320 x 180 pixels, and only when a tick has passed. It goes on the canvas several times as large, always by a whole number, so every pixel stays square. The 3D picture stands still meanwhile.
import css from './ps.css';
import {GAMES,HZ} from '../couch.js';
import {Run,LEFT,RIGHT,UP,DOWN,A,B} from './run.js';
import {W,H,text,plain,forget,size} from './pix.js';
import {place} from './scene.js';
import {PLAY,TONE,NOTE,versus as against} from './view.js';
export {watch,NOTE} from './view.js';   // for tv.js
const PIECE=800, IDLE=240e3, now=()=>performance.now();
const KEY={ArrowLeft:LEFT,KeyA:LEFT,ArrowRight:RIGHT,KeyD:RIGHT,ArrowUp:UP,KeyW:UP,ArrowDown:DOWN,KeyS:DOWN,Space:A,Enter:A,NumpadEnter:A,KeyJ:A,KeyZ:A,KeyK:B,KeyX:B};   // no Shift, five times in a row opens a window of Windows
const el=(tag,about={},...kids)=>{const e=document.createElement(tag); for(const k in about)if(k.startsWith('on'))e[k]=about[k]; else if(about[k]===true)e.setAttribute(k,''); else if(about[k]!==false)e.setAttribute(k,about[k]); e.append(...kids); return e}, svg=(s,box)=>{const e=el('div'); e.innerHTML=`<svg viewBox="${box}" fill="none" aria-hidden="true">${s}</svg>`; return e.firstChild};   // names come from strangers, so they only go in through append, as text

// o: touch, send(message) to the server, blip(note), leave(why), told(what,about) for PostHog
export function open(box,o){
  const root=box.attachShadow({mode:'open'}), $=s=>root.querySelector(s), cv=el('canvas',{'aria-hidden':'true'}), c=cv.getContext('2d',{alpha:false}), panel=el('div',{id:'panel'}), pic=el('canvas',{width:W,height:H}), g2=pic.getContext('2d',{alpha:false}), screen=el('div',{id:'screen'},cv,panel), who=el('div',{id:'who'}), keys=el('div',{id:'keys'});
  const cross=el('div',{id:'cross','aria-label':'Direction'},svg([[UP,'M39 12h22v24L50 47 39 36z'],[RIGHT,'M88 39v22H64L53 50l11-11z'],[DOWN,'M61 88H39V64l11-11 11 11z'],[LEFT,'M12 61V39h24l11 11-11 11z']].map(([b,d])=>`<path data-b="${b}" d="${d}"/>`).join(''),'0 0 100 100')), pa=el('button',{type:'button',class:'a'}), pb=el('button',{type:'button',class:'b'}), pc=el('button',{type:'button',class:'c'});
  const all=el('div',{id:'all',tabindex:'-1',class:o.touch?'touch':''},screen,el('div',{id:'bar'},who,keys,el('button',{type:'button',id:'menu',onclick:()=>pause()},'Menu'),el('button',{type:'button',id:'leave',onclick:()=>o.leave()},'Leave')),el('div',{id:'pad'},cross,el('div',{id:'acts'},pc,pb,pa))); root.append(el('style',{},css),all);
  let at='home', k=0, run=null, row=null, side=0, foe='', off=Infinity, round=0, mask=0, mute=0, sent=0, acc=0, drawn=-1, hand=now(), counted=0, tally=[0,0], waits=false, shown=null, gone=false, calm=0, keep={}, eyes=0, told=0, toldT=0, toldL=0, solo=0; g2.imageSmoothingEnabled=false;
  // ---------------------------------------------------------------- how good you were, kept in this browser
  let best={}; try{best=JSON.parse(localStorage.getItem('ps'))??{}}catch{} const record=n=>{const g=GAMES[k]; if(!(n>(best[g]??0)))return false; best[g]=n; try{localStorage.setItem('ps',JSON.stringify(best))}catch{} return true};
  const note=n=>{const [f,to,sec,v,type='triangle']=NOTE[n]; o.blip(f,to,sec,v,type)};
  // ---------------------------------------------------------------- what lies over the game
  const button=(label,f,more={})=>el('button',{type:'button',onclick:f,...more},label), focus=()=>{(panel.querySelector('[data-first]')??panel.querySelector('button:not(:disabled)')??all).focus({preventScroll:true})};
  const two=()=>foe!=='', small=(w,h,paint)=>{const e=el('canvas',{width:w,height:h,'aria-hidden':'true'}), q=e.getContext('2d'); q.imageSmoothingEnabled=false; paint(q); return e};
  // a heading in the letters of the games. the words stay in the page for whoever listens to it
  const title=(s,more={})=>{const t=s.slice(0,30); return el('h1',more,el('span',{},s),small(t.length*12+8,22,q=>text(q,t,t.length*6+4,3,{size:2,col:'#ffe08a'})))};
  function home(){at='home'; run=null; gone=false; if(re){clearTimeout(re); re=0} forget(); g2.setTransform(1,0,0,1,0,0); place(g2,2,0,150); show(); const about=el('p',{},PLAY[k].about); shown=()=>{const p=$('.with'); p.replaceChildren(...two()?[el('b',{},foe),' plays with you. Choose a game']:['You play alone. Whoever joins here is your rival'])};
    panel.className='menu'; panel.replaceChildren(title('Choose a game'),el('div',{class:'tiles'},...GAMES.map((n,i)=>{const b=button('',()=>pick(i),{'data-first':i===k,'aria-label':n}), say=()=>{k=i; about.textContent=PLAY[i].about+(best[n]&&!two()?`. Your record is ${best[n]}`:'')}; b.append(small(96,60,PLAY[i].cover),n); b.onfocus=b.onpointerenter=say; return b})),about,el('p',{class:'with',role:'status'})); shown(); focus()}
  function pause(){at='pause'; shown=null; panel.className='over'; panel.replaceChildren(title(two()?'The game goes on':'Pause'),el('p',{},PLAY[k].tip),el('div',{class:'do'},button('Play on',resume,{'data-first':true}),button('Other games',other),button('Leave',()=>o.leave()))); buttons(); bar(); focus()}
  function end(head,line=''){at='end'; calm=now()+700; panel.className='over'; const again=button('',()=>{if(!two()){if(row&&row.k!==k)o.send({do:'pick',k}); return start(k)} waits=true; o.send({do:'again'}); shown()},{'data-first':true}); panel.replaceChildren(title(head,{role:'status'}),el('p',{},line),el('div',{class:'do'},again,button('Other games',other),button('Leave',()=>o.leave())));
    shown=()=>{again.textContent=!two()?gone?'Play alone':'Play again':waits?`Waiting for ${foe}`:row?.again[1-side]?`Play again, ${foe} wants to`:'Play again'; again.disabled=two()&&waits}; shown(); buttons(); bar(); focus()}
  const go=()=>{at='play'; shown=null; panel.replaceChildren(); panel.className=''; mute=mask; all.focus({preventScroll:true}); bar()}, resume=()=>{if(!two()&&run&&!run.two&&row&&row.k!==k)return pick(k); go()}, other=()=>{if(two())return o.send({do:'pick',k:-1}); o.send({do:'pick',k:-1}); home(); bar()};
  // ---------------------------------------------------------------- rounds
  let recAt=0, re=0, tried=0; const ASK=1500, MAXTRY=2;   // tried: quiet recovery picks sent for this solo round; recAt: time of the last one
  // carry: the ticks of the Run in progress (a quiet recovery pick only). The server backdates the solo clock by them and the page
  // keeps its Run: score, moves, tick and game state continue. Every other pick starts a new round with a new Run
  function pick(i,quiet,seed,carry){k=i; if(!quiet){note('pick'); tried=0; recAt=0} o.send({do:'pick',k:i,...(carry>0?{carry}:{})}); if(!two()&&!(carry>0))start(i,quiet,seed)}
  let again_=()=>{};
  function begin(g,seed,both){k=g; forget(); keep={}; run=new Run(PLAY[g],seed,both); acc=0; sent=0; drawn=-1; counted=0; waits=gone=false; go()}
  function start(g,quiet,seed){side=0; begin(g,seed??1+Math.floor(Math.random()*2147483646),false); solo++; if(eyes)log(0); if(!quiet)o.told(GAMES[g],false)}
  function versus(){if(round!==row.n)round=row.n; begin(row.k,row.seed,true); o.told(GAMES[row.k],true)}
  // ---------------------------------------------------------------- people in the playground watch, see view.js. the round so far for one of them, or for all with 0, in pieces that fit into one message
  function log(to){if(!run||at==='home')return; const L=run.log.filter(e=>!run.two||!e.guess), n=run.two?round:solo; for(let i=0;i===0||i<L.length;i+=PIECE)o.send({do:'log',to,n,k,seed:run.seed,q:run.t,first:i===0,last:i+PIECE>=L.length,L:L.slice(i,i+PIECE).flatMap(e=>[e.side,e.t,e.c])}); toldT=run.t; toldL=run.log.length}
  // what you did alone since the last time. with two the server already knows every button
  function share(){if(!eyes||!run||run.two||now()-told<200||run.t===toldT)return; told=now(); o.send({do:'run',n:solo,q:run.t,L:run.log.slice(toldL).flatMap(e=>[e.t,e.c])}); toldT=run.t; toldL=run.log.length}
  // which tick it is on the clock of the server. below 0 the round has not begun
  const tick=()=>Math.floor((now()-off-row.go)*HZ/1000);
  function finish(){const w=run.over.won, g=PLAY[k]; if(run.two){if(w>=0)tally[w]++; note(w===side?'won':'lost'); return end(w<0?'Nobody won':w===side?'You won':`${plain(foe,'Player 2')} won`,`You ${tally[side]}, ${foe} ${tally[1-side]}`)}
    const n=g.score(run.g), was=best[GAMES[k]]??0, top=record(n); note(top||w===0?'won':'lost'); end(w===0?'You beat them all':top&&was?'A new record':'Game over',`You have ${n} point${n===1?'':'s'}`+(top||!was?'':`. Your record is ${was}`))}
  // ---------------------------------------------------------------- the buttons. every source keeps its own: keys, a controller, the cross and the round buttons on a phone
  const from={key:0,pad:0,cross:0,act:0}; function press(src,m){if(from[src]===m)return; from[src]=m; hand=now(); const old=mask; mask=from.key|from.pad|from.cross|from.act; const hit=mask&~old; mute&=mask; if(at==='play')buttons(); else if(hit)step(hit)}
  // the game hears of a change. with the other one at the same tick for both, see run.js
  function buttons(){if(!run)return; const c=at==='play'?mask&~mute:0; if(c===sent)return; sent=c; const q=run.t; run.guess(side,q,c); if(run.two)o.send({do:'key',n:round,q,c})}
  // in a menu the cross moves, X takes it and the circle goes back
  function step(hit){if(now()<calm)return; if(hit&A){const b=root.activeElement; if(b?.closest?.('#panel,#bar'))b.click(); else focus(); return} if(hit&B)return back(); const L=[...panel.querySelectorAll('button:not(:disabled)')], i=L.indexOf(root.activeElement), d=(hit&(RIGHT|DOWN)?1:0)-(hit&(LEFT|UP)?1:0); if(L.length&&d)L[i<0?0:(i+d+L.length)%L.length].focus({preventScroll:true})}
  function back(){if(at==='play')pause(); else if(at==='pause')go(); else if(at==='end')other(); else o.leave()}
  const paint=()=>{for(const p of cross.querySelectorAll('path'))p.classList.toggle('on',!!(from.cross&+p.dataset.b))};
  const aim=e=>{const r=cross.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5, l=Math.hypot(x,y); let m=0; if(l>.1){const w=PLAY[k].diag?.38:.71; if(x>l*w)m|=RIGHT; else if(x<-l*w)m|=LEFT; if(y>l*w)m|=DOWN; else if(y<-l*w)m|=UP; m||=Math.abs(x)>Math.abs(y)?x>0?RIGHT:LEFT:y>0?DOWN:UP} press('cross',m); paint()};
  cross.onpointerdown=e=>{e.preventDefault(); cross.setPointerCapture(e.pointerId); aim(e)}; cross.onpointermove=e=>{if(cross.hasPointerCapture(e.pointerId))aim(e)}; cross.onpointerup=cross.onpointercancel=()=>{press('cross',0); paint()};
  for(const [b,m] of [[pa,A],[pb,B],[pc,A|B]]){b.onpointerdown=e=>{e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('on'); press('act',from.act|m)}; b.onpointerup=b.onpointercancel=()=>{b.classList.remove('on'); press('act',from.act&~m)}}
  box.oncontextmenu=e=>e.preventDefault();
  // under the screen: who plays, and the keys
  function bar(){const g=PLAY[k], play=at!=='home', K=g.keys; who.hidden=!two(); if(two())who.replaceChildren(...[side,1-side].map(s=>{const e=el('span',{},el('i',{style:`--c:${TONE[s]}`}),s===side?'You':foe); return e})); keys.hidden=!play||two()&&innerWidth<900; keys.replaceChildren(...[['Arrows',K.cross],['J',K.a],['K',K.b],['J + K',K.both]].filter(q=>q[1]).map(([b,w])=>el('span',{},el('b',{},b),' '+w.toLowerCase())),el('span',{},el('b',{},'Esc'),two()?' menu':' pause'));
    pa.hidden=!K.a; pb.hidden=!K.b; pc.hidden=!K.both; pa.textContent=K.a??''; pb.textContent=K.b??''; pc.textContent=K.both??''; all.classList.toggle('on',at==='play')}
  // ---------------------------------------------------------------- every picture
  const show=()=>{c.imageSmoothingEnabled=false; c.drawImage(pic,0,0,cv.width,cv.height)};
  function draw(t){const names=[side?foe:'You',side?'You':foe].map((n,i)=>plain(n,'P'+(i+1))); g2.setTransform(1,0,0,1,0,0); g2.globalAlpha=1; PLAY[k].draw(g2,run.g,{me:side,tone:TONE,names,keep});
    if(run.two&&t<0){against(g2,names.map((n,s)=>s===side?'You':n),Math.ceil(-t/HZ))} show()}
  again_=()=>{if(re)return; re=setTimeout(()=>{re=0; if(at!=='play'||!run||run.two||!row||row.k===k||tried>=MAXTRY)return; const wait=ASK-(now()-recAt); if(recAt&&wait>0)return again_(); tried++; recAt=now(); pick(k,true,run&&!run.two?run.seed:null,run&&!run.two?run.t:0)},400)};
  const timer=setInterval(()=>{if(now()-hand>IDLE)o.leave('You did not play for a while, so the screen is free again')},5000);
  home(); bar();
  return {
    get state(){return {at,k,eyes,two:two(),side,foe,run,round,row,t:run?.t??0,over:run?.over??null,tally,pics:size()}},
    // one frame. still: the page is in its menu, so you do not play
    tick(dt,still){if(!run)return; let t=0; if(run.two&&row){t=tick(); const s=Math.ceil(-t/HZ); if(t<0&&s!==counted&&s<=3){counted=s; note('count')} else if(t>=0&&counted){counted=0; note('go')} run.to(Math.max(0,t))} else if(at==='play'&&!still&&!run.two){acc+=dt*HZ; run.to(Math.floor(acc))} share();
      for(const e of new Set(run.ev.splice(0)))note(e); const see=t<0?t:run.t; if(see!==drawn){drawn=see; draw(t)} if(run.over&&(at==='play'||at==='pause')&&!gone)finish()},
    // the screen lies at x,y and is w wide. a phone has the buttons beside or under it
    fit({x,y,w,h,tall}){Object.assign(screen.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'}); const n=Math.max(1,Math.min(4,Math.ceil(w*(devicePixelRatio||1)/W))); cv.width=W*n; cv.height=H*n; Object.assign($('#bar').style,{left:'8px',right:'8px',top:y+h+(tall?8:4)+'px'}); all.style.setProperty('--x',tall?'22px':'max(10px,env(safe-area-inset-left))'); all.style.setProperty('--b',tall?'max(34px,8dvh)':'max(18px,env(safe-area-inset-bottom))'); show(); drawn=-1; bar(); if(!root.activeElement)focus()},
    // the server says who sits here and which game is on. null: the line broke, so you play alone until it is back
    row(r,id){const had=two(), old=foe; row=r; if(r)off=Math.min(off,now()-r.now); if(re){clearTimeout(re); re=0} if(r&&r.k===k)tried=0; const s=r?r.s.findIndex(q=>q?.[0]===id):-1; foe=s>=0?r.s[1-s]?.[1]??'':''; if(!two()){waits=false; tally=[0,0]; if(had&&run?.two){gone=true; const over=run.over; side=s<0?0:s; if(at==='end'&&over)shown(); else end(r?`${old} left`:'The connection broke','You can play on alone')} else if(r&&run&&!run.two&&at==='play'&&r.k!==k)again_(); shown?.(); return bar()}
      if(!had)tally=[0,0]; side=s; if(r.k<0){if(at!=='home'||run)home(); else shown?.()} else if(!run?.two||round!==r.n)versus(); else shown?.(); bar()},
    // buttons on their way through the server: your own come back with the tick that counts
    heard(m){if(!run?.two||m.n!==round)return; off=Math.min(off,now()-m.now); if(m.by===side)run.agree(side,m.was,m.q,m.c); else run.press(m.by,m.q,m.c)},
    // how many people watch, and somebody new who needs the round so far
    eyes(n){if(!eyes&&run){toldT=run.t; toldL=run.log.length} eyes=n}, ask(id){told=0; share(); log(id)},
    // a key. true means nobody else hears it
    key(e,down){if(e.code==='Escape'){if(down&&!e.repeat)back(); return true} const b=KEY[e.code]; if(b){e.preventDefault(); if(e.repeat)return true; if(down&&at==='play'&&e.target!==box)all.focus({preventScroll:true}); press('key',down?from.key|b:from.key&~b); return true} return down&&e.code!=='KeyV'},
    pad(m,menu){press('pad',m); if(menu)back()},
    // the window lost the keys. alone the game waits
    blur(){press('key',0); press('pad',0); if(at==='play'&&!run?.two)pause()},
    close(){clearInterval(timer); if(re){clearTimeout(re); re=0} recAt=0; tried=0; run=row=shown=null; forget(); cv.width=cv.height=pic.width=pic.height=0; root.replaceChildren()}}}
