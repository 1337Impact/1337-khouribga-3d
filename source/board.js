// Playing chess at the tables of the playgrounds. Come close to a table and a popup shows above it. E sits you down, and the table waits until somebody else presses E there.
// Then both get a window with the game. chess.js holds the rules, and the server keeps the tables, checks every move and runs the clocks. This file only shows them.
// Whoever sits on a chair of a chess table has that seat, however they sat down, and whoever stands up gives it back. crowd.js calls news(), sync(), lost() and update(), app2.js the rest.
import * as THREE from 'three';
import * as chair from './chair.js'; import * as pieces from './pieces.js';
import {AWAY,moves,make,find,write,replay,begin,check,short,square} from './chess.js';
const $=s=>document.querySelector(s), REACH=2.1, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), now=()=>performance.now();
let app=null, net=null, box=null, tables=[], rows=new Map(), target=null, asked=null, askedAt=0;   // asked: the seat we told the server about
let g=null, at=0, open=false, sent='', pick=-1, up=null, sure=0, poked=0, flip=false;   // g: your game as the server sent it at the time at. sent: your move, until the server agrees. pick: the square you chose. up: the pawn that waits for its new shape
let pos=begin(), done='', list=[], drawn='';                                             // the position after the moves in done, and how people write them

// app: cam, solid, popup, touch, taken(seat), say, tone(kind), open() and close() for the mouse. the order of data.inst numbers the tables, so everybody online needs the same one
export function setup(a){app=a; tables=a.inst.filter(q=>q[0]==='chess').map(([,,x,y,z,r],i)=>({i,x,y,z,seats:[-1,1].map(k=>chair.at(x+k*.63*Math.cos(r*Math.PI/180),y+k*.63*Math.sin(r*Math.PI/180),z-.6))}));
  a.popup.onclick=()=>sit(); build(); for(const i of rows.keys())lay(i)}
// the pieces on table i. mv is the newest move, without it they all go straight to their places
const games=new Map(); function lay(i,mv){const r=rows.get(i); if(!r||r.m===undefined){games.delete(i); return pieces.set(i,null)} let p=games.get(i), m=null; if(mv&&p){m=find(p,mv); if(m)p=make(p,m)} if(!m)p=replay(r.m); games.set(i,p); pieces.set(i,p.b,r.w,m)}
export function init(n){net=n}   // send, id(), live()
const mine=()=>{const id=net?.live()?net.id():0; if(id)for(const [i,r] of rows)for(const s of [0,1])if(r.s[s]?.[0]===id)return {i,s}; return null};
const place=q=>{if(q)for(const t of tables){const s=t.seats.indexOf(q); if(s>=0)return {i:t.i,s}} return null};
const same=(a,b)=>a?.i===b?.i&&a?.s===b?.s;
// a player who lost the connection keeps the seat for a while, although nobody sits there
export const taken=q=>{const p=place(q), r=p&&rows.get(p.i)?.s[p.s]; return !!r&&r[0]!==net.id()};
export const shown=()=>open&&g!==null, holds=()=>g!==null&&!g.over, aimed=()=>target!==null;

