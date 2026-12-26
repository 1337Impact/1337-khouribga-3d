// The box under the wallet at the top: the people with the most money, and how to earn more. It opens when the mouse is over the wallet, after a tap or with the keyboard.
// The server alone knows the list, see rich in server.js. Only people with a login are in it. The page asks while the list is open.
import * as wallet from './wallet.js';
import * as reward from './reward.js';
const $=s=>document.querySelector(s), AGAIN=5e3; let send=null, chip=null, box=null, own=null, want='top', list=null, place=0, late=0, kind='', shut=false, asked=-1e9;   // shut: closed with Esc, so it stays closed until the mouse comes again
export const on=()=>!!box&&!box.hidden;
export function news(m){list=m.list; place=m.place; if(on())draw()}
function ask(){if(!on()||want!=='top'||!wallet.ready()||performance.now()-asked<AGAIN)return; asked=performance.now(); send({t:'rich'})}
function open(yes){clearTimeout(late); if(yes===on())return; box.hidden=!yes; chip.setAttribute('aria-expanded',String(yes)); if(!yes)return; draw(); ask(); box.style.translate=''; const l=box.getBoundingClientRect().left; if(l<12)box.style.translate=12-l+'px'}
const line=(n,name,dh,me)=>{const e=document.createElement('li'), [i,s,m]=['i','span','em'].map(t=>document.createElement(t)); i.textContent=n; i.className='n'+n; s.textContent=name; m.textContent=wallet.money(dh); if(me)e.className='me'; e.append(i,s,m); return e}, text=t=>{const e=document.createElement('p'); e.textContent=t; return e};
function draw(){for(const b of box.querySelectorAll('[data-w]'))b.setAttribute('aria-pressed',String(b.dataset.w===want)); const o=[];
  if(!wallet.ready())o.push(text('Your wallet has no connection right now.')); else if(want==='earn')o.push(...reward.list()); else if(!list)o.push(text('One moment.'));
  else{const l=document.createElement('ol'), at=dh=>list.findIndex(r=>r[1]===dh)+1; l.append(...list.map(([name,dh,me])=>line(at(dh),name,dh,me)));   // the same money is the same place
    if(place&&!list.some(r=>r[2])){const e=line(place,'You',wallet.balance(),true); e.classList.add('far'); l.append(e)} if(list.length)o.push(l); if(!place)o.push(text(list.length?'Type your login in the menu and you can be in this list too.':'Nobody is in this list yet. Type your login in the menu to be the first.'))}
  own.replaceChildren(...o)}
export function init(f){send=f; chip=$('#wallet'); box=$('#rich'); own=box.querySelector('.in'); const all=$('#money'), mouse=e=>e.pointerType==='mouse';
  all.onpointerenter=e=>{if(mouse(e)&&!shut)open(true)}; all.onpointerleave=e=>{if(!mouse(e))return; shut=false; clearTimeout(late); late=setTimeout(()=>open(false),260)}; chip.onpointerdown=e=>{kind=e.pointerType};
  chip.onclick=e=>{shut=false; open(!!e.detail&&kind==='mouse'||!on()); if(e.detail)chip.blur()};
  box.onclick=e=>{const b=e.target.closest('[data-w]'); if(!b)return; want=b.dataset.w; if(e.detail)b.blur(); draw(); ask()};
  all.addEventListener('focusout',e=>{if(e.relatedTarget&&!all.contains(e.relatedTarget))open(false)}); addEventListener('pointerdown',e=>{if(!all.contains(e.target))open(false)},true); document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement)open(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&on()){e.preventDefault(); e.stopPropagation(); shut=true; open(false)}},true); wallet.on(()=>{if(on())draw()}); setInterval(ask,1e3)}
