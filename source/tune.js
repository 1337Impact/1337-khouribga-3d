// YouTube on the PlayStations: who may play a video in a playground, until when, how loud, and how far away somebody still hears it. This file runs in the page and on the server, like lift.js, so test both after a change.
// Each playground has one video at a time, with ten minutes that somebody paid for. They belong to the PlayStation where it began: there everybody changes the video, the volume or turns it off for free, and the other PlayStation of the same playground waits. The other floor has its own.
// A video is only ever the 11 letters of YouTube, never an address. jukebox.js in the page plays it, and tune() in server.js takes the money.
import {SCREENS,HALL,FLOORS} from './couch.js';
import {song} from './show.js';
export const PRICE=100, TIME=10, LEAD=3000, HALLS=FLOORS.length;   // dirhams, and the minutes they last. milliseconds until a new video starts, so every page can load it first. how many playgrounds there are
export const hall=i=>i>>1;   // the playground of a screen, as in couch.js
const num=(v,a,b,d)=>typeof v==='number'&&v>=a&&v<=b?v:d, whole=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b, clamp=v=>Math.max(0,Math.min(1,v)), smooth=t=>t*t*(3-2*t);
// what a visitor may change: the video, the volume, and whether it is on. null when nothing of it is right
export function wish(o){const w={}; if(song(o?.song)){w.song=o.song; w.from=Math.round(num(o.from,0,36e3,0))} if(num(o?.vol,0,100,-1)>=0)w.vol=Math.round(o.vol); if(typeof o?.on==='boolean')w.on=o.on; return Object.keys(w).length?w:null}

// a playground is null or {i,song,at,vol,on,until,who}. i: the screen that plays, at: when the video starts, until: when the ten minutes end, who: the name of whoever paid
export class Tunes{
  constructor(old){this.t=Array.from({length:HALLS},(_,h)=>{const s=old?.[h]; return s&&song(s.song)&&hall(s.i)===h?s:null})}
  // what plays in the playground of screen i, also while it is turned off. after ten minutes there is nothing
  at(i,now){const h=hall(i), s=this.t[h]; if(s&&now>=s.until)this.t[h]=null; return this.t[h]}
  // somebody paid. false when the playground is taken
  start(i,o,who,now){if(!whole(i,0,SCREENS-1)||!song(o?.song)||this.at(i,now))return false; this.t[hall(i)]={i,song:o.song,at:now+LEAD-Math.round(num(o.from,0,36e3,0)*1000),vol:70,on:true,until:now+TIME*6e4,who}; return true}
  // somebody at the screen that plays changes something, for free. true when anything changed. nothing of it adds time
  turn(i,o,now){const w=wish(o), s=whole(i,0,SCREENS-1)?this.at(i,now):null; if(!w||!s||s.i!==i)return false; const was=JSON.stringify(s);
    if(w.song){s.song=w.song; s.at=now+LEAD-w.from*1000; s.on=true} else if(w.on===true&&!s.on){s.at=now+LEAD; s.on=true} else if(w.on===false)s.on=false;   // turned on again the video starts from its beginning
    if(w.vol!==undefined)s.vol=w.vol; return JSON.stringify(s)!==was}
  // for the pages. their clocks are not ours, so all times count from t. since: how long the video plays already, below 0 before it starts. left: how long the playground is paid for
  news(now){return {t:now%2**32,l:this.t.map((s,h)=>this.at(h*2,now)&&{i:s.i,song:s.song,vol:s.vol,on:s.on,since:now-s.at,left:s.until-now,who:s.who})}}
}

// how loud the music of playground h is for somebody who stands at x, y, z in plan metres, from 0 to 1.
// It is loud everywhere inside. From there it goes through the passage between the meeting rooms to the elevators and the stairs, and gets lost in the cluster behind them. Floors are thick, so the next one hears nothing
const DOOR=[5,10.4], FAR=24, UP=2.6;   // the passage in build.py, how many metres it goes towards the cluster, and how far up or down the stairs
export function loud(h,x,y,z){const up=clamp(1-Math.max(0,Math.abs(z-FLOORS[h])-.6)/(UP-.6)); if(!up)return 0; const [a,b,c,d]=HALL, far=Math.max(0,a-x), out=Math.max(0,x-b,c-y,y-d);   // out: behind the outside wall
  const wall=x<a&&x>a-5.2&&(y<DOOR[0]||y>DOOR[1])?.4:1; return Math.exp(-far/8.5)*clamp(1-far/FAR)*wall*clamp(1-out/2)*smooth(up)}
