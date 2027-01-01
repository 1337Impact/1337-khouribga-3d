// The radial emote wheel: eight sectors per page, small original vector icons, the selected action in the middle.
// Mouse, keyboard and touch. It only talks to emote.js through callbacks and never runs while closed.
import {EMOTES,SOCIAL} from './emote_core.js';
const PAGES=[
  [['wave','i-em-wave'],['salute','i-em-salute'],['applause','i-em-applause'],['laugh','i-em-laugh'],['shrug','i-em-shrug'],['thumbsup','i-em-thumbsup'],['point','i-em-point'],['more','i-em-more']],
  [['celebrate','i-em-celebrate'],['facepalm','i-em-facepalm'],['dance','i-em-dance'],['highfive','i-em-highfive'],['fistbump','i-em-fistbump'],['hug','i-em-hug'],['cheer','i-em-cheer'],['back','i-em-back']],
];
const LABEL=k=>k==='more'?'More':k==='back'?'Emotes':(EMOTES[k]?.label??SOCIAL[k]?.label??k);
const TAU=Math.PI*2, rad=d=>d*Math.PI/180;
let root=null, dial=null, arcs=[], btns=[], coreName=null, coreSub=null, open=false, page=0, sel=0, hideTimer=0, cb={}, hoverKey='', armed=false, note=null;   // note: a short explanation after picking a slot that cannot run now   // armed: the mouse really moved since the wheel opened, so a cursor that happens to rest on a sector does not steal the default choice
function sector(i,n,r0,r1){const gap=2.6, a0=rad(-90+i*360/n+gap), a1=rad(-90+(i+1)*360/n-gap), c0=Math.cos(a0), s0=Math.sin(a0), c1=Math.cos(a1), s1=Math.sin(a1);
  return `M ${(c0*r1).toFixed(2)} ${(s0*r1).toFixed(2)} A ${r1} ${r1} 0 0 1 ${(c1*r1).toFixed(2)} ${(s1*r1).toFixed(2)} L ${(c1*r0).toFixed(2)} ${(s1*r0).toFixed(2)} A ${r0} ${r0} 0 0 1 ${(c0*r0).toFixed(2)} ${(s0*r0).toFixed(2)} Z`}
