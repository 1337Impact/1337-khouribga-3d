// The security guard at the gates and the cook in the cantine: where they walk, what they say, and who talks to them. This file runs in the page and on the server, like lift.js, so test both after a change.
// Where they are follows from the clock of the server alone, like the cats, so everybody online sees them at the same place. talk.js shows them.
// While somebody talks to one of them, that one stands still for everybody. The server keeps the time each of them lost that way.
// A page never sends words, only the name of a line in TALK. So nobody can put words into their mouths.
export const REACH=2.4, LEAVE=3.4, LONG=45e3, PACE=1.05;   // metres to start a talk and to end it. LONG: milliseconds without an answer until they go on. PACE: metres a second
const W=2**32, SLACK=1.2, mod=(a,m)=>(a%m+m)%m, since=(now,t)=>{const d=mod(now-t,W); return d>W/2?d-W:d};   // times are milliseconds and begin again after 2^32, like in every message of the server
const N=0, S=Math.PI, WEST=Math.PI/2;   // yaw: north is +y, away from the main door

// a round is a list of places: x, y, and for a stop also how long they wait, where they look and what they do. between two stops they walk straight from place to place, so after you move furniture near a round run node test_staff.mjs and test_talk.js
export const STAFF=[
  {id:'guard',name:'Security',call:'the guard',z:0,round:[[22.2,8.55,50,S,'stand'],[25.9,9.1],[26.25,7.5,32,WEST,'stand'],[25.9,9.1],[18.1,8.5,24,S,'stand']]},
  {id:'cook',name:'Cantine',call:'the cook',z:0,round:[[12.5,11,55,S,'stand'],[11.5,11,22,S,'work'],[13.17,11.1],[13.17,15.3],[12.2,15.8],[12,18.2],[9.4,18.2,30,N,'work'],[12,18.2],[12.2,15.8],[13.17,15.3],[13.17,11.1]]}];
const PLAN=STAFF.map(({round})=>{const legs=[]; let t=0; round.forEach(([x,y,wait,yaw,does],k)=>{if(wait){legs.push({t,x,y,yaw,does,long:wait}); t+=wait} const [X,Y]=round[(k+1)%round.length], d=Math.hypot(X-x,Y-y); legs.push({t,x,y,X,Y,yaw:Math.atan2(-(X-x),Y-y),does:'walk',long:d/PACE}); t+=d/PACE}); return {legs,long:t}});
export const period=i=>PLAN[i].long;
const ROUND=PLAN.map(p=>W/Math.round(W/(p.long*1e3)));   // a round in milliseconds of the clock, a hair longer or shorter, so a whole number of them fits into 2^32 and nobody jumps when the clock begins again
// where number i is after u seconds of the round
export function place(i,u){const {legs,long}=PLAN[i], q=mod(u,long); let l=legs[0]; for(const m of legs)if(m.t<=q)l=m; const k=l.X===undefined?0:(q-l.t)/l.long; return {x:l.x+((l.X??l.x)-l.x)*k,y:l.y+((l.Y??l.y)-l.y)*k,z:STAFF[i].z,yaw:l.yaw,does:l.does}}

// ---------------------------------------------------------------- what they say
// a line is [what they say, [answer, next line], ...]. a line without answers ends the talk. every talk begins with hi and ends with bye
const BACK=['Something else','hi'], END=['Thanks, bye','bye'];
export const TALK={
  guard:{
    hi:['Salam, welcome to 1337. What can I do for you?',['Where do I find something?','where'],['Do I need a badge?','badge'],['What can I do here?','fun'],['Nothing, thanks','bye']],
    where:['Tell me what you are looking for.',['The iMacs','macs'],['Something to eat','food'],['The cars','cars'],['The bocal','bocal']],
    macs:['Straight on to the elevator. The clusters are on floors 1, 2 and 3.',BACK,END],
    food:['The cantine is the door on the left as you come in. Say hello to the cook.',BACK,END],
    cars:['Elevator, button P. Take any car you like. Bring it back in one piece.',['And if I do not?','crash'],BACK,END],
    crash:['Then I saw nothing, and you owe me a coffee.',BACK,END],
    bocal:['Floor 3. The man up there is always in a bad mood. You did not hear that from me.',BACK,END],
    badge:['The gates open by themselves. I am here for the style.',['So what do you do all day?','job'],BACK,END],
    job:['I walk to the desk. Then I walk back. Somebody has to do it.',BACK,END],
    fun:['Play chess, drive a car, pet a cat. Some people even write code.',['Where do I play chess?','chess'],['Where are the cats?','cats'],BACK,END],
    chess:['In the playgrounds on floors 1 and 2. Sit down and wait for somebody to join.',BACK,END],
    cats:['Inside, outside, wherever they like. Walk up slowly and they let you pet them.',BACK,END],
    bye:['Have a good day. No running in the hall.']},
  cook:{
    hi:['Hello, hello! Did you eat today?',['What is on the menu?','menu'],['Where do I get a coffee?','coffee'],['How is the job?','job'],['Yes, thanks','bye']],
    menu:['Couscous on Friday. On every other day, a surprise.',['A surprise for me?','surprise'],['Can I have some now?','now'],BACK,END],
    surprise:['For both of us. I decide when I open the fridge.',BACK,END],
    now:['Not yet, it is still on the stove. The snack machine feeds you until then.',['Where is it?','coffee'],BACK,END],
    coffee:['The machines are at the far wall, behind the yellow bar. A hot drink costs 1 DH.',BACK,END],
    job:['One stove and a whole school. You are the programmer, you do the maths.',['Any advice for me?','advice'],['Do cats come in here?','cat'],BACK,END],
    advice:['Eat before you debug. Sleep before you push.',BACK,END],
    cat:['One of them. It knows my hours better than you do.',BACK,END],
    bye:['Come back when you are hungry!']}};
