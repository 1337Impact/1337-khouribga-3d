// The desktop of the iMacs. It looks and feels like a Mac, but nothing in it is real: the login only knows guest, the files live in memory, and it never talks to a network.
// sit.js opens it when you sit down and closes it when you stand up. Closing it lets go of everything, so a Mac you leave costs nothing.
// It is plain HTML and CSS in its own shadow root. Only small moves and fades are animated, and all of them run on the graphics card without layout.
import css from './mac.css';
const CAP=400;   // lines a terminal keeps
const REPO='github.com/1337Impact/1337-khouribga-3d', HUB='https://'+REPO;   // the page the browser shows after the login
// an element. text goes in as text, never as HTML
const el=(tag,about={},...kids)=>{const e=document.createElement(tag); for(const k in about){const v=about[k]; if(k==='html')e.innerHTML=v; else if(k.startsWith('on'))e[k]=v; else if(v===true)e.setAttribute(k,''); else if(v!==false&&v!=null)e.setAttribute(k,v)} e.append(...kids.filter(k=>k!=null)); return e};

// ---------------------------------------------------------------- pictures
const svg=(body,back)=>`<svg viewBox="0 0 48 48" aria-hidden="true">${back?`<rect x="1" y="1" width="46" height="46" rx="11" fill="${back}"/>`:''}${body}</svg>`;
const ICON={
  finder:svg('<path d="M9 15.500a3 3 0 0 1 3-3h7l4 4h13a3 3 0 0 1 3 3V33a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#fff"/><path d="M9 21h30" stroke="#2a8cf0" stroke-width="2"/>','#2a8cf0'),
  browser:svg('<circle cx="24" cy="24" r="15" fill="none" stroke="#fff" stroke-width="2.500"/><ellipse cx="24" cy="24" rx="6.500" ry="15" fill="none" stroke="#fff" stroke-width="2"/><path d="M9.500 19h29M9.500 29h29" stroke="#fff" stroke-width="2"/>','#0f8a8a'),
  terminal:svg('<path d="M11 16l7 7-7 7M22 31h13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>','#1b1d23'),
  code:svg('<path d="M18 15l-9 9 9 9M30 15l9 9-9 9" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>','#5a4be0'),
  notes:svg('<path d="M1 12a11 11 0 0 1 11-11h24a11 11 0 0 1 11 11v3H1z" fill="#f5b921"/><path d="M10 23h28M10 30h28M10 37h17" stroke="#b9b6a8" stroke-width="2"/>','#fffdf4'),
  settings:svg('<path d="M10 16h28M10 24h28M10 32h28" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><g fill="#fff" stroke="#6b7280" stroke-width="2"><circle cx="18" cy="16" r="4.500"/><circle cx="31" cy="24" r="4.500"/><circle cx="21" cy="32" r="4.500"/></g>','#6b7280'),
  folder:svg('<path d="M4 13a4 4 0 0 1 4-4h10l4.500 4.500H40a4 4 0 0 1 4 4V36a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#3f9df5"/><path d="M4 19h40v17a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#6bb6ff"/>'),
  file:svg('<path d="M11 4h18l9 9v29a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fff" stroke="#b7bcc4"/><path d="M29 4v9h9" fill="#e3e6ea" stroke="#b7bcc4"/><path d="M15 22h17M15 28h17M15 34h11" stroke="#b7bcc4" stroke-width="2"/>')};
// dunes around Khouribga, drawn once as a small picture
const dunes=(a,b,c,d,e)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".7" stop-color="${b}"/></linearGradient></defs><path fill="url(#s)" d="M0 0h1600v900H0z"/><circle cx="1130" cy="390" r="74" fill="#fff" opacity=".85"/><path fill="${c}" d="M0 560C260 430 420 470 640 540s420 60 960-90v450H0z"/><path fill="${d}" d="M0 700c300-150 520-60 760-20s480-20 840-130v350H0z"/><path fill="${e}" d="M0 800c360-90 640 40 900 20s460-90 700-110v190H0z"/></svg>`)}")`;
const PAPERS={Dawn:dunes('#0c5a55','#f3b98a','#d98a62','#a85a4c','#5a2f3d'),Oasis:dunes('#06352b','#7fd8b4','#1f9a76','#0b6b51','#063c30'),Night:dunes('#0a1030','#48508f','#323a75','#1f2550','#10142f')};

// ---------------------------------------------------------------- files, only in memory
const dir=o=>({d:new Map(Object.entries(o))}), text=t=>({t});
const HELLO='#include <stdio.h>\n\nint\tmain(void)\n{\n\tprintf("Hello from 1337 Khouribga!\\n");\n\treturn (0);\n}\n';
const files=()=>dir({Users:dir({guest:dir({
  Desktop:dir({'readme.txt':text('Welcome!\n\nThis Mac is part of the campus walkthrough. Open the apps, type in the terminal and write some code.\nNothing here is real, and it is all gone when you stand up.\n')}),
  Documents:dir({'notes.txt':text('Things to do\n\n1. Finish libft\n2. Ask a neighbour for help\n3. Find an internship\n')}),
  Projects:dir({'hello.c':text(HELLO),libft:dir({'ft_strlen.c':text('#include "libft.h"\n\nsize_t\tft_strlen(const char *s)\n{\n\tsize_t\ti;\n\n\ti = 0;\n\twhile (s[i])\n\t\ti++;\n\treturn (i);\n}\n'),'libft.h':text('#ifndef LIBFT_H\n# define LIBFT_H\n\n# include <stddef.h>\n\nsize_t\tft_strlen(const char *s);\n\n#endif\n')})})})})});
