// The DJ booth: a visitor turns the disco on for everybody at the screen of floor 3, pays for it, and is the DJ until it ends.
// This file only asks. The server takes the money, starts the disco and knows who the DJ is, see party() and dj() in server.js. The price and the minutes stand in show.js.
// app2.js calls setup() once, look() in every frame, act() for E, click() for the mouse and a finger, and news() for what the server says.
import * as THREE from 'three';
import * as wallet from './wallet.js';
import * as reward from './reward.js';
import * as disco from './disco.js';
import {PRICE,TIME,atScreen,link} from './show.js';
const $=s=>document.querySelector(s), {TV}=disco, REACH=9, WAIT=10e3;   // WAIT: so long the server may take to answer. an older server says nothing at all about the disco

let app=null, target=false, shown=false, mine=false, asked=0, vol=null, late=0, face='', soon=0, list='';   // mine: you are the DJ. asked: when you paid, 0 when no answer is missing. vol: a volume the server has not heard yet
export const on=()=>shown, aimed=()=>target, dj=()=>mine&&!!disco.S.all, waiting=()=>!!asked;
const say=t=>{const e=$('#booth .say'); e.textContent=t; e.hidden=!t};

// ---------------------------------------------------------------- the screen on the wall
const ray=new THREE.Raycaster(), at=new THREE.Vector2(), wall=new THREE.Plane(new THREE.Vector3(-1,0,0),TV.x), hit=new THREE.Vector3();
function find(nx,ny){const c=app.cam, [x,y,z]=app.pos(); if(!atScreen(x,y,z))return false; ray.setFromCamera(at.set(nx,ny),c); if(ray.ray.direction.x<=0||!ray.ray.intersectPlane(wall,hit)||hit.distanceTo(c.position)>REACH)return false;
  return Math.abs(-hit.z-TV.y)<TV.w/2&&Math.abs(hit.y-TV.z)<TV.h/2}
// whoever is not the DJ has nothing to do here while a disco is on
export function look(free,nx,ny){target=!!app&&free&&!shown&&app.live()&&(dj()||!disco.S.all)&&find(nx,ny)}
export const hint=()=>(app.touch?'Tap here to ':'Press E or click to ')+(dj()?'choose the music':`start the disco for everybody, ${wallet.money(PRICE)}`);
export function act(){if(!target)return false; open(); return true}
export function click(nx,ny){if(!app||shown||!app.live()||disco.S.all&&!dj()||!find(nx,ny))return false; open(); return true}

