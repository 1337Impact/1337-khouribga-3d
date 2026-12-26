// The closet, where you choose who you are and what you wear. It fills the panel #look and draws you in a small studio beside it, instead of the campus.
// crowd.js keeps your choice and tells the others. wear.json lists everything that hangs in here, and thumbs.js draws the small pictures.
import * as THREE from 'three';
import * as files from './files.js';
import * as crowd from './crowd.js';
import * as wear from './wear.js';
import {Person,SELF,primeMoves} from './people.js';
import {WEAR,SHEET,cell,cells,find,full,tidy} from './looks.js';
const $=s=>document.querySelector(s), el=(tag,cls,text)=>{const e=document.createElement(tag); if(cls)e.className=cls; if(text!==undefined)e.textContent=text; if(tag==='button')e.type='button'; return e};
const TABS=[['cast','Person'],['skin','Skin'],['hair','Head'],['wear','Clothes']], kept=new Map();   // kept: what you changed on each character, so you can look at another one and come back
let look=0, style=null, tab='cast', me=null, open=false, syncs=null;
export const on=()=>open;

// Prepare the initial preview after the campus is interactive. Do not join a room
// or change the character the server would assign if the menu is skipped.
const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:250}):setTimeout(f,30);
const saveData=()=>navigator.connection?.saveData;
export function prime(){
  if(!document.body.classList.contains('online')||saveData())return;
  idle(()=>{
    if(open||document.body.classList.contains('begun'))return;
    const {look,style}=crowd.preview();
    primeMoves();
    wear.prepare(look,style).then(()=>{if(!document.body.classList.contains('begun'))pictures()},()=>{});
  })
}

// Only work ahead on the open tab. Keep three fitted choices, and fetch
// the remaining meshes and compressed images without allocating GPU textures.
let generation=0;
export function clear(){generation++; wear.trim(new Set())}
function ahead(first){
  const token=++generation;
  const jobs=[], keys=new Set();
  if(open&&!saveData()){
    if(tab==='cast'){
      const order=WEAR.cast.map((_,i)=>(look+i+1)%WEAR.cast.length).slice(0,-1);
      if(first!==undefined&&first!==look)order.unshift(...order.splice(order.indexOf(first),1));
      for(const i of order){
        const s=kept.get(i)??null;
        if(keys.size<3){keys.add(wear.shape(i,s)); jobs.push(()=>wear.prepare(i,s))}
        else jobs.push(()=>wear.preloadLook(i,s))
      }
    }else{
      for(const part of tab==='wear'?['tops','legs','shoes']:tab==='hair'?['hats','hair']:[])
        for(const x of WEAR[part])if(x.id!=='bald'&&x.id!=='none')jobs.push(()=>wear.preload(part+'_'+x.id))
    }
  }
  wear.trim(keys);
  if(!jobs.length)return;
  const next=()=>idle(async()=>{
    if(token!==generation||!jobs.length||document.hidden)return;
    try{await jobs.shift()()}catch{} // selecting the item will retry
    if(token===generation&&jobs.length)next()
  });
  me.ready.then(()=>{if(token===generation&&me?.mesh){next(); next()}})
}

