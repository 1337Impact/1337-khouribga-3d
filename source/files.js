// Brings everything the walkthrough needs. The first pack holds the buildings and a tiny stand-in for every picture, so you can walk within seconds.
// The furniture, the full pictures and the sounds follow while you already look around. page.py makes the packs.
import * as THREE from 'three';
// the browser unpacks pictures beside the main thread this way. app2.js switches it off for three.js, so keep it here
const bitmap=globalThis.createImageBitmap?.bind(globalThis);
let files=window.FILES||{};   // name: [address, bytes]. the first pack brings the rest of the list
export const more=list=>{files={...files,...list}};
const nap=ms=>new Promise(ok=>setTimeout(ok,ms));
// one file as bytes. tell hears how much has arrived, from 0 to 1
export async function get(name,tell){
  const s=document.querySelector(`script.pack[data-n="${name}"]`);   // the page in one file, for tests and for a double click
  if(s){const t=atob(s.textContent), b=new Uint8Array(t.length); for(let i=0;i<t.length;i++)b[i]=t.charCodeAt(i); return b}
  const [url,size]=files[name]; for(let turn=0;;turn++)try{
    const r=await fetch(url); if(!r.ok)throw new Error(url+' '+r.status); if(!tell||!r.body)return new Uint8Array(await r.arrayBuffer());
    const parts=[], from=r.body.getReader(); let n=0; for(;;){const {done,value}=await from.read(); if(done)break; parts.push(value); n+=value.length; tell(Math.min(1,n/size))}
    const b=new Uint8Array(n); n=0; for(const p of parts){b.set(p,n); n+=p.length} return b
  }catch(e){if(turn===3)throw e; await nap(500*2**turn)}}
export const unzip=async b=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());

// ---------------------------------------------------------------- pictures
export async function decode(b){const blob=new Blob([b],{type:'image/avif'}); if(bitmap)try{return await bitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch{}
  const i=new Image(); i.src=URL.createObjectURL(blob); try{await i.decode()}finally{URL.revokeObjectURL(i.src)} return i}
export const image=async name=>decode(await get(name));
const bag=new Map(); let flat=null;
function level(){if(!flat){flat=document.createElement('canvas'); flat.width=flat.height=1; const c=flat.getContext('2d'); c.fillStyle='rgb(128,128,255)'; c.fillRect(0,0,1,1)} return flat}
// the texture of a picture. everything that shows the picture shares it, so it changes everywhere at once
export function pic(name,relief=false){let t=bag.get(name); if(!t){t=new THREE.Texture(relief?level():undefined); t.name=name; t.flipY=false; if(/^(light|night):/.test(name)){t.channel=1; t.generateMipmaps=false; t.minFilter=THREE.LinearFilter} else t.wrapS=t.wrapT=THREE.RepeatWrapping; if(!relief)t.colorSpace=THREE.SRGBColorSpace; else t.needsUpdate=true; bag.set(name,t)} return t}
export const standIn=async(name,b)=>{const t=pic(name); t.image=await decode(b); t.needsUpdate=true};
// the graphics card has its copy after initTexture, so the unpacked one can go. that is hundreds of megabytes on a phone
function swap(R,t,image){t.dispose(); t.image=image; t.needsUpdate=true; R.initTexture(t); image.close?.()}
// the full pictures, a few on the way at once. they go to the graphics card between frames, a few milliseconds of work at a time, or a tenth of a slow frame
export async function stream(R,names){const ready=[]; let i=0, busy=true, wake=()=>{};
  const line=async()=>{while(i<names.length){const n=names[i++]; try{ready.push([n,await decode(await get(n))])}catch(e){console.warn('no picture '+n,e)} wake()}};
  const upload=async()=>{let was=performance.now(); while(busy||ready.length){if(!ready.length){await new Promise(ok=>wake=ok); continue} await new Promise(ok=>{const w=setTimeout(ok,200); requestAnimationFrame(()=>{clearTimeout(w);ok()})}); const t=performance.now(), time=Math.max(4,Math.min(60,(t-was)*.1)); was=t; do{const [n,image]=ready.shift(); swap(R,pic(n),image)}while(ready.length&&performance.now()-t<time)}};
  const up=upload(); await Promise.all(Array.from({length:6},line)); busy=false; wake(); await up}
