// The box under the icons: the time of day and the disco, only for your own eyes. Nothing here goes to the server.
// Each button shows what you see now. That is the campus of everybody until you choose something else. The time of day shows one icon. Its box opens to the left when the mouse is over it, or after a tap.
import * as sky from './sky.js';
import * as disco from './disco.js';
const KEYS={KeyN:'night',KeyB:'disco'}, NAME={live:'Same as everybody',sunrise:'Sunrise',day:'Day',sunset:'Sunset',night:'Night'}, SLIDE=340, STAY=4500;   // milliseconds: how long the box moves, see #mood in page2.html, and how long the line below stays
let box=null, ball=null, line=null, B=[], load=null, wait=false, was='', shut=false, late=0, slide=0, quiet=0;   // shut: you just chose, so the box stays closed until the mouse comes again
function draw(){const m=sky.mood(), a=sky.apart(), d=!!disco.S.show, o=disco.S.apart, now=[m,a,d,o].join(); if(now===was)return; was=now;
  for(const b of B){const k=b.dataset.m, on=k===m; b.classList.toggle('now',on); b.classList.toggle('own',on&&a); b.setAttribute('aria-pressed',String(on)); b.dataset.tip=NAME[k]+(on&&a?', only for you':''); if(k==='live')b.hidden=!a} open(opened());
  ball.setAttribute('aria-pressed',String(d)); ball.classList.toggle('own',o); ball.dataset.tip='Disco'+(d?' on':' off')+(o?', only for you':'')}
const opened=()=>box.classList.contains('open');
function open(yes){clearTimeout(late); box.classList.toggle('open',yes); for(const b of B){const on=b.classList.contains('now'); b.tabIndex=yes||on?0:-1; if(on)b.setAttribute('aria-expanded',String(yes)); else b.removeAttribute('aria-expanded')}}
// the line at the bottom, in the place and the look of the hints
function tell(){const m=sky.mood(), all=sky.moodForAll(), b=document.createElement('b'), s=document.createElement('span'), p=document.querySelector('#pill').getBoundingClientRect(); b.textContent=m; s.textContent=`Everybody else still sees ${all}.`; line.replaceChildren('You see ',b,...sky.apart()?['. ',s]:[', like everybody.']); line.style.setProperty('--up',Math.round(innerHeight-p.top+12)+'px'); line.classList.add('on'); clearTimeout(quiet); quiet=setTimeout(()=>line.classList.remove('on'),STAY)}
// first the pictures of the light, then the change, or you would stand in the dark. the last choice counts
async function time(m){window.watch?.('time_changed',{to:m}); sky.wish(m); draw(); if(wait)return; wait=true; try{let w; do{w=sky.wished(); await load()}while(w!==sky.wished()); sky.mine(w)}finally{sky.wish(null); wait=false; draw(); tell()}}
// the icon you chose stays, the others close around it, and so it slides to the place of the old one
function pick(m){for(const b of B)b.style.order=b.classList.contains('now')?9:0; clearTimeout(slide); slide=setTimeout(()=>{for(const b of B)b.style.order=''},SLIDE); shut=true; open(false); time(m)}
export function flip(k){if(!box)return; if(k==='disco'){disco.mine(!disco.S.show); window.watch?.('disco_switched',{on:!!disco.S.show}); draw()} else time(sky.mood()==='night'?'day':'night')}
// ready: loads the light that sky.js needs next
export function init(root,ready){load=ready; box=root.querySelector('#mood'); B=[...box.children]; ball=root.querySelector('[data-v=disco]'); line=document.querySelector('#sees');
  ball.onclick=e=>{flip('disco'); if(e.detail)ball.blur()}; const mouse=e=>e.pointerType==='mouse', leave=()=>{clearTimeout(late); late=setTimeout(()=>open(false),260)};
  box.onpointerenter=e=>{if(!mouse(e))return; clearTimeout(late); if(!shut)open(true)}; box.onpointerleave=e=>{if(mouse(e)){shut=false; leave()}};
  let kind=''; box.onpointerdown=e=>{kind=e.pointerType};
  box.onclick=e=>{const b=e.target.closest('button'); if(!b)return; if(e.detail)b.blur(); if(b.classList.contains('now')){shut=false; open(!!e.detail&&kind==='mouse'||!opened())} else if(opened())pick(b.dataset.m)};
  box.addEventListener('focusout',e=>{if(e.relatedTarget&&!box.contains(e.relatedTarget))open(false)}); addEventListener('pointerdown',e=>{if(!box.contains(e.target))open(false)},true); addEventListener('keydown',e=>{if(e.key==='Escape'&&opened()){shut=true; open(false)}},true);
  draw(); setInterval(draw,250)}
export const key=code=>{if(!KEYS[code])return false; flip(KEYS[code]); return true};