// ---------------------------------------------------------------- what the server says
export function sync(l){for(const i of games.keys())pieces.set(i,null); games.clear(); rows=new Map((l??[]).map(r=>[r.i,r])); for(const i of rows.keys())lay(i); asked=null; if(!mine()&&g){g=null; hide()} paint(true)}
export function lost(){for(const i of games.keys())pieces.set(i,null); games.clear(); rows.clear(); asked=null; sent=''; paint(true)}
export function news(m){
  if(m.no){app?.say('Somebody else took that seat'); if(chair.on())chair.stand(); return}
  if(m.mv){const r=rows.get(m.i); if(r?.m!==undefined){r.m+=(r.m?' ':'')+m.mv; lay(m.i,m.mv)} return}
  if(m.s){const q=mine(), was=rows.get(m.i); rows.set(m.i,m); if(was?.m!==m.m||was?.w!==m.w)lay(m.i); foe=other()?.[1]??foe; if(q?.i===m.i&&mine()&&g?.over&&!other())g.again=[false,false]; return paint(true)}
  if(!m.g||!mine()||mine().i!==m.i)return; foe=other()?.[1]??foe; const old=g, fresh=!old||old.over&&!m.g.over; g=m.g; at=now(); sent=''; if(fresh||pick>=0&&!own(pick))pick=-1; if(fresh||g.over)up=null; sure=0; poked=0; follow();
  if(fresh){flip=side()===1; show()} else if(g.over&&!old.over&&!shown()){flip=side()===1; show()} if(fresh||g.over&&!old.over)app?.tone('start'); else if(g.m!==old.m)app?.tone('move'); paint(true)}   // a game that ends while the window is closed opens once, so the result can be read
const other=()=>{const q=mine(); return q&&rows.get(q.i)?.s[1-q.s]}, side=()=>{const q=mine(); return q?g.w===q.s?0:1:0}, name=()=>foe||'Your opponent'; let foe='';   // foe: who plays against you, also after they left
// the position after all moves. usually only one is new
function follow(){const all=g.m+(sent?(g.m?' ':'')+sent:''); if(all!==done&&!(done&&all.startsWith(done+' '))){pos=begin(); list=[]; done=''} for(const w of all.slice(done.length).split(' ').filter(Boolean)){const m=find(pos,w); if(!m)break; list.push(short(pos,m)); pos=make(pos,m)} done=all}
const own=s=>pos.b[s]!==' '&&(pos.b[s]<'a')===(side()===0), may=()=>!!g&&!g.over&&!sent&&pos.t===side()&&net.live()&&!!mine();

// ---------------------------------------------------------------- the popup and the chairs
const dir=new THREE.Vector3(), tip=new THREE.Vector3(), ray=new THREE.Raycaster(), ball=new THREE.Sphere(new THREE.Vector3(),.45); let said='';
// which seat you would get at a table: the one across from whoever waits, or else the nearer one
function seat(t){const r=rows.get(t.i)?.s??[null,null], c=app.cam.position, L=[0,1].filter(s=>t.seats[s]&&!r[s]&&!app.taken(t.seats[s])); if(L.length===2&&Math.hypot(t.seats[1].x-c.x,-t.seats[1].y-c.z)<Math.hypot(t.seats[0].x-c.x,-t.seats[0].y-c.z))L.reverse(); return L[0]??-1}
// free: you stand on your feet and nothing else is open. a chair that you look at more exactly wins, unless it belongs to a chess table
export function look(free){if(!app)return; let b=null, v=-1; const c=app.cam.position; app.cam.getWorldDirection(dir); const l=Math.hypot(dir.x,dir.z)||1;
  if(free&&net?.live()&&!chair.on())for(const t of tables){const x=t.x-c.x, z=-t.y-c.z, d=Math.hypot(x,z), y=c.y-t.z; if(d>REACH||y<.2||y>1.7)continue; const turn=d<.3?1:(x*dir.x+z*dir.z)/d/l; if(turn>.6&&turn-d*.2>v){v=turn-d*.2; b=t}}
  if(b&&app.solid.blocked(c,tip.set(b.x,b.z+.35,-b.y)))b=null;
  const q=chair.over(); if(b&&q&&!place(q)&&chair.aim()>tip.set(b.x,b.z+.1,-b.y).sub(c).normalize().dot(dir))b=null;
  let text='', s=-1; if(b){const r=rows.get(b.i)?.s??[null,null], n=r.filter(Boolean); s=seat(b); text=n.length===2?`${n[0][1]} and ${n[1][1]} are playing`:s<0?'':n.length?`Play chess against ${n[0][1]}`:'Play chess'; if(!text)b=null}
  target=b&&{t:b,s}; if(text!==said){said=text; const [e,k]=app.popup.children; app.popup.classList.toggle('on',!!text); if(text){e.textContent=text; k.hidden=s<0}}}
