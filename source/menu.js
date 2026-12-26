// The menu: the icons in the corner, the panel beside them, and the login bar. page2.html holds how it looks, crowd.js fills the list of people.
// app2.js decides when you walk and when you pause. Hold Tab while you walk to see the login and the people without a pause.
const $=s=>document.querySelector(s), B=document.body.classList;
let h=null, open='', held=0, back=false, word='Start walking', tip=0, told=0;   // held: 1 while Tab is down, 2 when it stays open because you type or tapped the icon. told: how many of the tips you have seen
export const peek=()=>held>0, side=()=>open!=='';
export function panel(k){open=k===open?'':k; B.toggle('open',!!open); if(open)for(const s of document.querySelectorAll('#side section'))s.hidden=s.id!==open; for(const b of document.querySelectorAll('[data-t]'))b.setAttribute('aria-expanded',String(b.dataset.t===open)); h.shows(open)}
const say=t=>$('#go span').textContent=t;
function show(k){if(!B.contains('online'))return; if(!held)back=h.free(); held=k; B.add('peek'); B.remove('tip'); if(open!=='people')panel('people'); say('Save')}
// again: take the mouse back, the way it was before
export function hide(again=true){if(!held)return; held=0; B.remove('peek'); if(open)panel(open); document.activeElement?.blur?.(); say(word); if(again&&back)h.lock()}
// the button of the bar and Enter in the login. true means the menu took care of it
export function done(){if(!held)return false; hide(); return true}
export function esc(){if(held){hide(); return true} if(open){panel(open); return true} return false}
export function walk(){if(open)panel(open); clearTimeout(tip); B.add('begun'); if(!B.contains('touch'))tip=setTimeout(tell,2200)}
// on a computer, once each and one after the other: how to see the people and the login, and the keys for your fists. a pause only puts them off
function tell(){const T=[...$('#tip').children]; if(!told&&!B.contains('online'))told=1; if(!T[told])return; if(held){tip=setTimeout(tell,1000); return} T.forEach((t,i)=>t.hidden=i!==told); told++; B.add('tip'); tip=setTimeout(()=>{B.remove('tip'); tip=setTimeout(tell,900)},6000)}
export function pause(){hide(false); clearTimeout(tip); B.remove('tip'); word='Keep walking'; say(word)}
// h: walking() if you walk now, free() lets go of the mouse and says if it was locked, lock() takes it back. rest() stops the walk, and shows() hears which panel is open
export function init(hooks){h=hooks;
  for(const b of document.querySelectorAll('[data-t]'))b.onclick=e=>{const k=b.dataset.t; if(h.walking()&&k==='people')held?hide():show(2); else{hide(false); if(k==='look'&&open!==k)h.rest(); panel(k)} if(e.detail)b.blur()};
  addEventListener('keydown',e=>{if(e.key!=='Tab'||!h.walking()||e.altKey||e.ctrlKey||e.metaKey)return; e.preventDefault(); if(!e.repeat)held===2?hide():show(1)});
  addEventListener('keyup',e=>{if(e.key==='Tab'&&held===1){if(document.activeElement===$('#name'))held=2; else hide()}}); addEventListener('blur',()=>{if(held===1)hide(false)});
  $('#in').addEventListener('pointerdown',()=>{if(open&&open!=='look')panel(open)});   // a click beside the panel closes it. beside the closet it turns your character
  // the keyboard of a phone covers the bottom of the page, so the bar moves above it
  const v=window.visualViewport; if(v)for(const n of ['resize','scroll'])v.addEventListener(n,()=>document.body.style.setProperty('--kb',Math.max(0,innerHeight-v.height-v.offsetTop).toFixed(0)+'px'))}
