// node test_lift.mjs
import assert from 'node:assert/strict';
import {HZ,restoreLift,liftCall,liftMove,busy} from './lift.js';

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
console.log('Elevator restore, calls and door cycles passed');
