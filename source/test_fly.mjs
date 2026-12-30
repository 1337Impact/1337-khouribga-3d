// node test_fly.mjs — the free camera that flies over the campus, without a browser
import assert from 'node:assert/strict';
import * as F from './fly.js';
const r3=v=>v.map(q=>{const t=+q.toFixed(3); return t===0?0:t});
const cam={position:{set(x,y,z){this.x=x;this.y=y;this.z=z}}, rotation:{set(p,y,o){this.x=p;this.y=y;this.z=o}}};
assert.equal(F.active(),false,'starts on the ground');
F.take({x:1,y:2,z:3},.5,.1); assert.equal(F.active(),true); assert.deepEqual(F.where(),[1,2,3]);
F.eye(cam); assert.deepEqual([cam.position.x,cam.position.y,cam.position.z],[1,2,3]); assert.deepEqual([cam.rotation.x,cam.rotation.y,cam.rotation.z],[.1,.5,0]);
// the mouse turns the camera, pitch stops at the zenith and the ground
const y0=F.facing().yaw; F.look(10,0,.01); assert.ok(F.facing().yaw<y0,'to the right the yaw goes down'); F.look(0,-1e6,.01); assert.equal(F.facing().pitch,1.55); F.look(0,1e6,.01); assert.equal(F.facing().pitch,-1.55);
// yaw zero looks along -z: W flies that way, D to the right, Space rises, Shift sinks
F.take({x:0,y:0,z:0},0,0); assert.equal(F.press('KeyW',true),true); F.tick(1); assert.deepEqual(r3(F.where()),[0,0,-12]);
assert.equal(F.press('KeyW',false),true); F.press('KeyD',true); F.tick(1); assert.deepEqual(r3(F.where()),[12,0,-12]); F.press('KeyD',false);
F.take({x:0,y:0,z:0},Math.PI/2,0); F.press('KeyW',true); F.tick(1); assert.deepEqual(r3(F.where()),[-12,0,0],'facing west, forward is -x'); F.press('KeyW',false);
F.take({x:0,y:0,z:0},0,0); F.press('Space',true); F.tick(.5); F.press('Space',false); assert.deepEqual(r3(F.where()),[0,6,0],'Space rises'); F.press('ShiftLeft',true); F.tick(.25); assert.deepEqual(r3(F.where()),[0,3,0],'Shift sinks'); F.press('ShiftLeft',false);
// two directions at once keep the speed: nothing goes faster sideways
F.take({x:0,y:0,z:0},0,0); F.press('KeyW',true); F.press('KeyD',true); F.tick(1); assert.ok(Math.abs(Math.hypot(F.where()[0],F.where()[2])-12)<1e-9); F.press('KeyW',false); F.press('KeyD',false);
// the wheel changes the speed, between its limits
assert.equal(F.tick(0),undefined,'a frame gives nothing back'); const s0=F.speedNow(); F.wheel(0); assert.equal(F.speedNow(),s0,'a wheel that does not turn changes nothing'); F.wheel(-1); assert.ok(F.speedNow()>s0); for(let i=0;i<40;i++)F.wheel(-1); assert.equal(F.speedNow(),48); for(let i=0;i<80;i++)F.wheel(1); assert.equal(F.speedNow(),1.5);
// the camera stays within reach of the campus, and only flying keys are taken
F.take({x:0,y:0,z:0},0,0); for(let i=0;i<100;i++)F.wheel(-1); for(let i=0;i<200;i++){F.press('KeyW',true); F.tick(1)} F.press('KeyW',false); assert.equal(F.where()[2],-600,'no flying off to infinity');
assert.equal(F.press('KeyE',true),false,'the interact key is not ours'); assert.equal(F.press('KeyT',true),false);
// landing lets every key go; taking off again starts still
F.take({x:0,y:0,z:0},0,0); F.press('KeyW',true); F.land(); assert.equal(F.active(),false); F.take({x:0,y:0,z:0},0,0); F.tick(1); assert.deepEqual(F.where(),[0,0,0],'keys are released on take-off');
F.take({x:9000,y:-999,z:0},0,0); assert.deepEqual(F.where(),[600,-3,0],'take-off clamps to the box, just above the parking floor');
console.log('fly: all fine');