// ---------------------------------------------------------------- the panel
export function open(){if(shown||!app.open())return; shown=true; target=false; face=''; say(''); $('#booth').hidden=false; document.body.classList.add('bagged'); draw(); const i=$('#booth input'); (app.touch||!i.offsetParent?$('#booth .x'):i).focus({preventScroll:true})}
export function close(){if(!shown)return; shown=false; $('#booth').hidden=true; document.body.classList.remove('bagged'); document.activeElement?.blur?.(); app.close()}
const clock=ms=>{const s=Math.max(0,Math.ceil(ms/1000)); return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
function draw(){if(!shown)return; const s=disco.S.all, me=dj(), now=me?'dj':s?'busy':'buy', left=disco.S.left, B=$('#booth'), q=c=>B.querySelector(c); if(now!==face){face=now; B.dataset.face=now; if(now==='dj')say('')}
  q('h2').textContent=me?'You are the DJ':'Disco for everybody'; q('.time').textContent=s&&left!==null?clock(left)+' left':'';
  q('.what').textContent=me?s.song?'Your video plays on the stage screen, and everybody hears it.':'The house music plays. Paste a YouTube link to play your own video.':s?'A disco is on already. You can start the next one when it ends.':`The campus goes dark and everybody dances for ${TIME} minutes. You choose the music.`;
  const ready=wallet.ready(), have=wallet.balance(), short=PRICE-have, buy=q('.buy'); buy.textContent=asked?'One moment':`Start for ${wallet.money(PRICE)}`; buy.disabled=!!asked||!ready||short>0;
  q('.sum').textContent=!ready?'Your wallet has no connection right now.':asked?'':short>0?`You have ${wallet.money(have)}, so you need ${wallet.money(short)} more. This is how you earn it.`:`You have ${wallet.money(have)}.`;
  const poor=now==='buy'&&ready&&!asked&&short>0, tasks=poor?JSON.stringify(wallet.tasks())+have:''; B.classList.toggle('poor',poor); if(tasks!==list){list=tasks; q('.how').replaceChildren(...poor?reward.list():[])}
  const v=vol??s?.vol??70; q('.vol b').textContent=v+' %'; q('.less').disabled=v<=0; q('.more').disabled=v>=100; q('.house').hidden=q('.again').hidden=!s?.song;
  if(me&&disco.S.film?.bad&&disco.S.film.song===s.song&&!disco.S.film.tired)say('YouTube does not play this video here, so the house music fills in. Try another link.')}
const send=o=>app.send({t:'dj',...o});
// what stands in the field: null when it is empty, undefined when it is no video
function field(){const t=$('#booth input').value.trim(); if(!t)return null; return link(t)??undefined}
function buy(){if(asked||!app.live())return; const v=field(); if(v===undefined)return say('This is no link to a YouTube video.');
  if(!wallet.pay(PRICE,'Disco','disco',v??{})){wallet.refuse(); return say(wallet.ready()?`Not enough money. You have ${wallet.money(wallet.balance())}.`:'Your wallet has no connection right now.')} asked=performance.now(); say(''); draw()}
function play(){const v=field(); if(!v)return say(v===null?'Paste a link to a YouTube video first.':'This is no link to a YouTube video.'); send(v); $('#booth input').value=''; say('Your video starts in a moment.'); clearTimeout(soon); soon=setTimeout(()=>say(''),5e3)}
// a few quick taps are one wish
function louder(k){vol=Math.max(0,Math.min(100,(vol??disco.S.all?.vol??70)+k)); clearTimeout(late); late=setTimeout(()=>{send({vol}); late=setTimeout(()=>{vol=null; draw()},1500)},250); draw()}

const WHY={far:'Stand closer to the screen on floor 3.',busy:'Somebody else was faster. Your money is back in your wallet.',poor:'You do not have enough money.',down:'That did not work. Try again in a moment.'};
export function news(m){
  if(m.t==='bought'){asked=0; if(m.ok){$('#booth input').value=''; disco.mine(null)} else say(WHY[m.why]??WHY.down)}   // whoever pays for a disco also sees it, even after choosing daylight for themselves
  else if(m.t==='dj')mine=m.mine===true; else if(m.t==='lost'){mine=false; if(asked){asked=0; say('The line broke. Your wallet shows if you paid.')}}
  draw()}
// a new disco has a new DJ, and the server says who right after it
export function show(s,fresh){if(!s||fresh)mine=false; if(vol!==null&&s?.vol===vol)vol=null; draw()}

// the keyboard while the panel is open. true means the walk does not hear the key
export function key(e){if(!shown)return false; if(e.code==='Escape'){if(!e.repeat)close()} else if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault(); if(!e.repeat)(dj()?play:buy)()} else if(e.code==='Tab'){move(e.shiftKey?-1:1); e.preventDefault()} return true}
export function move(d){const B=[...document.querySelectorAll('#booth :is(button,input)')].filter(b=>!b.disabled&&b.offsetParent), i=B.indexOf(document.activeElement); B[(i+d+B.length)%B.length]?.focus()}
export const pressed=()=>document.activeElement?.closest?.('#booth')&&document.activeElement.click();
// a: cam, touch, pos() where you stand, live(), send(), open() and close() for the mouse
export function setup(a){app=a; const B=$('#booth'), at=(c,f)=>{B.querySelector(c).onclick=f}; at('.x',close); at('.buy',buy); at('.play',play); at('.less',()=>louder(-10)); at('.more',()=>louder(10)); at('.house',()=>{send({song:null}); say('')}); at('.again',()=>{const s=disco.S.all; if(s?.song)send({song:s.song})});
  B.addEventListener('pointerdown',e=>{if(e.target===B)close()}); wallet.on(draw); setInterval(()=>{if(asked&&performance.now()-asked>WAIT){asked=0; say('The campus did not answer. Your wallet shows if you paid. Try again, or reload the page.')} draw()},500)}
