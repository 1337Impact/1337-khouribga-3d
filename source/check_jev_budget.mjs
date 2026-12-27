// Offline checks for local filtering and rolling limits. No OpenRouter credentials needed.
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {JevBudget} from './jev_budget.js';
import {localAbuse} from './local_abuse.js';

for(const text of ['wtf','what the fuck','holly shit','you are fucking great','fin kayn lkelb?','كلب','class','salam khoya'])
  assert.equal(localAbuse(text),false,text);
for(const text of ['fuck you','I want to fuck you','sir t9wed','S.I.R T9WED','wld l97baaa','بغيت نحويك','يا ولد القحبة','سِـير تقود','bghit n7wik','layn3el din mok','nique ta mère'])
  assert.equal(localAbuse(text),true,text);

const db=new DatabaseSync(':memory:');
const sql={exec:(query,...args)=>db.prepare(query).all(...args)};
const limits=new JevBudget(sql), start=1_800_000_000_000;
for(let minute=0;minute<10;minute++){
  const now=start+minute*60000;
  for(let user=0;user<5;user++){
    for(let i=0;i<12;i++)assert(limits.reserve('user'+user,'campus',now));
    assert(!limits.reserve('user'+user,'other-ip',now+59999));
  }
  assert(!limits.reserve('new-browser','campus',now+59999));
}
const resumed=new JevBudget(sql);
assert(!resumed.reserve('user0','new-ip',start+3599999));
assert(!resumed.reserve('new-browser','campus',start+3599999));
assert(resumed.reserve('new-browser','new-ip',start+3599999));
assert(resumed.reserve('user0','campus',start+3600000));
db.close();
console.log('Local abuse and rolling Jev limits passed');
