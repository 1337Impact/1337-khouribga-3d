// node test_pong.js — play a local match from either end of the arcade table.
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

async function visit(browser,phone){
  const page=await browser.newPage(phone?{...devices['iPhone 13'],deviceScaleFactor:1}:{viewport:{width:1080,height:640}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(30000);
  await page.goto('file://'+__dirname+'/out/walk2.html?time=12:00');
  await page.waitForFunction(()=>window.T?.ready,null,{timeout:120000});
  // Keep the walk running on software WebGL. Only draw the main view for shots.
  await page.evaluate(()=>{
    T.Q.refl=false;
    const render=T.R.render;
    T.R.render=(s,c)=>{if(c!==T.cam||window.see)render.call(T.R,s,c)};
  });
  await page.waitForFunction(()=>T.furnished,null,{timeout:120000});
  await page.click('#go');
  if(!phone)await page.waitForFunction(()=>!!document.pointerLockElement);
  const shot=async n=>{
    if(process.env.SHOTS!=='1')return;
    await page.evaluate(()=>{window.see=true; T.render()});
    await page.screenshot({path:__dirname+'/out/pong_'+(phone?'phone':'pc')+'_'+n+'.png'});
    await page.evaluate(()=>{window.see=false});
  };
  const button=page.locator('#racket');
  assert.equal(await button.isVisible(),false);
  const spot=phone?[25.15,2,0,-90,-21]:[30,2,0,90,-18];
  await page.evaluate(at=>T.put(at),spot);
  await page.waitForFunction(()=>T.pong.aimed());
  await page.waitForTimeout(300);
  await shot('prompt');
  const before=await page.evaluate(()=>[...T.pos(),T.cam.fov,T.cam.layers.mask]);
  if(phone)await button.tap(); else await page.keyboard.press('e');
  await page.waitForFunction(()=>T.pong.active()&&!document.pointerLockElement);
  assert.ok(await page.locator('#pingpong .serve').isVisible());
  assert.equal(await page.evaluate(()=>T.paused()),false);
  assert.ok(await page.evaluate(()=>{
    const ball=T.sc.getObjectByName('Ping pong ball');
    return ball.visible&&Math.abs(ball.position.y-ball.geometry.parameters.radius-.76)<.001;
  }),'the ball rests on the table before the bot serves');
  await shot('ready');
  // Freeze the campus clock and drive the actual match controls deterministically.
  await page.evaluate(()=>{T.pause=true});
  const tick=t=>page.evaluate(t=>T.pong.tick(t),t);
  const paddle=()=>page.evaluate(()=>T.sc.getObjectByName('Your paddle').position.x);
  if(phone){
    await page.locator('#pingpong .serve').tap();
    await page.touchscreen.tap(345,600);
  } else {
    await page.keyboard.press('r');
    await page.mouse.move(900,410);
  }
  await tick(.26);
  assert.ok(await paddle()>.5);
  assert.equal(await page.locator('#pingpong .serve').isVisible(),false);
  await shot('rally');
  if(!phone){
    await page.keyboard.down('ArrowLeft'); await tick(.1); await page.keyboard.up('ArrowLeft');
    assert.ok(await paddle()<.6);
    await page.mouse.move(980,400);
  }
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
  await tick(3);
  assert.equal(await page.locator('#pingpong strong').innerText(),'Paused');
  await page.locator('#pingpong .serve').click();
  await tick(1);
  assert.equal(await page.locator('#pingpong .bot').innerText(),'1');
  await tick(22);
  assert.equal(await page.locator('#pingpong strong').innerText(),'Bot wins');
  await page.locator('#pingpong .serve').click();
  assert.equal(await page.locator('#pingpong .bot').innerText(),'0');
  assert.ok(await page.evaluate(()=>T.sound.log.pingpong>0),'bat and table use the campus mixer');
  if(phone){
    await page.setViewportSize({width:844,height:390});
    // Resizing clears WebGL. Wait for the walk's resize handler before the
    // snapshot and again before checking that the walk's lens was restored.
    await page.waitForFunction(()=>innerWidth>innerHeight&&T.cam.aspect===innerWidth/innerHeight);
    await shot('wide');
    await page.locator('#pingpong .leave').tap();
    await page.setViewportSize({width:390,height:844});
    await page.waitForFunction(()=>innerWidth<innerHeight&&T.cam.aspect===innerWidth/innerHeight);
  } else await page.keyboard.press('Escape');
  await page.waitForFunction(()=>!T.pong.active()&&!T.paused());
  const after=await page.evaluate(()=>[...T.pos(),T.cam.fov,T.cam.layers.mask]);
  assert.ok(after.every((x,i)=>Math.abs(x-before[i])<.001),'walk resumes at original pose '+before+' → '+after);
  await page.evaluate(()=>{T.pause=false});
  if(!phone){
    await page.waitForFunction(()=>!!document.pointerLockElement);
    await page.evaluate(at=>T.put(at),spot);
    await page.waitForFunction(()=>T.pong.aimed());
    await page.mouse.click(540,320);
    await page.waitForFunction(()=>T.pong.active());
    // Gamepad buttons and left stick take over while the dialog is open.
    await page.evaluate(()=>{
      window.controller={connected:true,axes:[-1,0],buttons:[{pressed:true},{pressed:false}]};
      navigator.getGamepads=()=>[controller];
    });
    await page.waitForFunction(()=>T.sc.getObjectByName('Your paddle').position.x<-.2);
    assert.equal(await page.locator('#pingpong .serve').isVisible(),false);
    await page.evaluate(()=>{controller.axes[0]=0; controller.buttons[1].pressed=true});
    await page.waitForFunction(()=>!T.pong.active());
  }
  await page.evaluate(()=>T.put([21,-12,0,0]));
  await page.waitForFunction(()=>!T.pong.aimed()&&!T.pong.active());
  assert.deepEqual(errors,[]);
  console.log('ok  ',phone?'touch':'desktop','entry, paddle, scoring, rematch and return to walking');
  await page.close();
}
(async()=>{
  const browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  try{await visit(browser,false); await visit(browser,true)}
  finally{await browser.close()}
})();
