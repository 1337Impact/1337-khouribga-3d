// One round of a game. A game is worked out in ticks, 60 a second, and the same buttons at the same ticks always give the same round, on every computer.
// With two players each page shows its own buttons at once and hears the ones of the other a moment later. Then it goes back to that tick and works out everything since once more. That takes less than a picture.
// So a game may only use + - * /, Math.sqrt, Math.floor and Math.imul, and chance only from rnd(). Browsers round Math.sin and Math.hypot differently.
import {HZ} from '../couch.js';
export const LEFT=1, RIGHT=2, UP=4, DOWN=8, A=16, B=32;   // the buttons: the cross, X and the circle
// chance. it lives in the round as g.r
export const rnd=g=>{let t=g.r=g.r+0x6D2B79F5|0; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296};
const copy=v=>Array.isArray(v)?v.map(copy):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,w])=>[k,copy(w)])):v;
const KEEP=8;   // seconds that a late button may go back without starting from the beginning
export class Run{
  // game: begin, step and maybe bot. two: whether somebody plays side 1. without them the bot does, if the game has one
  constructor(game,seed,two){this.game=game; this.two=two; this.seed=seed; this.log=[]; this.top=0; this.ev=[]; this.t=0; this.at=0; this.end=0; this.g=game.begin(seed,two); this.k=[0,0]; this.snaps=[this.snap()]}
  snap(){return {t:this.t,at:this.at,end:this.end,k:this.k.slice(),g:copy(this.g)}}
  // back to the last picture that we kept before tick t
  back(t){if(t>=this.t)return; while(this.snaps.length>1&&this.snaps.at(-1).t>t)this.snaps.pop(); const s=this.snaps.at(-1); this.t=s.t; this.at=s.at; this.end=s.end; this.k=s.k.slice(); this.g=copy(s.g)}
  // buttons c of a side are down from tick t on. L is in the order of the ticks. at one tick side 0 comes first, and what the server knows comes before what you only guess
  put(side,t,c,guess){this.back(t); const L=this.log; let i=L.length; while(i&&(L[i-1].t>t||L[i-1].t===t&&(L[i-1].side>side||L[i-1].side===side&&L[i-1].guess&&!guess)))i--; L.splice(i,0,{t,side,c,guess}); this.at=L.length; while(this.at&&L[this.at-1].t>=this.t)this.at--}
  // the buttons of the other one, or your own before the server has heard of them
  press(side,t,c){this.put(side,t,c,false)} guess(side,t,c){this.put(side,t,c,true)}
  // the server has heard of your own buttons. was: the tick you guessed, t: the tick that counts. it is later when the line is slow
  agree(side,was,t,c){const e=this.log.find(e=>e.guess&&e.side===side&&e.t===was&&e.c===c); if(!e)return this.press(side,t,c); if(was===t){e.guess=false; return} this.back(Math.min(was,t)); this.log.splice(this.log.indexOf(e),1); this.put(side,t,c,false)}
  // on to tick t
  to(t){while(this.t<t)this.tick()}
  tick(){const hit=[0,0], L=this.log; for(;this.at<L.length&&L[this.at].t<=this.t;this.at++){const e=L[this.at]; hit[e.side]|=e.c&~this.k[e.side]; this.k[e.side]=e.c}
    if(!this.two&&this.game.bot&&!this.g.over){const c=this.game.bot(this.g); hit[1]=c&~this.k[1]; this.k[1]=c}
    const ev=[]; if(!this.g.over){this.game.step(this.g,this.k,hit,ev); if(this.g.over)this.end=this.t} this.t++; if(this.t>this.top){this.top=this.t; this.ev.push(...ev)}
    if(this.two&&this.t%HZ===0){this.snaps.push(this.snap()); if(this.snaps.length>KEEP+1)this.snaps.splice(1,1)}}
  // the end counts once no late button can change it any more
  get over(){return this.g.over&&(!this.two||this.t-this.end>40)?this.g.over:null}
}
