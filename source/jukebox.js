// The music of the playgrounds: somebody pays at a PlayStation and a YouTube video plays on that screen, for everybody in there to see and hear. Outside it gets quieter towards the stairs and the cluster.
// tune.js holds the rules and how loud it is where, reel.js the player, and ps/main.js the panel on the PlayStation. The server takes the money and says what plays, see tune() in server.js. The lights stay on and nobody has to dance.
// There is one player for both playgrounds, because you only ever hear one. It loads when you come near, so nobody else asks YouTube for anything.
import * as THREE from 'three';
import * as wallet from './wallet.js';
import * as disco from './disco.js';
import {link} from './show.js';
import {hall,loud,PRICE,TIME,HALLS} from './tune.js';
import {reel,flat} from './reel.js';
const PX=[1280,711], WAIT=10e3, GONE=60, OUT=.008, SOLO=.5;   // the pixels of the player, which has the shape of the screen. milliseconds the server may take to answer. seconds until the player goes when nobody hears it, and how far the hole lies before the screen
// an iPhone plays a video always at full volume. there the music is on inside the playground and off outside, SOLO says where that changes
const FULL=/iP(hone|ad|od)/.test(globalThis.navigator?.userAgent??'')||globalThis.navigator?.platform==='MacIntel'&&navigator.maxTouchPoints>1;
let X=null, tv=null, hole=null, list=[], rows=[], here=0, near=0, idle=0, since=0, asked=0, said='', vol=null, late=0, place=null, at=-1, size=[1,1];   // here: the playground you hear, near: how loud it is where you are, asked: when you paid, vol: a volume the server has not heard yet, at: the screen that the hole lies on
const wrap=x=>((x+2**31)%2**32+2**32)%2**32-2**31, after=r=>wrap(X.net.now()-r.t), left=r=>r.left-after(r), played=()=>{const r=rows[here]; return r?.on?(r.since+after(r))/1000:-Infinity};
export const still=()=>X.sound.quiet||!(X.sound.music>0)||near<(FULL?SOLO:.004);
export const debug={get rows(){return rows},get film(){return tv?.film??null},get deck(){return tv?.deck??null},get near(){return near},get here(){return here},get hole(){return hole},at:i=>now(i)};

