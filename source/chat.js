// Global text chat. Desktop shows it in the bottom-right corner (Enter focuses, Enter sends and returns to walking).
// Mobile puts the same chat inside the menu panel (#mchat) so it stays out of the way of touch controls.
// Messages go through server.js via crowd.js and are never stored. Names and text are only ever set as textContent.
// @ and a name pings somebody, see ping.js. Every message of somebody else rings softly, a ping a little clearer, see note in sound.js.
import {marks,calls,typing,fits} from './ping.js';
const $=s=>document.querySelector(s), B=document.body.classList, MAX=50;
let h=null, box=null, log=null, bar=null, input=null, btn=null, badge=null;
let mobile=false, panelOpen=false, opened=false, back=false, dim=0, unread=0, called=false, away=0, title='';
let list=null, hits=[], sel=0, spot=null;   // the names under an @: who fits, which one is chosen, and where the @ stands

export const on=()=>opened;

function sync(){if(!btn||!input)return; const has=input.value.trim().length>0; bar.classList.toggle('has',has); btn.disabled=!has}

function mark(){if(!badge)return; badge.textContent=unread?unread>99?'99+':String(unread):''; badge.classList.toggle('at',called)}

function bottom(){if(log)log.scrollTop=log.scrollHeight}

function poke(){if(mobile)return; clearTimeout(dim); box?.classList.remove('dim'); if(!opened&&log?.children.length)dim=setTimeout(()=>{if(!opened)box?.classList.add('dim')},12000)}

export function panel(yes){
  panelOpen=!!yes;
  B.toggle('chat-panel',mobile&&panelOpen);
  if(panelOpen){
    unread=0; called=false; mark();
    bottom();
    requestAnimationFrame(()=>{if(panelOpen)bottom()});
  } else if(mobile&&opened){
    close(false);
  }
}

export function open(focus=true){
  if(!h||!input)return false;
  if(mobile){
    if(!panelOpen)return false;
    if(!opened){opened=true; h.stop(); B.add('chatting'); box.classList.add('open'); bottom()}
    if(focus&&document.activeElement!==input)input.focus({preventScroll:true});
    return true;
  }
  if(!opened){
    if(!h.can()){if(document.activeElement===input)input.blur(); return false}
    opened=true; back=h.free(); h.stop();
    B.add('chatting'); box.classList.add('open'); clearTimeout(dim); box.classList.remove('dim');
    bottom();
  }
  if(focus&&document.activeElement!==input)input.focus({preventScroll:true});
  return true;
}

export function close(again=true){
  if(!opened)return false;
  opened=false; shut(); const relock=back; back=false;
  B.remove('chatting'); box.classList.remove('open');
  if(document.activeElement===input)input.blur();
  if(!mobile){bottom(); requestAnimationFrame(()=>{if(!opened)bottom()})}
  if(!mobile&&again&&relock)h.lock();
  poke();
  return true;
}

function note(text){
  if(!log)return;
  const r=document.createElement('div'); r.className='m sys'; r.textContent=text;
  append(r,true);
}

function append(row,force){
  const reading=mobile?panelOpen:opened;
  const near=!reading||log.scrollHeight-log.scrollTop-log.clientHeight<28;
  log.append(row);
  while(log.children.length>MAX)log.firstChild.remove();
  box.classList.add('filled');
  if(near||force)bottom();
  poke();
}

// the text with every ping in it as a word of its own
function words(text,names,me){
  const s=document.createElement('span'); let i=0;
  for(const [a,b,n] of marks(text,[...names,me])){const e=document.createElement('em'); e.textContent=text.slice(a,b); if(me&&n.toLowerCase()===me.toLowerCase())e.className='me'; s.append(text.slice(i,a),e); i=b}
  s.append(text.slice(i));
  return s;
}

// while you look at another tab, its title counts what you miss
function tab(){if(!document.hidden)return; if(!away)title=document.title; away++; document.title=`(${away}) ${title}`}

export function push({id,name,text,own,color}){
  if(!log||!text)return;
  const {me,names}=h.who(), ping=!own&&calls(text,names,me), hush=!own&&h.hushed(id);
  const r=document.createElement('div'); r.className='m'+(own?' own':'')+(ping?' ping':'');
  const who=document.createElement('b'); who.textContent=name;
  if(!own&&color)who.style.color=color;
  r.append(who,' ',words(text,names,me));
  append(r,!!own);
  if(own)return;
  if(mobile&&!panelOpen){unread++; called||=ping; mark()}
  if(hush)return;   // whoever you muted makes no noise here either
  h.ring(ping); tab();
  if(!log.clientHeight){const s=text.length>90?text.slice(0,90)+'…':text; h.tell(ping?`${name} pinged you: ${s}`:`${name}: ${s}`,ping?8:5)}   // no log on the screen, as on a phone
}

