// node test_wallet.js   checks the wallet of the page by itself, without a browser: alone as in a file on your disk, and with a server that answers late or not at all. takes a second
const ok=(what,yes)=>{console.log(`${yes?'ok   ':'FAIL '}${what}`); if(!yes)process.exitCode=1}; let n=0;
const store=(o={},full=false)=>({o,getItem:k=>o[k]??null,setItem(k,v){if(full)throw new Error('full'); o[k]=v}}), fresh=async s=>{globalThis.localStorage=s; return import('./wallet.js?'+n++)}, throws=f=>{try{f();return false}catch{return true}};
(async()=>{const hears={}; globalThis.addEventListener=(k,f)=>{(hears[k]??=[]).push(f)};
  // alone
  let s=store(), w=await fresh(s); ok('a new visitor has 1,000 DH',w.balance()===1000&&w.ready()&&w.money(w.balance())==='1,000 DH');
  const log=[], stop=w.on(e=>log.push(e)); ok('paying takes the price',w.pay(4,'Fanta')&&w.balance()===996); ok('listeners hear what happened',log.length===1&&log[0].balance===996&&log[0].change===-4&&log[0].what==='Fanta');
  w=await fresh(s); ok('the balance is the same after a reload',w.balance()===996);
  ok('too expensive takes nothing',!w.pay(997)&&w.balance()===996); ok('you can spend the last dirham',w.can(996)&&w.pay(996)&&w.balance()===0&&!w.can(1)); w=await fresh(s); ok('an empty wallet stays empty after a reload',w.balance()===0);
  ok('earning adds',w.earn(5)===5&&(await fresh(s)).balance()===5); stop(); const heard=log.length; w.earn(1); ok('a stopped listener is quiet',log.length===heard);
  ok('strange amounts are refused',[0,-3,1.5,NaN,Infinity,'4',undefined].every(v=>throws(()=>w.pay(v))&&throws(()=>w.earn(v)))&&w.balance()===6);
  for(const bad of ['nonsense','null','7','{}','{"balance":-5}','{"balance":"9"}','{"balance":1.5}','{"balance":1e9}'])ok('damaged: '+bad,(await fresh(store({wallet:bad}))).balance()===1000);
  s=store(); const a=await fresh(s), b=await fresh(s), seen=[]; b.on(e=>seen.push(e)); a.pay(998); ok('two tabs cannot spend the same money',!b.pay(4)&&b.balance()===2); a.earn(3); hears.storage.forEach(f=>f({key:'wallet'})); ok('the other tab hears about it',seen.at(-1)?.balance===5&&seen.at(-1).change===0);
  const c=await fresh(store({},true)); ok('without storage it works until you leave',c.pay(4)&&c.balance()===996&&c.pay(4)&&c.balance()===992);
  const d=await fresh({getItem(){throw 1},setItem(){throw 1}}); ok('blocked storage does not break it',d.pay(1000)&&!d.pay(1)&&d.balance()===0);
  const e=await fresh(store()), oops=console.error; console.error=()=>{}; e.on(()=>{throw new Error('broken')}); let after=0; e.on(()=>after++); ok('a broken listener does not stop a payment',e.pay(2)&&e.balance()===998&&after===1); console.error=oops;
  // with a server
  globalThis.location={protocol:'https:'}; globalThis.requestAnimationFrame=()=>0; globalThis.cancelAnimationFrame=()=>{}; globalThis.document={hidden:true};
  const S=(x={})=>({day:'2026-12-26',mac:0,chess:0,visit:'',tour:0,...x}); s=store({wallet:'{"balance":7}'}); w=await fresh(s); let sent=[], prizes=[]; w.link({send:m=>sent.push(m)}); w.rewards(r=>prizes.push(r)); const text={textContent:''}; w.show({querySelector:()=>text,classList:{toggle(){},add(){},remove(){}}});
  ok('the old wallet is gone, and before the server answers nobody can pay',w.balance()===0&&!w.ready()&&!w.pay(4,'Fanta','fanta')&&!sent.length); const key=w.key(); ok('the browser has a secret and keeps it',/^[0-9a-f]{32}$/.test(key)&&JSON.parse(s.o.wallet).key===key&&(await fresh(s)).key()===key); ok('only the server gives money',throws(()=>w.earn(5)));
  w.news({t:'purse',dh:1000,s:S(),paid:[['start',1000]]}); ok('the scholarship is there, but the screen waits for the coins',w.balance()===1000&&w.ready()&&text.textContent==='0 DH'&&prizes.length===1&&prizes[0].why==='start'); w.release(1000); ok('then the screen shows it',text.textContent==='1,000 DH');
  ok('a payment counts at once and asks the server',w.pay(4,'Fanta','fanta')&&w.balance()===996&&JSON.stringify(sent)==='[{"t":"buy","item":"fanta","q":1}]'); w.pay(2,'Ciel water','ciel'); w.news({t:'bought',q:1,ok:true,dh:996}); ok('an early answer does not give back what is still on its way',w.balance()===994); w.news({t:'bought',q:2,ok:true,dh:994}); ok('the server agrees',w.balance()===994);
  w.pay(4,'Fanta','fanta'); w.news({t:'bought',q:3,ok:false,dh:1}); ok('when it says no the server is right',w.balance()===1); w.pay(1,'Espresso','espresso'); w.news({t:'bought',q:4,ok:false}); ok('without a database the money comes back',w.balance()===1);
  w.news({t:'paid',why:'win',n:100,dh:101,s:S({chess:1})}); ok('a reward waits too',w.balance()===101&&text.textContent==='1 DH'&&prizes.at(-1).n===100&&w.tasks().chess===1); w.release(100); ok('and arrives',text.textContent==='101 DH');
  w.lost(); ok('without a connection you see your money but cannot spend it',w.balance()===101&&!w.ready()&&!w.pay(1,'Espresso','espresso')); w=await fresh(s); ok('also after a reload',w.balance()===101&&!w.ready()); w.link({send(){}}); w.news({t:'purse',dh:null}); ok('a server without a database',!w.ready()&&w.balance()===101); w.news({t:'purse',dh:50,s:S(),paid:[]}); ok('the server knows better',w.balance()===50&&w.ready());
  const got=[], stopBuy=w.bought((id,ok,q)=>got.push([id,ok,q]));
  w.pay(4,'Fanta','fanta'); w.news({t:'bought',q:1,ok:true,dh:46}); ok('the buyer hears when the server took the money',got.length===1&&got[0].join()==='fanta,true,1'&&w.balance()===46);
  w.pay(1,'Espresso','espresso'); w.news({t:'bought',q:2,ok:false,dh:46}); ok('and when it did not',got.length===2&&got[1].join()==='espresso,false,2'&&w.balance()===46);
  w.pay(1,'Espresso','espresso'); w.lost(); ok('a pending purchase is told no when the line drops',got.length===3&&got[2].join()==='espresso,false,3'&&w.balance()===45);
  w.news({t:'purse',dh:44,s:S(),paid:[]}); w.news({t:'bought',q:3,ok:true,dh:44}); ok('an answer nobody asked for is ignored',got.length===3&&w.balance()===44);
  stopBuy(); w.pay(1,'Espresso','espresso'); w.news({t:'bought',q:4,ok:true,dh:43}); ok('a stopped buyer is quiet',got.length===3&&w.balance()===43)})();
