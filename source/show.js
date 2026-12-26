// Disco mode as the server keeps it: which music plays, since when, how loud and until when. server.js uses it, disco.js in the page shows it.
// A song is only ever the 11 letters of a YouTube video, never an address. Without one the built-in music plays.
const num=(v,a,b,d)=>{const n=typeof v==='number'?v:NaN; return n>=a&&n<=b?n:d};
const LEAD=3000, HOUSE=118;   // milliseconds until a new song starts, so every page can load it first. then the beats a minute of audio/disco.mp3, which disco.js and disco.py also know
export const song=v=>typeof v==='string'&&/^[\w-]{11}$/.test(v)?v:null;
// what comes out of a wish. on: false ends it. a wish names only what changes
export function mix(was,o,now){if(was?.until&&now>=was.until)was=null; if(o.on===false||!was&&o.on!==true)return null;
  const s=was?{...was,began:was.began??was.at}:{song:null,bpm:HOUSE,first:0,vol:70,at:now+LEAD,began:now+LEAD,until:null};
  if('song' in o){s.song=song(o.song); s.bpm=HOUSE; s.first=0; s.at=now+LEAD-Math.round(num(o.from,0,36e3,0)*1000)}
  if(s.song){s.bpm=num(o.bpm,40,220,s.bpm); s.first=num(o.first,0,600,s.first)}
  s.vol=Math.round(num(o.vol,0,100,s.vol)); if('minutes' in o){const m=num(o.minutes,1,1440,0); s.until=m?now+m*6e4:null} return s}
// the same for the pages. their clocks are not ours, so all times count from t. since: how long the song plays already, below 0 before it starts. early: how much longer the disco itself goes on, because the cats stopped then. left: how long the disco goes on, or null
export const news=(s,now)=>!s||s.until&&now>=s.until?null:{song:s.song,bpm:s.bpm,first:s.first,vol:s.vol,t:now%2**32,since:now-s.at,early:s.at-(s.began??s.at),left:s.until?s.until-now:null};
