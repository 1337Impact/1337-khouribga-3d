// node test_rally.mjs — table tennis in metres, independent of WebGL and frame rate.
import assert from 'node:assert/strict';
import {PongTable,atTable} from './pong_room.js';
import {Rally,END,WIN,NET,BALL,tossHeight} from './rally.js';

const sounds=[];
const g=new Rally(kind=>sounds.push(kind),()=>.5);
g.tick(2);
assert.equal(g.phase,'ready');
g.serve();
g.tick(.39);
assert.ok(g.z>0&&g.y>NET+BALL,'serve clears the net');
g.serve();
g.tick(.28);
assert.ok(g.bounced&&g.vy>0,'one bounce on the receiving side');
g.tick(.21);
assert.ok(g.vz<0&&g.rally===1,'a centred paddle returns the ball');
assert.deepEqual(sounds,['bat','table','bat']);
g.tick(.82);
assert.ok(g.vz>0&&g.rally===2,'the bot can return it');
g.move(-3);
g.tick(.95);
assert.equal(g.phase,'point');
assert.equal(g.bot,1);
g.tick(1);
assert.equal(g.bot,1,'no duplicate score while waiting for the next serve');
g.tick(20);
assert.equal(g.phase,'over');
assert.equal(g.bot,WIN);
g.serve();
assert.deepEqual([g.you,g.bot,g.rally,g.phase],[0,0,0,'play']);

// A wide return beats a late bot. Check the same shots at both frame rates.
function play(hz){
  const m=new Rally(()=>{},()=>.95);
  m.serve();
  for(let i=0;i<hz*60&&m.phase!=='over';i++){
    if(m.vz>0)m.move(m.x+(END-m.z)*m.vx/m.vz+.13);
    m.tick(1/hz);
  }
  return [m.phase,m.you,m.bot];
}
assert.deepEqual(play(60),['over',WIN,0]);
assert.deepEqual(play(12),play(60));

// Faults belong to the hitter, even when the ball is moving towards the player.
for(const [x,z,y,vz] of [[0,-.001,.08,4],[.9,.8,BALL,4],[0,-.7,BALL,4]]){
  g.reset(); g.serve();
  Object.assign(g,{x,y,z,vz,vy:-1});
  g.tick(.01);
  assert.deepEqual([g.you,g.bot],[1,0]);
}
console.log('ok   legal bounces, faults, both winners, rematch and frame-rate independence');

// Fire one legal bounce at the same spot from each player's point of view.
function strike(end,{duel=true,x=0,y=.32,z=END-.09,speed=3,bat=0,aim=bat,bounced=true}={}){
  const game=new Rally(()=>{},()=>.5,duel);
  Object.assign(game,{phase:'play',bounced,x:end*x,y,z:end*z,vz:end*speed,vy:.45,vx:0,
    player:end*bat,cpu:end*bat,aim:end*aim,otherAim:end*aim,delay:1});
  game.tick(.15);
  return game;
}
for(const end of [-1,1]){
  const centre=strike(end);
  assert.equal(centre.rally,1);
  assert.ok(end*centre.vz<0&&!centre.bounced,'one return, no second contact');
  for(const x of [-.13,.13])assert.equal(strike(end,{x}).rally,1,'the ball grazes the rim');
  for(const x of [-.14,.14,.16]){
    const miss=strike(end,{x});
    assert.equal(miss.rally,0,'clear of the smaller blade');
    assert.deepEqual([miss.you,miss.bot],end===1?[0,1]:[1,0]);
  }
  assert.equal(strike(end,{duel:false,x:.15}).rally,1,'the larger solo bat reaches farther');
  assert.equal(strike(end,{y:.75}).rally,0,'over the top');
  assert.equal(strike(end,{x:.055,y:.04}).rally,0,'below the blade at the handle');
  assert.equal(strike(end,{z:END+.09}).rally,0,'past the back');
  assert.equal(strike(end,{bounced:false}).rally,0,'volley before a bounce');
  assert.equal(strike(end,{speed:45,bat:.14,aim:0}).rally,1,'sweep into a fast ball');
  assert.equal(strike(end,{speed:45,bat:.14,aim:.55}).rally,0,'sweep away from a fast ball');
  assert.equal(strike(end,{speed:45,bat:.152,aim:0}).rally,1,'grazes the moving rim');
  assert.equal(strike(end,{speed:45,bat:.153,aim:0}).rally,0,'arriving after the ball passed');
}
console.log('ok   paddle sizes, edge contacts, misses and moving bats at both ends');

