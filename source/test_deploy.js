// Right after a deploy a server of Cloudflare can still miss a new file. It sends the page instead and keeps that under the address of the file, and so does the browser.
// This server does the same with the program, the first pack and the furniture. The page still has to load, also when the wrong answer stays for a while, and has to say so when nothing helps.
// It opens out/site, so run bash pack2.sh --page first. node test_deploy.js
const {chromium}=require('playwright'), http=require('http'), fs=require('fs'), path=require('path');
const S=process.env.SITE||path.join(__dirname,'out/site'), TYPE={html:'text/html; charset=utf-8',js:'application/javascript',avif:'image/avif',mp3:'audio/mpeg',woff2:'font/woff2',jpg:'image/jpeg'};
let fail=0; const ok=(what,good,more='')=>{console.log(`${good?'ok  ':'FAIL'} ${what}${more&&' '+more}`); if(!good)fail++};
// bad says which addresses get the page instead of the file
const serve=bad=>new Promise(go=>{const log=[], s=http.createServer((q,a)=>{const [p,ask]=q.url.split('?'), f=path.join(S,p==='/'?'index.html':path.normalize(p)); if(p.startsWith('/a/'))log.push([p,!!ask]);
  const page=p.startsWith('/a/')&&(bad(p,!!ask,log)||!fs.existsSync(f)); if(!page&&!fs.existsSync(f)){a.writeHead(404); return a.end()}
  a.writeHead(200,{'Content-Type':page?TYPE.html:TYPE[f.split('.').pop()]??'application/octet-stream','X-Content-Type-Options':'nosniff',...p.startsWith('/a/')&&{'Cache-Control':'public, max-age=31536000, immutable'}}); a.end(fs.readFileSync(page?path.join(S,'index.html'):f))}).listen(0,'127.0.0.1',()=>go({s,log,at:`http://127.0.0.1:${s.address().port}/`}))});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const open=async(at,...more)=>{const p=await (await b.newContext({viewport:{width:320,height:200}})).newPage(); await p.routeWebSocket(/.*/,()=>{}); await p.goto(at,{waitUntil:'commit'}); return p};
  const kept=async()=>{   // the wrong answer lies in the caches for good. only another address helps
    const {s,log,at}=await serve((p,ask)=>/\/(app|core|furn)\./.test(p)&&!ask), p=await open(at), up=await p.waitForFunction(()=>window.T?.ready,null,{timeout:60000}).then(()=>true,()=>false);
    ok('the campus loads although the program and the first pack were wrong',up,await p.evaluate(()=>window.LOAD?.step)); const n=k=>log.filter(([p,ask])=>p.includes(`/${k}.`)&&ask).length; ok('the program came from another address, once',n('app')===1,String(n('app'))); ok('so did the first pack',n('core')===1,String(n('core')));
    ok('and the furniture',up&&await p.waitForFunction(()=>window.T.furnished,null,{timeout:60000}).then(()=>true,()=>false)); s.close(); s.closeAllConnections()};
  const slow=async()=>{   // the server gets the new program only after a while
    const {s,log,at}=await serve((p,ask,log)=>/\/app\./.test(p)&&log.filter(l=>/\/app\./.test(l[0])).length<4), p=await open(at); ok('it keeps asking until the program is there',await p.waitForFunction(()=>window.T,null,{timeout:30000}).then(()=>true,()=>false),log.filter(l=>/\/app\./.test(l[0])).length+' times'); s.close(); s.closeAllConnections()};
  const never=async()=>{const {s,at}=await serve(p=>/\/app\./.test(p)), p=await open(at); ok('it says so when the program never comes',await p.waitForFunction(()=>document.querySelector('#load')?.classList.contains('fail'),null,{timeout:45000}).then(()=>true,()=>false),await p.evaluate(()=>document.querySelector('#say').textContent)); s.close(); s.closeAllConnections()};
  await Promise.all([kept(),slow(),never()]); await b.close(); console.log(fail?fail+' problems':'all fine'); process.exit(fail?1:0)})();
