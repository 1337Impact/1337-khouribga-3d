// Who you can be and what you can wear. The page and the server both read this file and wear.json, so they agree on what a look may hold.
// The server gives every visitor one of the characters, and each has its own colour on the map. Red is you.
import WEAR from './wear.json';
export {WEAR};
export const LOOKS=WEAR.cast.length;
export const colour=look=>`hsl(${30+Math.round(look*111)%300} 72% 46%)`;
// a style is what somebody changed: names from wear.json and colours like #a3de83. a colour that is missing means the garment keeps its own.
// the face, the glasses, the big beard and the print on the chest belong to the character, unless a local style pins them (npc.js does for the Bocal staff)
export const SLOTS=['top','legs','shoes','hair','hat'], COLOURS=['topc','legsc','shoesc','hairc','hatc','skin'];
const LIST={top:'tops',legs:'legs',shoes:'shoes',hair:'hair',hat:'hats',eyes:'eyes'}, PLAIN={top:'tee',legs:'jeans',shoes:'s1',hair:'crop',hat:'none'}, STAYS=['eyes','beard','whiskers','glasses','print'];
export const list=slot=>WEAR[LIST[slot]], find=(slot,id)=>list(slot).find(x=>x.id===id);
// strangers send styles, so keep only what makes sense. null when nothing is left
export function tidy(s){if(!s||typeof s!=='object')return null; const o={}; for(const k of SLOTS)if(find(k,s[k]))o[k]=s[k]; for(const k of COLOURS)if(typeof s[k]==='string'&&/^#[0-9a-f]{6}$/i.test(s[k]))o[k]=s[k].toLowerCase(); return Object.keys(o).length?o:null}
// everything somebody wears. without a style it is what the character came in
export const full=(look,style)=>{const c=WEAR.cast[look]??WEAR.cast[0], o={...PLAIN,...(style??c)}; for(const k of STAYS)if(style?.[k]===undefined)o[k]=c[k]; return o};

// thumbs.js draws one small picture of every character and garment, all on one sheet. this is where each one lies
export const SHEET={wide:10,w:144,h:160,parts:['cast','tops','legs','shoes','hair','hats']};
export const cell=(part,i)=>{for(const p of SHEET.parts){if(p===part)return [i%SHEET.wide,Math.floor(i/SHEET.wide)]; i+=WEAR[p].length}};
export const cells=SHEET.parts.reduce((n,p)=>n+WEAR[p].length,0);
