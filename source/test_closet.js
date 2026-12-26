// node test_closet.js after bash pack2.sh --page. Use an isolated phone-sized page
// and delay character requests so a foreground download is easy to spot.
const {chromium}=require('playwright'), assert=require('node:assert/strict'), path=require('node:path');
(async()=>{
  const browser=await chromium.launch({args:['--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
  try{
    const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
    const requested=new Set(), errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('http://localhost/**',async r=>{
      const file=new URL(r.request().url()).pathname;
      if(file.includes('/people_')){
        const name=path.basename(file).split('.')[0];
        if(requested.has(name))errors.push('Repeated download of '+name);
        requested.add(name);
        await new Promise(resolve=>setTimeout(resolve,100))
      }
      await r.fulfill({path:path.join(__dirname,'out/site',file==='/'?'index.html':file)})
    });
    const has=name=>requested.has('people_'+name);
    await p.addInitScript(()=>localStorage.character=JSON.stringify({look:0,style:null}));
    await p.goto('http://localhost/');
    await p.waitForFunction(()=>window.T?.ready,null,{timeout:120000});
    await p.waitForFunction(()=>document.querySelector('#look').style.getPropertyValue('--thumbs'));
    assert.deepEqual([...requested].filter(n=>/^people_body_\d+$/.test(n)),['people_body_0']);
    assert(!has('hair_curl')&&!has('tops_hoodie'));
    const choose=async(selector,index)=>{
      const ms=await p.evaluate(async selector=>{
        const start=performance.now();
        document.querySelector(selector).click();
        const person=T.closet.debug.me;
        await person.ready;
        if(!person.mesh||person.b.key!==person.wish.key)throw Error('Stale or missing model');
        return Math.round(performance.now()-start)
      },selector);
      assert.equal(await p.evaluate(()=>T.closet.debug.look),index);
      console.log('Person',index+1,'ready in',ms,'ms')
    };
    await choose('[data-t=look]',0);
    // Let the next row start loading before measuring a prepared switch.
    await p.waitForFunction(()=>performance.getEntriesByType('resource').some(e=>e.name.includes('people_body_5.')));
    await choose('#page-cast .card:nth-child(2)',1);
    assert(!has('hair_curl')&&!has('tops_hoodie'));
    await p.tap('#tab-hair');
    await p.waitForFunction(()=>performance.getEntriesByType('resource').some(e=>e.name.includes('people_hair_curl.')));
    assert(!has('tops_hoodie'));
    await p.tap('#tab-wear');
    await p.waitForFunction(()=>performance.getEntriesByType('resource').some(e=>e.name.includes('people_tops_hoodie.')));
    await p.tap('#tab-cast');
    await p.evaluate(()=>{for(const i of [9,2,13,7])document.querySelectorAll('#page-cast .card')[i].click()});
    await p.waitForFunction(()=>T.closet.debug.me.b?.key.startsWith('7,'));
    await p.evaluate(()=>{window.heard=[]; window.watch=(...q)=>heard.push(q)});
    await p.tap('.end .go');
    assert.deepEqual(await p.evaluate(()=>heard),[['character_changed',{character:7,own_clothes:false}]]);
    // opening and closing it without a change is no news
    await p.tap('[data-t=look]'); await p.tap('.end .go'); assert.equal(await p.evaluate(()=>heard.length),1);
    assert.deepEqual(errors,[]);
    console.log('ok   first character, lazy tabs and rapid switching')
  }finally{await browser.close()}
})()
