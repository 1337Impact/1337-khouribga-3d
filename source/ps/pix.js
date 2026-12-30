// The pixels. Every picture of the games is 320 x 180 and worked out here from a few numbers, so there is no picture to load. A figure, a letter or a wall is painted once, the first time somebody sees it, and then only copied.
export const W=320, H=180;
const rgb=h=>{const n=parseInt(h.slice(1),16); return h.length===4?[(n>>8)*17,(n>>4&15)*17,(n&15)*17]:[n>>16,n>>8&255,n&255]}, mix=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k)), num=([r,g,b])=>(255<<24|b<<16|g<<8|r)>>>0;
const seen=new Map(), n32=h=>{let v=seen.get(h); if(v===undefined)seen.set(h,v=num(rgb(h))); return v};
// four tones of one colour: the line around it, the shadow, the colour, the light. shadows go to blue and light goes to yellow
const ramps=new Map(); export const ramp=h=>{let r=ramps.get(h); if(!r){const c=rgb(h); ramps.set(h,r=[mix(mix(c,[24,14,44],.78),[0,0,0],.15),mix(c,[50,24,90],.38),c,mix(c,[255,250,214],.42)].map(num))} return r};
// a small picture that you can paint pixel by pixel. wrap: whatever leaves on the right comes back on the left, so it can scroll for ever
export class Pic{
  constructor(w,h,wrap=false){this.w=w; this.h=h; this.wrap=wrap; this.d=new Uint32Array(w*h)}
  set(x,y,c){x|=0; y|=0; if(this.wrap)x=(x%this.w+this.w)%this.w; if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=typeof c==='string'?n32(c):c}
  get(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[(y|0)*this.w+(x|0)]:0}
  rect(x,y,w,h,c){c=typeof c==='string'?n32(c):c; for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.set(x+i,y+j,c); return this}
  // a limb: thick at a, maybe thinner at b, with light from above and a dark line around it
  limb(ax,ay,ra,bx,by,rb,col,line=true){const R=typeof col==='string'?ramp(col):col, dx=bx-ax, dy=by-ay, l=dx*dx+dy*dy||1e-6, m=Math.max(ra,rb)+2; for(let y=Math.floor(Math.min(ay,by)-m);y<=Math.max(ay,by)+m;y++)for(let x=Math.floor(Math.min(ax,bx)-m);x<=Math.max(ax,bx)+m;x++){const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/l)), px=x-ax-dx*t, py=y-ay-dy*t, r=ra+(rb-ra)*t, d=Math.hypot(px,py); if(d<=r){const s=(px*.45-py*.9)/(r||1)*-1; this.set(x,y,s<-.42?R[3]:s>.38?R[1]:R[2])} else if(line&&d<=r+1.05)this.set(x,y,R[0])} return this}
  ball(x,y,r,col,line=true){return this.limb(x,y,r,x,y,r,col,line)}
  // rows of letters. key says which colour a letter has, a point is nothing
  art(x,y,rows,key){rows.forEach((s,j)=>{for(let i=0;i<s.length;i++)if(s[i]!=='.')this.set(x+i,y+j,key[s[i]])}); return this}
  canvas(){const c=document.createElement('canvas'); c.width=this.w; c.height=this.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(this.d.buffer),this.w,this.h),0,0); return c}
}
// what was painted so far. another game starts with nothing, so the pictures of the last one can go
let store=new Map(); export const once=(name,make)=>{let v=store.get(name); if(v===undefined)store.set(name,v=make()); return v}, forget=()=>{store=new Map()}, size=()=>{let n=0; for(const v of store.values()){const c=v?.c??v; if(c?.width)n+=c.width*c.height*4} return n};
export const put=(c,img,x,y,flip)=>{if(flip){c.save(); c.translate(Math.round(x)+img.width,Math.round(y)); c.scale(-1,1); c.drawImage(img,0,0); c.restore()} else c.drawImage(img,Math.round(x),Math.round(y))};
export const box=(c,x,y,w,h,col)=>{c.fillStyle=col; c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
// ---------------------------------------------------------------- letters of 5 x 7 pixels, column after column, the lowest bit on top
const FONT={' ':'0000000000','!':'00005F0000','%':'2313086462','&':'3649562050',"'":'0008070300','+':'08083E0808',',':'0080703000','.':'0000606000','0':'3E5149453E','1':'00427F4000','2':'7249494946','3':'2141494D33','4':'1814127F10','5':'2745454539','6':'3C4A494931','7':'4121110907','8':'3649494936','9':'464949291E',':':'0000360000','?':'0201590906',A:'7C1211127C',B:'7F49494936',C:'3E41414122',D:'7F4141413E',E:'7F49494941',F:'7F09090901',G:'3E41415173',H:'7F0808087F',I:'00417F4100',J:'2040413F01',K:'7F08142241',L:'7F40404040',M:'7F021C027F',N:'7F0408107F',O:'3E4141413E',P:'7F09090906',Q:'3E4151215E',R:'7F09192946',S:'2649494932',T:'03017F0103',U:'3F4040403F',V:'1F2040201F',W:'3F4038403F',X:'6314081463',Y:'0304780403',Z:'6159494D43','>':'00412214 08'.replace(' ','')};
// a name from a stranger in these letters. whoever writes in another alphabet gets the other word
export const plain=(s,or)=>{const t=[...s.normalize('NFD').toUpperCase()].filter(q=>q in FONT).join('').trim().slice(0,10); return t.length>1?t:or};
const wide=s=>[...s].reduce((n,q)=>n+(q===' '?4:q==='I'||q==='1'?4:'!.:,\''.includes(q)?3:6),-1);
function word(s,col,edge){return once(`w|${s}|${col}|${edge}`,()=>{const p=new Pic(wide(s)+2,10); const go=(dx,dy,c)=>{let x=1+dx; for(const q of s){const f=FONT[q]??FONT['?'], slim=q==='I'||q==='1'?1:'!.:,\''.includes(q)?q==='!'||q==='.'||q===':'?2:1:0; for(let i=0;i<5;i++){const b=parseInt(f.slice(i*2,i*2+2),16); for(let j=0;j<8;j++)if(b>>j&1)p.set(x+i-slim,1+j+dy,c)} x+=q===' '?4:slim===1&&q!=="'"&&q!==','?4:slim?3:6}}; if(edge)for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,1]])go(a,b,edge); go(0,0,col); return p.canvas()})}
export function text(c,s,x,y,{col='#ffffff',edge='#14102a',size=1,align=0}={}){s=String(s).toUpperCase(); const w=word(s,col,edge); x=Math.round(x-(w.width*size)*(align+1)/2); c.drawImage(w,x,Math.round(y)-size,w.width*size,w.height*size)}   // align: -1 left, 0 middle, 1 right
// a small set of words that somebody asks for with numbers in them would fill the memory, so numbers go letter by letter
export function count(c,n,x,y,o={}){const s=String(n), z=o.size??1; let q=x-(s.length*6*z)*((o.align??0)+1)/2; for(const d of s){text(c,d,q+3*z,y,{...o,align:0}); q+=6*z}}
// ---------------------------------------------------------------- figures. a pose is a list of angles: 0 hangs down, 90 points ahead, 180 up
// lean of the body, tilt of the head, front arm (upper, lower), back arm, front leg, back leg, then how far the hips move ahead, and how high they are when the feet do not carry them
const rad=a=>a*Math.PI/180, end=(p,a,l)=>[p[0]+Math.sin(rad(a))*l,p[1]+Math.cos(rad(a))*l];
export const lerp=(a,b,k)=>a.map((v,i)=>v+((b[i]??0)-v)*k);
// who: {head, key, top, skin, arm, hand, leg, shin, foot, belt, big, tail}. s: how large the body is. the head stays, so a small body makes a funny small person
const BOXW=112, BOXH=96, FX=52, FY=88;
export function figure(who,name,pose,s=1){return once(`f|${who.id}|${name}|${s}`,()=>{const p=new Pic(BOXW,BOXH), [lean,tilt,a1,a2,b1,b2,l1,l2,m1,m2,dx=0,hy=-1]=pose, k=who.big??1, T=13*s*(who.tall??1), S=12*s*(who.tall??1), B=17*s, th=3.7*s*k, ar=2.8*s*k, U=9*s, V=9*s;
  const drop=(u,v)=>Math.cos(rad(u))*T+Math.cos(rad(v))*S, hip=[FX+dx*s,FY-(hy>=0?hy*s:Math.max(drop(l1,l2),drop(m1,m2))+2.6*s)], chest=end(hip,180-lean,B), neck=end(chest,180-lean,3.5*s);
  const leg=(u,v,far)=>{const c=q=>far?who.far?.[q]??q:q, h=[hip[0]+(far?-1.5:1.5)*s,hip[1]], kn=end(h,u,T), ft=end(kn,v,S), toe=end(ft,v+82,3.6*s); p.limb(...h,th,...kn,th*.82,c(who.leg)); p.limb(...kn,th*.8,...ft,th*.66,c(who.shin)); p.limb(...ft,2.5*s*k,...toe,1.9*s*k,c(who.foot))};
  const arm=(u,v,far)=>{const c=q=>far?who.far?.[q]??q:q, sh=[chest[0]+(far?1.5:-1.5)*s,chest[1]+1.5*s], el=end(sh,u,U), ha=end(el,v,V); p.limb(...sh,ar*1.12,...el,ar*.9,c(who.arm)); p.limb(...el,ar*.88,...ha,ar*.74,c(who.fore??who.skin)); p.ball(...ha,3*s*k,c(who.hand))};
  if(who.tail){let q=neck; const n=who.tail.n??5; for(let i=0;i<n;i++){const z=end(q,-100-lean*.4+Math.sin(i*1.1+pose.length+(who.wave??0)+a1*.05)*22+i*9,3.2*Math.max(.7,s)); p.limb(...q,2*Math.max(.7,s),...z,1.7*Math.max(.7,s),who.tail.c); q=z}}
  arm(b1,b2,true); leg(m1,m2,true); p.limb(...hip,4.6*s*k,...chest,6.2*s*k,who.top); if(who.vest){const a=end(hip,180-lean,3*s); p.limb(a[0]+2*s,a[1],1.6*s*k,chest[0]+2.6*s,chest[1]+1*s,1.8*s*k,who.vest,false)} leg(l1,l2,false);
  if(who.belt){const a=end(hip,180-lean,1.5*s); p.limb(a[0]-3.6*s*k,a[1],1.1*s,a[0]+4*s*k,a[1],1.1*s,who.belt,false)}
  const hw=who.head[0].length, hh=who.head.length; p.art(Math.round(neck[0]-hw*.46+tilt*.12),Math.round(neck[1]-hh+3+Math.max(0,Math.abs(lean)-60)*.12),who.head,{...who.key,...(name.startsWith('hit')||name.startsWith('fall')||name.startsWith('lie')?{w:who.key.k,e:who.key.k}:{})}); arm(a1,a2,false);
  return p.canvas()})}
// the feet of the figure stand at x, y
export const stand=(c,img,x,y,left)=>put(c,img,left?x-(BOXW-FX):x-FX,y-FY,left);
// a white flash when somebody is hit
export const white=(name,img)=>once('x|'+name,()=>{const o=document.createElement('canvas'); o.width=img.width; o.height=img.height; const c=o.getContext('2d'); c.drawImage(img,0,0); c.globalCompositeOperation='source-in'; c.fillStyle='#fff'; c.fillRect(0,0,o.width,o.height); return o});
// what a player is called: for yourself, and for whoever only watches
export const who=(o,i)=>i===o.me?'You':o.names[i], wins=(o,i)=>i===o.me?'You win':o.names[i]+' wins';
