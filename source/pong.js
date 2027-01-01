// The arcade table is part of the furniture. A match adds bats,
// markings and a ball, all in the table's frame, using the walk's camera.
import * as THREE from 'three';
import {Rally,WIDTH,LENGTH,NET,BALL,END,WIN,BAT_SPEED,BLADE,paddlePose,serveZ,tossHeight} from './rally.js';
import {LAYER,ARM,tools} from './people.js';
import {grip,bow} from './stance.js';
import * as hand from './hand.js';

const TOP=.76, local=new THREE.Vector3(), tip=new THREE.Vector3(), dir=new THREE.Vector3();
const ray=new THREE.Raycaster(), cursor=new THREE.Vector2();
const surface=new THREE.Box3(new THREE.Vector3(-WIDTH,TOP-.08,-LENGTH),new THREE.Vector3(WIDTH,TOP+NET,LENGTH));
const checked=new THREE.Vector3(Infinity,0,0);
let clear=false,px=0,py=0;
let app,table,inverse,near=false,kit,game,back,dialog,popup,ui;
let suspended=false,heldLeft=false,heldRight=false,stick=0,previous='',span=1;
export const active=()=>!!game, aimed=()=>near;

export function setup(a){
  if(!a.lod)return;
  app=a;
  table=a.lod.m[0];
  inverse=table.clone().invert();
  popup=document.querySelector('#racket');
  popup.onclick=act;
  caption();
  dialog=document.querySelector('#pingpong');
  const get=s=>dialog.querySelector(s);
  ui={lobby:get('.lobby'),join:get('.challenge'),solo:get('.solo'),status:get('.lobby p'),
    score:get('.score'),call:get('.call'),rival:get('.rival'),you:get('.you'),bot:get('.bot'),rally:get('small'),message:get('strong'),help:get('.call span'),play:get('.serve'),leave:get('.leave')};
  ui.join.onclick=join;
  ui.solo.onclick=()=>start('solo');
  ui.play.onclick=press;
  ui.leave.onclick=leave;
  dialog.oncancel=e=>{e.preventDefault(); leave()};
  dialog.onpointermove=move;
  dialog.onpointerdown=e=>{
    if(game?.phase==='lobby'||e.target.closest('button'))return;
    dialog.setPointerCapture(e.pointerId);
    move(e);
    press();
  };
  addEventListener('blur',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  addEventListener('resize',()=>{if(game)camera()});
}

export function look(free){
  if(!app)return;
  const {cam,solid}=app;
  let see=false;
  if(free&&!game){
    local.copy(cam.position).applyMatrix4(inverse);
    const dx=Math.max(0,Math.abs(local.x)-WIDTH), dz=Math.max(0,Math.abs(local.z)-LENGTH);
    if(local.y>1&&local.y<2&&dx*dx+dz*dz<2.25){
      tip.set(0,TOP+.24,0).applyMatrix4(table);
      cam.getWorldDirection(dir);
      if(!checked.equals(cam.position)){
        clear=!solid.blocked(cam.position,tip);
        checked.copy(cam.position);
      }
      see=clear&&dir.dot(local.subVectors(tip,cam.position).normalize())>.67;
      if(see){
        tip.project(cam);
        const x=Math.round(Math.max(104,Math.min(innerWidth-104,(tip.x+1)*innerWidth/2)));
        const y=Math.round(Math.max(72,Math.min(innerHeight-48,(1-tip.y)*innerHeight/2)));
        if(px!==x||py!==y){
          popup.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%)';
          px=x; py=y;
        }
      }
    }
  }
  if(near!==see)popup.classList.toggle('on',near=see);
}
export function click(x,y){
  if(!near)return false;
  ray.setFromCamera(cursor.set(x,y),app.cam);
  return ray.ray.applyMatrix4(inverse).intersectsBox(surface)&&act();
}

