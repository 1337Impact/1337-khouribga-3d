// node test_bubbles.mjs   the nearby chat bubbles' text rules: graphemes, truncation, mention marks, wrapping and range
import assert from 'node:assert/strict';
import * as B from './bubble.js';
import * as presence from './presence.js';
assert.deepEqual([B.REACH,B.MOST,B.LIFE,B.LINES],[12,6,5000,3],'the proposed defaults');
// one grapheme is one visible letter, even for joined emoji, flags and accents
assert.equal(B.graphemes('👨‍👩‍👧‍👦').length,1,'a joined family emoji'); assert.equal(B.graphemes('🇲🇦').length,1,'a flag'); assert.equal(B.graphemes('e\u0301').length,1,'e with a combining accent'); assert.equal(B.graphemes('سَلَام').length,4,'Arabic letters with marks');
const fam='👨‍👩‍👧‍👦'; assert.equal(B.clip(fam.repeat(200),160),fam.repeat(159)+'…','truncation counts graphemes and keeps the emoji whole'); assert.equal(B.clip('short'),'short'); assert.equal(B.clip('a'.repeat(200)),'a'.repeat(159)+'…');
// mentions are found with the same rules as pings; the line is cut into plain, mention and mention-of-me runs
{const runs=(t,me)=>B.runs(t,['Alice','Bob'],me);
 assert.deepEqual(runs('hey @Alice and @Bob','Bob'),[{text:'hey ',hot:0},{text:'@Alice',hot:1},{text:' and ',hot:0},{text:'@Bob',hot:2}],'my name is marked apart');
 assert.deepEqual(runs('@ALICE hi','alice'),[{text:'@ALICE',hot:2},{text:' hi',hot:0}],'capitals do not matter');
 assert.deepEqual(runs('mail me@alice.ma please','Alice'),[{text:'mail me@alice.ma please',hot:0}],'an email address is not a mention');
 assert.deepEqual(runs('@Alice2 @Bob','Bob'),[{text:'@Alice2 ',hot:0},{text:'@Bob',hot:2}],'a longer name is not Alice');
 assert.deepEqual(runs('salut @Bob, ça va ?','Bob'),[{text:'salut ',hot:0},{text:'@Bob',hot:2},{text:', ça va ?',hot:0}],'punctuation after a mention stays plain');
 assert.deepEqual(B.runs('hey @Bob and @Alice',['Alice'],'Bob'),[{text:'hey ',hot:0},{text:'@Bob',hot:2},{text:' and ',hot:0},{text:'@Alice',hot:1}],'the viewer name is marked even when the caller lists only the other visitors');}
// wrapping: three lines at most, cut between graphemes, never wide beyond max, ellipsis when cut
{const m=(s)=>B.graphemes(s).length*10, text='hello world this is a long message that will not fit in three lines of ten', lines=B.layout(text,['Alice'],'',m,100);
 assert.ok(lines.length<=3&&lines.length>=1,'three lines at most'); for(const l of lines){const w=l.reduce((s,r)=>s+m(r.text),0); assert.ok(w<=100||l.length===1&&w===10,'each line fits')}
 const joined=lines.flat().map(r=>r.text).join(''); assert.ok(joined.endsWith('…'),'a cut line ends with an ellipsis'); assert.ok(text.startsWith(joined.slice(0,-1).trimEnd()),'and is the start of the text');
 const full=B.layout('short line',[], '',m,100); assert.equal(full.flat().map(r=>r.text).join(''),'short line'); assert.equal(full.length,1);
 const word=B.layout('abcdefghijklmnopqrstuvwxyz0123456789',[], '',m,100); assert.equal(word.length,3,'a long word is cut anywhere'); assert.ok(word.flat().map(r=>r.text).join('').endsWith('…'));
 const keep=B.layout(`hi @Alice ${'x'.repeat(40)}`,['Alice'],'Alice',m,100); assert.deepEqual(keep[0][0],{text:'hi ',hot:0}); assert.deepEqual(keep[0][1],{text:'@Alice',hot:2},'a mention stays one run on its line');
 const rtl='مرحبا بكم في الحرم الجامعي'; const r=B.layout(rtl,[], '',m,120); assert.equal(r.flat().map(x=>x.text).join('').slice(0,rtl.length),rtl,'right-to-left text keeps its letters and order');
 const emo=B.layout(fam.repeat(7),[], '',m,20); assert.equal(emo.flat().map(x=>x.text).join(''),fam.repeat(5)+'…','emoji are never split'); assert.equal(emo.length,3,'three lines with a cut at the end'); }
// range: near enough and on the same floor
assert.equal(B.near({x:11.9,y:0,z:0},{x:0,y:0,z:0}),true); assert.equal(B.near({x:12.1,y:0,z:0},{x:0,y:0,z:0}),false); assert.equal(B.near({x:2,y:0,z:5.3},{x:2,y:0,z:0}),false,'another floor, even right above'); assert.equal(B.near({x:2,y:0,z:1.7},{x:2,y:0,z:0}),true,'a stair or a jump still counts');
// the bubble texture: a new size needs a new texture (three.js fixes the storage size at one upload, a resized canvas would give GL_INVALID_VALUE), the same size only re-uploads
assert.equal(B.refit(0,0,246,110),true,'no texture yet'); assert.equal(B.refit(246,110,318,110),true,'wider needs a new one'); assert.equal(B.refit(318,110,318,110),false,'same size re-uploads'); assert.equal(B.refit(318,110,318,206),true,'taller needs a new one');
// the visibility switch is local and remembered
{assert.equal(presence.on('bubbles'),true,'bubbles are on by default'); presence.set('bubbles',false); assert.equal(presence.on('bubbles'),false); assert.equal(presence.on('dots'),true,'turning bubbles off keeps the typing dots'); presence.set('bubbles',true); assert.ok(presence.keys().includes('bubbles'))}
console.log('bubbles: all fine');
