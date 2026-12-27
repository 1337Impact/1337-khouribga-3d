// Run with Node 22.13+ using an in-memory stand-in for the room's SQLite storage.
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {ChatTimeouts} from './chat_timeout.js';

const db=new DatabaseSync(':memory:');
const sql={exec:(query,...args)=>db.prepare(query).all(...args)};
const room=new ChatTimeouts(sql), start=1_800_000_000_000;
const send=(ms,blocked=false)=>room.review('a',blocked,start+ms,start+ms);
assert.equal(send(0),'');
assert.match(send(0,true),/30s/);
assert.match(send(1000),/29s/);
assert.equal(room.review('b',false,start,start),'');
assert.match(send(2000,true),/1m 28s/);
assert.match(new ChatTimeouts(sql).review('a',false,start+3000,start+3000),/1m 27s/);
assert.match(room.review('a',false,start+89999,start+90001),/again now/);
assert.equal(send(90000),'');
assert.match(send(91000,true),/2m 0s/);
assert.match(send(211000+86400000,true),/30s/);
for(let i=0;i<10;i++)room.review('c',true,start,start);
const row=db.prepare("SELECT * FROM chat_timeouts WHERE visitor='c'").get();
assert.equal(row.step_ms,3600000);
assert.equal(row.until_ms-start,30000*127+3*3600000);
db.close();
console.log('Chat timeout checks passed');
