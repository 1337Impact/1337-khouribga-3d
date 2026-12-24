// The wallet of the visitor. Everybody starts with 20 DH. The browser keeps the balance, so it is the same after a reload and on the next visit.
// It knows nothing about vending machines. Anything in the campus that costs or gives money uses the same few calls:
//   import * as wallet from './wallet.js';
//   if(wallet.pay(4,'Fanta'))give();    // takes the money and says true, or takes nothing and says false
//   wallet.earn(10,'Won a game');       // puts money in
//   wallet.can(4)  wallet.balance()  wallet.money(4)     // enough for 4?  how much is there?  '4 DH'
//   const stop=wallet.on(({balance,change,what})=>{});   // hear about every change. change is 0 when another tab made it
// Amounts are whole dirhams. Only this file reads or writes the key 'wallet' in localStorage.
export const START=20, KEY='wallet', MAX=1e6;
const good=n=>Number.isSafeInteger(n)&&n>=0&&n<=MAX, amount=n=>{if(!good(n)||!n)throw new RangeError(`a price must be a whole number of dirhams above 0, not ${n}`); return n};
let have=START, keeps=true; const ears=new Set();
// what the browser kept, or null if there is nothing or it is damaged. an empty wallet is 0, not null
function kept(){try{const n=JSON.parse(localStorage.getItem(KEY))?.balance; return good(n)?n:null}catch{return null}}
// another tab can have spent something since, so look before every change. if the browser refuses to keep anything, the wallet lives as long as the page
const look=()=>{if(keeps)have=kept()??have; return have};
function set(n,change,what){have=n; try{localStorage.setItem(KEY,JSON.stringify({balance:n})); keeps=true}catch{keeps=false} tell(change,what)}
const tell=(change,what='')=>{for(const f of [...ears])try{f({balance:have,change,what})}catch(e){console.error(e)}};
look();
export const balance=()=>have, can=price=>have>=amount(price), money=n=>`${n} DH`;
export function pay(price,what){amount(price); if(look()<price)return false; set(have-price,-price,what); return true}
export function earn(n,what){amount(n); set(Math.min(MAX,look()+n),n,what); return have}
export function on(f){ears.add(f); return ()=>ears.delete(f)}
globalThis.addEventListener?.('storage',e=>{if(e.key!==KEY)return; const was=have; if(look()!==was)tell(0)});

// ---------------------------------------------------------------- the balance on the screen
let box=null; const move=c=>{if(!box)return; box.classList.remove('pop','no'); void box.offsetWidth; box.classList.add(c)};
export function show(e){box=e; const put=()=>{e.querySelector('b').textContent=money(have)}; put(); on(({change})=>{put(); if(change)move('pop')})}
export const refuse=()=>move('no');   // shake it, for when something costs too much
