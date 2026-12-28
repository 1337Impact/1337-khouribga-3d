// The wallet of the visitor. Everybody starts with 1,000 DH, see bank.js for what the tasks pay. The server keeps the balance in a database, and this file shows it and asks for every change.
// Anything in the campus that costs or gives money uses the same few calls:
//   import * as wallet from './wallet.js';
//   if(wallet.pay(4,'Fanta','fanta'))give();    // takes the money and says true, or takes nothing and says false. the last word is the id in items.json, because the server looks up the price itself
//   more goes to the server too, as with the first song of a disco, see booth.js
//   wallet.ready()                       // false while the server is away. then you still see your last balance, but cannot spend it
//   wallet.can(4)  wallet.balance()  wallet.money(4)     // enough for 4?  how much is there?  '4 DH'
//   const stop=wallet.on(({balance,change,what})=>{});   // hear about every change. change is 0 when it did not happen here
//   wallet.rewards(r=>{})                // hear about money for a task, see reward.js. the balance on the screen waits until release() lets the money in
// Amounts are whole dirhams. Only this file reads or writes the key 'wallet' in localStorage: a secret that opens the wallet on the server, and the last balance. Never send the secret anywhere but in hello.
// In a file on your disk, as in the tests, there is no server. Then the browser keeps the balance alone, and earn() puts money in.
import {START,MAX} from './bank.js';
export {START,MAX};
export const KEY='wallet';
const good=n=>Number.isSafeInteger(n)&&n>=0&&n<=MAX, amount=n=>{if(!good(n)||!n)throw new RangeError(`a price must be a whole number of dirhams above 0, not ${n}`); return n};
const alone=!/^https?:$/.test(globalThis.location?.protocol??'');
let have=alone?START:0, keeps=true, id='', line=null, on_=alone, count=0, held=0, about=null, prize=null; const ears=new Set(), asked=new Map();
// what the browser kept. an empty wallet is 0, and null means there is nothing or it is damaged
function kept(){try{const k=JSON.parse(localStorage.getItem(KEY)); return k&&typeof k==='object'?{n:good(k.balance)?k.balance:null,id:/^[0-9a-f]{32}$/.test(k.key)?k.key:''}:{n:null,id:''}}catch{return {n:null,id:''}}}
// another tab can have spent something since, so look before every change. if the browser refuses to keep anything, the wallet lives as long as the page
const look=()=>{if(keeps&&alone)have=kept().n??have; return have};
function save(){try{localStorage.setItem(KEY,JSON.stringify(alone?{balance:have}:{key:id,balance:have})); keeps=true}catch{keeps=false}}
function set(n,change,what){have=n; save(); tell(change,what)}
const tell=(change,what='')=>{for(const f of [...ears])try{f({balance:have,change,what})}catch(e){console.error(e)}};
{const k=kept(); if(alone)have=k.n??START; else{id=k.id; have=id?k.n??0:0}}   // the money of the old wallet without a secret is gone. everybody begins again with the scholarship
export const balance=()=>have, can=price=>have>=amount(price), money=n=>`${n.toLocaleString('en-US')} DH`, ready=()=>on_, tasks=()=>about;
export function pay(price,what,item,more){amount(price); if(!on_||look()<price)return false; if(!alone){asked.set(++count,{price,item}); line.send({...more,t:'buy',item,q:count})} set(have-price,-price,what); return true}
export function earn(n,what){amount(n); if(!alone)throw new Error('only the server gives money'); set(Math.min(MAX,look()+n),n,what); return have}
export function on(f){ears.add(f); return ()=>ears.delete(f)}
export const rewards=f=>{prize=f};
export const local=()=>alone;   // no server (a file on disk): the page keeps the money itself
const paid=new Set(), heard=(item,ok,q)=>{for(const f of [...paid])try{f(item,ok,q)}catch(e){console.error(e)}};
export const bought=f=>{paid.add(f); return ()=>paid.delete(f)};   // hear the answer to each ask: (item, ok, q)
export const ticket=()=>count;   // the q of the last ask
globalThis.addEventListener?.('storage',e=>{if(e.key!==KEY)return; const was=have, k=kept(); if(alone)look(); else if(k.id===id&&k.n!==null&&!asked.size)have=k.n; if(have!==was)tell(0)});

// ---------------------------------------------------------------- the line to the server. crowd.js opens it and hands over the news
export const link=l=>{line=l};
// the secret of this browser. it makes one on the first visit
export function key(){if(!id){id=kept().id||Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join(''); save()} return id}
export function lost(){if(alone)return; on_=false; for(const [q,a] of asked)heard(a.item,false,q); asked.clear(); tell(0)}
// what the server says, less what it has not heard yet
function truth(dh,change=0,what=''){let open=0; for(const a of asked.values())open+=a.price; const n=Math.max(0,dh-open); if(n!==have||change)set(n,change,what)}
const reward=(why,n,more)=>{held+=n; return ()=>{if(prize)prize({why,n,...more}); else release(n)}};
export function news(m){
  if(m.t==='purse'){asked.clear(); on_=good(m.dh); if(!on_)return tell(0); about=m.s; const go=m.paid.map(([why,n])=>reward(why,n,{s:m.s})); truth(m.dh); tell(0); go.forEach(f=>f())}
  else if(m.t==='dh'){if(good(m.dh))truth(m.dh)}
  else if(m.t==='paid'){if(m.s)about=m.s; const go=reward(m.why,m.n,m); truth(m.dh,m.n,m.why); go()}
  else if(m.t==='bought'){const a=asked.get(m.q), price=a?a.price:0; asked.delete(m.q); if(good(m.dh))truth(m.dh); else if(!m.ok)set(have+price,0,''); if(!m.ok)refuse(); if(a)heard(a.item,m.ok===true,m.q)}}

// ---------------------------------------------------------------- the balance on the screen. it counts up or down to what it should be
let box=null, seen=null, from=0, since=0, long=0, frame=0; const move=c=>{if(!box)return; box.classList.remove('pop','no'); void box.offsetWidth; box.classList.add(c)};
const goal=()=>Math.max(0,have-held), still=()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches, write=n=>{seen=n; box.querySelector('b').textContent=money(n)};
function roll(ms){if(!box)return; cancelAnimationFrame(frame); if(!ms||seen===null||still()||document.hidden)return write(goal()); from=seen; since=performance.now(); long=ms; count_()}
function count_(){const k=Math.min(1,(performance.now()-since)/long), e=1-(1-k)**3; write(Math.round(from+(goal()-from)*e)); if(k<1)frame=requestAnimationFrame(count_)}
export function show(e){box=e; const put=()=>{e.classList.toggle('off',!on_); if(goal()!==seen)roll(seen===null?0:260)}; put(); on(({change})=>{put(); if(change<0)move('pop')})}
// the money of a reward arrives on the screen now, and the number takes ms to get there
export function release(n,ms=0){held=Math.max(0,held-n); if(ms)move('pop'); roll(ms)}
export const refuse=()=>move('no');   // shake it, for when something costs too much
