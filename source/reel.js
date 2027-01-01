// A YouTube video on a screen of the campus. disco.js shows one on the stage and jukebox.js one on a PlayStation, and both follow the clock of the server, so everybody sees and hears the same moment.
// YouTube gives no pictures away, so the real player lies behind the canvas, and the canvas has a hole where the screen is. Chairs and people in front of the screen still cover it.
import * as THREE from 'three';
const clock=()=>performance.now()/1000;
let api=null;
const youtube=()=>api??=new Promise((ok,no)=>{if(window.YT?.Player)return ok(); const was=window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady=()=>{was?.(); ok()}; const s=document.createElement('script'); s.src='https://www.youtube.com/iframe_api'; s.onerror=()=>no(new Error('YouTube does not answer')); document.head.append(s); setTimeout(s.onerror,12e3)}).catch(e=>{api=null; throw e});
// o: id and title of the player, px: its size, canvas(): what it lies behind, played(): the seconds since the video began, below 0 before it starts, still(): nobody is to hear it. note: the id and the words that ask for a tap
export function reel(o){
  const {played,still}=o;
  // one player for all videos. a phone gives the sound to a player only after a tap, and a new player would need a new tap
  let film=null, deck=null;
  function eject(){if(!film)return; film=null; try{deck?.p?.pauseVideo()}catch{} if(deck)deck.box.style.visibility='hidden'}
  function scrap(){try{deck?.p?.destroy()}catch{} deck?.box.remove(); deck=null}
  const load=f=>{f.cue=clock(); f.p.cueVideoById(f.song)};   // state 5 says it is there. all states before belong to the video before
  // k: a name for this start of this video, so the same one with another volume goes on
  function insert(k,song){eject(); const f=film={k,song,cue:0,p:null,ready:false,state:-1,asked:0,tries:0,silent:!!deck?.silent,bad:false,tired:false,met:false,vol:-1,mute:null,sought:0,stuck:0,loose:false,heard:clock()};
    if(deck){f.p=deck.p; deck.box.style.visibility=''; if(deck.ready){f.ready=true; load(f)} return}
    const d=deck={p:null,ready:false,silent:false,box:document.createElement('div')}, i=document.createElement('iframe');
    d.box.id=o.id; Object.assign(d.box.style,{position:'fixed',left:0,top:0,width:o.px[0]+'px',height:o.px[1]+'px',transformOrigin:'0 0',pointerEvents:'none',background:'#000'});
    Object.assign(i,{title:o.title,allow:'autoplay; encrypted-media',referrerPolicy:'strict-origin-when-cross-origin',tabIndex:-1}); i.style.cssText='width:100%;height:100%;border:0;display:block';
    i.src=`https://www.youtube-nocookie.com/embed/${f.song}?`+new URLSearchParams({enablejsapi:1,controls:0,playsinline:1,disablekb:1,fs:0,rel:0,iv_load_policy:3,...location.protocol==='file:'?{}:{origin:location.origin}}); d.box.append(i); o.canvas().before(d.box);
    const bad=e=>{if(deck===d&&film&&!film.bad){film.bad=true; console.warn('no video',e?.data??e)}}, dead=e=>{if(deck===d&&!d.ready){bad(e); scrap()}};
    youtube().then(()=>{if(deck!==d)return; d.p=new window.YT.Player(i,{host:'https://www.youtube-nocookie.com',events:{onReady:()=>{d.ready=true; const n=film; if(!n)return; n.p=d.p; n.ready=true; if(n.song!==f.song)load(n)},onAutoplayBlocked:()=>refused(),onError:bad,
      onStateChange:e=>{const n=film, was=n?.state; if(!n||n.cue&&e.data!==5)return; n.cue=0; n.state=e.data; if((e.data===-1&&was===3||e.data===2)&&n.asked&&!n.loose&&clock()-n.asked<4)refused()}}}); setTimeout(()=>dead('no answer'),15e3)}).catch(dead)}
  // the browser wants a tap before it plays this with sound. until then you only see the video
  function refused(){const f=film; if(!f?.ready||f.silent||f.bad)return; f.silent=deck.silent=f.mute=true; f.asked=clock(); f.p.mute(); f.p.playVideo()}
  function tapped(){const f=film; if(!f?.ready||!f.silent&&!f.tired||still()||played()<0||navigator.userActivation?.isActive===false)return; f.silent=deck.silent=f.mute=f.bad=f.tired=false; f.tries=0; f.asked=clock(); f.p.unMute(); f.p.playVideo()}
  let note=null; function hint(){const yes=!!(film&&(film.silent||film.tired)&&!still()&&played()>=0&&document.body.classList.contains('walking')); if(!note){if(!yes)return; note=document.createElement('div'); note.id=o.note[0]; note.textContent=(matchMedia('(pointer:coarse)').matches?'Tap':'Click')+' to hear '+o.note[1]; note.style.cssText='position:fixed;left:50%;top:62%;transform:translateX(-50%);padding:9px 16px;border-radius:99px;background:#0a130ee0;color:#fff;font-size:15px;white-space:nowrap;pointer-events:none;z-index:2'; document.body.append(note)} note.hidden=!yes}
  // keep the player at the right moment, ten times a second
  function roll(loud){const f=film, p=f.p, now=clock(), t=played(); if(!f.ready||f.bad)return; if(f.cue){if(now-f.cue<5)return; f.cue=0}
    const mute=f.silent||still(); if(mute!==f.mute){f.mute=mute; mute?p.mute():p.unMute()} const v=f.met?Math.round(loud*100):0; if(v!==f.vol){f.vol=v; p.setVolume(v)}
    if(t<0)return; const len=p.getDuration?.()||0, live=p.getVideoData?.()?.isLive, at=len&&!live?t%len:t, seek=()=>{f.sought=now; if(!live)p.seekTo(at,true)};
    if(f.state===3&&f.sought&&!f.loose){f.stuck||=now; if(now-f.stuck>7){f.loose=f.met=true; f.asked=now; p.loadVideoById(f.song); return}} else f.stuck=0;   // the jump to the others hangs. the right song from its start is better than none
    if(f.state===1){f.tries=0; const off=live||!len?0:Math.abs(p.getCurrentTime()-at); if(f.loose||Math.min(off,len-off)<(f.sought?3:1.2)||f.sought&&now-f.asked>9)f.met=true; else if(now-f.sought>6)seek(); return}   // an advertisement or a slow network put it behind. a new song stays silent until it is at the right place
    if(f.state===3&&now-f.asked<12||f.asked&&now-f.asked<4)return;
    if(f.tries&&!f.silent)return refused(); if(f.tries>4){f.bad=f.tired=true; return} f.tries++; f.asked=now; p.playVideo()}   // never seek before it plays, or the player stays stuck. some browsers start a video only without its sound. then you only see it
  // lay the player exactly behind the hole. screen: where its picture lies in the world, see flat() below. seen: whether anybody can see it from here
  const M=new THREE.Matrix4(), a=new Float64Array(16);
  function aim(cam,screen,seen){if(!film||!deck)return; const W=innerWidth, H=innerHeight, s=deck.box.style; if(!seen){s.transform='scale(.25)'; return}   // it stays under the picture and plays on
    const e=M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(screen).elements; for(const c of [0,4,8,12]){const x=e[c],y=e[c+1],q=e[c+3], z=c===8; a[c]=z?0:(x+q)*W/2; a[c+1]=z?0:(q-y)*H/2; a[c+2]=z?1:0; a[c+3]=z?0:q} s.transform=`matrix3d(${Array.from(a,v=>+v.toPrecision(9)).join()})`}
  for(const n of ['touchend','click','keydown'])addEventListener(n,tapped,{capture:true,passive:true});
  return {get film(){return film},get deck(){return deck},insert,eject,scrap,roll,aim,hint}}
// from the pixels of a player to a picture w wide and h high round x, y, z in the axes of three.js. the wall looks towards fx, fz
export const flat=(x,y,z,fx,fz,w,h,[pw,ph])=>new THREE.Matrix4().set(fz*w/pw,0,0,x-fz*w/2, 0,-h/ph,0,y+h/2, -fx*w/pw,0,0,z+fx*w/2, 0,0,0,1);
