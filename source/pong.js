// The arcade table is part of the furniture. Only the local match adds bats,
// markings and a ball, all in the table's frame, using the walk's camera.
import * as THREE from 'three';
import {Rally,WIDTH,LENGTH,NET,BALL,END,WIN} from './rally.js';
import {LAYER,ARM} from './people.js';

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
  dialog=document.querySelector('#pingpong');
  const get=s=>dialog.querySelector(s);
  ui={you:get('.you'),bot:get('.bot'),rally:get('small'),message:get('strong'),help:get('span'),play:get('.serve'),leave:get('.leave')};
  ui.play.onclick=press;
  ui.leave.onclick=leave;
  dialog.oncancel=e=>{e.preventDefault(); leave()};
  dialog.onpointermove=move;
  dialog.onpointerdown=e=>{
    if(e.target.closest('button'))return;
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
  kit.group.matrix.copy(table);
  // A visitor on the other end gets the same left/right controls.
  if(local.copy(cam.position).applyMatrix4(inverse).z<0)kit.group.matrix.multiply(flip);
  kit.group.matrixWorldNeedsUpdate=true;
  kit.group.visible=true;
  kit.layers=cam.layers.mask;
  cam.layers.disable(LAYER); cam.layers.disable(ARM);
  game=new Rally(app.hit);
  look(false);
  camera();
  document.body.classList.add('playing');
  dialog.showModal();
  paint();
  return true;
}
export function leave(){
  if(!game)return;
  game=null;
  kit.group.visible=false;
  app.cam.layers.mask=kit.layers;
  heldLeft=heldRight=suspended=false;
  stick=0; previous='';
  dialog.close();
  document.body.classList.remove('playing');
  app.close(back);
}
const flip=new THREE.Matrix4().makeRotationY(Math.PI);
function camera(){
  const {cam}=app;
  // Raise the eye on phones. Fit the full reach of the near bat across the screen.
  const tall=Math.max(0,Math.min(1,(1-cam.aspect)*2));
  cam.fov=55+21*tall;
  const pitch=.58+.22*tall;
  const depth=1.48+1.30*tall;
  const tan=Math.tan(cam.fov*Math.PI/360);
  const distance=END+Math.max(1.19,((WIDTH+.17)/(cam.aspect*tan)-(depth-.32)*Math.sin(pitch))/Math.cos(pitch));
  cam.position.set(0,TOP+depth,distance).applyMatrix4(kit.group.matrix);
  dir.set(0,-Math.sin(pitch),-Math.cos(pitch)).transformDirection(kit.group.matrix);
  cam.lookAt(tip.copy(cam.position).add(dir));
  cam.updateProjectionMatrix();
  span=innerHeight/2/tan/((distance-END)*Math.cos(pitch)+(depth-.32)*Math.sin(pitch));
}
function move(e){
  if(!game||suspended||!e.isPrimary||e.target.closest('button'))return;
  game.move((e.clientX-innerWidth*.5)/span);
}
function pause(){
  heldLeft=heldRight=false; stick=0;
  if(game?.phase==='play'||game?.phase==='point'){suspended=true; paint()}
}
function press(){
  if(!game)return;
  if(suspended)suspended=false;
  else if(game.phase==='ready'||game.phase==='over')game.serve();
  paint();
}
export function key(e){
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const k=e.code, down=e.type==='keydown';
  if(k==='KeyA'||k==='ArrowLeft')heldLeft=down;
  if(k==='KeyD'||k==='ArrowRight')heldRight=down;
  if(!down||k==='Tab')return;
  if((k==='Space'||k==='Enter')&&e.target===ui.leave)return;
  e.preventDefault();
  if(e.repeat)return;
  if(k==='Escape')leave();
  else if(k==='KeyR'||k==='Space'||k==='Enter')press();
}
export function pad(x,a,b){stick=x; if(b)leave(); else if(a)press()}
export function tick(dt){
  if(!game||suspended)return;
  const x=Number(heldRight)-Number(heldLeft)||stick;
  stick=0;
  if(x)game.move(game.aim+x*dt*2.15);
  game.tick(dt);
  paint();
}
function paint(){
  const g=game, state=suspended?'pause':g.phase;
  const {ball,shade,player,bot}=kit;
  ball.visible=g.phase!=='point'&&g.phase!=='over';
  ball.position.set(g.x,TOP+g.y,g.z);
  shade.visible=ball.visible&&Math.abs(g.z)<LENGTH;
  shade.position.set(g.x,TOP+.006,g.z);
  shade.scale.setScalar(1+g.y);
  shade.material.opacity=.58/(1+g.y*3);
  bat(player,g.player,g.swing,1,g);
  bat(bot,g.cpu,g.reply,-1,g);
  if(state===previous&&g.rally===kit.rally)return;
  previous=state; kit.rally=g.rally;
  ui.you.textContent=g.you; ui.bot.textContent=g.bot;
  ui.rally.textContent=state==='play'&&g.rally?'Rally '+g.rally:'First to '+WIN;
  ui.message.textContent=state==='point'?(g.won?'Your point':'Bot scores'):state==='over'?(g.won?'You win!':'Bot wins'):state==='pause'?'Paused':'';
  ui.message.hidden=!ui.message.textContent;
  ui.play.hidden=state==='play'||state==='point';
  ui.play.firstChild.data=state==='over'?'Play again':state==='pause'?'Resume':'Serve';
  ui.help.hidden=state!=='ready';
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
  const wood=rubber(0xd79c62), grip=rubber(0x243440), disc=new THREE.CylinderGeometry(1,1,1,36).rotateX(Math.PI/2);
  function paddle(color){
    const p=new THREE.Group();
    group.add(p);
    for(const [z,r,d,m] of [[0,.124,.022,wood],[.014,.12,.008,rubber(color)],[-.014,.12,.008,grip]]){
      const o=new THREE.Mesh(disc,m); o.scale.set(r,r*1.1,d); o.position.z=z; p.add(o);
    }
    bar(p,wood,0,-.18,0,.05,.18,.032);
    bar(p,grip,0,-.194,.01,.043,.15,.022);
    bar(p,wood,0,-.194,.022,.009,.15,.002);
    return p;
  }
  const ball=new THREE.Mesh(new THREE.SphereGeometry(BALL,20,12),rubber(0xffa217));
  ball.material.emissiveIntensity=1;
  const shade=new THREE.Mesh(new THREE.CircleGeometry(BALL,20),new THREE.MeshBasicMaterial({color:0x001129,transparent:true,depthWrite:false}));
  shade.rotation.x=-Math.PI/2;
  const player=paddle(0xee3346), bot=paddle(0x1bc5b0);
  player.name='Your paddle';
  group.add(ball,shade);
  return {group,ball,shade,player,bot};
}
function bat(p,x,swing,side,g){
  const push=Math.sin(swing*Math.PI);
  const reach=g.phase==='play'?Math.max(0,1-Math.abs(side*g.z-END)/.44):0;
  p.position.set(x,TOP+.32+reach*(g.y-.32)+push*.024,side*(END+.047-push*.085));
  p.rotation.set(-.27+side*push*.42,-x*.26,-.46-x*.38);
}
