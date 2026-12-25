// node test_lift.mjs
import assert from 'node:assert/strict';
import {HZ,newLift,restoreLift,liftCall,liftMove,liftSync,busy} from './lift.js';

assert.equal(HZ[4],-3.5); // P is a valid saved stop below the ground floor.
for(const saved of [undefined,...HZ.keys(),HZ.length,-1,1.5,'2',null,NaN]){
  const writes=[];
  const lift=await restoreLift({
    get:key=>{assert.equal(key,'at'); return saved},
    put:(key,value)=>writes.push([key,value])
  });
  const valid=[0,1,2,3,4].includes(saved), floor=valid?saved:0;
  assert.deepEqual(writes,valid||saved===undefined?[]:[['at',0]]);
  assert.equal(lift.at,floor);
  assert.equal(lift.z,HZ[floor]);
  // One call should open the doors once and leave them closed until the next call.
  for(const target of [floor,2,4,0]){
    liftCall(lift,target);
    let openings=0;
    for(let i=0;i<1000;i++){
      const closed=lift.door===0;
      liftMove(lift,.02,()=>false);
      if(closed&&lift.door>0)openings++;
    }
    assert.equal(openings,1);
    assert.equal(lift.z,HZ[target]);
    assert.equal(busy(lift),false);
  }
}
// A page from before an update hears about a floor it does not know. Every number has to stay a number.
{const lift=newLift(), far=HZ.length, says={z:-6,at:far,v:1,door:0,hold:0,go:far,q:[far,2]};
  liftSync(lift,says); liftSync(lift,says,3); assert.deepEqual(lift.q.filter(k=>k>=far),[]); for(let i=0;i<500;i++)liftMove(lift,.02,()=>false);
  for(const k of ['z','at','v','door','hold'])assert.ok(Number.isFinite(lift[k]),k); assert.ok(HZ[lift.at]!==undefined)}
console.log('Elevator restore, calls, door cycles and unknown floors passed');