// ---------------------------------------------------------------- the studio
export function studio(){const sc=new THREE.Scene(), key=new THREE.DirectionalLight('#fff4e6',1.9), rim=new THREE.DirectionalLight('#cfe6ff',1.3), side=new THREE.DirectionalLight('#dff0ff',.5); key.position.set(-1.4,2,2.4); rim.position.set(1.6,1.8,-2.4); side.position.set(2.5,.4,1.5); sc.add(new THREE.HemisphereLight('#f2f6ff','#7d8a80',1.75),key,rim,side); for(const l of sc.children)l.layers.enable(SELF); return sc}
let set=null; function build(){if(set)return set; const sc=studio(), cam=new THREE.PerspectiveCamera(18,1,.1,40), spin=new THREE.Group(); cam.layers.enable(SELF); sc.add(spin);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{mid:{value:new THREE.Vector2()},ratio:{value:1}},vertexShader:'varying vec2 p; void main(){p=position.xy; gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader:'varying vec2 p; uniform vec2 mid; uniform float ratio; float n(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);} void main(){vec2 d=(p-mid)*vec2(ratio,1.); vec3 c=mix(vec3(.225,.36,.29),vec3(.03,.05,.04),smoothstep(0.,1.45,length(d*vec2(1.,.72)))); gl_FragColor=vec4(c+(n(gl_FragCoord.xy)-.5)/170.,1.);}'})); wall.frustumCulled=false; wall.renderOrder=-9; sc.add(wall);
  return set={sc,cam,spin,wall,turn:.38,goal:.38,y:null,span:2}}
// what each page of the panel looks at: the height of the middle and how much fits in, both as a part of your height
const LOOKAT={cast:[.49,1.14],wear:[.49,1.14],skin:[.84,.5],hair:[.9,.34]};
// draws one frame. app2.js calls it instead of the campus while the closet is open
export function draw(R,dt){const S=build(), W=innerWidth, H=innerHeight, box=$('#side'), wide=W>H, f=wide?[0,H<520?10:40,W-box.offsetWidth-28,H-(H<520?84:150)]:[0,70,W,H-box.offsetHeight-22], w=Math.max(80,f[2]-f[0]), h=Math.max(80,f[3]-f[1]);
  if(me){const [y,span]=LOOKAT[tab], k=S.y===null?1:1-Math.exp(-dt*7), tall=me.height; S.y=(S.y??0)+(y*tall-(S.y??0))*k; S.span+=(Math.max(span*tall,span*tall*.62*h/w)-S.span)*k; S.turn+=(S.goal-S.turn)*(1-Math.exp(-dt*14)); S.spin.rotation.y=Math.PI+S.turn; me.pose(dt,{x:0,y:0,z:0,yaw:0,pitch:0,ground:true,wet:false},null); me.blob.visible=true}
  const c=S.cam; c.aspect=w/h; c.position.set(0,(S.y??.9)+S.span*.05,S.span/2/Math.tan(c.fov*Math.PI/360)); c.lookAt(0,S.y??.9,0); c.setViewOffset(w,h,-f[0],-f[1],W,H);   // the frame beside the panel, but you may reach over its edge
  S.wall.material.uniforms.mid.value.set((f[0]+f[2])/W-1,1-(f[1]+f[3])/H); S.wall.material.uniforms.ratio.value=W/H; const tone=R.toneMapping; R.toneMapping=THREE.NoToneMapping; R.render(S.sc,c); R.toneMapping=tone}

// ---------------------------------------------------------------- the panel
// every part of the panel is built once and puts itself right after each change, so nothing loses its place while you try things on
const now=()=>full(look,style), change=o=>{style=tidy({...now(),...o}); done()};
function done(){crowd.wear(look,style); show(); for(const f of syncs)f()}
function show(){const p=me; if(!p)return; p.wear(look,style).then(()=>{if(me===p)$('#look .oops').hidden=!!p.wish})}
// Turn the shortest way, even after the visitor spun the preview several times.
function face(back=false){const d=(back?2.55:.38)-set.turn; set.goal=set.turn+Math.atan2(Math.sin(d),Math.cos(d))}
function pick(n){face(); kept.set(look,style); look=n; style=kept.get(n)??null; done(); ahead()}
const press=(b,yes)=>b.setAttribute('aria-pressed',String(yes));
function grid(page,part,chosen,choose){const box=el('div','cards'); WEAR[part].forEach((x,i)=>{const b=el('button','card'), pic=el('i'), [c,r]=cell(part,i), name=x.name??`Person ${i+1}`; pic.style.backgroundSize=`${SHEET.wide*100}% ${Math.ceil(cells/SHEET.wide)*100}%`; pic.style.backgroundPosition=`${c/(SHEET.wide-1)*100}% ${r/(Math.ceil(cells/SHEET.wide)-1)*100}%`; b.append(pic); b.title=name; b.setAttribute('aria-label',name); b.onclick=()=>choose(x,i);
    if(part==='cast'){
      // A short hover or keyboard focus predicts a jump outside the next row.
      let timer;
      b.onpointerenter=e=>{if(e.pointerType==='mouse')timer=setTimeout(()=>{if(open&&tab==='cast'&&look!==i)ahead(i)},70)};
      b.onpointerleave=()=>clearTimeout(timer);
      b.onfocus=()=>{if(b.matches(':focus-visible')&&look!==i)ahead(i)}
    }
    syncs.push(()=>press(b,chosen(x,i))); box.append(b)}); page.append(box); return box}
