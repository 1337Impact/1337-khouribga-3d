// node test_tune.mjs   checks the rules of YouTube on the PlayStations without a browser: whose playground it is, the ten minutes, what everybody may change, and how loud it is where. test_bank.mjs checks the money
import assert from 'node:assert/strict';
import {Tunes,wish,hall,loud,PRICE,TIME,LEAD,HALLS} from './tune.js';
import {inside,HALL,FLOORS,SCREENS} from './couch.js';
const V='dQw4w9WgXcQ', W='abcdefghijk', T=1.8e12, M=6e4;
assert.equal(PRICE,100); assert.equal(TIME,10); assert.equal(HALLS*2,SCREENS,'two PlayStations in each playground');
// what a page may ask for
assert.deepEqual(wish({song:V,from:42.4,vol:30.4,on:true,left:9e9,who:'x',i:3}),{song:V,from:42,vol:30,on:true}); assert.deepEqual(wish({vol:0}),{vol:0}); assert.deepEqual(wish({on:false}),{on:false}); assert.deepEqual(wish({song:V,from:-4}),{song:V,from:0});
for(const o of [null,undefined,{},{song:'https://youtu.be/'+V},{song:V+'x'},{song:'"><script>'},{vol:101},{vol:-1},{vol:'50'},{vol:NaN},{on:1},{minutes:60}])assert.equal(wish(o),null,JSON.stringify(o));
// ten minutes for one playground, on the PlayStation where it began
{const t=new Tunes(), at=n=>t.news(n).l; assert.deepEqual(at(T),[null,null]); assert.ok(!t.turn(0,{song:V},T),'nobody plays for nothing'); assert.ok(!t.start(0,{song:'x'},'amal',T)&&!t.start(4,{song:V},'amal',T)&&!t.start(-1,{song:V},'amal',T)&&!t.start(0.5,{song:V},'amal',T));
  assert.ok(t.start(1,{song:V,from:30},'amal',T)); const s=at(T)[0]; assert.deepEqual(s,{i:1,song:V,vol:70,on:true,since:30e3-LEAD,left:10*M,who:'amal'}); assert.ok(!t.start(1,{song:W},'b',T+1)&&!t.start(0,{song:W},'b',T+1),'neither here nor at the other PlayStation of this playground'); assert.ok(t.start(2,{song:W},'karim',T+M),'the other floor has its own'); assert.deepEqual(at(T+M).map(r=>[r.i,r.song,r.left]),[[1,V,9*M],[2,W,10*M]]);
  assert.ok(!t.turn(0,{on:false},T+M)&&!t.turn(3,{vol:1},T+M),'the other PlayStation changes nothing'); assert.ok(t.turn(1,{song:W,from:10},T+2*M)); let r=at(T+2*M)[0]; assert.deepEqual([r.song,r.since,r.left,r.who],[W,10e3-LEAD,8*M,'amal'],'another video adds no time');
  assert.ok(t.turn(1,{vol:20},T+3*M)); r=at(T+3*M)[0]; assert.deepEqual([r.vol,r.since],[20,M+10e3-LEAD],'the volume does not start it again'); assert.ok(!t.turn(1,{vol:20},T+3*M),'nothing new, no news'); assert.ok(!t.turn(1,{on:true},T+3*M)); assert.ok(t.turn(1,{on:false},T+4*M)); r=at(T+4*M)[0]; assert.deepEqual([r.on,r.left],[false,6*M],'the time goes on while it is off'); assert.ok(!t.start(0,{song:V},'b',T+4*M),'and the playground stays taken');
  assert.ok(t.turn(1,{on:true},T+5*M)); assert.deepEqual([at(T+5*M)[0].since,at(T+5*M)[0].left],[-LEAD,5*M]); t.turn(1,{on:false},T+5*M); t.turn(1,{song:V},T+6*M); assert.ok(at(T+6*M)[0].on,'a new video turns it on again');
  // the room sleeps and wakes up again
  const u=new Tunes(JSON.parse(JSON.stringify(t.t))); assert.deepEqual(u.news(T+7*M),t.news(T+7*M)); for(const old of [null,{},[{i:0,song:'x'}],[{i:3,song:V,until:9e15}],'x'])assert.deepEqual(new Tunes(old).t,[null,null]);
  assert.ok(at(T+10*M-1)[0]); assert.equal(at(T+10*M)[0],null,'after ten minutes it is over'); assert.ok(at(T+10*M)[1]); assert.ok(!t.turn(1,{on:true},T+10*M)); assert.ok(t.start(0,{song:V},'b',T+10*M),'and somebody pays again, at either PlayStation')}
// how loud. inside, at the elevators, on the stairs, in the cluster of the same floor, and elsewhere
{const [a,b,c,d]=HALL; for(let h=0;h<2;h++){const z=FLOORS[h]; let last=2; for(let x=a+.2;x<b;x+=.5)for(let y=c+.2;y<d;y+=.5){assert.ok(inside(h*2,{x,y,z})); assert.equal(loud(h,x,y,z),1,'full everywhere inside')}
  for(let x=a+1;x>a-30;x-=.25){const v=loud(h,x,7.7,z); assert.ok(v<=last&&last-v<.1||last===2,'no jump'); last=v} const door=loud(h,a-3,7.7,z), far=loud(h,a-13,7.7,z); assert.ok(door>.5&&far>.05&&far<.2,`${door} then ${far}`); assert.equal(loud(h,a-25,7.7,z),0); assert.ok(loud(h,a-3,12,z)<door,'a wall takes some of it');
  assert.equal(loud(1-h,30,7,z),0,'nothing through the floor'); assert.equal(loud(h,30,7,0),0); assert.equal(loud(h,30,7,11.8),0); assert.equal(loud(h,b+5,7,z),0,'nothing outside'); const up=loud(h,a-5,7.7,z+1.6); assert.ok(up>0&&up<loud(h,a-5,7.7,z),'half way up the stairs a little')}}
assert.deepEqual([0,1,2,3].map(hall),[0,0,1,1]); console.log('tune: all fine');
