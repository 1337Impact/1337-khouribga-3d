// Nearby chat bubbles: how a received line is clipped, wrapped and marked, and where a bubble shows. Pure text and numbers, so test_bubbles.mjs checks them without a browser.
import {marks} from './ping.js';
export const REACH=12, MOST=6, LIFE=5000, FADE=600, LINES=3, CHARS=160, FLOOR=1.8;   // metres and: how near, at most how many at once; milliseconds it stays and fades; lines, graphemes; how far apart floors may be and still show
// one visible character, also when it is built of several code points (an emoji with its joins, a flag, a letter with its accents)
export const graphemes=s=>typeof Intl!=='undefined'&&Intl.Segmenter?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s)].map(x=>x.segment):Array.from(s);
// at most CHARS graphemes, with … where the rest was cut
export function clip(text,max=CHARS){const g=graphemes(text); return g.length<=max?text:g.slice(0,max-1).join('').trimEnd()+'…'}
// the line cut into runs: plain, a mention of somebody, or a mention of me (2)
export function runs(text,names,me){const out=[]; let i=0; for(const [a,b,n] of marks(text,me?[...names,me]:names)){if(a>i)out.push({text:text.slice(i,a),hot:0}); out.push({text:text.slice(a,b),hot:me&&n.toLowerCase()===me.toLowerCase()?2:1}); i=b} if(i<text.length)out.push({text:text.slice(i),hot:0}); return out}
// wrap into at most `lines` lines of styled runs. measure(text, hot) is the width in pixels. cuts only between graphemes and keeps the order of right-to-left text
export function layout(text,names,me,measure,maxWidth,lines=LINES){
  const cs=[]; for(const r of runs(clip(text),names,me))for(const g of graphemes(r.text))cs.push({g,hot:r.hot});
  const out=[]; let segs=[], w=0;
  const push=()=>{out.push(segs); segs=[]; w=0}, add=(g,hot)=>{if(segs.length&&segs[segs.length-1].hot===hot)segs[segs.length-1].text+=g; else segs.push({text:g,hot})};
  for(let i=0;i<cs.length;i++){const {g,hot}=cs[i], gw=measure(g,hot); if(segs.length&&w+gw>maxWidth){ if(out.length===lines-1){ const ew=measure('…',hot); while(segs.length&&w+ew>maxWidth){const last=segs[segs.length-1], gs=graphemes(last.text); if(gs.length>1){const d=gs.pop(); last.text=gs.join(''); w-=measure(d,last.hot)} else {segs.pop(); w-=measure(last.text,last.hot)}} add('…',hot); out.push(segs); return out} push() }
    add(g,hot); w+=gw}
  if(segs.length)out.push(segs); return out;
}
// will a bubble show at all: same floor and near. walls and hidden avatars are handled where the picture is made
export const near=(q,me,reach=REACH)=>!!q&&Math.hypot(q.x-me.x,q.y-me.y)<=reach&&Math.abs(q.z-me.z)<FLOOR;
// does a bubble canvas of w x h need a new GPU texture, given the one already there is tw x th? three.js keeps the storage size fixed once allocated, so the same size can just re-upload, a new size needs a fresh texture. no texture is kept when there is none (tw 0)
export const refit=(tw,th,w,h)=>!tw||tw!==w||th!==h;
