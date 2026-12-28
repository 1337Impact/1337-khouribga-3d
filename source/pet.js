// The rules of petting a cat: who may, how long it lasts, and the times of every part of it. This file runs in the page and on the server, like lift.js, so test both after a change.
// stroke.js shows it in the page, people.js moves the body and cats.js the cat. The server only keeps who pets which cat since when, so everybody sees the hand and the cat in the same moment.
import CAT from './cats/cats.json' with {type:'json'};
export const REACH=1.9, WALK=1.5, DOWN=1.25, UP=1, LONG=40, HALT=.7, STROKE=2.6, CATS=CAT.length;   // the cats of cats/cats.json, the same list cats.js walks. metres to the cat. then seconds: the few steps to the cat take WALK at most, then the time to go down on one knee and up again, how long it lasts at most, how fast a cat stops, and one stroke from the head to the tail and back
const FAR=2.6, WET=2, SIT=16, num=(v,m)=>Number.isFinite(v)&&Math.abs(v)<=m;
// one petting: who, which cat, when it began, how late the cat was, how far it stands beside its round, where it looks, from which side the person comes and how long the steps to it take
const read=(id,o,now)=>{const {i,late,off,yaw,side,walk}=o??{}; return Number.isInteger(i)&&i>=0&&i<CATS&&num(late,1e4)&&Array.isArray(off)&&off.length===2&&off.every(v=>num(v,3))&&num(yaw,10)&&num(side,10)&&num(walk,WALK)&&walk>=0?{id,i,t:now,late,off:[off[0],off[1]],yaw,side,walk}:null};
export class Pets{
  constructor(){this.on=[]}
  tidy(now){this.on=this.on.filter(p=>now-p.t<LONG*1000)}
  has(id,now){return this.on.some(p=>p.id===id&&now-p.t<LONG*1000)}
  // id presses E beside a cat. at says where people stand, like in shake.js. every answer is a list of messages for everybody
  want(id,o,at,now){this.tidy(now); const p=read(id,o,now), a=at(id); if(!p||!a||a.f&(SIT|WET)||this.on.some(q=>q.id===id||q.i===p.i))return []; this.on.push({...p,from:[a.x,a.y,a.z]}); return [msg(p)]}
  // a room that slept forgot who pets whom, so it passes this on in any case
  stop(id){this.on=this.on.filter(p=>p.id!==id); return [{t:'pet',s:'off',id}]}
  // whoever walks away, sits down or drives off lets go of the cat
  moved(at,now){if(!this.on.length)return []; this.tidy(now); return this.on.filter(p=>{const a=at(p.id); return !a||a.f&(SIT|WET)||Math.hypot(a.x-p.from[0],a.y-p.from[1])>FAR||Math.abs(a.z-p.from[2])>1}).flatMap(p=>this.stop(p.id))}
  // in disco mode the cats dance and nobody can pet them
  clear(){return this.on.flatMap(p=>this.stop(p.id))}
  left(id){this.on=this.on.filter(p=>p.id!==id)}
  list(now,clock){this.tidy(now); return this.on.map(p=>msg(p,clock-(now-p.t)))}
}
const msg=({from,...p},t=p.t)=>({...p,t:'pet',s:'on',at:((t%2**32)+2**32)%2**32});
// how far somebody is on one knee, from 0 to 1, after u seconds. out: how many seconds ago they stopped, or null
export const knee=(p,u,out)=>{const k=v=>Math.max(0,Math.min(1,(v-p.walk)/DOWN)); return out===null?k(u):Math.max(0,k(u-out)-out/UP)};
// where in a stroke the hand is, from 0 to 1. it starts on the head when the knee is down
export const stroke=(p,u)=>(((u-p.walk-DOWN)/STROKE)%1+1)%1;