export function point(){if(!target)return; const t=target.t; tip.set(t.x,t.z+.36,-t.y).project(app.cam); app.popup.style.transform=`translate(${clamp((tip.x+1)/2*innerWidth,130,innerWidth-130).toFixed(1)}px,${clamp((1-tip.y)/2*innerHeight,70,innerHeight-60).toFixed(1)}px) translate(-50%,-100%)`}
function sit(){if(!target||target.s<0||chair.on())return false; const {t,s}=target, q=t.seats[s]; target=null; said=''; app.popup.classList.remove('on'); chair.start(q,-Math.atan2(Math.max(1.12,q.h+.66)-(t.z-q.z)-.02,Math.hypot(t.x-q.x,t.y-q.y))); return true}   // you look down at the pieces
export function click(nx,ny){if(!target||target.s<0)return false; const t=target.t; ray.setFromCamera(new THREE.Vector2(nx,ny),app.cam); ball.center.set(t.x,t.z+.1,-t.y); return ray.ray.intersectsSphere(ball)&&sit()}
// E. true means nothing else hears the key
export function act(){if(shown())return true; if(g&&(!g.over||other())){show(); return true} return sit()}
// what the hint at the bottom says while you sit here, or ''
export function hint(){if(!chair.on()||!mine())return ''; const E=app.touch?'Tap here':'Press E'; if(g&&(!g.over||other()))return (g.over?'The game is over. ':pos.t===side()?'Your move. ':`${name()} is thinking. `)+E+' to see the board'; return other()?'':`Waiting for somebody to play. ${E} to stand up`}
// every frame, also behind the menu
export function update(){if(!app||!net?.live())return; const want=place(chair.seated()), have=mine(), T=now();
  if(want&&!same(want,have)){if(!same(want,asked)||T-askedAt>4000){asked=want; askedAt=T; net.send({t:'chess',do:'sit',...want})}}
  else if(!want&&(have||asked)){if(asked!=='up'||T-askedAt>4000){asked='up'; askedAt=T; net.send({t:'chess',do:'up'})} if(!have)asked=null; if(g){g=null; hide()}}
  else if(want)asked=want;
  if(g&&!g.over&&have){const w=pos.t; if(!sent&&g.run&&left(w)<=0&&T-poked>1500){poked=T; net.send({t:'chess',do:'time'})} if(away()>=AWAY&&T-poked>1500){poked=T; net.send({t:'chess',do:'gone'})}}
  if(open)paint()}
// milliseconds left for white or black, and how long the other one is away
const left=w=>{const q=mine()?.s??0, s=w===side()?q:1-q; return Math.max(0,g.c[s]-(g.run&&!g.over&&pos.t===w?now()-at:0))}, away=()=>{const q=mine(), v=q&&g.gone[1-q.s]; return v?v+now()-at:0};

