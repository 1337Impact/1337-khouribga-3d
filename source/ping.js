// Pings in the chat: @ and a name. The rules only, so test_chat.mjs can check them without a browser. chat.js shows them.
// A ping is plain text. Every page finds its own name in it, so the server knows nothing about pings.
const same=(a,b)=>a.toLowerCase()===b.toLowerCase(), LONG=18;   // the longest name, see clean in server.js
// an @ in the middle of a word is no ping, or every email address would be one. and @ali does not call ali2, ali-b or ali.b
const inside=/[\p{L}\p{M}\p{N}_]$/u, more=/^(?:[\p{L}\p{M}\p{N}_]|[-.][\p{L}\p{N}])/u;
// where text calls one of the names: [start, end, name]. names may hold spaces, so the longest one that fits wins
export function marks(text,names){const sorted=[...new Set(names)].filter(Boolean).sort((a,b)=>b.length-a.length), out=[];
  for(let i=text.indexOf('@');i>=0;i=text.indexOf('@',i+1)){if(inside.test(text.slice(0,i)))continue;
    const n=sorted.find(n=>same(text.slice(i+1,i+1+n.length),n)&&!more.test(text.slice(i+1+n.length))); if(n){out.push([i,i+1+n.length,n]); i+=n.length}}
  return out}
export const calls=(text,names,me)=>!!me&&marks(text,[...names,me]).some(m=>same(m[2],me));
// what you type behind an @ right now: where the @ stands and the letters after it, or null
export function typing(text,caret){const t=text.slice(0,caret), at=t.lastIndexOf('@'); if(at<0||inside.test(t.slice(0,at)))return null; const q=t.slice(at+1); return q.length>LONG+1||/^\s/.test(q)?null:{at,q}}
// how a chosen name replaces what was typed behind the @. text is the whole input, spot comes from typing(), sel is the end of a selection (by default the caret).
// what gets replaced runs from the @ to the end of the selection (the caret when nothing is selected). the rest of the name after that is taken once if the text there is that same rest ending at a boundary. a space follows the name unless a space or punctuation is already there.
// returns [new text, caret]
export function complete(text,spot,name,sel=spot.at+1+spot.q.length){
  const end0=Math.max(spot.at+1+spot.q.length,sel), head=text.slice(0,spot.at)+'@'+name, typed=text.slice(spot.at+1,end0), low=name.toLowerCase();
  let end=end0;
  const rest=low.startsWith(typed.toLowerCase())?name.slice(typed.length):'';
  if(rest&&text.slice(end0,end0+rest.length).toLowerCase()===rest.toLowerCase()&&!more.test(text.slice(end0+rest.length)))end=end0+rest.length;
  const after=text.slice(end);
  if(!after)return [head+' ',head.length+1];
  if(/^\s/.test(after))return [head+after,head.length+(after[0]===' '?1:0)];
  if(/^[\p{L}\p{M}\p{N}_]/u.test(after))return [head+' '+after,head.length+1];
  return [head+after,head.length];
}
// who fits these letters. names that start with them come first. a complete name with a space behind it is done
export function fits(q,names,most=5){const l=q.toLowerCase(), all=[...new Set(names)].filter(Boolean); if(/\s$/.test(q)&&all.some(n=>same(n,q.trim())))return [];
  const rank=n=>{const m=n.toLowerCase(); return m===l?0:m.startsWith(l)?1:m.includes(l)?2:3};
  return all.map(n=>[rank(n),n]).filter(x=>x[0]<3).sort((a,b)=>a[0]-b[0]||a[1].localeCompare(b[1])).slice(0,most).map(x=>x[1])}