function build(){
  root=document.getElementById('ew'); if(!root)return false;
  root.innerHTML=''; dial=document.createElement('div'); dial.className='ew-dial'; dial.setAttribute('role','group'); dial.setAttribute('aria-label','Emote wheel');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'); svg.setAttribute('class','ew-arcs'); svg.setAttribute('viewBox','-100 -100 200 200'); svg.setAttribute('aria-hidden','true');
  for(let i=0;i<8;i++){const p=document.createElementNS('http://www.w3.org/2000/svg','path'); p.setAttribute('d',sector(i,8,31,96)); p.dataset.i=i; svg.appendChild(p); arcs.push(p)}
  dial.appendChild(svg);
  for(let i=0;i<8;i++){
    const b=document.createElement('button'); b.type='button'; b.className='ew-btn'; b.dataset.i=i; b.tabIndex=-1;
    const a=rad(-90+i*45); b.style.left=`calc(50% + ${(50*Math.cos(a)).toFixed(3)}%)`; b.style.top=`calc(50% + ${(50*Math.sin(a)).toFixed(3)}%)`;
    const ic=document.createElementNS('http://www.w3.org/2000/svg','svg'); ic.setAttribute('class','i'); ic.setAttribute('aria-hidden','true'); const u=document.createElementNS('http://www.w3.org/2000/svg','use'); ic.appendChild(u); b.appendChild(ic);
    b.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'&&armed)select(i,true)});
    b.addEventListener('focus',()=>select(i,false));
    b.addEventListener('click',e=>{e.preventDefault(); e.stopPropagation(); choose(i)});
    b.addEventListener('contextmenu',e=>e.preventDefault());
    dial.appendChild(b); btns.push({b,ic,u});
  }
  const core=document.createElement('div'); core.className='ew-core'; core.setAttribute('aria-live','polite'); coreName=document.createElement('b'); coreName.className='ew-name'; coreSub=document.createElement('small'); coreSub.className='ew-sub'; core.append(coreName,coreSub); dial.appendChild(core);
  root.appendChild(dial);
  root.addEventListener('pointerdown',e=>{if(e.target===root)close(true)});
  root.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return; if(!armed){armed=true; const b=e.target?.closest?.('.ew-btn'); if(b)select(+b.dataset.i,true)}},true);
  root.addEventListener('wheel',e=>{if(!open)return; e.preventDefault(); switchPage(e.deltaY>0?1:-1)},{passive:false});
  addEventListener('keydown',key,true);
  return true;
}
function render(){
  const row=PAGES[page], k=row[sel]?.[0];
  for(let i=0;i<8;i++){
    const [id,icon]=row[i], btn=btns[i], on=i===sel, info=cb.info?.(id)??{label:LABEL(id),sub:''};
    btn.b.dataset.k=id; btn.b.setAttribute('aria-label',info.label+(info.sub?' — '+info.sub:'')); btn.b.title=info.label;
    btn.b.classList.toggle('on',on); btn.b.classList.toggle('off',!!info.off); btn.u.setAttribute('href','#'+icon);
    arcs[i].classList.toggle('on',on); arcs[i].classList.toggle('off',!!info.off);
    if(i===0&&open)btn.b.tabIndex=0; else btn.b.tabIndex=-1;
  }
  const info=cb.info?.(k)??{label:LABEL(k),sub:''}, fresh=note&&note.i===sel&&note.page===page&&performance.now()<note.until;
  if(note&&!fresh)note=null;
  coreName.textContent=info.label||LABEL(k);
  const base=info.sub||(page?'Social and more':'Emotes');
  coreSub.textContent=fresh?note.text:base+` · ${page+1}/${PAGES.length}`;
  coreSub.classList.toggle('off',fresh||!!info.off);
  dial.dataset.page=String(page+1);
}
function select(i,focus){i=((i%8)+8)%8; if(note&&(note.i!==i||note.page!==page))note=null; if(i===sel&&!focus){render(); return} sel=i; render(); if(focus&&btns[sel])btns[sel].b.focus({preventScroll:true})}
function switchPage(dir){note=null; page=(page+(dir?1:-1)+PAGES.length)%PAGES.length; sel=0; render(); btns[sel]?.b.focus({preventScroll:true})}
function choose(i){const [k]=PAGES[page][i]??[]; if(!k)return; if(k==='more'){switchPage(1); return} if(k==='back'){switchPage(-1); return} sel=i; const r=cb.pick?.(k); if(r===true)close(false); else if(typeof r==='string'){note={i,page,text:r,until:performance.now()+3000}; render(); root.classList.remove('shake'); void root.offsetWidth; root.classList.add('shake')} else {render()}}
function key(e){
  if(!open)return;
  const c=e.code; let used=true;
  if(c==='Escape'||c==='KeyQ'){close(true)}
  else if(c==='Tab'||c==='PageDown'){switchPage(e.shiftKey?-1:1)}
  else if(c==='PageUp'){switchPage(-1)}
  else if(c==='ArrowRight'||c==='KeyD'){select(sel+2,true)}
  else if(c==='ArrowLeft'||c==='KeyA'){select(sel-2,true)}
  else if(c==='ArrowDown'||c==='KeyS'){select(sel+1,true)}
  else if(c==='ArrowUp'||c==='KeyW'){select(sel-1,true)}
  else if(c==='Enter'||c==='Space'){choose(sel)}
  else {const dm=/^(?:Digit|Numpad)([1-8])$/.exec(c); if(dm)choose(+dm[1]-1); else used=false}
  if(used){e.preventDefault(); e.stopImmediatePropagation()}
}
export function init(options){
  cb=options||{}; if(!build())return false;
  return true;
}
export function openWheel(p=0){
  if(!root||open)return; clearTimeout(hideTimer); page=((p%PAGES.length)+PAGES.length)%PAGES.length; sel=0; open=true; hoverKey=''; armed=false; note=null;
  root.hidden=false; root.classList.remove('shake'); render(); btns[sel]?.b.focus({preventScroll:true}); requestAnimationFrame(()=>{if(open)root.classList.add('open')});
  document.body.classList.add('ew-open'); if(cb.onOpen)cb.onOpen();
}
export function close(cancel=false){
  if(!root||!open)return; open=false; root.classList.remove('open'); document.body.classList.remove('ew-open'); if(cb.onClose)cb.onClose(cancel);
  const wait=matchMedia('(prefers-reduced-motion: reduce)').matches?0:140; hideTimer=setTimeout(()=>{if(!open)root.hidden=true},wait);
}
export function toggle(){open?close(true):openWheel(0)}
export const state={get open(){return open},get page(){return page},get sel(){return sel}};
export function refresh(){if(open)render()}
