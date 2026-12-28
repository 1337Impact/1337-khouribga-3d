// node test_voice_state.mjs — what the voice bookkeeping keeps across a reconnect and what it lets go when somebody leaves
import assert from 'node:assert/strict';
import * as V from './voice.js';
V.hush(7,true); V.hush(8,true);
V.reset();   // your own line dropped: the others keep their ids, so your mutes of them must stay
assert.equal(V.S.hushed.has(7),true,'a mute survives your own reconnect');
assert.equal(V.S.hushed.has(8),true);
V.left(7);   // visitor 7 left the room for good
assert.equal(V.S.hushed.has(7),false,'a mute of somebody who left is forgotten');
assert.equal(V.S.hushed.has(8),true,'others stay muted');
V.hush(7,false); V.hush(8,false); assert.equal(V.S.hushed.size,0);
console.log('voice state: all fine');
