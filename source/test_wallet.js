// node test_wallet.js   checks the wallet by itself, without a browser. takes a second
const ok=(what,yes)=>{console.log(`${yes?'ok   ':'FAIL '}${what}`); if(!yes)process.exitCode=1}; let n=0;
const store=(o={},full=false)=>({o,getItem:k=>o[k]??null,setItem(k,v){if(full)throw new Error('full'); o[k]=v}}), fresh=async s=>{globalThis.localStorage=s; return import('./wallet.js?'+n++)}, throws=f=>{try{f();return false}catch{return true}};
(async()=>{const hears={}; globalThis.addEventListener=(k,f)=>{(hears[k]??=[]).push(f)};
  let s=store(), w=await fresh(s); ok('a new visitor has 20 DH',w.balance()===20&&w.money(w.balance())==='20 DH');
  const log=[], stop=w.on(e=>log.push(e)); ok('paying takes the price',w.pay(4,'Fanta')&&w.balance()===16); ok('listeners hear what happened',log.length===1&&log[0].balance===16&&log[0].change===-4&&log[0].what==='Fanta');
  w=await fresh(s); ok('the balance is the same after a reload',w.balance()===16);
  ok('too expensive takes nothing',!w.pay(17)&&w.balance()===16); ok('you can spend the last dirham',w.can(16)&&w.pay(16)&&w.balance()===0&&!w.can(1)); w=await fresh(s); ok('an empty wallet stays empty after a reload',w.balance()===0);
  ok('earning adds',w.earn(5)===5&&(await fresh(s)).balance()===5); stop(); const heard=log.length; w.earn(1); ok('a stopped listener is quiet',log.length===heard);
  ok('strange amounts are refused',[0,-3,1.5,NaN,Infinity,'4',undefined].every(v=>throws(()=>w.pay(v))&&throws(()=>w.earn(v)))&&w.balance()===6);
  for(const bad of ['nonsense','null','{}','{"balance":-5}','{"balance":"9"}','{"balance":1.5}','{"balance":1e9}'])ok('damaged: '+bad,(await fresh(store({wallet:bad}))).balance()===20);
  s=store(); const a=await fresh(s), b=await fresh(s), seen=[]; b.on(e=>seen.push(e)); a.pay(18); ok('two tabs cannot spend the same money',!b.pay(4)&&b.balance()===2); a.earn(3); hears.storage.forEach(f=>f({key:'wallet'})); ok('the other tab hears about it',seen.at(-1)?.balance===5&&seen.at(-1).change===0);
  const c=await fresh(store({},true)); ok('without storage it works until you leave',c.pay(4)&&c.balance()===16&&c.pay(4)&&c.balance()===12);
  const d=await fresh({getItem(){throw 1},setItem(){throw 1}}); ok('blocked storage does not break it',d.pay(20)&&!d.pay(1)&&d.balance()===0);
  const e=await fresh(store()); console.error=()=>{}; e.on(()=>{throw new Error('broken')}); let after=0; e.on(()=>after++); ok('a broken listener does not stop a payment',e.pay(2)&&e.balance()===18&&after===1)})();
