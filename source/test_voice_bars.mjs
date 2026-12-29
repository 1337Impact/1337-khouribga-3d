// node test_voice_bars.mjs   the shown voice level and the three nameplate bars, without a browser or an audio card
import assert from 'node:assert/strict';
import * as V from './voice.js';
import * as B from './namebars.js';
// the RMS of one frame becomes a bounded level: silence is zero, ordinary speech climbs to one
assert.equal(V.shape(0),0); assert.equal(V.shape(.008),0,'below the noise gate'); assert.ok(V.shape(.03)>0&&V.shape(.03)<1); assert.equal(V.shape(.128),1); assert.equal(V.shape(5),1,'never above one');
assert.equal(V.approach(0,1,.03),.5,'rises all the way in 60 ms'); assert.equal(V.approach(0,1,.06),1); assert.equal(V.approach(1,0,.11),.5,'falls all the way in 220 ms'); assert.equal(V.approach(1,0,.22),0); assert.equal(V.approach(0,0,.1),0);
// one real link, a made-up meter: the read-only level is zero for silence, muted, out of reach and gone
let amp=0, ear={x:0,y:0,z:-2,level:true};
const mk=()=>({source:{disconnect(){}},dull:{frequency:{value:0,setTargetAtTime(){}}},pan:{maxDistance:0,positionX:{setTargetAtTime(){}},positionY:{setTargetAtTime(){}},positionZ:{setTargetAtTime(){}}},gain:{gain:{value:0,setTargetAtTime(){}},disconnect(){}},meter:{a:{getFloatTimeDomainData(b){b.fill(amp)}},b:new Float32Array(512)}});
V.init({id:()=>1,radius:()=>50,reach:()=>50,people:()=>[{id:2,mic:true,far:2}],sound:()=>null,ear:()=>ear,send(){}});
const lk={id:2,n:1,caller:false,pc:null,sent:null,queue:[],born:performance.now(),near:performance.now(),level:0,loud:0,heard:false,lvl:0,stream:null,node:mk()};
V.S.links.set(2,lk);
const run=sec=>{for(let i=0;i<Math.round(sec/.02);i++)V.update(.02)};
run(.1); assert.equal(V.level(2),0,'silence shows nothing'); assert.equal(V.talking(2),false);
amp=.128; V.update(.02); assert.ok(Math.abs(V.level(2)-1/3)<1e-6,'after one 20 ms frame a third of the way up'); run(.05); assert.equal(V.level(2),1,'at full voice in 60 ms'); assert.ok(V.talking(2),'and counted as talking');
for(let i=0;i<50;i++)V.update(.02); assert.equal(V.level(2),1,'stays bounded while loud');
V.hush(2,true); assert.equal(V.level(2),0,'muted is zero at once'); run(.3); assert.equal(V.level(2),0,'and while muted it stays zero');
V.hush(2,false); assert.equal(V.level(2),0,'falling to zero while muted'); run(.06); assert.equal(V.level(2),1,'the voice comes back after unmuting');
amp=0; run(.1); assert.ok(Math.abs(V.level(2)-(1-.1/.22))<1e-9,'falling at the decay speed'); run(.12); assert.equal(V.level(2),0,'and gone after 220 ms of silence');
amp=.128; run(.06); assert.equal(V.level(2),1);
ear={x:0,y:0,z:-80}; V.update(.02); assert.equal(V.level(2),0,'out of reach is zero at once'); assert.ok(lk.lvl>0,'while the shown value falls quietly');
ear={x:0,y:0,z:-2}; run(.06); assert.equal(V.level(2),1); V.drop(2); assert.equal(V.level(2),0,'disconnected is zero'); assert.equal(V.S.links.size,0);
// the three bars: staggered rise and fall, bounded, full level is the old static picture, never thinner than a hair
assert.equal(B.PATTERN.length,3); const v=B.create(); assert.ok(v instanceof Float32Array);
B.step(v,1,.02); assert.ok(v[0]>v[1]&&v[1]>v[2],'the bars rise one after the other');
B.step(v,1,1); assert.deepEqual([...v],[1,1,1],'bounded at the top');
assert.ok(Math.abs(B.height(v,0)-16/34)<1e-9&&B.height(v,1)===1&&Math.abs(B.height(v,2)-22/34)<1e-9,'full level draws the old static bars');
B.step(v,0,.1); assert.ok(v[0]<v[1]&&v[1]<v[2],'and fall at different speeds'); assert.ok(B.height(v,0)>=B.THIN);
B.step(v,0,5); assert.deepEqual([...v],[0,0,0]); assert.equal(B.height(v,0),B.THIN,'shown bars never vanish thinner than a hair'); assert.ok(B.height({0:9,1:9,2:9},0)<=1);
console.log('voice bars: all fine');
