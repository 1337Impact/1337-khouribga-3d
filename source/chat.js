// Global text chat. Desktop shows it in the bottom-right corner (Enter focuses, Enter sends and returns to walking).
// Mobile puts the same chat inside the menu panel (#mchat) so it stays out of the way of touch controls.
// Messages go through server.js via crowd.js and are never stored. Names and text are only ever set as textContent.
const $=s=>document.querySelector(s), B=document.body.classList, MAX=50;
let h=null, box=null, log=null, bar=null, input=null, btn=null, badge=null;
let mobile=false, panelOpen=false, opened=false, back=false, dim=0, unread=0;

export const on=()=>opened;

function sync(){if(!btn||!input)return; const has=input.value.trim().length>0; bar.classList.toggle('has',has); btn.disabled=!has}

function mark(){if(!badge)return; badge.textContent=unread?unread>99?'99+':String(unread):''}

function bottom(){if(log)log.scrollTop=log.scrollHeight}

function poke(){if(mobile)return; clearTimeout(dim); box?.classList.remove('dim'); if(!opened&&log?.children.length)dim=setTimeout(()=>{if(!opened)box?.classList.add('dim')},12000)}

export function panel(yes){
  panelOpen=!!yes;
  B.toggle('chat-panel',mobile&&panelOpen);
  if(panelOpen){
    unread=0; mark();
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
  opened=false; const relock=back; back=false;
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

export function push({name,text,own,color}){
  if(!log||!text)return;
  const r=document.createElement('div'); r.className='m'+(own?' own':'');
  const who=document.createElement('b'); who.textContent=name;
  if(!own&&color)who.style.color=color;
  const body=document.createElement('span'); body.textContent=text;
  r.append(who,' ',body);
  append(r,!!own);
  if(mobile&&!panelOpen&&!own){unread++; mark()}
}

function submit(){
  const text=input.value.trim();
  if(text){
    if(h.live()){h.send(text); input.value=''; sync()}
    else note('Not connected yet');
  }
  if(!mobile)close(true);
}

export function key(e){
  if(!h||!input)return false;
  if(opened||e.target===input){
    if(e.isComposing)return true;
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
  h=hooks; box=$('#chat'); log=$('#chat-log'); bar=$('#chat-bar'); input=$('#chat-in'); btn=$('#chat-send'); badge=$('#chat-n');
  if(!box||!input)return;
  mobile=B.contains('touch');
  if(mobile){
    const slot=$('#mchat');
    if(slot)slot.append(box);
    input.placeholder='Write a message';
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
  input.addEventListener('blur',()=>{if(opened)close(false)});
  input.addEventListener('input',sync);
  btn.addEventListener('pointerdown',e=>e.preventDefault());
  btn.onclick=()=>submit();
  bar.addEventListener('pointerdown',e=>{if(e.target===input||e.target===btn||btn.contains(e.target))return; e.preventDefault(); open(true)});
  sync(); mark();
}
