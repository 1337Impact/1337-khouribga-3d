// The rules of punching and kicking: whom you reach, how often you may, and when somebody falls. This file runs in the page and on the server, like lift.js, so test both after a change.
// fists.js shows it in the page and brawl.js moves the bodies. The server decides who is hit and who falls, so everybody sees the same fall.
import {sees} from './shake.js';
export const REACH=1.55, WAIT=[600,900], HIT=[.16,.30], LAST=[.62,.85];   // metres. then for a punch and for a kick: milliseconds until the next one, and seconds until it lands and until it is over
export const WORTH=[1,2], FALL=4, FORGET=8e3, SAFE=3e3;   // a kick counts like two punches. whoever has FALL of them falls. after FORGET ms without a hit all is forgotten, and after getting up nobody can hit you for SAFE ms
export const FELL=.55, LIE=2.2, RISE=1.4, DOWN=FELL+LIE+RISE;   // seconds: falling, lying on the ground and getting up again
const SLACK=.7, LATE=150, WET=2, SIT=16, LOOK=.77, LOOSE=.5;   // the server hears of a step a little late, so it is less strict than the page
// somebody is {x,y,z,yaw,f} like in shake.js. null is somebody at a wheel
export const stands=a=>!!a&&!(a.f&(SIT|WET));
// is b in front of a, close enough for a hand or a foot
export const reaches=(a,b,late=false)=>{if(!stands(a)||!stands(b)||Math.abs(a.z-b.z)>.9)return false; const d=Math.hypot(a.x-b.x,a.y-b.y); return d<REACH+(late?SLACK:0)&&(d<.3||sees(a,b,d,late?LOOSE:LOOK))};
// which way b flies: away from a. from the same spot it is where a looks
export const away=(a,b)=>{const x=b.x-a.x, y=b.y-a.y, d=Math.hypot(x,y); return d<.3?[-Math.sin(a.yaw),Math.cos(a.yaw)]:[x/d,y/d]};

// what the server remembers. rest: when somebody may push again. hurt: how many hits somebody has, when the last one was, and when they stand again after a fall
export class Fights{
  constructor(){this.rest=new Map(); this.hurt=new Map()}
  down(id,now){return (this.hurt.get(id)?.up??0)>now}
  // id presses the key, at somebody or into the air, with the right or the left fist or foot. that only counts for the picture. at(id) says where people stand, busy(id) who shakes a hand or pets a cat right now. returns a list of messages for everybody
  want(id,to,{kick,left},at,busy,now){const k=kick?1:0, A=at(id); if(!stands(A)||busy(id)||this.down(id,now)||(this.rest.get(id)??0)>now)return []; this.rest.set(id,now+WAIT[k]-LATE);
    const B=id===to?null:at(to), h=this.hurt.get(to), m={t:'punch',a:id,b:0,kick:!!k,left:!!left,x:0,y:0,fall:false}; if(!reaches(A,B,true)||busy(to)||h?.up&&now<h.up+SAFE)return [m];
    const n=(h&&!h.up&&now-h.t<FORGET?h.n:0)+WORTH[k], fall=n>=FALL, [x,y]=away(A,B); this.hurt.set(to,{n,t:now,up:fall?now+(HIT[k]+DOWN)*1000:0}); return [{...m,b:to,x:+x.toFixed(3),y:+y.toFixed(3),fall}]}
  left(id){this.rest.delete(id); this.hurt.delete(id)}
}