export const line=(i,n)=>typeof n==='string'&&STAFF[i]&&Object.hasOwn(TALK[STAFF[i].id],n)?TALK[STAFF[i].id][n]:null;

// ---------------------------------------------------------------- who stands still
// of each one: late, the milliseconds lost in older talks. from and to: the newest talk, they stand still between the two. who spoke last, and the line n they answered with
const ok=s=>s&&[s.late,s.from,s.to].every(Number.isFinite);
export class Staff{
  constructor(old,now=Date.now(),here=null){this.s=STAFF.map((_,i)=>ok(old?.[i])?{who:0,n:'',...old[i]}:{late:0,from:0,to:0,who:0,n:''}); this.on=new Map(); this.dirty=false   // on: visitor -> whom they talk to
    for(const [i,q] of this.s.entries())if(q.who&&this.busy(i,now)&&(!here||here.has(q.who)))this.on.set(q.who,i)}   // the room may have slept in a talk: only the talk still on, and only for a visitor still here, so leaving or walking away can end it
  // how long number i stood still in the newest talk until now
  still(i,now){const s=this.s[i], all=Math.max(0,since(s.to,s.from)); return Math.max(0,Math.min(all,since(now,s.from)))}
  busy(i,now){const s=this.s[i]; return since(now,s.from)>=0&&since(s.to,now)>0}
  at(i,now){now=mod(now,W); return place(i,(now-this.s[i].late-this.still(i,now))/ROUND[i]*period(i))}
  news(i){const {late,from,to,who,n}=this.s[i]; return {t:'npc',i,late,from,to,who,n}}
  list(){return this.s.map((_,i)=>this.news(i))}
  take(m){if(STAFF[m?.i]&&ok(m))this.s[m.i]={late:m.late,from:m.from,to:m.to,who:m.who??0,n:m.n??''}}   // the page hears it from the server
  // visitor id wants line n of number i. at says where people stand, like in shake.js. every answer is a list of messages for everybody
  want(id,i,n,at,now){now=mod(now,W); const a=at(id); if(!Number.isInteger(i)||!line(i,n)||!a)return []; const p=this.at(i,now); if(Math.hypot(a.x-p.x,a.y-p.y)>LEAVE+SLACK||Math.abs(a.z-p.z)>1.5)return [];
    const out=this.on.has(id)&&this.on.get(id)!==i?this.stop(id,now):[], s=this.s[i]; if(!this.busy(i,now)){for(const [q,k] of this.on)if(k===i)this.on.delete(q); s.late=(s.late+this.still(i,now))%ROUND[i]; s.from=now}
    s.to=mod(now+LONG,W); s.who=id; s.n=n; this.on.set(id,i); this.dirty=true; return [...out,this.news(i)]}
  // the last one who goes sets them free
  stop(id,now){const i=this.on.get(id); if(i===undefined)return []; now=mod(now,W); this.on.delete(id); if([...this.on.values()].includes(i)||!this.busy(i,now))return []; this.s[i].to=now; this.dirty=true; return [this.news(i)]}
  // whoever walks away or drives off ends the talk
  moved(at,now){return [...this.on].flatMap(([id,i])=>{const a=at(id), p=this.at(i,now); return !a||Math.hypot(a.x-p.x,a.y-p.y)>LEAVE+SLACK||Math.abs(a.z-p.z)>1.5?this.stop(id,now):[]})}
}