const HOME='/Users/guest';
const full=(cwd,p='')=>{const out=[]; for(const s of (p[0]==='~'?HOME+p.slice(1):p[0]==='/'?p:cwd+'/'+p).split('/'))if(s==='..')out.pop(); else if(s&&s!=='.')out.push(s); return '/'+out.join('/')};
const base=p=>p.slice(p.lastIndexOf('/')+1), up=p=>p.slice(0,p.lastIndexOf('/'))||'/', tilde=p=>p===HOME?'~':p.startsWith(HOME+'/')?'~'+p.slice(HOME.length):p;

// ---------------------------------------------------------------- the code editor's colours, and a pretend compiler
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const TOKEN=/(\/\*[\s\S]*?(?:\*\/|$)|\/\/.*)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|<[\w./]+\.h>)|(^[ \t]*#[ \t]*\w+)|\b(int|char|void|return|while|if|else|for|do|const|static|struct|typedef|unsigned|long|short|size_t|float|double|sizeof|break|continue|switch|case|default|enum|union|def|import|from|print|class|let|function|NULL)\b|\b(\d[\w.]*)\b/gm;
const paint=s=>{if(s.length>20000)return esc(s); let o='',i=0; for(const m of s.matchAll(TOKEN)){const k=m[1]?'c':m[2]?'s':m[3]?'p':m[4]?'k':'n'; o+=esc(s.slice(i,m.index))+`<span class="${k}">${esc(m[0])}</span>`; i=m.index+m[0].length} return o+esc(s.slice(i))};
const bare=s=>s.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g,'');
// what is wrong with a C file, as far as a simulation can tell
function wrong(name,s){const b=bare(s).replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g,'""'), n=c=>b.split(c).length; if(n('{')!==n('}'))return `${name}:${s.split('\n').length}:1: error: expected '}'`; if(n('(')!==n(')'))return `${name}: error: expected ')'`; if(!/\bmain\s*\(/.test(b))return 'Undefined symbols: "_main"\nld: symbol(s) not found'; return ''}
// what the program would print: the texts it hands to printf and friends
const printed=s=>{let o=''; for(const m of bare(s).matchAll(/\b(printf|puts|ft_putstr|ft_printf|putstr|write)\s*\(\s*(?:\d+\s*,\s*)?"((?:\\.|[^"\\\n])*)"/g))o+=m[2].replace(/\\(.)/g,(_,c)=>({n:'\n',t:'\t',0:''})[c]??c)+(m[1]==='puts'?'\n':''); return o.replace(/\n$/,'')};

// ---------------------------------------------------------------- open the Mac
// about: host is its name, wall the picture on the login, leave stands you up. gives back fit, guest and close
export function open(box,about){
  const root=box.attachShadow({mode:'open'}), all=el('div',{class:'ph-no-capture'}), screen=el('div',{id:'screen'}), upButton=el('button',{id:'up',type:'button',onclick:()=>about.leave(),html:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v10h10M7 13l-1 8M17 13l1 8M7 17h10"/></svg>Stand up'}); root.append(el('style',{},css),all); all.append(screen,upButton);
  let area={w:800,h:500,small:false}, desk=null, enter=()=>{};
  // keys stay in here. the walkthrough must not hear them
  const keys=e=>{e.stopPropagation(); if(e.type==='keydown'&&e.key==='Escape'){if(desk)desk.esc(); else about.leave()}}; for(const n of ['keydown','keyup','keypress'])box.addEventListener(n,keys);

  function login(){screen.replaceChildren(); screen.style.backgroundImage=`url(${about.wall})`;
    const plain={type:'text',autocomplete:'off',autocapitalize:'none',autocorrect:'off',spellcheck:'false',placeholder:'guest','data-1p-ignore':true,'data-lpignore':'true'}, name=el('input',{...plain,id:'name'}), pw=el('input',{...plain,id:'pw'}), bad=el('p',{class:'bad',role:'alert'});
    const form=el('form',{autocomplete:'off',novalidate:true,onsubmit:e=>{e.preventDefault(); const v=[name,pw].map(i=>i.value.trim().toLowerCase()); if(v[0]&&!v[1]&&v[0]==='guest'&&document.activeElement===box&&root.activeElement===name)return pw.focus();
        if(v.every(x=>x==='guest'))return start(); bad.textContent='Use guest for both, not your real login.'; pw.value=''; (v[0]==='guest'?pw:name).focus(); form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake')}},
      el('h1',{},'Log in to '+about.host),el('p',{class:'note',id:'note',html:'Type <code>guest</code> as the login and <code>guest</code> as the password. Do not type your real 1337 login.'}),
      el('label',{},'Login',name),el('label',{},'Password',pw),el('button',{class:'go',type:'submit'},'Log in'),bad,el('small',{},'This Mac is a simulation. It never sends or saves what you type.'));
    name.setAttribute('aria-describedby','note'); pw.setAttribute('aria-describedby','note'); screen.append(el('div',{id:'login'},form)); if(!about.touch)name.focus({preventScroll:true}); enter=()=>{name.value=pw.value='guest'; start()}}
  function start(){enter=()=>{}; root.activeElement?.blur(); box.focus({preventScroll:true}); about.chime(); desk=desktop(screen,about,()=>area)}

  login();
  // a click on the room around the iMac stands you up. The black frame is .046 of the width beside the screen, .08 of the height above it and .09 below.
  // It must start and end in the room, so dragging a window or marking text past the edge does nothing
  let began=false; const room=e=>e.composedPath()[0]===box&&!!area&&!area.small&&(e.clientX<area.x-area.w*.046||e.clientX>area.x+area.w*1.046||e.clientY<area.y-area.h*.08||e.clientY>area.y+area.h*1.09);
  box.addEventListener('pointerdown',e=>{began=room(e)}); box.addEventListener('pointermove',e=>{const c=!e.buttons&&room(e)?'pointer':''; if(box.style.cursor!==c)box.style.cursor=c}); box.addEventListener('click',e=>{if(began&&room(e))about.leave(); began=false});
  return {fit(a){area=a; const bar=a.small?60:0, s=screen.style, u=upButton.style; all.classList.toggle('small',a.small); s.left=a.x+'px'; s.top=a.y+'px'; s.width=a.w+'px'; s.height=a.h-bar+'px'; area={...a,h:a.h-bar};
      u.left=a.x+a.w/2+'px'; u.top=a.y+a.h+(a.small?-52:Math.max(2,a.h*.0445-18))+'px';   /* in the middle of the black frame under the screen, which is .089 of its height */ desk?.fit()},
    guest:()=>enter(), close(){desk?.close(); desk=null; for(const n of ['keydown','keyup','keypress'])box.removeEventListener(n,keys)}}}

// ---------------------------------------------------------------- the desktop
function desktop(screen,about,area){
  const did=(what,more)=>about.did?.(what,more); let begun=false, wrote=false;   // only that it happened. never a word of what somebody typed, no file names and no addresses

  const disk=files(), wins=new Map(); let top=10, front=null, menu=null, paper='Dawn', placed=0;
  const find=p=>{let n=disk; for(const s of p.split('/'))if(s){n=n?.d?.get(s); if(!n)return null} return n}, save=(p,t,more)=>{const d=find(up(p)); if(!d?.d||!base(p)||find(p)?.d)return false; d.d.set(base(p),{t,...more}); changed(); return true};
  const changed=()=>{for(const w of wins.values())w.app.refresh?.(); icons()};
  screen.replaceChildren(); const setPaper=n=>{paper=n; screen.style.backgroundImage=PAPERS[n]}; setPaper(paper);

  // ------------------------------------------------ menus
  const bar=el('div',{id:'bar'}), clock=el('span',{class:'t'}), shut=()=>{menu?.box.remove(); menu?.from.classList.remove('on'); menu?.from.setAttribute('aria-expanded','false'); menu=null};
  const item=([name,fn,keys])=>name==='-'?el('hr'):el('button',{type:'button',role:'menuitem',disabled:!fn,onclick:()=>{shut(); fn()}},name,keys?el('span',{},keys):null);
  function drop(from,list){const was=menu?.from===from; shut(); if(was)return; const b=el('div',{class:'menu',role:'menu'},...list().map(item)); screen.append(b); b.style.left=Math.max(4,Math.min(from.offsetLeft,area().w-b.offsetWidth-4))+'px'; from.classList.add('on'); from.setAttribute('aria-expanded','true'); menu={box:b,from}}
  const title=(name,list,about={})=>{const b=el('button',{type:'button','aria-haspopup':'menu','aria-expanded':'false',onclick:()=>drop(b,list),onpointerenter:()=>{if(menu&&menu.from!==b)drop(b,list)},...about},...name?[name]:[]); return b};
  function bars(){const n=front?front.title:'Finder', w=front, small=area().small;
    bar.replaceChildren(title('1337',()=>[['About This Mac',()=>run('about')],['-'],['Settings…',()=>run('settings')],['-'],['Log Out guest…',()=>about.leave()]],{class:'mark','aria-label':'1337 menu'}),
      title(n,()=>[['About '+n,()=>run('about')],['-'],['Quit '+n,w?()=>w.close():null]],{class:'b'}),
      ...small?[]:[title('File',()=>[['New Terminal',()=>run('terminal')],['New Code File',()=>run('code',fresh())],['Open Finder',()=>run('finder')],['-'],['Save',w?.app.save??null],['Close Window',w?()=>w.close():null]]),
        title('Edit',()=>[['Undo',null],['Redo',null],['-'],['Cut',null],['Copy',null],['Paste',null]]),
        title('View',()=>[['Zoom Window',w?()=>w.zoom():null]]),
        title('Window',()=>[['Minimize',w?()=>w.hide():null],['-'],...wins.size?[...wins.values()].map(v=>[v.title,()=>v.show()]):[['No windows',null]]]),
        title('Help',()=>[['What is this?',()=>run('code',HOME+'/Desktop/readme.txt')]])],
      el('span',{class:'gap'}),speaker,clock)}
  const speaker=el('button',{type:'button',onclick:()=>{about.sound.toggle(); loud()}}), loud=()=>{const off=about.sound.off(); speaker.setAttribute('aria-label',off?'Turn the sound on':'Turn the sound off'); speaker.innerHTML=`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/><path d="${off?'M16 9.500l5 5M21 9.500l-5 5':'M15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.300a8 8 0 0 1 0 11.400'}"/></svg>`}; loud();
  const time=()=>{clock.textContent=new Date().toLocaleString('en-GB',area().small?{hour:'2-digit',minute:'2-digit'}:{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).replace(',','')}; time(); const tick=setInterval(time,5000);

  // ------------------------------------------------ icons on the desktop
  const pile=el('div',{id:'icons'}), open=(p,n=find(p))=>n?.d?run('finder',p):n?.x?run('terminal',p):run('code',p);
  const thing=(p,n)=>el('button',{class:'file',type:'button',ondblclick:()=>open(p),onclick:e=>{if(about.touch||!e.detail)open(p)}},el('span',{html:n.d?ICON.folder:n.x?ICON.terminal:ICON.file}),base(p));
  function icons(){pile.replaceChildren(thing(HOME+'/Projects',find(HOME+'/Projects')??dir({})),...[...find(HOME+'/Desktop')?.d??[]].slice(0,5).map(([k,n])=>thing(HOME+'/Desktop/'+k,n)))}

  // ------------------------------------------------ windows
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches, move=(e,frames,ms)=>e.animate(frames,{duration:still?1:ms,easing:'cubic-bezier(.2,.8,.3,1)'});
  const APPS={finder:['Finder',Finder,620,380],browser:['Browser',Browser,760,480],terminal:['Terminal',Terminal,600,370],code:['Code',Code,740,470],notes:['Notes',Notes,440,340],settings:['Settings',Settings,470,250],about:['About This Mac',About,320,300]};
  const room=()=>({w:area().w,h:area().h-26,small:area().small||area().w<700});
  function run(id,arg){shut(); const old=wins.get(id); if(old){old.show(); old.app.open?.(arg); return old}
    if(begun&&!(id==='terminal'&&arg))did('mac_app_opened',{app:id}); const [name,make,w0,h0]=APPS[id], r=room(), body=el('div',{class:'body'}), h=el('h2',{},name), dot=(label,sign,fn)=>el('button',{type:'button','aria-label':label,onclick:fn},el('i',{},sign)), head=el('div',{class:'head'},el('div',{class:'dots'},dot('Close','×',()=>w.close()),dot('Minimize','−',()=>w.hide()),dot('Zoom','+',()=>w.zoom())),h), grip=el('div',{class:'grip'}), box=el('section',{class:'win '+({terminal:'term',code:'code'}[id]??''),role:'dialog','aria-label':name},head,body,grip);
    const k=placed++%5, w={id,title:name,box,body,x:0,y:0,w:Math.min(w0,r.w-20),h:Math.min(h0,r.h-90),big:false,
      name(t){h.textContent=t},
      put(){const r=room(), f=w.big||r.small; box.classList.toggle('full',f); if(!f){w.w=Math.min(w.w,r.w); w.h=Math.min(w.h,r.h); w.x=Math.max(80-w.w,Math.min(r.w-80,w.x)); w.y=Math.max(0,Math.min(r.h-40,w.y))} box.style.width=(f?r.w:w.w)+'px'; box.style.height=(f?r.h-(r.small?74:0):w.h)+'px'; box.style.transform=f?'translate(0,26px)':`translate(${w.x}px,${w.y+26}px)`},
      top(){if(front===w)return; front?.box.classList.remove('front'); front=w; box.classList.add('front'); box.style.zIndex=++top; bars()},
      show(){if(box.hidden){box.hidden=false; move(body.parentNode,[{opacity:0},{opacity:1}],160)} w.top(); w.app.focus?.()},
      hide(){const b=dock.querySelector(`[data-app=${id}]`), t=box.style.transform, d=dock.getBoundingClientRect(), s=screen.getBoundingClientRect(), x=b?b.getBoundingClientRect().left-s.left:d.left-s.left; box.style.transformOrigin='0 0'; move(box,[{transform:t,opacity:1},{transform:`translate(${x}px,${area().h-50}px) scale(.08)`,opacity:.2}],260).onfinish=()=>{box.hidden=true; next()}},
      close(){w.app.close?.(); wins.delete(id); if(front===w)front=null; box.style.pointerEvents='none'; move(box,[{opacity:1},{opacity:0}],110).onfinish=()=>box.remove(); lamps(); next()},
      zoom(){w.big=!w.big; w.put()}};
    w.x=Math.round((r.w-w.w)/2+(k-2)*26); w.y=Math.max(8,Math.round((r.h-70-w.h)/2+(k-2)*18)); wins.set(id,w); w.app=make(w,arg); w.put(); screen.append(box); w.top(); lamps(); const t=box.style.transform; move(box,[{transform:t+' scale(.96)',opacity:0},{transform:t,opacity:1}],170); w.app.focus?.();
    // drag the bar to move, drag the corner to resize. the browser sends at most one move per frame
    const drag=(on,fn)=>on.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('.dots')||w.big||room().small)return; const x=e.clientX,y=e.clientY,o={...w}; try{on.setPointerCapture(e.pointerId)}catch{} const go=m=>{fn(o,m.clientX-x,m.clientY-y); w.put()}, end=()=>{on.removeEventListener('pointermove',go)}; on.addEventListener('pointermove',go); on.addEventListener('pointerup',end,{once:true}); on.addEventListener('pointercancel',end,{once:true})});
    drag(head,(o,x,y)=>{w.x=o.x+x; w.y=o.y+y}); drag(grip,(o,x,y)=>{w.w=Math.max(280,o.w+x); w.h=Math.max(180,o.h+y)}); head.ondblclick=e=>{if(!e.target.closest('.dots'))w.zoom()}; box.addEventListener('pointerdown',()=>w.top(),true); return w}
  function next(){front?.box.classList.remove('front'); front=null; const v=[...wins.values()].filter(w=>!w.box.hidden).sort((a,b)=>b.box.style.zIndex-a.box.style.zIndex)[0]; if(v)v.show(); else bars()}

  // ------------------------------------------------ dock
  const dock=el('div',{id:'dock',role:'toolbar','aria-label':'Dock'}); for(const id of ['finder','browser','terminal','code','notes','settings']){const b=el('button',{type:'button','data-app':id,'aria-label':APPS[id][0],onclick:()=>{if(!wins.has(id)){b.classList.add('hop'); b.onanimationend=()=>b.classList.remove('hop')} run(id)}},el('span',{html:ICON[id]}),el('b',{},APPS[id][0])); dock.append(b)}
  const lamps=()=>{for(const b of dock.children)b.classList.toggle('run',wins.has(b.dataset.app))};
  // icons grow under the mouse. their places are read once, when the mouse comes in
  if(!about.touch&&!still){let mid=[]; dock.onpointerenter=()=>{mid=[...dock.children].map(b=>{const r=b.getBoundingClientRect(); return (r.left+r.right)/2})}; dock.onpointermove=e=>[...dock.children].forEach((b,i)=>{const k=Math.max(0,1-Math.abs(e.clientX-mid[i])/90); b.style.transform=k?`scale(${(1+.32*k*k).toFixed(3)})`:''}); dock.onpointerleave=()=>{for(const b of dock.children)b.style.transform=''}}

  // ------------------------------------------------ Terminal
  function Terminal(w,arg){let cwd=HOME, past=[], at=0, repo=false; const out=el('div'), ask=el('span'), line=el('input',{type:'text','aria-label':'Terminal input',autocomplete:'off',autocapitalize:'none',autocorrect:'off',spellcheck:'false'}), row=el('div',{class:'in'},ask,line);
    const show=(t,c='')=>{out.append(el('pre',{class:c},t===''?' ':t)); while(out.childElementCount>CAP)out.firstChild.remove()}, prompt=()=>`guest@${about.host} ${tilde(cwd)==='~'?'~':base(cwd)||'/'} % `, reset=()=>{ask.textContent=prompt(); w.name(`guest: ${tilde(cwd)}`)};
    const need=(n,c)=>{throw Error(`usage: ${c} ${n}`)}, file=(p,c)=>{const n=find(full(cwd,p)); if(!n)throw Error(`${c}: ${p}: No such file or directory`); return n}, read=(p,c)=>{const n=file(p,c); if(n.d)throw Error(`${c}: ${p}: Is a directory`); return n.t}, put=(p,t,c,m)=>{if(!save(full(cwd,p),t,m))throw Error(`${c}: ${p}: No such file or directory`)};
    const cc=a=>{const o=a.indexOf('-o'), to=o<0?'a.out':a[o+1]??need('file.c -o name','cc'), src=a.filter((x,i)=>x[0]!=='-'&&(o<0||i!==o+1)); if(!src.length)throw Error('clang: error: no input files'); const s=src.map(p=>read(p,'clang')).join('\n'), e=wrong(src[0],s); did('code_run',{works:!e}); if(e)throw Error(e); put(to,'\u007fMach-O\n','clang',{x:printed(s)||' '}); return null};
    const DO={
      help:()=>'This terminal is a simulation. Try these:\n\n  ls  cd  pwd  cat  echo  touch  mkdir  rm  cp  mv\n  cc hello.c && ./a.out     compile and run\n  code hello.c              open the editor\n  open .                    open Finder\n  norminette  git  man  history  whoami  date  clear  exit',
      ls:a=>{const p=a.find(x=>x[0]!=='-')??'.', n=file(p,'ls'), f=a.filter(x=>x[0]==='-').join(''); if(!n.d)return p; const L=[...n.d].sort((x,y)=>x[0]<y[0]?-1:1); return f.includes('l')?L.map(([k,v])=>`${v.d?'drwxr-xr-x':v.x?'-rwxr-xr-x':'-rw-r--r--'}  guest  staff  ${String(v.d?v.d.size*32+64:v.t.length).padStart(6)}  ${k}`).join('\n'):L.map(([k,v])=>k+(f.includes('F')&&v.d?'/':'')).join('   ')||null},
      cd:a=>{const p=full(cwd,a[0]??'~'), n=find(p); if(!n)throw Error(`cd: no such file or directory: ${a[0]}`); if(!n.d)throw Error(`cd: not a directory: ${a[0]}`); cwd=p; return null},
      pwd:()=>cwd, cat:a=>a.length?a.map(p=>read(p,'cat').replace(/\n$/,'')).join('\n'):need('file','cat'), echo:a=>a.join(' '),
      touch:a=>{if(!a.length)need('file','touch'); for(const p of a)if(!find(full(cwd,p)))put(p,'','touch'); return null},
      mkdir:a=>{const L=a.filter(p=>p[0]!=='-'); if(!L.length)need('directory','mkdir'); for(const p of L){const f=full(cwd,p), d=find(up(f)); if(find(f))throw Error(`mkdir: ${p}: File exists`); if(!d?.d)throw Error(`mkdir: ${p}: No such file or directory`); d.d.set(base(f),dir({}))} changed(); return null},
      rm:a=>{const L=a.filter(p=>p[0]!=='-'); if(!L.length)need('file','rm'); for(const p of L){const f=full(cwd,p), n=file(p,'rm'); if(n.d&&!/r/i.test(a.filter(x=>x[0]==='-').join('')))throw Error(`rm: ${p}: is a directory`); if((HOME+'/').startsWith(f==='/'?f:f+'/'))throw Error(`rm: ${p}: Permission denied`); find(up(f)).d.delete(base(f)); if(!find(cwd))cwd=HOME} changed(); return null},
      cp:a=>{if(a.length<2)need('from to','cp'); const t=find(full(cwd,a[1])); put(t?.d?a[1]+'/'+base(full(cwd,a[0])):a[1],read(a[0],'cp'),'cp'); return null}, mv:a=>{if(a.length<2)need('from to','mv'); const f=full(cwd,a[0]), t=find(full(cwd,a[1])), to=t?.d?full(cwd,a[1]+'/'+base(f)):full(cwd,a[1]); if(f===to)throw Error(`mv: '${a[0]}' and '${a[1]}' are the same file`); DO.cp(a); return DO.rm([a[0]])},   // the same file in another spelling is not moved onto itself (which deleted it)
      whoami:()=>'guest', hostname:()=>about.host, date:()=>new Date().toString().replace(/ \(.*/,''), uname:()=>'Darwin', id:()=>'uid=1337(guest) gid=20(staff)', history:()=>past.map((c,i)=>`${String(i+1).padStart(4)}  ${c}`).join('\n'), clear:()=>{out.replaceChildren(); return null},
      cc, gcc:cc, clang:cc, norminette:a=>(a.length?a:[...find(cwd).d.keys()].filter(k=>/\.[ch]$/.test(k))).map(p=>(read(p,'norminette'),`${p}: OK!`)).join('\n')||'No C files here',
      code:a=>{run('code',a[0]?full(cwd,a[0]):undefined); return null}, open:a=>{if(!a[0])need('file','open'); const p=full(cwd,a[0]); file(a[0],'open'); open(p); return null},
      git:([c])=>{if(c==='init'){repo=true; return `Initialized empty Git repository in ${cwd}/.git/`} if(!repo)return c?'fatal: not a git repository. Try git init':'usage: git init | status | add | commit | push'; return ({status:'On branch main\nnothing to commit, working tree clean',add:null,commit:'[main 1337a42] One more commit',push:'Everything up to date. This Mac is a simulation, so nothing left it.'})[c]??(c==='add'?null:`git: '${c}' does nothing here`)},
      man:a=>a[0]?`No manual entry for ${a[0]}. Ask the person next to you first.`:'What manual page do you want?', sudo:()=>{throw Error('guest is not in the sudoers file. This incident will be reported.')}, exit:()=>{w.close(); return null}};
    for(const n of ['vim','vi','nano','emacs'])DO[n]=DO.code;
    const words=s=>[...s.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map(m=>m[1]??m[2]??m[3]);
    // split a line on ; and && that are not inside quotes
    const commands=s=>{const out=[]; let cur='', q=''; for(let i=0;i<s.length;i++){const ch=s[i]; if(q){cur+=ch; if(ch===q)q=''} else if(ch==='"'||ch==="'"){q=ch; cur+=ch} else if(ch===';'||ch==='&'&&s[i+1]==='&'){out.push(cur); cur=''; if(ch==='&')i++} else cur+=ch} out.push(cur); return out.map(x=>x.trim()).filter(Boolean)};
    // one command, with > and >> into a file. true when it went well
    function one(s){const r=/^(.*?)\s*(>>?)\s*([^\s"'>]+)\s*$/.exec(s), [c,...a]=words(r?r[1]:s); if(!c)return true; try{let o; if(Object.hasOwn(DO,c))o=DO[c](a); else if(/[/]/.test(c)){const n=file(c,'zsh'); if(!n.x)throw Error(`zsh: permission denied: ${c}`); o=n.x} else throw Error(`zsh: command not found: ${c}`); if(r){const n=find(full(cwd,r[3])); put(r[3],(r[2]==='>>'?n?.t??'':'')+(o??'')+'\n','zsh')} else if(o!=null)show(o); return true}catch(e){show(e.message,'err'); return false}}
    const exec=s=>{show(prompt()+s); s=s.trim(); if(s){past.push(s); if(past.length>200)past.shift()} at=past.length; for(const c of commands(s))if(!one(c))break; reset(); w.body.scrollTop=1e9};
    line.onkeydown=e=>{const go=()=>{e.preventDefault()}; if(e.isComposing)return; if(e.key==='Enter'){go(); const s=line.value; line.value=''; exec(s)} else if(e.key==='ArrowUp'||e.key==='ArrowDown'){go(); at=Math.max(0,Math.min(past.length,at+(e.key==='ArrowUp'?-1:1))); line.value=past[at]??''} else if(e.key==='Tab'&&!e.shiftKey&&line.value){go(); const m=/(\S*)$/.exec(line.value)[1], cut=m.lastIndexOf('/')+1, d=find(full(cwd,m.slice(0,cut)||'.'))?.d, L=/^\S*$/.test(line.value)&&!cut?Object.keys(DO):[...d?.keys()??[]], f=L.filter(k=>k.startsWith(m.slice(cut))); if(f.length===1)line.value+=f[0].slice(m.length-cut)+(d?.get(f[0])?.d?'/':' '); else if(f.length){show(f.join('   ')); w.body.scrollTop=1e9}} else if(e.ctrlKey&&e.key==='c'){if(line.selectionStart===line.selectionEnd){go(); show(prompt()+line.value+'^C'); line.value=''}} else if(e.ctrlKey&&e.key==='l'){go(); DO.clear()}};
    w.body.append(out,row); w.body.onclick=()=>{const s=w.body.getRootNode().getSelection?.()??getSelection(); if(!s||s.isCollapsed)line.focus({preventScroll:true})}; show('Welcome to 1337. This terminal is a simulation, type help to see what it can do.'); reset();
    const run_=p=>{if(!p)return; const n=find(p); if(n?.d){cwd=p; reset()} else if(n?.x){cwd=up(p); exec('./'+base(p))} else if(n){cwd=up(p); exec(`cc ${base(p)} && ./a.out`)}}; run_(arg); return {open:run_,focus:()=>{if(!about.touch||!arg)line.focus({preventScroll:true}); w.body.scrollTop=1e9}}}

  // ------------------------------------------------ Code
  const fresh=()=>{let i=1; while(find(`${HOME}/Projects/new${i}.c`))i++; const p=`${HOME}/Projects/new${i}.c`; save(p,HELLO); return p};
  function Code(w,arg){let path='', dirty=false; const side=el('div',{class:'side'}), nums=el('pre',{class:'nums','aria-hidden':'true'}), ink=el('pre',{'aria-hidden':'true'}), pen=el('textarea',{'aria-label':'Code',wrap:'off',autocomplete:'off',autocapitalize:'none',autocorrect:'off',spellcheck:'false'}), say=el('span',{role:'status'}); let rows=0;
    const draw=()=>{ink.innerHTML=paint(pen.value)+'\n'; const n=pen.value.split('\n').length; if(n!==rows){rows=n; nums.textContent=Array.from({length:n},(_,i)=>i+1).join('\n')}}, name=()=>w.name(base(path)+(dirty?' (edited)':''));
    const list=()=>{const L=[], walk=p=>{for(const [k,n] of find(p)?.d??[]){if(n.d)walk(p+'/'+k); else if(!n.x)L.push(p+'/'+k)}}; walk(HOME+'/Projects'); if(path&&!L.includes(path)&&find(path))L.unshift(path); side.replaceChildren(el('h3',{},'Projects'),...L.map(p=>el('button',{type:'button',class:p===path?'on':'',onclick:()=>load(p)},p.startsWith(HOME+'/Projects/')?p.slice(HOME.length+10):base(p))))};
    const keep=()=>{if(!path)return; if(save(path,pen.value)){dirty=false; say.textContent='Saved'; name()} else say.textContent='Cannot save here'};
    const load=p=>{if(dirty)keep(); const n=find(p); if(n?.d)return; path=p; pen.value=n?.t??''; dirty=false; say.textContent=n?'':'New file'; draw(); name(); list(); pen.setSelectionRange(0,0)};
    const type=s=>{if(!document.execCommand('insertText',false,s))pen.setRangeText(s,pen.selectionStart,pen.selectionEnd,'end')};
    pen.oninput=()=>{if(!wrote){wrote=true; did('code_written')} if(!dirty){dirty=true; name(); say.textContent=''} draw()}; pen.onkeydown=e=>{if(e.isComposing)return; if((e.metaKey||e.ctrlKey)&&e.key==='s'){e.preventDefault(); keep()} else if(e.key==='Tab'&&!e.shiftKey){e.preventDefault(); type('\t'); draw()} else if(e.key==='Enter'){e.preventDefault(); const b=pen.value.slice(0,pen.selectionStart), t=/[ \t]*/.exec(b.slice(b.lastIndexOf('\n')+1))[0]; type('\n'+t+(/\{\s*$/.test(b)?'\t':'')); draw()} else if(e.key==='}'&&pen.selectionStart===pen.selectionEnd&&/(^|\n)[ \t]*\t$/.test(pen.value.slice(0,pen.selectionStart))){e.preventDefault(); pen.selectionStart--; type('}'); draw()}};
    const go=el('button',{type:'button',class:'go',onclick:()=>{keep(); if(/\.c$/.test(path))run('terminal',path); else say.textContent='Only .c files run'}},'Run'); w.body.append(el('div',{class:'tools'},go,el('button',{type:'button',onclick:keep},'Save'),el('button',{type:'button',onclick:()=>{load(fresh()); pen.focus()}},'New file'),say),el('div',{class:'cols'},area().w<560?null:side,el('div',{class:'edit'},nums,el('div',{class:'page'},ink,pen)))); load(arg??HOME+'/Projects/hello.c');
    return {open:p=>p&&load(p),save:keep,refresh:list,focus:()=>{if(!about.touch)pen.focus({preventScroll:true})},close:()=>{if(dirty)save(path,pen.value)}}}

  // ------------------------------------------------ Browser. a few pages of its own, and no network
  // GitHub does not load inside another page, so its page is drawn here. The Star button is a plain link that opens the real one in a new tab. GitHub's own button would call a server
  const link=(to,about,...kids)=>el('a',{href:HUB+to,target:'_blank',rel:'noopener noreferrer',onclick:()=>did('github_clicked',{from:'imac'}),...about},...kids);
  const count=el('b',{class:'count'});
  const refreshStars=async()=>{
    if(document.hidden||!count.isConnected||count.closest('.win').hidden)return;
    const n=await about.stars();
    if(!Number.isSafeInteger(n)||n<0)return;
    count.textContent=n.toLocaleString('en-US');
    count.parentNode.setAttribute('aria-label',`Star 1337-khouribga-3d on GitHub, ${count.textContent} ${n===1?'star':'stars'}, opens in a new tab`);
  };
  const poll=setInterval(refreshStars,120000);
  const hub=()=>{const row=(n,d)=>link(`/${d?'tree':'blob'}/main/${n}`,{class:'row'},el('span',{html:d?ICON.folder:ICON.file}),n);
    return [el('div',{class:'top'},el('h1',{},link('',{title:'Open repository on GitHub in a new tab'},el('span',{},'1337Impact / '),'1337-khouribga-3d')),el('i',{},'Public'),link('',{class:'star','aria-label':'Star 1337-khouribga-3d on GitHub, opens in a new tab'},el('span',{html:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.800 5.800 6.200.900-4.500 4.400 1.100 6.300-5.600-3-5.600 3 1.100-6.300L3 9.700l6.200-.900z"/></svg>'}),'Star',count)),
      el('p',{},'Walk through the 1337 Khouribga campus in 3D, in your browser. You are inside it right now.'),el('p',{class:'hint'},'Star opens the real GitHub in a new tab. Press Star there too.'),
      el('div',{class:'list'},...['docs','functions','model','plan','rooms','site','source'].map(n=>row(n,true)),...['CLAUDE.md','CREDITS.md','README.md'].map(n=>row(n))),
      el('div',{class:'list read'},el('h2',{},'1337 Khouribga in 3D'),el('p',{},'A first person walkthrough of the 1337 Khouribga campus. It has four levels, furniture, murals, the pool, stairs, a working elevator and sound.'),el('p',{},'You are not alone. Everybody who opens the link walks on the same campus.'))]};
  function Browser(w,first){let past=first?['start',first]:['start'], at=past.length-1; const bar=el('input',{type:'text','aria-label':'Address',placeholder:'Search or enter an address',autocomplete:'off',autocapitalize:'none',spellcheck:'false'}), page=el('div',{class:'web',tabindex:'-1'}), b=(l,s,fn)=>el('button',{type:'button','aria-label':l,onclick:fn},s), back=b('Back','‹',()=>{at--; draw()}), on=b('Forward','›',()=>{at++; draw()});
    const go=u=>{u=u.trim(); if(!u)return; past=[...past.slice(0,at+1),u].slice(-50); at=past.length-1; draw()}, tile=(n,l,c,u)=>el('button',{type:'button',onclick:()=>go(u)},el('i',{style:'background:'+c},l),n);
    const PAGE={start:()=>[el('h1',{},'Favourites'),el('div',{class:'tiles'},tile('Intra','42','#1c1c1a','intra.campus'),tile('Campus','13','#00734f','campus.local'),tile('GitHub','gh','#30343b',REPO),tile('Wikipedia','W','#6b7280','wikipedia.org'),tile('Videos','▶','#c9302c','videos.example')),el('h2',{},'About this browser'),el('p',{},'It is a simulation. Its pages are local. Only the public star count updates online. Links on the GitHub page open in a new tab of your own browser.')],
      [REPO.toLowerCase()]:hub,'github.com':hub,
      'intra.campus':()=>[el('h1',{},'guest'),el('p',{},'A made up profile for this walkthrough.'),el('div',{class:'card'},el('div',{class:'meter'},el('b',{},'level 3.37'))),el('h2',{},'Projects'),el('table',{},...[['libft','in progress'],['get_next_line','100'],['ft_printf','100'],['born2beroot','112'],['minishell','waiting for a team']].map(r=>el('tr',{},...r.map(c=>el('td',{},c)))))],
      'campus.local':()=>[el('h1',{},'1337 Khouribga'),el('p',{},'You are sitting at '+about.host+'. The campus has four levels, about 300 iMacs, a pool and a very patient elevator.'),el('h2',{},'Before you log out'),el('p',{},'Push your chair back in, take your cup with you and leave the headphones at home.')]};
    function draw(){const u=past[at], k=u.toLowerCase().replace(/^https?:\/\/|\/$/g,''), make=Object.hasOwn(PAGE,k)?PAGE[k]:null; back.disabled=at===0; on.disabled=at===past.length-1; bar.value=k==='start'?'':u; w.name(k==='start'?'Start page':make===hub?'1337Impact/1337-khouribga-3d':u); page.classList.toggle('hub',make===hub);
      page.replaceChildren(...make?make():[el('div',{class:'off'},el('h1',{},'You are not connected to the internet'),el('p',{},`This Mac is a simulation, so it cannot open “${u.slice(0,80)}”.`),el('button',{type:'button',onclick:()=>go('start'),style:'color:var(--blue)'},'Go to the start page'))]); page.scrollTop=0; if(make===hub)queueMicrotask(refreshStars)}
    w.body.append(el('div',{class:'nav'},back,on,b('Reload','↻',()=>{page.animate([{opacity:.2},{opacity:1}],200); draw()}),el('form',{onsubmit:e=>{e.preventDefault(); go(bar.value)}},bar)),page); bar.onfocus=()=>bar.select(); draw(); return {focus:()=>{if(!about.touch)(past[at]==='start'?bar:page).focus({preventScroll:true})}}}

  // ------------------------------------------------ Finder, Notes, Settings, About
  function Finder(w,arg){let at=arg??HOME; const side=el('div',{class:'side'}), grid=el('div',{class:'grid'}), PLACES=[['guest',HOME],['Desktop',HOME+'/Desktop'],['Documents',HOME+'/Documents'],['Projects',HOME+'/Projects']];
    const draw=()=>{while(!find(at)?.d)at=up(at); w.name(base(at)||'Macintosh HD'); side.replaceChildren(el('h3',{},'Favourites'),...PLACES.map(([n,p])=>el('button',{type:'button',class:p===at?'on':'',onclick:()=>go(p)},n)));
      const L=[...find(at).d].map(([k,n])=>thing((at==='/'?'':at)+'/'+k,n)); if(at!=='/'){const b=thing(up(at),dir({})); b.lastChild.textContent='Back'; L.unshift(b)} grid.replaceChildren(...L)}, go=p=>{if(p){at=p; draw()}};
    w.body.append(el('div',{class:'cols'},side,grid)); draw(); return {open:go,refresh:draw}}
  function Notes(w){const p=HOME+'/Documents/notes.txt', t=el('textarea',{class:'pad','aria-label':'Notes',spellcheck:'false'}); t.value=find(p)?.t??''; w.body.append(t); const keep=()=>{save(p,t.value)}, load=()=>{const v=find(p)?.t??''; if(v!==t.value&&document.activeElement!==t)t.value=v}; t.oninput=keep;   // saved as you type, so a command in the terminal cannot be overwritten by an old page when the window closes
    return {save:keep,close:keep,refresh:load,focus:()=>{if(!about.touch)t.focus({preventScroll:true})}}}
  function Settings(w){const row=el('div',{class:'papers'}), draw=()=>row.replaceChildren(...Object.keys(PAPERS).map(n=>{const i=el('i'); i.style.backgroundImage=PAPERS[n]; return el('button',{type:'button',class:n===paper?'on':'','aria-pressed':String(n===paper),onclick:()=>{setPaper(n); draw()}},i,n)})); draw(); w.name('Wallpaper'); w.body.append(row); return {}}
  function About(w){w.body.append(el('div',{class:'about'},el('span',{html:'<svg viewBox="0 0 96 76" width="96" height="76" aria-hidden="true"><rect x="4" y="2" width="88" height="56" rx="4" fill="#d3d6d8"/><rect x="7" y="5" width="82" height="44" fill="#0c5a55"/><path d="M7 36c24-13 46 2 82-10v23H7z" fill="#d98a62"/><path d="M40 58h16l3 14H37z" fill="#b9bdc0"/><rect x="31" y="71" width="34" height="3" rx="1.500" fill="#c9cdd0"/></svg>'}),el('h1',{},'iMac'),el('p',{},'Name: '+about.host),el('p',{},'Memory: 13.37 GB'),el('p',{},'Place: 1337 Khouribga'),el('p',{style:'margin-top:10px'},'A simulation inside the campus walkthrough. Nothing you type is sent or saved.'))); return {}}

  screen.append(pile,bar,dock); icons(); bars(); run('browser',REPO); begun=true; screen.animate([{opacity:.3},{opacity:1}],{duration:still?1:350}); const away=e=>{if(menu&&!e.target.closest('.menu,#bar'))shut()}; screen.addEventListener('pointerdown',away);
  return {esc:shut, fit(){for(const w of wins.values())w.put(); bars(); time()}, close(){clearInterval(tick); clearInterval(poll); screen.removeEventListener('pointerdown',away); wins.clear(); screen.replaceChildren()}}}
