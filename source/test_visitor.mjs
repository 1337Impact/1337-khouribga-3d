// the number that tells PostHog who comes back, see posthog.js. runs the file with a made up browser, nothing is sent
import {readFileSync} from 'node:fs'; import vm from 'node:vm';
const code=readFileSync(new URL('posthog.js',import.meta.url),'utf8'), DAY=864e5, T0=Date.UTC(2026,0,1); let bad=0; const ok=(n,c,x='')=>{console.log(c?'ok  ':'FAIL',n,c?'':x); if(!c)bad++};
function open(store,now,{dnt=null,full=false,host='campus.example'}={}){let conf=null;
  const script={parentNode:{insertBefore(){}}}, document={createElement:()=>({}),getElementsByTagName:()=>[script],addEventListener(){}}, w={document,navigator:{doNotTrack:dnt},location:{protocol:'https:',hostname:host},crypto:globalThis.crypto,
    Date:class extends Date{static now(){return now}},localStorage:{getItem:k=>{if(full)throw Error('blocked'); return store[k]??null},setItem:(k,v)=>{if(full)throw Error('blocked'); store[k]=v}},matchMedia:()=>({matches:false}),performance,addEventListener(){},setTimeout(){}};
  w.window=w; vm.runInNewContext(code,w); conf=w.posthog?._i[0]?.[1]; const e=conf?.before_send({event:'x',properties:{a:1}}); const q=w.posthog??[]; return {login:n=>w.watchLogin(n),calls:k=>[...q].filter(x=>x[0]===k),now:()=>conf.before_send({event:'x',properties:{}}).properties.login,conf,id:conf?.bootstrap?.distinctID,p:e?.properties,crash:conf?.before_send({event:'$exception',properties:{$exception_list:['Java object is gone']}})}}
const s={}, a=open(s,T0), b=open(s,T0+6e5), c=open(s,T0+3*DAY), d=open(s,T0+3*DAY+6e5), e=open(s,T0+10*DAY);
ok('the first visit gets a number',/^[0-9a-f-]{36}$/.test(a.id)); ok('and counts as new',a.p.visit_number===1&&a.p.returning===false&&a.p.days_since_first_visit===0&&a.p.days_since_last_visit===null,JSON.stringify(a.p)); ok('the details of the event stay',a.p.a===1);
ok('a reload is the same visit',b.id===a.id&&b.p.visit_number===1&&!b.p.returning); ok('three days later is a second visit',c.id===a.id&&c.p.visit_number===2&&c.p.returning&&c.p.days_since_first_visit===3&&c.p.days_since_last_visit===2,JSON.stringify(c.p));
ok('a reload keeps the days between',d.p.visit_number===2&&d.p.days_since_last_visit===c.p.days_since_last_visit); ok('and a third',e.p.visit_number===3&&e.p.days_since_first_visit===10&&e.p.days_since_last_visit===6,JSON.stringify(e.p));
ok('two browsers get two numbers',open({},T0).id!==a.id);
for(const v of ['nonsense','null','{}','{"id":"someone","first":1,"last":1,"visits":1}']){const t={visitor:v}, r=open(t,T0); ok('broken storage starts again: '+v,/^[0-9a-f-]{36}$/.test(r.id)&&r.p.visit_number===1)}
const n={}, q=open(n,T0,{dnt:'1'}); ok('do not track leaves nothing behind',!q.id&&!('visitor' in n)); const f=open({},T0,{full:true}); ok('without storage the page still counts',!!f.conf&&!f.id&&f.p.a===1&&!('visit_number' in f.p));
const l={}; ok('localhost sends and keeps nothing',!open(l,T0,{host:'localhost'}).conf&&!('visitor' in l)); ok('foreign crashes stay out',a.crash===null);
const k={}, x=open(k,T0); ok('no login at first',x.p.login===null&&!x.calls('setPersonProperties').length); x.login(''); x.login('mwas'); x.login('mwas'); x.login(' aimad '); x.login(''); x.login('mwas');
const sets=x.calls('capture').map(c=>c[2]), last=x.calls('setPersonProperties').at(-1); ok('each new login counts once',JSON.stringify(sets.map(e=>[e.login,e.previous_login,e.login_changes]))==='[["mwas",null,0],["aimad","mwas",1],["mwas","aimad",2]]',JSON.stringify(sets));
ok('the person has the past logins',last[1].login==='mwas'&&last[1].past_logins.join()==='aimad'&&last[1].login_changes===2,JSON.stringify(last)); ok('events carry the login',x.now()==='mwas');
const y=open(k,T0+DAY); ok('it is still there on the next visit',y.p.login==='mwas'&&y.calls('setPersonProperties')[0][1].visits===2); y.login('mwas'); ok('and does not count again',!y.calls('capture').length);
const z={}, o=open(z,T0,{dnt:'1'}); o.login('mwas'); ok('do not track keeps the login out',!o.calls('capture').length&&!('visitor' in z)); open({},T0,{host:'localhost'}).login('mwas');
process.exit(bad?1:0);
