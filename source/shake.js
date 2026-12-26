// The rules of a handshake: who may offer a hand to whom, who answers and how long it lasts. This file runs in the page and on the server, like lift.js, so test both after a change.
// greet.js shows it in the page and people.js moves the arm. The server keeps the offers, so two people always agree whether they shake hands.
export const REACH=2, ASK=10e3, LONG=3400, REST=20e3;   // metres. then milliseconds: how long a hand stays out, how long a handshake takes, and how long you leave somebody alone who said no
const SLACK=.7, WET=2, SIT=16, LOOK=.77, LOOSE=.5;      // the server hears of a step a little late, so it is less strict than the page
// somebody is {x,y,z,yaw,f}, with f like the last byte of a position in crowd.js. null is somebody at a wheel
export const sees=(a,b,d,cos)=>(-Math.sin(a.yaw)*(b.x-a.x)+Math.cos(a.yaw)*(b.y-a.y))>=d*cos;
export const close=(a,b,more=0)=>!!a&&!!b&&!((a.f|b.f)&(SIT|WET))&&Math.abs(a.z-b.z)<.6&&Math.hypot(a.x-b.x,a.y-b.y)<REACH+more;
// close, and each of them looks at the other one
export const facing=(a,b,late=false)=>{if(!close(a,b,late?SLACK:0))return false; const d=Math.hypot(a.x-b.x,a.y-b.y), cos=late?LOOSE:LOOK; return d>.2&&sees(a,b,d,cos)&&sees(b,a,d,cos)};

// what the server remembers. every answer is a list of messages for everybody in the room. a offered the hand, b answers. s: ask, yes, no, or off when the offer is over
export class Hands{
  constructor(){this.open=[]; this.on=[]; this.no=new Map()}
  tidy(now){this.open=this.open.filter(o=>now-o.t<ASK); this.on=this.on.filter(o=>now-o.t<LONG); for(const [k,t] of this.no)if(now-t>REST)this.no.delete(k)}
  // tidy() runs only when somebody asks for something, so a handshake that is over can still be in the list
  busy(id,now){return this.on.some(o=>(o.a===id||o.b===id)&&now-o.t<LONG)}
  end(f,but){const out=this.open.filter(o=>f(o)&&o!==but).map(o=>msg(o,'off')); this.open=this.open.filter(o=>!f(o)); return out}
  // id presses E for somebody. at(id) says where people stand. whoever already has an offer from that person says yes with it, also when both press at the same moment
  want(id,to,at,now){this.tidy(now); if(id===to||this.busy(id,now)||this.busy(to,now))return []; const A=at(id), B=at(to), o=this.open.find(o=>o.a===to&&o.b===id);
    if(o){if(!close(A,B,SLACK))return []; const rest=this.end(q=>[q.a,q.b].some(i=>i===id||i===to),o); this.on.push({a:to,b:id,t:now}); return [...rest,msg(o,'yes')]}
    if(!facing(A,B,true)||this.no.has(to+'>'+id)||this.open.some(o=>o.a===id&&o.b===to))return []; const n={a:id,b:to,t:now}, rest=this.end(o=>o.a===id); this.open.push(n); return [...rest,msg(n,'ask')]}
  // id does not want to: a no to an offer, or the own hand goes down again
  stop(id,to,now){this.tidy(now); const o=this.open.find(o=>o.a===to&&o.b===id); if(!o)return this.end(o=>o.a===id&&o.b===to); this.open=this.open.filter(q=>q!==o); this.no.set(id+'>'+to,now); return [msg(o,'no')]}
  // somebody moved. whoever walks away, sits down or drives off ends the offer
  moved(at,now){if(!this.open.length)return []; this.tidy(now); return this.end(o=>!close(at(o.a),at(o.b),SLACK))}
  left(id){this.open=this.open.filter(o=>o.a!==id&&o.b!==id); this.on=this.on.filter(o=>o.a!==id&&o.b!==id); for(const k of this.no.keys())if(k.split('>').includes(String(id)))this.no.delete(k)}
}
const msg=(o,s)=>({t:'shake',s,a:o.a,b:o.b});
