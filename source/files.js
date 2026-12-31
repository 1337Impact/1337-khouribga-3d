// Brings everything the walkthrough needs. The first pack holds the buildings and a tiny stand-in for every picture, so you can walk within seconds.
// The furniture, the full pictures and the sounds follow while you already look around. page.py makes the packs.
import * as THREE from 'three';
// the browser unpacks pictures beside the main thread this way. app2.js switches it off for three.js, so keep it here
const bitmap=globalThis.createImageBitmap?.bind(globalThis);
let files=window.FILES||{};   // name: [address, bytes]. the first pack brings the rest of the list
export const more=list=>{files={...files,...list}};
// a phone gives a page only a little graphics memory. when that is full, the browser throws the whole 3D picture away. so a phone takes the big pictures at half the size and never holds many unpacked ones.
// lost is true from that moment until the browser gives the graphics card back. app2.js then puts everything on it once more. spare: it happened too often, so the tiny pictures have to do
export const card={lean:!!globalThis.matchMedia?.('(pointer:coarse)').matches,lost:false,spare:false,gone:R=>card.lost||R.getContext().isContextLost()};
const nap=ms=>new Promise(ok=>setTimeout(ok,ms));
// one file as bytes. tell hears how much has arrived, from 0 to 1
export async function get(name,tell){
  const s=document.querySelector(`script.pack[data-n="${name}"]`);   // the page in one file, for tests and for a double click
  if(s){const t=atob(s.textContent), b=new Uint8Array(t.length); for(let i=0;i<t.length;i++)b[i]=t.charCodeAt(i); return b}
  // right after a deploy a server of Cloudflare can still miss a new file. it then sends the page instead and keeps that for a year, and so does the browser. another address gets the real one
  const [url,size]=files[name]; let wrong=false; for(let turn=0;;turn++)try{
    const r=await fetch(wrong?`${url}?${Date.now()}`:url); if(!r.ok)throw new Error(url+' '+r.status); if(/^text\/html/.test(r.headers.get('content-type')))throw wrong=new Error(url+' is not there yet'); if(!tell||!r.body)return new Uint8Array(await r.arrayBuffer());
    const parts=[], from=r.body.getReader(); let n=0; for(;;){const {done,value}=await from.read(); if(done)break; parts.push(value); n+=value.length; tell(Math.min(1,n/size))}
    const b=new Uint8Array(n); n=0; for(const p of parts){b.set(p,n); n+=p.length} return b
  }catch(e){if(turn===(wrong?5:3))throw e; await nap(500*2**turn)}}
// the picture that fits this machine
export const best=name=>get(card.lean&&files[name+'@half']?name+'@half':name);
export const unzip=async b=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());