// a row of colours. the first one gives the garment its own colour back, the last one takes any colour
function colours(page,text,key,list,{plain='Original',when=()=>true}={}){const box=el('div','paint'), h=el('h3','',text), row=el('div','dots'); box.append(h,row); const dot=(name,c,cls='')=>{const b=el('button','dot '+cls); b.title=name; b.setAttribute('aria-label',name); if(c)b.style.background=c; row.append(b); return b};
  const first=plain&&dot(plain,'','own'); if(first)first.onclick=()=>change({[key]:undefined}); const all=list.map(c=>[c,dot(c,c)]); for(const [c,b] of all)b.onclick=()=>change({[key]:c});
  const any=el('label','dot any'), i=el('input'); i.type='color'; any.title='Any colour'; i.setAttribute('aria-label','Any colour'); any.append(i); row.append(any); page.append(box); i.oninput=()=>change({[key]:i.value});
  syncs.push(()=>{const s=now(), c=s[key]; box.hidden=!when(s); if(first)press(first,!c); let hit=false; for(const [q,b] of all){press(b,q===c); hit||=q===c} const own=!!c&&!hit; any.classList.toggle('set',own); any.style.background=own?c:''; if(c&&document.activeElement!==i)i.value=c})}
function fill(){syncs=[]; const box=$('#look'), tabs=el('div','tabs'), pages={}; tabs.setAttribute('role','tablist'); box.append(el('h2','','Your character'),tabs);
  for(const [id,name] of TABS){const b=el('button','',name), p=pages[id]=el('div','page'); b.id='tab-'+id; p.id='page-'+id; b.setAttribute('role','tab'); b.setAttribute('aria-controls',p.id); p.setAttribute('role','tabpanel'); p.setAttribute('aria-labelledby',b.id); b.onclick=()=>{if(tab!==id){face(); tab=id; ahead()} for(const f of syncs)f()}; syncs.push(()=>{const yes=tab===id; b.setAttribute('aria-selected',String(yes)); b.tabIndex=yes?0:-1; p.hidden=!yes}); tabs.append(b); box.append(p)}
  const C=WEAR.colours, slot=(page,id,part,tint)=>grid(pages[page],part,x=>now()[id]===x.id,x=>{face(x.back); change({[id]:x.id,...(!tint||now()[id]===x.id?{}:{[tint]:undefined})})});   // a new garment starts in its own colours, the way its picture shows it
  grid(pages.cast,'cast',(x,i)=>look===i,(x,i)=>pick(i)); colours(pages.skin,'Skin colour','skin',C.skin,{plain:'Own skin colour'});
  const title=(page,t)=>pages[page].append(el('h3','',t)), one=el('p','','This outfit is one piece. Choose another top, and you can change the legs.');
  title('hair','Hat'); slot('hair','hat','hats','hatc'); colours(pages.hair,'Colour of the hat','hatc',C.cloth,{when:s=>s.hat!=='none'}); title('hair','Hair'); slot('hair','hair','hair'); colours(pages.hair,'Hair colour','hairc',C.hair,{plain:'',when:s=>s.hair!=='bald'});
  title('wear','Top'); slot('wear','top','tops','topc'); colours(pages.wear,'Colour of the top','topc',C.cloth); title('wear','Legs'); pages.wear.append(one); const legs=slot('wear','legs','legs','legsc'); colours(pages.wear,'Colour of the legs','legsc',C.cloth,{when:s=>!find('top',s.top).whole});
  syncs.push(()=>{one.hidden=!find('top',now().top).whole; legs.hidden=!one.hidden}); title('wear','Shoes'); slot('wear','shoes','shoes','shoesc'); colours(pages.wear,'Colour of the shoes','shoesc',C.cloth);
  const oops=el('p','oops','These clothes did not arrive. Check your connection and choose them again.'), end=el('div','end'), z=el('button','','Reset'), d=el('button','go','Done'); oops.hidden=true; oops.setAttribute('role','alert'); z.onclick=()=>{face(); style=null; done()}; syncs.push(()=>z.disabled=!style); d.onclick=()=>shut(); end.append(z,d); box.append(oops,end);
  // the arrows move between the buttons of a row. they must not reach app2.js, where they start the walk
  box.addEventListener('keydown',e=>{const t=e.target; if(t.tagName==='INPUT'){if(e.key!=='Escape')e.stopPropagation(); return} if(!/^(Arrow|Home|End)/.test(e.key)){if(e.key===' '||e.key==='Enter')e.stopPropagation(); return} e.stopPropagation(); e.preventDefault(); const row=[...t.parentNode.children].filter(b=>b.tagName==='BUTTON'), i=row.indexOf(t), wide=t.classList.contains('card')?4:1, to=e.key==='Home'?0:e.key==='End'?row.length-1:i+({ArrowRight:1,ArrowLeft:-1,ArrowDown:wide,ArrowUp:-wide})[e.key], b=row[to]; if(b){b.focus(); if(t.role==='tab'||t.getAttribute('role')==='tab')b.click()}});
}
// Keep the cards usable if the thumbnail sheet failed, and retry next time.
let thumbs=null;
function pictures(){thumbs??=files.get('people:thumbs:pic').then(b=>{
  const url=URL.createObjectURL(new Blob([b],{type:'image/avif'}));
  $('#look').style.setProperty('--thumbs',`url(${url})`);
  for(const pic of document.querySelectorAll('#look .card i'))pic.textContent=''
}).catch(()=>{thumbs=null; for(const pic of document.querySelectorAll('#look .card i'))pic.textContent=pic.parentNode.title})}

