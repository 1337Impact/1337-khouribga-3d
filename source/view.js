// The box under the icons: the time of day, the weather and the disco, only for your own eyes. Nothing here goes to the server.
// Each button shows what you see now. That is the campus of everybody until you choose something else. The time of day shows one icon. Its box opens to the left when the mouse is over it, or after a tap.
// Weather has a small list: Auto follows the room weather (clear when alone), the five conditions are shown at once and saved in this browser. The room host or DJ changes the weather for everybody.
import * as sky from './sky.js';
import * as disco from './disco.js';
import * as weather from './weather.js';
const KEYS={KeyN:'night',KeyB:'disco'}, NAME={live:'Same as everybody',sunrise:'Sunrise',day:'Day',sunset:'Sunset',night:'Night'}, SLIDE=340, STAY=4500;   // milliseconds: how long the box moves, see #mood in page2.html, and how long the line below stays
const WNAME={auto:'Auto',clear:'Clear',partly:'Partly cloudy',overcast:'Overcast',light:'Light rain',heavy:'Heavy rain'};
let box=null, ball=null, line=null, B=[], load=null, wait=false, was='', shut=false, late=0, slide=0, quiet=0;   // shut: you just chose, so the box stays closed until the mouse comes again
let wball=null, wbox=null, wbtns=[], wlean=null, wsay=null, wxOpen=false, root_=null;
function draw(){const m=sky.mood(), a=sky.apart(), d=!!disco.S.show, o=disco.S.apart, now=[m,a,d,o].join(); if(now!==was){was=now;
  for(const b of B){const k=b.dataset.m, on=k===m; b.classList.toggle('now',on); b.classList.toggle('own',on&&a); b.setAttribute('aria-pressed',String(on)); b.dataset.tip=NAME[k]+(on&&a?', only for you':''); if(k==='live')b.hidden=!a} open(opened());
  ball.setAttribute('aria-pressed',String(d)); ball.classList.toggle('own',o); ball.dataset.tip='Disco'+(d?' on':' off')+(o?', only for you':'')}
  if(wball){const w=weather.debug(), own=w.own, act=own??'auto', lab=WNAME[act]??'Auto', sh=WNAME[w.shared.k]??'Clear', online=document.body.classList.contains('online');
    wball.classList.toggle('own',!!own); wball.setAttribute('aria-expanded',String(wxOpen)); wball.dataset.tip='Weather: '+lab+(own?', only for you':'');
    for(const b of wbtns){const on=b.dataset.w===act; b.classList.toggle('now',on); b.setAttribute('aria-pressed',String(on))}
    if(wlean)wlean.checked=!!w.leanPref;
    if(wsay){let s; const r=w.lastReply; if(r?.no)s=r.why==='auth'?'Only the room host or DJ can change weather for everyone. This weather is only for you.':r.why==='slow'?'Too many changes just now. This weather is only for you.':r.why==='same'?'That is already the room weather.':'Saved for you only.'; else if(own)s='Only for you. '+(online?'The room host or DJ changes the room weather.':'Saved in this browser.'); else s='Room weather: '+sh+(online?'':' (offline)')+'.'; if(w.lean)s+=' Lighter rain effects on.'; if(wsay.textContent!==s)wsay.textContent=s}}
}
const opened=()=>box.classList.contains('open');
function closeWx(){if(!wxOpen)return; wxOpen=false; if(wbox)wbox.hidden=true; if(wball)wball.setAttribute('aria-expanded','false')}
function open(yes){if(yes)closeWx(); box.classList.toggle('open',yes); for(const b of B){const on=b.classList.contains('now'); b.tabIndex=yes||on?0:-1; if(on)b.setAttribute('aria-expanded',String(yes)); else b.removeAttribute('aria-expanded')}}
function toggleWx(){if(!wbox)return; wxOpen=!wxOpen; wbox.hidden=!wxOpen; if(wball)wball.setAttribute('aria-expanded',String(wxOpen)); if(wxOpen){shut=true; open(false)} draw()}
// the line at the bottom, in the place and the look of the hints
function tell(){const m=sky.mood(), all=sky.moodForAll(), b=document.createElement('b'), s=document.createElement('span'), p=document.querySelector('#pill').getBoundingClientRect(); b.textContent=m; s.textContent=`Everybody else still sees ${all}.`; line.replaceChildren('You see ',b,...sky.apart()?['. ',s]:[', like everybody.']); line.style.setProperty('--up',Math.round(innerHeight-p.top+12)+'px'); line.classList.add('on'); clearTimeout(quiet); quiet=setTimeout(()=>line.classList.remove('on'),STAY)}
// first the pictures of the light, then the change, or you would stand in the dark. the last choice counts
async function time(m){window.watch?.('time_changed',{to:m}); sky.wish(m); draw(); if(wait)return; wait=true; try{let w; do{w=sky.wished(); await load()}while(w!==sky.wished()); sky.mine(w)}finally{sky.wish(null); wait=false; draw(); tell()}}
// the icon you chose stays, the others close around it, and so it slides to the place of the old one
function pick(m){for(const b of B)b.style.order=b.classList.contains('now')?9:0; clearTimeout(slide); slide=setTimeout(()=>{for(const b of B)b.style.order=''},SLIDE); shut=true; open(false); time(m)}
export function flip(k){if(!box)return; if(k==='disco'){closeWx(); disco.mine(!disco.S.show); window.watch?.('disco_switched',{on:!!disco.S.show}); draw()} else time(sky.mood()==='night'?'day':'night')}
export function sync(){draw()}
// ready: loads the light that sky.js needs next
export function init(root,ready){load=ready; root_=root; box=root.querySelector('#mood'); B=[...box.children]; ball=root.querySelector('[data-v=disco]'); line=document.querySelector('#sees');
  wball=root.querySelector('[data-v=weather]'); wbox=root.querySelector('#wx'); wbtns=wbox?[...wbox.querySelectorAll('[data-w]')]:[]; wlean=root.querySelector('#wx-lean'); wsay=root.querySelector('#wx-say');
  ball.onclick=e=>{closeWx(); flip('disco'); if(e.detail)ball.blur()}; if(wball)wball.onclick=e=>{toggleWx(); if(e.detail)wball.blur()};
  for(const b of wbtns)b.onclick=e=>{weather.select(b.dataset.w); window.watch?.('weather_changed',{to:b.dataset.w}); if(e.detail)b.blur(); draw()};
  if(wlean)wlean.onchange=()=>{weather.setLean(wlean.checked); window.watch?.('weather_effects',{lean:wlean.checked}); draw()};
  const mouse=e=>e.pointerType==='mouse', leave=()=>{clearTimeout(late); late=setTimeout(()=>open(false),260)};
  box.onpointerenter=e=>{if(!mouse(e))return; clearTimeout(late); if(!shut)open(true)}; box.onpointerleave=e=>{if(mouse(e)){shut=false; leave()}};
  let kind=''; box.onpointerdown=e=>{kind=e.pointerType};
  box.onclick=e=>{const b=e.target.closest('button'); if(!b)return; if(e.detail)b.blur(); if(b.classList.contains('now')){shut=false; open(!!e.detail&&kind==='mouse'||!opened())} else if(opened())pick(b.dataset.m)};
  box.addEventListener('focusout',e=>{if(e.relatedTarget&&!box.contains(e.relatedTarget))open(false)}); addEventListener('pointerdown',e=>{if(!root.contains(e.target)){open(false); closeWx()}},true); addEventListener('keydown',e=>{if(e.key==='Escape'){if(opened()){shut=true; open(false)} else if(wxOpen){closeWx(); draw()}}},true);
  draw(); setInterval(draw,250)}
export const key=code=>{if(!KEYS[code])return false; flip(KEYS[code]); return true};