export function act(){
  if(!near||game||!app.can())return false;
  back=app.open();
  if(!kit)kit=equipment(app.sc);
  const {cam}=app;
  kit.flipped=local.copy(cam.position).applyMatrix4(inverse).z<0;
  kit.layers=cam.layers.mask;
  cam.layers.disable(LAYER); cam.layers.disable(ARM);
  kit.group.visible=true;
  document.body.classList.add('playing');
  dialog.showModal();
  start(room?'lobby':'solo');
  look(false);
  return true;
}
function start(mode,side=0){
  release();
  heldLeft=heldRight=suspended=false; stick=0;
  const duel=mode==='duel', lobby=mode==='lobby';
  game=new Rally(app.hit,Math.random,duel);
  if(lobby)game.phase='lobby';
  kit.player.scale.setScalar(duel?BLADE.pvp:1);
  kit.bot.scale.copy(kit.player.scale);
  // White stays visible against a hand even in the warm arcade lighting.
  const rubber=kit.ball.material;
  rubber.color.setHex(duel?0xffffff:0xffa217);
  rubber.emissive.copy(rubber.color);
  rubber.emissiveIntensity=duel?.45:1;
  kit.group.matrix.copy(table);
  // From either end, moving right always moves the near bat right.
  if(duel?side:kit.flipped)kit.group.matrix.multiply(flip);
  kit.group.matrixWorldNeedsUpdate=true;
  ui.score.hidden=ui.call.hidden=lobby;
  ui.lobby.hidden=!lobby;
  ui.rival.textContent='Bot';
  if(duel){
    game.other=room.players[1-side];
    game.side=side;
    game.sent=game.next=0;
    if(side)game.z=-game.z;
    ui.rival.textContent=app.net.name(game.other)||'Opponent';
    app.cam.layers.enable(MATCH);
  }
  previous='';
  camera();
  paint();
  if(lobby)lobbyText();
}
export function leave(){
  if(!game)return;
  if((game.duel||game.phase==='lobby')&&app.net.id())app.net.send({t:'pong',do:'leave'});
  release();
  game=null;
  kit.group.visible=false;
  app.cam.layers.mask=kit.layers;
  heldLeft=heldRight=suspended=false;
  stick=0; previous='';
  dialog.close();
  document.body.classList.remove('playing');
  app.close(back);
}