// ---------------------------------------------------------------- the window
// the pieces, drawn for this page. white and black share their shapes
const FOOT='<path d="M10.500 39v-3.200c0-1.700 1.200-2.800 3-2.800h18c1.800 0 3 1.100 3 2.800V39z"/>', SHAPE={
  p:'<path d="M22.500 9.500a5.600 5.600 0 0 1 3.700 9.800h2.500v2.500H26c.4 4.500 2 8 4.700 11.200H14.300C17 29.800 18.600 26.300 19 21.800h-2.700v-2.500h2.500a5.600 5.600 0 0 1 3.700-9.800z"/>',
  r:'<path d="M12.500 8.500H17v3h3.200v-3h4.600v3H28v-3h4.500v8L29.300 19l1 14H14.700l1-14-3.200-2.500z"/>',
  n:'<path d="M14 33c0-6.500 5.300-8.800 5.800-13.500l-5.300 3.700c-1.600 1-3.700.8-4.500-1-.6-1.300-.1-2.600.7-3.700l4.600-6.700.9-5 3.700 2.800C27.500 9 32.500 14.800 32.500 24v9z"/><path class="eye" d="M18.300 14.200h.01"/>',
  b:'<path d="M22.500 4.500a2.500 2.500 0 0 1 1.600 4.400c4.200 3.100 6.700 6.700 6.700 10.400 0 2.300-1.100 4.200-2.900 5.500v2.400h-1.400c.4 2.200 1.300 4.100 2.800 5.800H15.700c1.500-1.700 2.400-3.600 2.800-5.800h-1.400v-2.400c-1.800-1.300-2.900-3.200-2.900-5.500 0-3.700 2.500-7.300 6.700-10.400a2.500 2.500 0 0 1 1.600-4.400z"/><path class="cut" d="M22.500 13.500v7M19.300 17h6.400"/>',
  q:'<path d="M8.500 13l5.700 7L15.500 9l5.200 9.500L22.500 7l1.800 11.500L29.500 9l1.300 11 5.700-7-4.300 14.500.8 5.500H12l.8-5.500z"/><path class="ball" d="M8.500 12h.01M15.500 8h.01M22.500 6h.01M29.500 8h.01M36.500 12h.01"/>',
  k:'<path d="M21.200 3.500h2.600v2.800h2.800v2.600h-2.800v3c1.500.8 2.300 2.300 2.500 4.100 3.300-2.200 10.200-1.500 10.200 4.300 0 4.200-3.700 6.500-4.500 12.700H13c-.8-6.200-4.500-8.500-4.500-12.700 0-5.800 6.900-6.500 10.200-4.300.2-1.800 1-3.300 2.500-4.100v-3h-2.800V6.300h2.800z"/>'};
const art=c=>`<svg viewBox="0 0 45 45" class="${c<'a'?'w':'b'}" aria-hidden="true">${SHAPE[c.toLowerCase()]}${FOOT}</svg>`, WORD={p:'pawn',r:'rook',n:'knight',b:'bishop',q:'queen',k:'king'};
const WHY={mate:'Checkmate',time:'The time is over',resign:'',left:'',gone:'',draw:'You agreed on a draw',stalemate:'Stalemate, no move is left',dead:'Nobody can win with these pieces',three:'The same position came three times',fifty:'Fifty moves without a pawn or a capture',long:'The game took too long',early:'The game ended before it began'};
let E={}; const sq=[];
function build(){box=$('#board'); const q=k=>box.querySelector('.'+k); E={grid:q('grid'),files:q('files'),him:q('him'),you:q('you'),say:q('say'),log:q('log'),turn:q('turninto'),draw:q('draw'),no:q('nodraw'),resign:q('resign'),again:q('again'),up:q('up'),hide:q('hide')};
  for(let s=0;s<64;s++){const b=document.createElement('button'); b.type='button'; b.dataset.s=s; b.tabIndex=-1; sq.push(b)}
  // a click chooses a piece and then its square. you can also pull it there
  let from=-1, was=-1; E.grid.addEventListener('pointerdown',e=>{const s=hit(e); from=s; was=pick; if(s>=0&&may()&&own(s)&&!up){pick=s; paint(true)}}); E.grid.addEventListener('pointerup',e=>{const s=hit(e), a=from; from=-1; if(a>=0&&s>=0&&s!==a&&pick===a&&own(a))go(a,s,true)});
  E.grid.addEventListener('click',e=>{const b=e.target.closest('[data-s]'); if(!b)return; const s=+b.dataset.s; if(!e.detail)return tap(s); b.blur(); if(own(s)){if(was===s){pick=-1; was=-1; paint(true)}} else tap(s)});
  box.addEventListener('click',e=>{if(e.detail)document.activeElement?.blur()});   // so Enter still opens the chat
  const say=o=>()=>net.send({t:'chess',do:o}); E.draw.onclick=say('draw'); E.no.onclick=say('nodraw'); E.again.onclick=say('again'); E.up.onclick=()=>{g=null; hide(); chair.stand()}; E.hide.onclick=()=>hide();
  E.resign.onclick=()=>{if(sure>now()){sure=0; net.send({t:'chess',do:'resign'})} else sure=now()+4000; paint(true)};
  E.turn.onclick=e=>{const k=e.target.closest('[data-k]')?.dataset.k, p=up; up=null; if(k&&p)play(write({a:p[0],z:p[1],up:k})); else{pick=-1; paint(true)}}}