// ---------------------------------------------------------------- pictures
export async function decode(b){const blob=new Blob([b],{type:'image/avif'}); if(bitmap)try{return await bitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch{}
  const i=new Image(); i.src=URL.createObjectURL(blob); try{await i.decode()}finally{URL.revokeObjectURL(i.src)} return i}
export const image=async name=>decode(await get(name));
const bag=new Map(); let flat=null;
function level(){if(!flat){flat=document.createElement('canvas'); flat.width=flat.height=1; const c=flat.getContext('2d'); c.fillStyle='rgb(128,128,255)'; c.fillRect(0,0,1,1)} return flat}
// the texture of a picture. everything that shows the picture shares it, so it changes everywhere at once
export function pic(name,relief=false){let t=bag.get(name); if(!t){t=new THREE.Texture(relief?level():undefined); t.name=name; t.flipY=false; if(/^(light|night):/.test(name)){t.channel=1; t.generateMipmaps=false; t.minFilter=THREE.LinearFilter} else t.wrapS=t.wrapT=THREE.RepeatWrapping; if(!relief)t.colorSpace=THREE.SRGBColorSpace; else t.needsUpdate=true; bag.set(name,t)} return t}
const tiny=new Map(), here=new Set();   // the packed stand-ins, and the names of the full pictures that went to the graphics card so far
export const standIn=async(name,b)=>{tiny.set(name,b.slice()); const t=pic(name); t.image=await decode(b); t.needsUpdate=true};
// the graphics card has its copy after initTexture, so the unpacked one can go. that is hundreds of megabytes on a phone
function swap(R,t,image){t.dispose(); t.image=image; t.needsUpdate=true; R.initTexture(t); image.close?.(); here.add(t.name)}
// the graphics card forgot everything, and the full pictures are not unpacked any more. the stand-ins take their places. returns the names of the pictures that have to come again
let grey=null, black=null; export async function forget(){const names=[...here]; if(!grey){grey=document.createElement('canvas'); grey.width=grey.height=1; const c=grey.getContext('2d'); c.fillStyle='#777'; c.fillRect(0,0,1,1)}
  await Promise.all(names.map(async n=>{const t=pic(n), b=tiny.get(n); t.image=b?await decode(b):t.colorSpace===THREE.SRGBColorSpace?grey:level(); t.needsUpdate=true})); return card.spare?names.filter(n=>!tiny.has(n)&&pic(n).colorSpace===THREE.SRGBColorSpace):names}
// full pictures that nobody sees any more. the stand-ins take their places
export async function giveBack(names){if(!black){black=document.createElement('canvas'); black.width=black.height=1; const c=black.getContext('2d'); c.fillStyle='#000'; c.fillRect(0,0,1,1)} if(!grey){grey=document.createElement('canvas'); grey.width=grey.height=1; const c=grey.getContext('2d'); c.fillStyle='#777'; c.fillRect(0,0,1,1)} for(const n of names)if(here.has(n)){const t=pic(n), b=tiny.get(n), image=b?await decode(b):n.startsWith('night:')?black:t.colorSpace===THREE.SRGBColorSpace?grey:level(); here.delete(n); t.dispose(); t.image=image; t.needsUpdate=true}}
// waits until the graphics card did everything we asked for, without stopping the page. copying a picture to or from a busy card stops everything until it is done
export async function drained(R,most=10000){const end=performance.now()+most, g=R.getContext(), s=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0); g.flush(); while(s&&performance.now()<end&&!card.gone(R)&&g.getSyncParameter(s,g.SYNC_STATUS)!==g.SIGNALED)await nap(20); g.deleteSync(s)}
// the full pictures, a few on the way at once. they go to the graphics card between frames, a few milliseconds of work at a time, or a tenth of a slow frame
let held=0; const queue=[], size=i=>i.width*i.height*4, room=async()=>{while(held>(card.lean?12e6:64e6))await new Promise(ok=>queue.push(ok))}, left=n=>{held-=n; for(const ok of queue.splice(0))ok()};   // held: how many bytes of unpacked pictures wait for the graphics card
export async function stream(R,names){const ready=[]; let i=0, busy=true, wake=()=>{};
  const line=async()=>{while(i<names.length){const n=names[i++]; try{const b=await best(n); await room(); const image=await decode(b); held+=size(image); ready.push([n,image])}catch(e){console.warn('no picture '+n,e)} wake()}};
  const upload=async()=>{let was=performance.now(); while(busy||ready.length){if(!ready.length){await new Promise(ok=>wake=ok); continue} await drained(R,250); await new Promise(ok=>{const w=setTimeout(ok,200); requestAnimationFrame(()=>{clearTimeout(w);ok()})}); if(card.gone(R))continue; const t=performance.now(), time=Math.max(4,Math.min(60,(t-was)*.1)); was=t; do{const [n,image]=ready.shift(), bytes=size(image); if(card.spare&&tiny.has(n))image.close?.(); else swap(R,pic(n),image); left(bytes)}while(ready.length&&performance.now()-t<time)}};
  const up=upload(); await Promise.all(Array.from({length:card.lean?4:6},line)); busy=false; wake(); await up}