// o: sc, cam, R, net, sound
export function init(o){X=o; tv=reel({id:'tube',title:'The video on the PlayStation',px:PX,canvas:()=>o.R.domElement,played,still,note:['hear','the music']});
  const m=new THREE.ShaderMaterial({blending:THREE.NoBlending,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}'}); m.userData.disco=true; hole=new THREE.Mesh(new THREE.PlaneGeometry(1,1),m); hole.name='tube'; hole.visible=false; hole.scale.set(...size,1); o.sc.add(hole)}
// l: the screens of ps.js, w and h: the size of their picture. who starts at the dormitory gets the furniture before init, everybody else after it
export function setup(l,w,h){list=l; size=[w,h]; hole?.scale.set(w,h,1)}
function move(i){const t=list[i]; if(!t||at===i)return; at=i; const x=t.c.x+t.fx*OUT, y=t.c.y, z=t.c.z+t.fz*OUT; hole.position.set(x,y,z); hole.rotation.y=t.to; hole.updateMatrixWorld(); place=flat(x,y,z,t.fx,t.fz,hole.scale.x,hole.scale.y,PX)}
// the server says what plays: s.l has one line for each playground
export function news(s){rows=Array.from({length:HALLS},(_,h)=>{const r=s?.l?.[h]; return r&&hall(r.i)===h?{...r,t:s.t}:null}); if(vol!==null&&rows.some(r=>r?.vol===vol))vol=null}
// whether the video lies on screen i now, so tv.js leaves it alone
export const shows=i=>!!hole?.visible&&at===i;

export function update(dt){if(!X||!tv.deck&&!rows.some(Boolean))return; for(let h=0;h<rows.length;h++)if(rows[h]&&left(rows[h])<=0)rows[h]=null;
  const c=X.cam.position, much=h=>rows[h]?.on?loud(h,c.x,-c.z,c.y-1.6):0; let k=much(here); for(let h=0;h<HALLS;h++){const v=much(h); if(h!==here&&v>k+.05){here=h; k=v; near=0}}
  const r=rows[here], yes=k>0&&!disco.S.show; near+=((yes?k:0)-near)*(1-Math.exp(-dt*3)); if(yes&&near<.004)near=.004;   // the big disco is louder than everything, so this one waits until it ends
  if(yes){idle=0; const n=r.i+r.song+Math.round((r.t-r.since)/250); if(tv.film?.k!==n){tv.insert(n,r.song); move(r.i)}} else{if(tv.film&&(near<.02||!r?.on))tv.eject(); if(tv.deck&&(idle+=dt)>GONE)tv.scrap()}
  const f=tv.film; hole.visible=!!f&&!!r&&f.state>0&&f.state<4&&!f.bad; if((since+=dt)<.1)return; since=0; if(f&&r)tv.roll(Math.min(1,near*r.vol/100*X.sound.music)); tv.hint()}
// right before the picture, when the camera stands where it will be
export function aim(){if(!tv?.film||!place)return; const t=list[at], c=X.cam.position; tv.aim(X.cam,place,hole.visible&&(c.x-t.c.x)*t.fx+(c.z-t.c.z)*t.fz>.05)}

// ---------------------------------------------------------------- the panel on a PlayStation asks here
const live=()=>!!X?.net.id(), WHY={far:'Sit down at the PlayStation first.',busy:'Somebody else was faster. Your money is back in your wallet.',poor:'You do not have enough money.',down:'That did not work. Try again in a moment.'};
// what you can do at screen i. face: buy, wait (the other PlayStation plays), on, off, or down (no line to the server)
export function now(i){if(asked&&performance.now()-asked>WAIT){asked=0; said='The campus did not answer. Your wallet shows if you paid.'}
  const r=rows[hall(i)], ms=r?left(r):0, on=ms>0, f=tv?.film, mine=on&&r.i===i, have=wallet.balance();
  return {face:!live()?'down':!on?'buy':!mine?'wait':r.on?'on':'off',left:ms,who:r?.who??'',vol:vol??r?.vol??70,song:r?.song,say:said,shows:shows(i),disco:!!disco.S.show,bad:mine&&r.on&&!!f?.bad&&!f.tired&&f.song===r.song,price:wallet.money(PRICE),minutes:TIME,have:wallet.money(have),short:have<PRICE?wallet.money(PRICE-have):'',ready:wallet.ready(),asked:!!asked}}
const send=o=>X.net.send({t:'tune',...o});
export const hush=()=>{said=''};
// what somebody typed or pasted. at a free screen it costs money, at the one that plays it is free
export function play(i,text){const s=now(i), v=link(text.trim()); said=''; if(asked||s.face==='wait'||s.face==='down')return false; if(!v){said=text.trim()?'This is no link to a YouTube video.':'Paste a link to a YouTube video first.'; return false}
  if(s.face!=='buy'){send(v); return true} if(!wallet.pay(PRICE,'YouTube','music',v)){wallet.refuse(); said=wallet.ready()?WHY.poor:'Your wallet has no connection right now.'; return false} asked=performance.now(); return true}
export function turn(on){said=''; send({on})}
// a few quick taps are one wish
export function louder(i,k){vol=Math.max(0,Math.min(100,now(i).vol+k)); clearTimeout(late); late=setTimeout(()=>{send({vol}); late=setTimeout(()=>{vol=null},1500)},250)}
// the answer to a payment
export function paid(m){asked=0; said=m.ok?'':WHY[m.why]??WHY.down; if(m.ok)window.watch?.('youtube_played')}
export function lost(){if(asked){asked=0; said='The line broke. Your wallet shows if you paid.'}}