// The roster changes only when somebody joins or leaves. A challenge is
// visible at the table, and nobody enters a match without opting in.
let room=null;
function lobbyText(note){
  const pos=room.queue.indexOf(app.net.id()), busy=room.players.length>0;
  ui.status.textContent=note||(busy?(pos>=0?'You’re #'+(pos+1)+' in the queue':'Match in progress'):
    pos>=0?'Waiting for a nearby player…':room.queue.length?app.net.name(room.queue[0])+' wants to play':'First to '+WIN+' points');
  ui.join.hidden=pos>=0;
  ui.solo.hidden=busy||pos>=0;
  ui.join.disabled=false;
  ui.join.textContent=busy?'Join queue':room.queue.length?'Accept challenge':'Challenge nearby players';
  (pos>=0?ui.leave:ui.join).focus({preventScroll:true});
}
function join(){
  if(game?.phase!=='lobby'||ui.join.hidden||ui.join.disabled)return;
  ui.join.disabled=true;
  ui.solo.hidden=true;
  app.net.send({t:'pong',do:'join'});
}
export function lost(){
  room=null;
  if(game?.duel||game?.phase==='lobby')leave();
  caption();
}
function caption(){
  if(popup)popup.firstChild.data=room?.players.length?'Ping pong queue':room?.queue.length?'Ping pong challenge':'Play ping pong';
}
export function news(m){
  if(!m)return;
  if(m.players){
    room=m;
    caption();
    // The roster can arrive before the reason the match ended.
    if(game?.duel&&game.phase!=='over'&&
       (m.players[game.side]!==app.net.id()||m.players[1-game.side]!==game.other))return start('lobby');
    if(game?.phase!=='lobby')return;
    const side=m.players.indexOf(app.net.id());
    if(side<0)lobbyText();
    else start('duel',side);
  }else if(m.end&&game){
    if(game.duel)start('lobby');
    if(game.phase==='lobby')lobbyText(m.end);
  }else if(m.frame&&game?.duel){
    const g=game, f=m.frame, side=g.side;
    if(f[0]==='play'){
      if(g.phase!=='play'||g.rally!==f[3])app.hit('bat');
      else if(f[11]&&!g.frame[11])app.hit('table');
    }
    const you=f[1+side], them=f[2-side];
    if(you!==g.you||them!==g.bot)g.won=you>g.you;
    // Never interpolate through a point break or the start of a stroke.
    g.old=g.phase===f[0]&&g.rally===f[3]?g.frame??f:f;
    if(f[0]==='play'&&f.length===16){
      // Start the return at the actual contact, even during a fast sweep.
      const hitter=f[14]>0?0:1;
      g.old=f.slice(0,12);
      g.old[4]=f[12]; g.old[5]=f[13]; g.old[6]=f[14];
      g.old[7+hitter]=f[15]; g.old[9+hitter]=1000;
      g.contact=true;
    }else g.contact=false;
    g.frame=f; g.when=performance.now();
    g.you=you; g.bot=them; g.phase=f[0]; g.rally=f[3];
    if(g.phase==='over')release();
  }
}
// Interpolate the ball and remote bat over one room tick. The near bat
// responds immediately, with exactly the same speed limit as the room.
function online(g,dt){
  const now=performance.now(), side=g.side, d=side?-1:1;
  if(now>=g.next&&g.aim!==g.sent&&g.phase!=='over'){
    g.next=now+40; g.sent=g.aim;
    app.net.send({t:'pong',do:'aim',x:g.aim});
  }
  g.player+=Math.max(-BAT_SPEED*dt,Math.min(BAT_SPEED*dt,g.aim-g.player));
  if(!g.frame)return;
  const k=g.contact?0:Math.min(1,(now-g.when)/33);
  g.x=d*sample(g,4,k); g.y=sample(g,5,k); g.z=d*sample(g,6,k);
  // A late packet can span several ticks. Catch up without snapping the arm.
  const delta=d*sample(g,8-side,k)-g.cpu, limit=BAT_SPEED*1.15*dt;
  g.cpu+=THREE.MathUtils.clamp(delta,-limit,limit);
  g.swing=sample(g,9+side,k); g.reply=sample(g,10-side,k);
  if(g.contact){
    if(g.z>0)g.player=d*sample(g,7+side,0);
    else g.cpu=d*sample(g,8-side,0);
    g.contact=false;
  }
  if(g.phase==='toss')g.toss=sample(g,12,k);
}
function sample(g,i,k){return (g.old[i]+(g.frame[i]-g.old[i])*k)*.001}
const flip=new THREE.Matrix4().makeRotationY(Math.PI);
function camera(){
  const {cam}=app;
  // Raise the eye on phones. Fit the full reach of the near bat across the screen.
  const tall=Math.max(0,Math.min(1,(1-cam.aspect)*2));
  cam.fov=(game.duel?61:55)+21*tall;
  const pitch=game.duel?.82:.58+.22*tall;
  const depth=game.duel?2.95:1.48+1.30*tall;
  const tan=Math.tan(cam.fov*Math.PI/360);
  const distance=END+Math.max(game.duel?1.38:1.19,((WIDTH+.17)/(cam.aspect*tan)-(depth-.32)*Math.sin(pitch))/Math.cos(pitch));
  cam.position.set(0,TOP+depth,distance).applyMatrix4(kit.group.matrix);
  dir.set(0,-Math.sin(pitch),-Math.cos(pitch)).transformDirection(kit.group.matrix);
  cam.lookAt(tip.copy(cam.position).add(dir));
  cam.updateProjectionMatrix();
  span=innerHeight/2/tan/((distance-END)*Math.cos(pitch)+(depth-.32)*Math.sin(pitch));
}
function move(e){
  if(!game||game.phase==='lobby'||suspended||!e.isPrimary||e.target.closest('button'))return;
  game.move((e.clientX-innerWidth*.5)/span);
}
function pause(){
  heldLeft=heldRight=false; stick=0;
  if(!game?.duel&&(game?.phase==='play'||game?.phase==='point')){suspended=true; paint()}
}
function press(){
  if(!game)return;
  if(game.phase==='lobby')return join();
  if(game.duel){
    if(game.phase==='over')start('lobby');
    else if(game.phase==='ready'&&!game.side)app.net.send({t:'pong',do:'serve'});
    return;
  }
  if(suspended)suspended=false;
  else if(game.phase==='ready'||game.phase==='over')game.serve();
  paint();
}
export function key(e){
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const k=e.code, down=e.type==='keydown';
  if(game.phase==='lobby'){
    if(down&&k==='Escape'){e.preventDefault(); leave()}
    return;
  }
  if(k==='KeyA'||k==='ArrowLeft')heldLeft=down;
  if(k==='KeyD'||k==='ArrowRight')heldRight=down;
  if(!down||k==='Tab')return;
  if((k==='Space'||k==='Enter')&&e.target===ui.leave)return;
  e.preventDefault();
  if(e.repeat)return;
  if(k==='Escape')leave();
  else if(k==='KeyR'||k==='Space'||k==='Enter')press();
}
export function pad(x,a,b,y){
  stick=x;
  if(b)leave();
  else if(y&&game.phase==='lobby'&&!ui.solo.hidden)start('solo');
  else if(a)press();
}
export function tick(dt){
  if(!game||game.phase==='lobby'||suspended)return;
  const x=Number(heldRight)-Number(heldLeft)||stick;
  stick=0;
  if(x)game.move(game.aim+x*dt*2.15);
  if(game.duel)online(game,dt); else game.tick(dt);
  paint();
}
function paint(){
  const g=game, state=suspended?'pause':g.phase;
  const {ball,shade,player,bot}=kit;
  player.visible=bot.visible=state!=='lobby'&&!(g.duel&&g.phase==='over');
  // In a duel the server's open hand places the ball until the first hit.
  const resting=!g.duel&&g.phase==='ready';
  ball.visible=g.phase==='play'||resting;
  ball.position.set(g.x,TOP+(resting?BALL:g.y),resting?-LENGTH+.12:g.z);
  if(g.phase==='toss'&&g.launch){
    // Both clients use the room clock, starting at their avatar's actual palm.
    const t=g.toss, x=g.side?g.cpu:g.player;
    ball.position.set(x,TOP+.32,serveZ(true,g.side?-1:1,x)).lerp(g.launch,1-t);
    ball.position.y+=tossHeight(t);
    ball.visible=true;
  }
  shade.visible=ball.visible&&Math.abs(ball.position.z)<LENGTH&&Math.abs(ball.position.x)<WIDTH;
  shade.position.set(ball.position.x,TOP+.006,ball.position.z);
  const height=ball.position.y-TOP;
  shade.scale.setScalar(1+height);
  shade.material.opacity=.58/(1+height*3);
  if(player.visible){
    bat(player,g.player,g.swing,1,g);
    bat(bot,g.cpu,g.reply,-1,g);
  }
  if(state==='lobby')return;
  if(state===previous&&g.rally===kit.rally)return;
  previous=state; kit.rally=g.rally;
  ui.you.textContent=g.you; ui.bot.textContent=g.bot;
  ui.rally.textContent=state==='play'&&g.rally?'Rally '+g.rally:'First to '+WIN;
  const waiting=g.duel&&g.side&&state==='ready';
  ui.message.textContent=waiting?'Waiting for serve…':state==='point'?(g.won?'Your point':g.duel?'Opponent scores':'Bot scores'):
    state==='over'?(g.won?'You win!':g.duel?'You lose':'Bot wins'):state==='pause'?'Paused':'';
  ui.message.hidden=!ui.message.textContent;
  ui.play.hidden=waiting||state==='play'||state==='point'||state==='toss';
  ui.play.firstChild.data=state==='over'?'Play again':state==='pause'?'Resume':'Serve';
  ui.help.hidden=waiting||state!=='ready';
  if(!ui.play.hidden)ui.play.focus({preventScroll:true});
}