// The room alone moves the ball and chooses the next two visitors.
assert.ok(atTable({x:30,y:2,z:0,f:1})&&atTable({x:25.15,y:2,z:0,f:1}));
for(const p of [null,{x:30,y:2,z:4},{x:30,y:2,z:0,f:16},{x:21,y:-59,z:0}])assert.ok(!atTable(p));
const table=new PongTable();
let now=1000;
const send=(id,action,x)=>table.hear(id,{do:action,x},now,i=>i!==7);
const join=id=>send(id,'join'), tick=()=>table.tick(now+=33);
assert.ok(join(7)[0][1].end&&!table.has(7));
join(1); join(1);
assert.deepEqual(table.queue,[1]);
join(2); join(3); join(4); join(5); join(3);
assert.deepEqual(table.players,[1,2]);
assert.deepEqual(table.queue,[3,4,5]);
send(2,'serve'); send(3,'serve'); send(3,'aim',.7);
for(const x of [NaN,Infinity,'0.5',null,-1])send(1,'aim',x);
assert.equal(table.game.phase,'ready');
assert.equal(table.game.aim,0);
assert.ok(!table.moving(),'no frame timer while both wait for a serve');
send(1,'aim',.6); send(2,'aim',.6);
assert.ok(table.moving());
let out=tick();
assert.deepEqual(out.map(([id])=>id),[1,2]);
assert.deepEqual(out[0][1],out[1][1]);
assert.ok(table.game.player>0&&table.game.player<.16&&table.game.cpu===-table.game.player);
send(1,'aim',0); send(2,'aim',0);
for(let i=0;i<15;i++)tick();
assert.ok(!table.moving()&&!tick().length,'no traffic for stationary bats before the serve');
send(1,'serve');
assert.equal(tossHeight(0),0);
assert.ok(tossHeight(.5)>.25);
assert.equal(tossHeight(1),0);
out=tick();
assert.equal(out[0][1].frame[0],'toss');
assert.deepEqual(out[0][1],out[1][1]);
assert.ok(out[0][1].frame[12]>0&&out[0][1].frame[12]<1000);
send(1,'serve');
for(let i=0;i<16&&table.game.phase==='toss';i++)tick();
assert.ok(table.game.vz<0&&table.game.swing>.8);
while(!table.game.rally&&now<3000)out=tick();
assert.ok(table.game.vz>0&&table.game.reply>0,'second visitor returns the serve');
assert.deepEqual(out[0][1].frame.slice(12),out[1][1].frame.slice(12));
assert.ok(out[0][1].frame[14]<0&&out[0][1].frame[15]===0,'both views get the far bat contact');
send(1,'aim',.76);
while(table.game.phase==='play'&&now<4500)tick();
assert.equal(table.game.bot,1);
send(2,'serve'); send(1,'serve');
assert.equal(table.game.phase,'point','neither player can skip the point pause');
send(1,'aim',0);
send(2,'aim',.76);
while(table.game.phase==='point')tick();
assert.ok(table.game.vz<0,'second serve is still from the first end');
while(table.game.phase==='play'&&now<8000)tick();
assert.equal(table.game.you,1);
while(table.game.phase==='point')tick();
assert.ok(table.game.vz>0&&table.game.reply>0,'serve switches ends after two points');
send(4,'leave');
assert.deepEqual(table.queue,[3,5]);
for(let i=0;i<1800&&table.players[0]===1;i++)out=tick();
assert.equal(out[0][1].frame[0],'over');
assert.equal(Math.max(...out[0][1].frame.slice(1,3)),WIN);
assert.deepEqual(table.players,[3,5],'the next pair gets the table immediately');
assert.equal(table.game.phase,'ready');
assert.deepEqual(table.queue,[]);
join(6);
table.leave(3,now);
assert.deepEqual(table.players,[]);
assert.deepEqual(table.queue,[6]);
assert.ok(!table.has(5),'disconnect releases the opponent');
join(2);
table.tick(now+=31000);
assert.ok(!table.game,'idle match expires');
join(6);
table.tick(now+=31000);
assert.ok(!table.has(6),'unanswered challenge expires');
console.log('ok   mirrored inputs, serves, scoring, table lock, queue, disconnect and expiry');
