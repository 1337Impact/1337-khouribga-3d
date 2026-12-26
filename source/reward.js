// The small card that says what you got money for, like an achievement in a game. One card at a time, a few seconds each. Then coins fly from the card into the wallet, and the number counts up.
// wallet.js tells it about the money. It waits while you look at a menu, sit at an iMac or read another tab, so nobody misses it.
// It also shows the counter beside the screen of an iMac, see sit.js.
import * as wallet from './wallet.js';
import * as sound from './sound.js';
import {PAY,PLACES,MAC_DAY,CHESS_DAY,MINUTE,ALL,seen} from './bank.js';
const $=s=>document.querySelector(s), icon=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`, nap=ms=>new Promise(ok=>setTimeout(ok,ms)), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// the words of a card: a picture, a line that is good news, and the reason
const WORDS={
  start:()=>['wallet','Your scholarship is here','Enjoy your studies at 1337'],
  day:()=>['day','Good to see you again','You came to campus today'],
  mac:r=>['mac','Good work',`You worked ${r.min===1?'1 minute':r.min+' minutes'} on the iMac`],
  chess:()=>['chess','Good game','You finished a game of chess'],
  win:()=>['chess','Well played','You won a game of chess'],
  tour:()=>['pin','You know the campus now',`You visited all ${PLACES.length} places`]};
let h=null, card=null, busy=false; const line=[]; export const waiting=()=>line.length, showing=()=>busy;
// h: can() says if a card may show now, note() shows a short line
export function init(hooks){h=hooks; card=$('#prize'); wallet.rewards(r=>{
    if(!r.n){if(r.why==='tour')h.note(`Campus tour, ${seen(r.s.tour)} of ${PLACES.length} places`); return}
    const same=line.find(q=>q.why===r.why&&r.why!=='mac'); if(same)same.n+=r.n; else line.push({...r}); next()});
  setInterval(next,300)}
async function next(){if(busy||!line.length||document.hidden||!h.can())return; busy=true; const r=line.shift(); try{await play(r)}catch(e){console.error(e); wallet.release(r.n)} finally{hide(); busy=false}}
function hide(){card.classList.remove('on'); document.body.classList.remove('paying')}
async function play(r){const [pic,head,why]=WORDS[r.why](r), [i,t,n]=card.children; i.innerHTML=icon(pic); t.firstChild.textContent=head; t.lastChild.textContent=why; n.textContent='+'+wallet.money(r.n); card.classList.toggle('big',r.why==='start'); document.body.classList.add('paying'); void card.offsetWidth; card.classList.add('on'); sound.award(r.why==='start');
  await nap(1150); const coins=Math.max(4,Math.min(12,Math.round(3+2.2*Math.log10(r.n)*1.4))), long=500+coins*90; await fly(n,coins); wallet.release(r.n,long); sound.purse(coins,long/1000); await nap(long+950); hide(); await nap(450)}
// the coins leave the card one after the other and curve into the wallet. it says when the first one lands
async function fly(e,n){const to=$('#wallet .i').getBoundingClientRect(), a=e.getBoundingClientRect(); if(still||!to.width||!card.animate)return nap(200);
  const x=a.left+a.width/2, y=a.top+a.height/2, dx=to.left+to.width/2-x, dy=to.top+to.height/2-y, far=Math.hypot(dx,dy), up=Math.min(120,40+far*.18); let first=null;
  for(let k=0;k<n;k++){const c=document.createElement('i'); c.className='coin'; document.body.append(c); const sx=(Math.random()-.5)*a.width*.7, sy=(Math.random()-.5)*14, bend=(Math.random()*.6+.7)*up, F=[]; for(let j=0;j<=10;j++){const u=j/10, w=u*u*(3-2*u), px=x+sx+(dx-sx)*w, py=y+sy+(dy-sy)*w+Math.sin(u*Math.PI)*bend; F.push({transform:`translate(${px}px,${py}px) scale(${u<.15?.4+4*u:1-.35*u}) rotateY(${u*540+k*40}deg)`,opacity:u<.05?0:1})}
    const go=c.animate(F,{duration:620,delay:k*55,fill:'both',easing:'linear'}); go.onfinish=()=>c.remove(); setTimeout(()=>c.remove(),620+k*55+400); first??=go.finished}
  await Promise.race([first,nap(900)])}

// ---------------------------------------------------------------- the counter at the iMac. m is the news of the server: ms worked, n dirhams of this sitting, left for today. rest says that you did nothing for a while, wait that the server does not answer
let tag=null, last=0;
export function meter(on,{ms=0,n=0,left=MAC_DAY,rest=false,wait=false}={}){tag??=$('#earn'); tag.classList.toggle('on',on); if(!on){last=0; return} const full=n>=left, sec=Math.floor(ms/1000), [,b,s]=tag.children;
  b.textContent=full&&!n?`${wallet.money(MAC_DAY)} today`:n?'+'+wallet.money(n):`${wallet.money(PAY.mac)} a minute`; s.textContent=full?'Enough for today':wait?'Waiting for the line':rest?'Paused':`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`; tag.classList.toggle('rest',rest||full||wait); tag.style.setProperty('--at',full?1:(ms%MINUTE)/MINUTE);
  if(n>last&&ms){tag.classList.remove('pop'); void tag.offsetWidth; tag.classList.add('pop'); sound.purse(2,.2,.5)} last=n}

// ---------------------------------------------------------------- the list in the bag: how to earn, and how far you are
export function list(){const s=wallet.tasks(), miss=s?PLACES.filter((_,i)=>!(s.tour>>i&1)).map(p=>p[0]):[]; if(!s)return [];
  return [['mac','Work on an iMac in a cluster',`${wallet.money(PAY.mac)} a minute`,s.mac>=MAC_DAY?'Done for today':`${s.mac} of ${wallet.money(MAC_DAY)} today`,s.mac>=MAC_DAY],
    ['chess','Finish a game of chess',`${wallet.money(PAY.chess)}, or ${wallet.money(PAY.win)} if you win`,s.chess>=CHESS_DAY?'Done for today':`${s.chess} of ${CHESS_DAY} games today`,s.chess>=CHESS_DAY],
    ['day','Come to campus every day',wallet.money(PAY.day),'Done for today',true],
    ['pin','See the whole campus',wallet.money(PAY.tour),s.tour===ALL?'Done':`Still to see: ${miss.join(', ')}`,s.tour===ALL]].map(([i,what,pays,far,done])=>{const e=document.createElement('div'); e.className='task'+(done?' done':''); e.innerHTML=icon(i)+'<span><b></b><small></small></span><em></em>'; e.querySelector('b').textContent=what; e.querySelector('small').textContent=far; e.querySelector('em').textContent=pays; return e})}
