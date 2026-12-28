// node test_lost.js   takes the graphics card away at bad moments, like a phone does, and checks that the picture comes back. it also counts the graphics memory of a phone
// node test_lost.js walk   runs one part only: walk, night, pc, load, stream or none. a picture of every step goes to out/lost_*.jpg
const {loadPlaywright,startSiteServer,launchBrowser,campusUrl}=require('./test_lib.js'), {devices}=loadPlaywright(), PART=process.argv[2], SHOTS=process.env.SHOTS==='1'; let bad=0, srv; const ok=(what,yes,more='')=>{console.log(`${yes?'ok   ':'FAIL '}${what} ${more}`); if(!yes)bad++};
// counts what the page puts on the graphics card, and hands the card to the test as X
const HOOK=()=>{const get=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(k,...a){const r=get.call(this,k,...a); if(this.id==='c'&&r)window.X=r.getExtension('WEBGL_lose_context')??window.X; return r};
  const P=WebGL2RenderingContext.prototype, M=window.MEM={all:new Map(),get now(){let s=0; for(const v of this.all.values())s+=v; return Math.round(s/2**20)}}, cur={}; let unit=0, rb=null; const big={0x881A:8,0x8814:16,0x8229:1,0x822D:2,0x822B:2,0x8CAD:8,0x81A5:2}, B=f=>big[f]??4, slot=t=>unit+':'+(t>=0x8515&&t<=0x851A?0x8513:t);
  const on=(n,f)=>{const o=P[n]; P[n]=function(...a){f(a); return o.apply(this,a)}}, put=(x,v)=>x&&M.all.set(x,v);
  on('activeTexture',a=>unit=a[0]); on('bindTexture',a=>cur[slot(a[0])]=a[1]); on('bindRenderbuffer',a=>rb=a[1]);
  on('texStorage2D',([t,l,f,w,h])=>{let s=0; for(let i=0;i<l;i++)s+=Math.max(1,w>>i)*Math.max(1,h>>i); put(cur[slot(t)],s*B(f)*(t===0x8513?6:1))}); on('texImage2D',a=>{if(a.length>8&&!a[1])put(cur[slot(a[0])],a[3]*a[4]*B(a[2])*(a[0]===0xDE1?1:6))});
  on('renderbufferStorage',([,f,w,h])=>put(rb,w*h*B(f))); on('renderbufferStorageMultisample',([,s,f,w,h])=>put(rb,s*w*h*B(f))); on('deleteTexture',a=>M.all.delete(a[0])); on('deleteRenderbuffer',a=>M.all.delete(a[0]));
  addEventListener('webglcontextlost',()=>M.all.clear(),true)};
const NONE=()=>{const get=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(k,...a){return /webgl/.test(k)?null:get.call(this,k,...a)}};
async function visit(b,name,phone,hook=HOOK){const c=await b.newContext(phone?{...devices['iPhone 13'],defaultBrowserType:undefined,deviceScaleFactor:1}:{viewport:{width:480,height:300}}), p=await c.newPage(), errors=[]; p.setDefaultTimeout(100000); p.on('pageerror',e=>errors.push(e.message)); p.on('console',m=>/no picture|detached|Uncaught/.test(m.text())&&errors.push(m.text())); await p.addInitScript(hook); await p.goto(campusUrl(srv.url,{fast:false,time:'12:00'}));
  // the menu stops the picture, so the rest arrives fast on a computer without a graphics card
  return {c,p,errors,ready:()=>p.waitForFunction('window.T?.ready').then(()=>p.evaluate('T.go();T.stop()')),full:()=>p.waitForFunction('T.full&&T.garage'),
    lose:async(wait=400)=>{await p.evaluate('X.loseContext()'); await p.waitForTimeout(wait); await p.evaluate('X.restoreContext()')}, back:()=>p.waitForFunction(()=>document.querySelector('#lost').hidden&&!T.R.getContext().isContextLost()),
    // a small copy of what you see from one point
    look:async(at,n)=>{const [url,px]=await p.evaluate(([at,shots])=>{T.pause=true; T.view(...at); T.view(...at); const c=document.createElement('canvas'); c.width=48; c.height=48; const g=c.getContext('2d'); g.drawImage(T.R.domElement,0,0,48,48); const url=shots?T.R.domElement.toDataURL('image/jpeg'):''; T.pause=false; return [url,[...g.getImageData(0,0,48,48).data]]},[at,SHOTS]); if(url)require('fs').writeFileSync(`${__dirname}/out/lost_${name}_${n}.jpg`,Buffer.from(url.split(',')[1],'base64')); return px}}}
