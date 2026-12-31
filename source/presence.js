// Which small presence hints this browser shows around other visitors. Kept in this browser only, like the sound panel; nothing goes to the server, and nobody else knows what you turned off.
const KEY='presence', DEF={dots:true,bubbles:true}, S={...DEF}, hears=[];
try{const o=JSON.parse(localStorage.getItem(KEY)); for(const k in DEF)if(typeof o?.[k]==='boolean')S[k]=o[k]}catch{}
export const on=k=>S[k]!==false;
export function set(k,v){S[k]=!!v; try{localStorage.setItem(KEY,JSON.stringify(S))}catch{} for(const f of [...hears])try{f()}catch{}}
export const watch=f=>{hears.push(f)};
export const keys=()=>Object.keys(DEF);
