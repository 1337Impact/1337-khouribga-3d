// The language of the staff, only for your own eyes: Moroccan Darija ('ary') for visitors in Morocco, English ('en') for everybody else. The words stand in staff.js, npc.js and darija.js.
// functions/lang.js says which one, and only when somebody of the staff loads. Whoever chooses in the talk window keeps that choice in this browser. Other visitors never hear of it, they read every line in their own language.
import {TALK} from './darija.js';
import {STAFF,line} from './staff.js';
const KEY='staff_lang', OK=['ary','en']; let own=null, guess='en', asked=false; const told=[];
try{const v=localStorage.getItem(KEY); if(OK.includes(v))own=v}catch{}
export const lang=()=>own??guess, darija=()=>lang()==='ary';
export const changed=f=>told.push(f);
const set=f=>{const was=lang(); f(); if(lang()!==was)for(const t of told)t()};
export function ask(){if(asked||own||!/^https?:$/.test(location.protocol))return; asked=true;
  fetch('/lang',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)}).then(r=>r.ok?r.json():null).then(o=>{if(OK.includes(o?.lang))set(()=>{guess=o.lang})}).catch(()=>{})}   // without an answer they speak English
export function other(){set(()=>{own=darija()?'en':'ary'}); try{localStorage.setItem(KEY,own)}catch{}}
// line n of number i in this language, shaped like line() in staff.js
export function words(i,n){const l=line(i,n), d=l&&darija()&&TALK[STAFF[i].id][n]; return d?[d[0],...l.slice(1).map(([t,to],k)=>[d[k+1]??t,to])]:l}