// yes: the panel opens. app2.js says so
let before=''; export function panel(yes){if(yes===open)return; open=yes; document.body.classList.toggle('dressing',yes); if(!yes){const now=JSON.stringify([look,style]); if(now!==before)window.watch?.('character_changed',{character:look,own_clothes:!!style}); clear(); me.root.removeFromParent(); me.free(); me=null; return} ({look,style}=crowd.self()); before=JSON.stringify([look,style]); if(!syncs)fill(); pictures(); const S=build(); S.y=null; S.turn=S.goal=.38; me=new Person(look,'',true,null,style); S.spin.add(me.root); show(); ahead(); for(const f of syncs)f();
  // The first arrow key should move between tabs, even when C opened the panel.
  $('#tab-'+tab).focus({preventScroll:true})}
let shut=()=>{}; export function init(close){shut=close; const pad=$('#in'); let from=null; pad.addEventListener('pointerdown',e=>{if(!open)return; from=e.clientX; pad.setPointerCapture(e.pointerId)}); pad.addEventListener('pointermove',e=>{if(from===null||!set)return; set.goal+=(e.clientX-from)*.011; from=e.clientX}); for(const n of ['pointerup','pointercancel'])pad.addEventListener(n,()=>from=null)}
export const debug={get look(){return look},get style(){return style},get me(){return me},get set(){return set}};
