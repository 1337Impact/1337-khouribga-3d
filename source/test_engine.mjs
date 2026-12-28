// node test_engine.mjs — an engine or tyre recording that failed to load is tried again, not latched off for the session
import assert from 'node:assert/strict';
import {Voice} from './engine.js';
let clips=0, decodes=0;
const clip=async name=>{clips++; if(clips===1) throw new Error('offline'); return {slice:()=>({buffer:new ArrayBuffer(4)})}};
const buf={sampleRate:100, duration:25, getChannelData:()=>new Float32Array(600)};
const ctx={createBuffer:(ch,len,R)=>({copyToChannel(){}, getChannelData:()=>new Float32Array(len)}), decodeAudioData:(b,ok,no)=>{decodes++; ok(buf)}};
const v=new Voice({kit:()=>({ctx})},clip);
// the file: a failed fetch is not cached
assert.equal(await v.fetch('engine_m4'),null,'first try fails'); assert.equal(clips,1,'fetched once');
assert.ok(await v.fetch('engine_m4'),'second try reaches the file again'); assert.equal(clips,2,'fetched twice');
// the engine: a failed decode does not latch the kind off
v.decode=async()=>null; await v.motor('m4'); assert.equal(v.bag.m4,undefined,'a failed motor is not kept as loaded'); assert.ok(v.next.m4>Date.now(),'and waits a moment before the next try');
delete v.decode; v.next.m4=0; await v.motor('m4'); assert.ok(v.bag.m4&&v.bag.m4.loops.length===8&&v.bag.m4.start,'the same kind loads on the next try');
// the tyres: a failed decode leaves it free to try again after the pause
v.decode=async()=>null; await v.tyres(); assert.equal(v.squeal,undefined); assert.equal(v.asked,false,'a failed tyre load is not kept'); assert.ok(v.at>Date.now(),'and waits a moment before the next try');
delete v.decode; v.at=0; await v.tyres(); assert.ok(v.squeal,'the tyre recording loads on the next try');
console.log('engine: all fine');