// ---------------------------------------------------------------- the names under an @
function shut(){hits=[]; spot=null; draw()}
function look(){
  const t=opened?typing(input.value,input.selectionStart??input.value.length):null;
  spot=t; sel=0; hits=t?fits(t.q,h.who().names):[]; draw();
}
function draw(){
  if(!list)return;
  list.hidden=!hits.length; input.setAttribute('aria-expanded',String(!!hits.length));
  list.replaceChildren(...hits.map((n,i)=>{const e=document.createElement('div'); e.id='chat-at-'+i; e.textContent='@'+n; e.setAttribute('role','option'); e.setAttribute('aria-selected',String(i===sel)); e.onclick=()=>pick(i); return e}));
  if(hits.length)input.setAttribute('aria-activedescendant','chat-at-'+sel); else input.removeAttribute('aria-activedescendant');
}
function pick(i){
  const head=input.value.slice(0,spot.at)+'@'+hits[i]+' ', tail=input.value.slice(spot.at+1+spot.q.length).replace(/^ /,'');
  input.value=head+tail; input.setSelectionRange(head.length,head.length); shut(); sync();
}
// true means the list took the key
function choose(e){
  if(!hits.length)return false;
  const k=e.key, step=k==='ArrowDown'?1:k==='ArrowUp'?-1:0;
  if(step){sel=(sel+step+hits.length)%hits.length; draw()}
  else if(k==='Escape')shut();
  else if(k==='Tab'||k==='Enter'&&hits[sel].toLowerCase()!==spot.q.toLowerCase())pick(sel);   // a name you typed to its end needs no second Enter
  else return false;
  e.preventDefault(); e.stopPropagation(); return true;
}

function submit(){
  const text=input.value.trim();
  if(text){
    if(h.live()){h.send(text); input.value=''; shut(); sync()}
    else note('Not connected yet');
  }
  if(!mobile)close(true);
}

export function key(e){
  if(!h||!input)return false;
  if(opened||e.target===input){
    if(e.isComposing||choose(e))return true;
    if(e.key==='Enter'||e.code==='NumpadEnter'){e.preventDefault(); e.stopPropagation(); submit(); return true}
    if(e.key==='Escape'){e.preventDefault(); e.stopPropagation(); close(true); if(mobile&&panelOpen)h.esc?.(); return true}
    return true;
  }
  if(!mobile&&(e.key==='Enter'||e.code==='NumpadEnter')&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.isComposing){
    if(!h.can())return false;
    if(e.target?.closest?.('input,textarea,select,button,a'))return false;
    e.preventDefault(); e.stopPropagation();
    open(true);
    return true;
  }
  return false;
}

export function init(hooks){
  h=hooks; box=$('#chat'); log=$('#chat-log'); bar=$('#chat-bar'); input=$('#chat-in'); btn=$('#chat-send'); badge=$('#chat-n'); list=$('#chat-at');
  if(!box||!input)return;
  mobile=B.contains('touch');
  if(mobile){
    const slot=$('#mchat');
    if(slot)slot.append(box);
    input.placeholder='Write a message, @ to ping';
  }
  if(typeof ResizeObserver!=='undefined'){
    let wasHidden=true;
    new ResizeObserver(()=>{
      const shown=log.clientHeight>0;
      if(shown&&(!mobile&&!opened||mobile&&panelOpen&&wasHidden))bottom();
      wasHidden=!shown;
    }).observe(log);
  }
  input.addEventListener('focus',()=>{if(!opened)open(false)});
  input.addEventListener('blur',e=>{if(opened&&!(e.relatedTarget&&box.contains(e.relatedTarget)))close(false)});
  input.addEventListener('input',()=>{sync(); look()});
  input.addEventListener('click',look);
  input.addEventListener('keyup',e=>{if(/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key))look()});
  list.addEventListener('pointerdown',e=>e.preventDefault());   // the text field keeps the keyboard
  log.tabIndex=-1;   // the messages can take the focus while you read them or pick a line to copy
  log.addEventListener('pointerdown',e=>{if(mobile)e.preventDefault(); else if(document.activeElement!==log)log.focus({preventScroll:true})});   // the field keeps the keyboard, and a click on the messages no longer closes the chat
  log.addEventListener('pointerup',()=>{if(!mobile&&opened&&document.activeElement===log&&!String(globalThis.getSelection?.()??''))input.focus({preventScroll:true})});   // a plain click gives the keyboard back; a selection keeps it while you copy
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&away){away=0; document.title=title}});
  btn.addEventListener('pointerdown',e=>e.preventDefault());
  btn.onclick=()=>submit();
  bar.addEventListener('pointerdown',e=>{if(e.target===input||e.target===btn||btn.contains(e.target))return; e.preventDefault(); open(true)});
  sync(); mark();
}