const hit=e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('#board [data-s]'); return b?+b.dataset.s:-1};
// a square with the keyboard, a controller or the second click
function tap(s){if(!may()||up)return; if(own(s))pick=pick===s?-1:s; else if(pick>=0)return go(pick,s); paint(true)}
function go(a,z,pull){const m=moves(pos).filter(m=>m.a===a&&m.z===z); if(!m.length){if(!pull)pick=-1} else if(m[0].up){up=[a,z]} else return play(write(m[0])); paint(true)}
function play(w){if(!may()||!find(pos,w))return; const n=g.m?g.m.split(' ').length:0; if(g.run){const q=mine().s; g.c[q]=Math.max(0,g.c[q]-(now()-at))} at=now(); g.run=true; sent=w; pick=-1; follow(); app.tone('move'); net.send({t:'chess',do:'move',m:w,n}); paint(true)}
function show(){if(open)return; open=true; document.body.classList.add('chess'); app.popup.classList.remove('on'); app.open(); paint(true)}
export function hide(){if(!open)return; open=false; up=null; pick=-1; document.body.classList.remove('chess'); if(box.contains(document.activeElement))document.activeElement.blur(); app.close()}
// a key while the window is there. true means nothing else hears it
export function key(e){if(!shown()||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return false; if(e.code==='Escape'){if(!e.repeat){if(up){up=null; paint(true)} else hide()} return true} if(e.code==='KeyE'||e.code==='Space'&&!box.contains(e.target))return true;
  const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.code]; if(k){e.preventDefault(); step(...k); return true} return /^(Enter|Space|NumpadEnter|Tab)$/.test(e.code)&&box.contains(e.target)}
