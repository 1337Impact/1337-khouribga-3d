// The loading screen: the front of the school as a small flat scene, built from plain page elements. No canvas, no pictures, no library.
// Everything that moves only uses transform and opacity. The browser moves those on its own thread, so the scene keeps going while the page is busy with the model.
// It stands where the first real view stands. Places are plan metres (x to the right, y to the building, z up). 25em is one focal length, see #load in page2.html.
window.LOAD=(()=>{
const box=document.querySelector('#load'), sc=document.querySelector('#scene'), bar=document.querySelector('#bar i'), say=document.querySelector('#say'), pct=document.querySelector('#pct'), N=+box.dataset.n;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, em=parseFloat(getComputedStyle(box).fontSize), HALF=innerWidth/2/em+1;
const P=(x,y,z=0)=>{const d=Math.max(.9,y+59); return [(x-21.5)/d*25,(1.6-z)/d*25]}, F=n=>+n.toFixed(2)+'em', rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(1337);
const el=(to,css,cls='')=>{const e=document.createElement('i'); e.className=cls; e.style.cssText=css; to.append(e); return e};
const at=(l,t,w,h)=>`left:${F(l)};top:${F(t)};width:${F(w)};height:${F(h)};`;
const move=(e,frames,o)=>calm?null:e.animate(frames,{fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)',...o}), loop=(e,frames,duration,o)=>move(e,frames,{duration,iterations:Infinity,easing:'linear',...o});
// a flat shape on the ground, given by its corners
const ground=(A,css,cls)=>{const Q=A.map(([x,y])=>P(x,y)), X=Q.map(q=>q[0]), Y=Q.map(q=>q[1]), l=Math.min(...X), t=Math.min(...Y), w=Math.max(...X)-l, h=Math.max(...Y)-t; return el(sc,at(l,t,w,h)+`clip-path:polygon(${Q.map(q=>`${((q[0]-l)/w*100).toFixed(2)}% ${((q[1]-t)/h*100).toFixed(2)}%`).join()});`+css,cls)};

ground([[-2.5,-13],[-60,-13],[-60,-50],[-2.5,-56]],'','lawn'); ground([[42,-13],[90,-13],[90,-50],[40,-56]],'','lawn');
// the school. m is one metre on its front
const m=25/56.4, X=x=>(x-21.5)*m, Z=z=>(1.6-z)*m, plate=(x0,x1,z0,z1,css,cls)=>el(sc,at(X(x0),Z(z1),(x1-x0)*m,(z1-z0)*m)+css,cls);
{const sign=el(sc,at(X(22.15)-9.35,Z(16.95)-6.15,18.7,7),'sign');   // the tower stands between the two threes
  [...'1337'].forEach((c,i)=>{const d=el(sign,'','digit'); d.textContent=c; move(d,[{transform:'translateY(105%)'},{transform:'none'}],{duration:800,delay:520+i*70})})}
const side=plate(-160,-14,0,16.2,'','side'); move(side,[{opacity:0},{opacity:1}],{duration:500});
plate(-1.6,42.6,0,5.6,'','hall'); [0,4.57,9.54,14.71,19.76,24.93,29.74,34.9,40.05].forEach((x,i)=>move(plate(x-.45,x+.45,0,5.5,'transform-origin:50% 100%;','post'),[{transform:'scaleY(0)'},{transform:'none'}],{duration:420,delay:i*22}));
move(plate(-1.6,42.6,5.4,16.95,'','front'),[{opacity:0},{opacity:1}],{duration:350,delay:120});
for(let i=0;i<20;i++)move(plate(-1.6,42.6,5.55+i*.575,5.9+i*.575,`transform-origin:${i%2*100}% 50%;`,'slat'),[{transform:'scaleX(0)'},{transform:'none'}],{duration:560,delay:140+i*24});
const pop=(e,delay)=>move(e,[{transform:'scale(.6)',opacity:0},{transform:'none',opacity:1}],{duration:460,delay,easing:'cubic-bezier(.3,1.5,.5,1)'});
pop(plate(9.4,13.3,8.4,14.9,'--c:#1f86dc;','bay'),620); pop(plate(29.9,33.7,5.2,11.8,'--c:#4aac82;','bay'),700);
move(plate(20.95,23.35,5.6,25,'transform-origin:50% 100%;','tower'),[{transform:'scaleY(0)'},{transform:'none'}],{duration:760,delay:260});

// water
const PS=[[27.7,-16.4],[25.1,-55.7],[20.1,-55.6],[7.4,-16.6]], PN=[[37.7,-15.9],[33.8,-57.15],[26.4,-58],[30.35,-16.8]];
ground([[6.3,-15.7],[38.6,-15.1],[34.7,-58],[18.9,-56.5]],'background:linear-gradient(#e4d6bd,#f3eadb)'); for(const A of [PN,PS])ground(A,'background:linear-gradient(#8fc0e6,#3585c6 20%,#125596)');
ground(PS,'background:linear-gradient(#e9d6b3a8,#e9d6b300 26%)'); {const [,b]=P(0,-16.5); el(sc,at(X(20.95),b,2.4*m,5.5)+'background:linear-gradient(#c9663b99,#c9663b00)')}   // the front, upside down in the water
for(let k=0,i=0;k<18&&i<120;i++){const t=.12+.85*rnd()**.7, y=-17-37*t, l=7.4+12.7*t+1.6, x=l+rnd()*(27.6-2.6*t-l-1.6), [a,b]=P(x,y,-.1), w=Math.min(1.7,(.7+rnd())/(y+59)*25); if(Math.abs(a)>HALF)continue; k++; loop(el(sc,at(a-w/2,b,w,Math.max(.05,w*.03)),'glint'),[{transform:'scaleX(.2)',opacity:0},{transform:'scaleX(1)',opacity:.6,offset:.5},{transform:'scaleX(.3) translateX(30%)',opacity:0}],2200+rnd()*1800,{delay:700-rnd()*600+i*60})}

// plants, the far ones first
const lean=(e,k,s)=>loop(e,[{transform:`rotate(${-k}deg)`},{transform:`rotate(${k*1.4}deg)`}],s,{direction:'alternate',easing:'ease-in-out',delay:900});
const grow=e=>move(e,[{transform:'scale(0)'},{transform:'none'}],{duration:620,delay:380+rnd()*420,easing:'cubic-bezier(.3,1.35,.5,1)'});
const tree=(x,y,H,R)=>{const s=25/(y+59), [a,b]=P(x,y); if(Math.abs(a)-R*s>HALF)return; const g=el(sc,at(a,b,0,0)), k=n=>n*s; el(sc,at(a-k(R),b-k(.12*R),k(2*R),k(.24*R)),'shade'); grow(g); el(g,at(-k(.035*H),-k(H*.62),k(.07*H),k(H*.62)),'trunk'); const c=el(g,at(0,-k(H*.5),0,0));
  for(const [u,v,r,q] of [[-.55,-.35,.58,0],[.55,-.32,.6,0],[0,-.45,.75,0],[-.38,-.82,.6,1],[.36,-.8,.62,1],[.02,-1.15,.55,1],[-.2,-1.2,.34,2],[.42,-1,.3,2]])el(c,at(k((u-r)*R),k((v-r)*R),k(2*r*R),k(2*r*R)),'leaf l'+q); lean(c,.9,2600+rnd()*1400)};
const palm=(x,y,H)=>{const s=25/(y+59), [a,b]=P(x,y); if(Math.abs(a)-2.6*s>HALF)return; const g=el(sc,at(a,b,0,0)), k=n=>n*s; el(sc,at(a-k(1.6),b-k(.17),k(3.2),k(.34)),'shade'); grow(g); el(g,at(-k(.3),-k(H),k(.6),k(H)),'trunk stem'); const c=el(g,at(0,-k(H-.1),0,0));
  for(let i=0;i<13;i++){const u=i/12, d=-205+230*u+rnd()*8, L=2.3-.5*Math.abs(Math.sin(u*Math.PI))+rnd()*.3; el(c,at(0,0,k(L),k(L*.36))+`transform:rotate(${(d-20).toFixed(0)}deg);`,'frond l'+(i%3))} lean(c,1.6,2100+rnd()*900)};
[[-13,-21,8,3.4],[-6,-31,7.6,3.3],[-3.5,-41,6.4,2.7],[50,-19,8,3.4],[52.5,-30,8.2,3.5],[46.5,-39,6.4,2.7],[-22,-14,8,3.4],[60,-14,8,3.6]].map(a=>[a[1],()=>tree(...a)])
 .concat([3,8.4,13.8,19.2,24.6,30,35.4,40.8].map(x=>[-11.3,()=>tree(x,-11.3,2.9,.95)]),[[45.9,-25.5],[45,-34.7],[3.5,-24.5],[-.5,-25],[-5.9,-17.6],[1.5,-46]].map(a=>[a[1],()=>palm(...a,7)])).sort((a,b)=>b[0]-a[0]).forEach(a=>a[1]());

// fountains. every drop flies a true arc: up, slower, and down again
[[10.2,-18.7,2.3],[17.4,-18.8,1.9],[24.7,-19.1,2.4],[34.3,-19.4,2.2],[13.3,-27.2,2.6],[20.6,-27.6,2],[32.8,-36.2,2.4],[16.4,-35.8,2.2],[23.7,-36,2.8],[19.5,-44.5,2.9],[31.9,-45.2,2.8]].forEach(([x,y,H],n)=>{const s=25/(y+59), [a,b]=P(x,y,-.1), k=v=>v*s; if(Math.abs(a)>HALF)return; const g=el(sc,at(a,b,0,0));
  const start=850+n*45; move(g,[{opacity:0},{opacity:1}],{duration:400,delay:start}); for(let i=0;i<2;i++)loop(el(g,at(-k(.9),-k(.13),k(1.8),k(.26)),'ring'),[{transform:'scale(.15)',opacity:.9},{transform:'scale(1)',opacity:0}],1700,{delay:start-i*850});
  el(g,at(-k(.15*H),-k(H*1.02),k(.3*H),k(H*.95)),'veil'); loop(el(g,at(-k(.08*H),-k(H),k(.16*H),k(H)),'jet'),[{transform:'scale(1,.9)'},{transform:'scale(.9,1.03)'},{transform:'scale(1.06,.95)'},{transform:'scale(1,.9)'}],900+rnd()*500,{delay:start-rnd()*900,easing:'ease-in-out'});
  if(s<.7)return; const v=Math.sqrt(19.62*H*1.12), T=2*v/9.81; for(let i=0;i<9;i++){const w=(rnd()-.5)*.75+.1, r=Math.max(.05,k(.032+.03*rnd())); loop(el(g,at(-r,-r,2*r,2*r),'drop'),[...Array(9)].map((_,j)=>{const t=j/8*T; return {transform:`translate(${F(k(w*t))},${F(-k(v*t-4.905*t*t))})`}}),T*1000,{delay:start+300-i/9*T*1000})}});

// progress. the bar slides on towards the next stop by itself, so it never stands still
const STOPS=[.6,.66,.72,.76,.8,.86,.92,.95,.98,1]; let busy=false;
const to=(p,ms,ease)=>{bar.style.transition=`transform ${ms}ms ${ease}`; bar.style.transform=`scaleX(${p.toFixed(4)})`};
const tell=p=>{const n=Math.round(p*100); pct.textContent=n+'%'; box.setAttribute('aria-valuenow',n)};
const got=document.getElementsByClassName('part'), tick=setInterval(()=>{if(busy||!got.length)return clearInterval(busy?tick:0); const p=.6*got.length/N; to(p,300,'linear'); tell(p)},150);
return {set(p,s){busy=true; clearInterval(tick); say.textContent=s; tell(p); const next=STOPS.find(q=>q>p+.001)??1; to(p+(next-p)*.85,1800,'cubic-bezier(.1,.7,.3,1)')},
 fail(s){busy=true; say.textContent=s; pct.textContent=''; box.classList.add('fail')},
 done(){tell(1); to(1,150,'linear'); document.body.classList.add('loaded'); box.classList.add('done'); setTimeout(()=>box.remove(),900)}}})();