const off=(a,b)=>a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)/a.length*4/3, POOL=[14,-46,7,-10,2], HALL=[21.5,3,1.7,0,0];
// the picture has to look as before. water, leaves and light move a little, and a phone loses its mirrors
async function same(v,was,n,most){for(const [k,at] of [['pool',POOL],['hall',HALL]]){const d=off(was[k],await v.look(at,k+n)); ok(`${n}. the picture of the ${k} is back`,d<most,`off by ${d.toFixed(1)} of 255`)}}
const PARTS={
  async walk(b){const v=await visit(b,'walk',true); try{await v.ready(); await v.full(); const was={pool:await v.look(POOL,'pool0'),hall:await v.look(HALL,'hall0')};
    // A poisoned environment can leave both the original and restored frames equally black.
    const finite=await v.p.evaluate(()=>{
      const R=T.R, gl=R.getContext(), previous=R.getRenderTarget();
      try{
        for(const target of Object.values(T.envs)){
          const {width,height}=target, pixels=new Float32Array(width*height*4);
          R.setRenderTarget(target);
          gl.readPixels(0,0,width,height,gl.RGBA,gl.FLOAT,pixels);
          if(!pixels.some(x=>x>0)||!pixels.every(Number.isFinite))return false;
        }
        return Object.keys(T.envs).length>0;
      }finally{R.setRenderTarget(previous)}
    });
    ok('phone environment maps contain finite light values',finite);
    const m=await v.p.evaluate(()=>{for(const z of ['cantine','l0','a1','b1','roof']){const [,x,y,h]=T.ZONES.find(q=>q[0]===z); T.view(x,y,h,0,0)} return [MEM.now,Object.keys(T.envs).length]}); ok('a phone holds less than 330 MB',m[0]<330,`${m[0]} MB`); ok('a phone keeps only a few surroundings',m[1]<7,m[1]);
    for(const n of [1,2]){await v.lose(); await v.back(); await v.p.waitForTimeout(n===1?2500:500); await same(v,was,n,n===1?9:14)} ok('a walk without errors',!v.errors.length,v.errors.slice(0,3).join(' | '))}finally{await v.c.close()}},
  // the page closes a full picture once the graphics card has it, and then its width is 0. a phone that switches to its own night holds the light of the day and of the night together only for a moment
  // the first click opens the box for the time of day, the second one chooses, see view.js
  async night(b){const v=await visit(b,'night',true), light=k=>v.p.evaluate(k=>['0','site','town'].map(n=>!T.pic(k+':'+n).image.width),k), all=w=>w.every(Boolean), pick=m=>v.p.evaluate(m=>{document.querySelector('#mood .now').click(); document.querySelector(`#mood [data-m=${m}]`).click()},m); try{await v.ready(); await v.full(); const day=await v.p.evaluate('MEM.now'); await pick('night'); await v.p.waitForFunction(()=>T.sky.hour===21&&!T.sky.now.sun&&T.sky.wished()===null);
    const peak=await v.p.evaluate('MEM.now'); ok('day and night together stay under 330 MB',peak<330,`${peak} MB`); ok('the full light of the night is there',all(await light('night')),await light('night')); await v.p.evaluate(()=>T.evictLights()); await v.p.waitForFunction(()=>T.pic('light:site').image.width>0,null,{timeout:50000}); await v.p.waitForTimeout(500); const m=await v.p.evaluate('MEM.now'); ok('the light of the day makes room again',m<330&&m<day+30,`${day} MB by day, ${m} MB at night`);
    const was={pool:await v.look(POOL,'pool0'),hall:await v.look(HALL,'hall0')}; await v.lose(); await v.back(); await v.p.waitForFunction(()=>!T.turning&&['0','1','arcade','site','town'].every(n=>!T.pic('night:'+n).image.width)&&Object.keys(T.envs).length>0,null,{timeout:30000}).catch(()=>{}); await v.p.waitForTimeout(2500); await same(v,was,1,11); await pick('day'); await v.p.waitForFunction(()=>T.sky.hour===12&&T.sky.now.sun===1&&T.sky.wished()===null); ok('and the full light of the day comes back',all(await light('light')),await light('light')); ok('a night without errors',!v.errors.length,v.errors.slice(0,3).join(' | '))}finally{await v.c.close()}},
  async pc(b){const v=await visit(b,'pc',false); try{await v.ready(); await v.full(); const was={pool:await v.look(POOL,'pool0'),hall:await v.look(HALL,'hall0')}; await v.p.evaluate('X.loseContext()'); await v.p.waitForTimeout(300); ok('a note says that the picture stopped',await v.p.locator('#lost').isVisible()); await v.p.waitForTimeout(6200); ok('a button to reload comes when it takes long',await v.p.locator('#lost button').isVisible());
    // it goes away again before the pictures are back
    await v.p.evaluate('X.restoreContext()'); await v.p.waitForTimeout(100); await v.lose(200); await v.back(); const big=await v.p.waitForFunction(()=>[...MEM.all.values()].filter(s=>s>6.2e6&&s<6.6e6).length>=10,null,{timeout:40000}).then(()=>true,()=>false); ok('the full pictures come back too',big); await same(v,was,2,12); ok('a computer without errors',!v.errors.length,v.errors.slice(0,3).join(' | '))}finally{await v.c.close()}},
  async load(b){const v=await visit(b,'load',true); try{await v.p.waitForFunction(()=>window.X&&LOAD.step.startsWith('Drawing'),null,{polling:10}); await v.lose(); await v.ready(); ok('the campus loads although the picture stopped on the way',true); const px=await v.look(POOL,'pool'), light=px.reduce((a,b)=>a+b)/px.length; ok('and you see it',light>90,light.toFixed(0)); ok('no errors on the way',!v.errors.length,v.errors.slice(0,3).join(' | '))}finally{await v.c.close()}},
  async stream(b){const v=await visit(b,'stream',true); try{await v.ready(); await v.p.waitForFunction('T.furnished'); await v.p.waitForTimeout(500); ok('it stops while the pictures arrive',!await v.p.evaluate('!!T.full')); await v.lose(); await v.back(); await v.full(); await v.p.waitForTimeout(1500); const px=await v.look(HALL,'hall'), light=px.reduce((a,b)=>a+b)/px.length; ok('everything still arrives',light>90,light.toFixed(0)); ok('no errors meanwhile',!v.errors.length,v.errors.slice(0,3).join(' | '))}finally{await v.c.close()}},
  async none(b){const v=await visit(b,'none',true,NONE); try{await v.p.waitForFunction(()=>document.querySelector('#load.fail')); const s=await v.p.locator('#say').textContent(); ok('a browser without 3D says so',/cannot show 3D/.test(s),s)}finally{await v.c.close()}}};
(async()=>{srv=await startSiteServer(); const run=async n=>{const b=await launchBrowser(); try{await PARTS[n](b)}catch(e){ok(n,false,e.message.slice(0,300))}finally{await b.close()}};
  if(PART){const list=PART.split(',').filter(Boolean); await Promise.all(list.map(run))} else{await Promise.all(['walk','pc','none'].map(run)); await Promise.all(['night','load','stream'].map(run))} await srv.close(); console.log(bad?`${bad} wrong`:'all ok'); process.exit(bad?1:0)})();