// Small procedural replacements for the standalone game's glTF and studio
// lighting. Nothing is created on the GPU until the first visit to the table.
function equipment(sc){
  const group=new THREE.Group();
  group.matrixAutoUpdate=false;
  sc.add(group);
  const basic=color=>new THREE.MeshBasicMaterial({color,toneMapped:false});
  const rubber=color=>new THREE.MeshStandardMaterial({color,roughness:.72,emissive:color,emissiveIntensity:.32});
  const box=new THREE.BoxGeometry(), rim=basic(0xe4f0e9), frame=basic(0x152636);
  function bar(parent,mat,x,y,z,w,h,d){
    const o=new THREE.Mesh(box,mat);
    o.position.set(x,y,z); o.scale.set(w,h,d); parent.add(o);
  }
  for(const s of [-1,1]){
    bar(group,rim,s*(WIDTH-.018),TOP+.003,0,.014,.002,2*LENGTH-.02);
    bar(group,rim,0,TOP+.003,s*(LENGTH-.018),2*WIDTH-.03,.002,.014);
    bar(group,frame,s*.79,TOP+.05,0,.033,.24,.036);
  }
  const grid=document.createElement('canvas');
  grid.width=grid.height=16;
  const c=grid.getContext('2d');
  c.fillStyle='#192e44'; c.fillRect(0,0,16,16);
  c.fillStyle='#657583'; c.fillRect(0,0,2,16); c.fillRect(0,0,16,2);
  const net=new THREE.CanvasTexture(grid);
  net.wrapS=net.wrapT=THREE.RepeatWrapping; net.repeat.set(90,8); net.colorSpace=THREE.SRGBColorSpace;
  bar(group,new THREE.MeshBasicMaterial({map:net,toneMapped:false}),0,TOP+NET/2,0,1.58,NET,.024);
  bar(group,rim,0,TOP+NET,0,1.61,.016,.027);
  const wood=rubber(0xd79c62), grip=rubber(0x243440), disc=new THREE.CylinderGeometry(1,1,1,BLADE.segments).rotateX(Math.PI/2);
  function paddle(color){
    const p=new THREE.Group();
    group.add(p);
    for(const [z,r,d,m] of [[0,BLADE.wood,BLADE.core,wood],[BLADE.layer,BLADE.face,BLADE.rubber,rubber(color)],[-BLADE.layer,BLADE.face,BLADE.rubber,grip]]){
      const o=new THREE.Mesh(disc,m); o.scale.set(r,r*BLADE.aspect,d); o.position.z=z; p.add(o);
    }
    bar(p,wood,0,-.18,0,.05,.18,.032);
    bar(p,grip,0,-.194,.01,.043,.15,.022);
    bar(p,wood,0,-.194,.022,.009,.15,.002);
    return p;
  }
  const ball=new THREE.Mesh(new THREE.SphereGeometry(BALL,20,12),rubber(0xffa217));
  ball.name='Ping pong ball';
  const shade=new THREE.Mesh(new THREE.CircleGeometry(BALL,20),new THREE.MeshBasicMaterial({color:0x001129,transparent:true,depthWrite:false}));
  shade.rotation.x=-Math.PI/2;
  const player=paddle(0xee3346), bot=paddle(0x1bc5b0);
  player.name='Your paddle'; bot.name='Other paddle';
  group.add(ball,shade);
  return {group,ball,shade,player,bot,launch:new THREE.Vector3()};
}
function bat(p,x,swing,side,g){
  const pose=p.userData;
  paddlePose(pose,g.duel,side,x,swing,g.y,g.phase==='play'?g.z:0);
  p.position.set(x,TOP+pose.y,pose.z);
  p.rotation.set(pose.rx,pose.ry,pose.rz);
}

