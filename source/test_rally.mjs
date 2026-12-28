// node test_rally.mjs — table tennis in metres, independent of WebGL and frame rate.
import assert from 'node:assert/strict';
import {Rally,END,WIN,NET,BALL} from './rally.js';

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
