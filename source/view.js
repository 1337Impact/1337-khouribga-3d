// The two buttons under the icons: night and disco, only for your own eyes. Nothing here goes to the server.
// Each one shows what you see now. That is the campus of everybody until you press it, and again as soon as everybody has what you chose.
import * as sky from './sky.js';
import * as disco from './disco.js';
const KEYS={KeyN:'night',KeyB:'disco'}, SAY={night:'Night',disco:'Disco'}; let on={}, own={}, at={}, load=null, wait=false;
const see=()=>({night:sky.wished()??sky.dark(),disco:!!disco.S.show}), apart=()=>({night:sky.wished()!==null||sky.apart(),disco:disco.S.apart});
function draw(){const s=see(), a=apart(); for(const k in at)if(s[k]!==on[k]||a[k]!==own[k]){on[k]=s[k]; own[k]=a[k]; const b=at[k]; b.setAttribute('aria-pressed',String(s[k])); b.classList.toggle('own',a[k]); b.dataset.tip=SAY[k]+(s[k]?' on':' off')+(a[k]?', only for you':'')}}
export function flip(k){if(!at[k])return; if(k==='disco')disco.mine(!disco.S.show); else night(!see().night); draw()}
// first the pictures of the light, then the change, or you would stand in the dark. the last press counts
async function night(yes){sky.wish(yes); if(wait)return; wait=true; try{let w; do{w=sky.wished(); await load()}while(w!==sky.wished()); sky.mine(w)}finally{sky.wish(null); wait=false; draw()}}
// ready: loads the light that sky.js needs next
export function init(box,ready){load=ready; for(const b of box.querySelectorAll('button')){at[b.dataset.v]=b; b.onclick=e=>{flip(b.dataset.v); if(e.detail)b.blur()}} draw(); setInterval(draw,250)}
export const key=code=>{if(!KEYS[code])return false; flip(KEYS[code]); return true};