// Reuse the two visitors' dressed meshes. Layer 5 keeps bystanders out of
// the match camera without moving anyone's actual position in the room.
const MATCH=5, READY_OFFSET=.21, stance={x:0,y:0,z:0,yaw:0,pitch:-.23,ground:true};
const palm=new THREE.Vector3(), fingers=new THREE.Vector3(), normal=new THREE.Vector3(), elbow=new THREE.Vector3();
const side=new THREE.Vector3(1,0,0), up=new THREE.Vector3(0,1,0), front=new THREE.Vector3(0,0,1);
const handle=new THREE.Quaternion(), turnAround=new THREE.Quaternion(0,1,0,0);
const players=[1,-1].map(sign=>({sign,left:{},right:{}}));
// Across the table, positive is each player's own right. Let the arm lead
// and follow with a damped spring so a change of direction carries weight.
function shuffle(r,dt){
  const x=r.sign*r.bat.position.x, target=.82*x-READY_OFFSET, width=.23*r.body.height/1.75;
  const {left,right}=r;
  if(!r.ready){
    r.ready=true;
    r.x=target; r.v=r.look=0; r.pitch=-.23;
    left.x=r.x-width; right.x=r.x+width;
    left.lift=right.lift=0; r.step=null;
  }
  const rate=28, offset=r.x-target, speed=r.v+rate*offset, decay=Math.exp(-rate*dt);
  r.x=target+(offset+speed*dt)*decay;
  r.v=(r.v-rate*speed*dt)*decay;
  // Leave one shoe planted. Step out first, then bring the trailing foot in.
  if(!r.step){
    const dl=target-width-left.x, dr=target+width-right.x;
    if(Math.max(Math.abs(dl),Math.abs(dr))>.11){
      const lead=Math.abs(dl)-Math.abs(dr);
      const moveLeft=Math.abs(lead)<.01?dl<0:lead>0;
      r.step=moveLeft?left:right;
      r.from=r.step.x;
      r.progress=0;
    }
  }
  if(r.step){
    const t=r.progress=Math.min(1,r.progress+dt*(6+1.8*Math.abs(r.v)));
    const to=r.step===left?THREE.MathUtils.clamp(target-width,right.x-4*width,right.x-.18)
      :THREE.MathUtils.clamp(target+width,left.x+.18,left.x+4*width);
    r.step.x=r.from+(to-r.from)*t*t*(3-2*t);
    r.step.lift=.045*4*t*(1-t);
    if(t===1)r.step=null;
  }
  const track=game.phase==='play', k=1-Math.exp(-12*dt);
  const depth=r.depth-r.sign*game.z;
  r.look+=((track?Math.atan2(r.x-r.sign*game.x,depth):0)-r.look)*k;
  r.pitch+=((track?Math.atan2(TOP+game.y-r.body.height*.86,depth):r.offer?-.62:-.23)-r.pitch)*k;
}
export function pose(body,id,dt){
  if(!game?.duel||game.phase==='over'||id!==game.other&&!body.self)return false;
  const r=players[body.self?0:1], s=r.sign;
  if(r.body!==body)r.ready=false;
  r.body=body;
  r.bat=body.self?kit.player:kit.bot;
  body.root.visible=true;
  if(!body.mesh)return true;
  const serving=game.phase==='ready'&&game.side===(body.self?0:1);
  r.offer=serving?1:Math.max(0,(r.ready?r.offer:0)-dt*5);
  r.depth=1.75+(body.height-1.52)*.33;
  shuffle(r,dt);
  stance.pitch=r.pitch;
  if(body.self)body.alone(false,true);
  body.mesh.layers.enable(MATCH);
  body.play=r;
  body.act=hold;
  body.turn=body.look_=0;
  body.pose(dt,stance,null);
  body.root.position.set(s*r.x,0,s*r.depth).applyMatrix4(kit.group.matrix);
  dir.set(0,0,s).transformDirection(kit.group.matrix);
  body.root.rotation.y=Math.atan2(dir.x,dir.z);
  return true;
}
function hold(W,id,b,tilt){
  const r=this.play, {sign:s,bat,x}=r;
  const push=bat.userData.push;
  const lean=(s*bat.position.x-x-READY_OFFSET)*1.05;
  r.drop=.055+Math.max(0,this.height-1.68)*.22+.012*Math.abs(r.v);
  bow(this,id,tilt,.4+.14*push,.14+.24*push-.7*lean,.58,this.height/1.75,r);
  tilt(id.Spine,front,.6*lean);
  tilt(id.Spine1,front,lean);
  tilt(id.Spine2,front,lean);
  tilt(id.Neck,up,.6*r.look);
  tilt(id.Head,up,r.look);
  // The free arm balances a reach and folds in on the follow-through.
  tilt(id.LeftArm,side,-.66);
  tilt(id.LeftArm,front,.3+.5*lean);
  tilt(id.LeftForeArm,up,.28*lean);
  tilt(id.LeftForeArm,side,-1.7-.28*push);
  tilt(id.LeftHand,side,-1.6-.28*push);
  const H=b.h.hands[0];
  if(r.offer){
    const L=b.h.hands[1], mid=hand.middle(L);
    grip(H,fingers.set(-.7,.04,1),normal.set(0,1,0),true,tools.qh);
    palm.set(.26+.15*Math.max(0,-x),TOP+.29+(this.height-1.75)*.26,.31*this.height);
    tools.carry(this,id,palm,elbow.set(1,-1,-.5),r.offer,'Left',mid);
    hand.bend(L,this.fingers[1],r.offer,0);
    this.bent[1]=true;
    if(game.phase==='ready'){
      tools.joint(this,id.LeftHand,palm).add(fingers.copy(mid).applyQuaternion(W[id.LeftHand]));
      kit.ball.position.set(s*(x-palm.x),palm.y+BALL+.003,s*(r.depth-palm.z));
      game.launch=kit.launch.copy(kit.ball.position);
      kit.ball.visible=true;
    }
  }
  // Shakehand grip. Rotate the palm and wrist with the handle as one unit.
  if(s>0)handle.multiplyQuaternions(turnAround,bat.quaternion);
  else handle.multiplyQuaternions(bat.quaternion,turnAround);
  palm.set(.025,-.19,0).multiplyScalar(bat.scale.y).applyQuaternion(handle);
  palm.x+=x-s*bat.position.x;
  palm.y+=bat.position.y;
  palm.z+=r.depth-s*bat.position.z;
  grip(H,fingers.set(0,.35,-1),normal.set(-1,0,0),false,tools.qh);
  tools.qh.premultiply(handle);
  tools.carry(this,id,palm,elbow.set(-.65,-1,-.65),1);
  hand.clench(H,this.fingers[0],.73);
  this.bent[0]=true;
}
function release(){
  app.cam.layers.disable(MATCH);
  for(const r of players){
    const b=r.body;
    if(!b)continue;
    b.mesh?.layers.disable(MATCH);
    b.act=b.play=b.last=b.turn=null;
    if(b.self){b.alone(false); b.root.visible=false}
    r.body=null;
  }
}