// the arrow keys walk over the board
let cell=-1; export function step(x,y){const d=flip?-1:1, a=document.activeElement, s=box.contains(a)&&a.dataset.s!==undefined?+a.dataset.s:-1; if(s<0)cell=cell<0?flip?52:12:cell; else{const f=(s&7)+x*d, r=(s>>3)+y*d; if(f>=0&&f<8&&r>=0&&r<8)cell=r*8+f} for(const b of sq)b.tabIndex=+b.dataset.s===cell?0:-1; sq[cell].focus()}
export const press=()=>{const a=document.activeElement; if(box.contains(a))a.click(); else step(0,0)};
const clock=ms=>{const s=Math.ceil(ms/1000); return ms<1e4?(ms/1000).toFixed(1):Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const text=(e,t)=>{if(e.textContent!==t)e.textContent=t};
function status(){const o=g.over, n=name(); if(o){if(o.won<0)return ['Draw',WHY[o.how]]; const I=o.won===mine()?.s; return [I?'You won':`${n} won`,o.how==='resign'?I?`${n} gave up`:'You gave up':o.how==='left'?`${I?n:'You'} left the table`:o.how==='gone'?`${n} did not come back`:WHY[o.how]]}
  if(!net.live()||!mine())return ['The connection broke','Looking for the server']; if(away())return [`${n} lost the connection`,`${Math.max(0,Math.ceil((AWAY-away())/1000))} seconds left to come back`]; const you=pos.t===side(), c=check(pos); if(g.d>=0)return g.d===mine().s?['You offered a draw',you?'Your move':`${n} is thinking`]:[`${n} offers a draw`,you?'Or play on with a move':'']; return [you?'Your move':`${n} is thinking`,c?you?'Your king is in check':'Check':!g.m?you?'You play white':'You play black':'']}
// all: the pieces too, not only the clocks. names come from strangers, so they are only ever set as text
function paint(all){if(!open||!g||!box)return; const me=side(), q=mine();
  if(q)for(const [e,w,n] of [[E.him,1-me,name()],[E.you,me,'You']]){text(e.children[0],n); const ms=left(w); text(e.children[1],clock(ms)); e.classList.toggle('on',!g.over&&pos.t===w); e.classList.toggle('low',ms<3e4&&!g.over)}
  const [a,b]=status(), r=sure>now()?'Really give up?':'Give up'; text(E.say.children[0],a); text(E.say.children[1],b); text(E.resign,r);
  if(!all)return; const over=!!g.over, there=!!other(), n=g.m?g.m.split(' ').length:0, asks=!over&&!!q&&g.d===1-q.s; for(const [e,on] of [[E.draw,!over&&n>1&&!(q&&g.d===q.s)],[E.no,asks],[E.resign,!over],[E.again,over&&there&&!!q&&!g.again[q.s]],[E.up,over]])e.hidden=!on; text(E.draw,asks?'Accept the draw':'Offer a draw'); text(E.again,q&&g.again[1-q.s]?`Play again, ${name()} wants to`:'Play again');
  const L=pick>=0&&may()?new Set(moves(pos).filter(m=>m.a===pick).map(m=>m.z)):new Set(), last=done.split(' ').at(-1), king=check(pos)?pos.b.indexOf(pos.t?'k':'K'):-1, order=flip+''; if(order!==E.order){E.order=order; E.files.replaceChildren(...[...flip?'hgfedcba':'abcdefgh'].map(c=>{const i=document.createElement('i'); i.textContent=c; return i})); E.grid.replaceChildren(...Array.from({length:64},(_,i)=>sq[flip?(i>>3)*8+7-(i&7):(7-(i>>3))*8+(i&7)]))}
  const can=may(); sq.forEach((e,s)=>{const c=pos.b[s], f=s&7, y=s>>3, cls=[(f+y)%2?'l':'d',pick===s&&'pick',L.has(s)&&(c===' '?'to':'take'),last&&(last.startsWith(square(s))||last.slice(2,4)===square(s))&&'last',king===s&&'king',can&&own(s)&&'own'].filter(Boolean).join(' '); if(e.className!==cls)e.className=cls; if(e.c!==c){e.c=c; e.innerHTML=c===' '?'':art(c)} e.setAttribute('aria-label',square(s)+(c===' '?'':`, ${c<'a'?'white':'black'} ${WORD[c.toLowerCase()]}`)); const fx=flip?7:0; e.dataset.r=f===fx?y+1:''});
  E.turn.hidden=!up; if(up&&E.turn.dataset.w!==String(me)){E.turn.dataset.w=me; E.turn.innerHTML='QRBN'.split('').map(k=>`<button type="button" data-k="${k}" aria-label="${WORD[k.toLowerCase()]}">${art(me?k.toLowerCase():k)}</button>`).join('')}
  if(E.log.dataset.m!==done){E.log.dataset.m=done; E.log.replaceChildren(...Array.from({length:Math.ceil(list.length/2)},(_,i)=>{const li=document.createElement('li'); for(const w of [list[i*2],list[i*2+1]??'']){const x=document.createElement('span'); x.textContent=w; li.append(x)} return li})); E.log.scrollTop=1e6}}
export const debug={get tables(){return tables},get rows(){return rows},get g(){return g},get mine(){return mine()},get target(){return target},get pos(){return pos},play};
