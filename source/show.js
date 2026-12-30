// Disco mode as the server keeps it: which music plays, since when, how loud and until when. server.js uses it, disco.js in the page shows it.
// A song is only ever the 11 letters of a YouTube video, never an address. Without one the built-in music plays.
const num=(v,a,b,d)=>{const n=typeof v==='number'?v:NaN; return n>=a&&n<=b?n:d};
const LEAD=3000, HOUSE=118;   // milliseconds until a new song starts, so every page can load it first. then the beats a minute of audio/disco.mp3, which disco.js and disco.py also know
// what a visitor pays for a disco, in dirhams, and how many minutes it lasts. then the floor in front of the stage screen, in plan metres: whoever starts one stands there. booth.js and server.js both ask
export const PRICE=2000, TIME=10, atScreen=(x,y,z)=>x>31.5&&x<40.5&&y>3&&y<12.6&&z>11&&z<13;
export const song=v=>typeof v==='string'&&/^[\w-]{11}$/.test(v)?v:null;
// a link to a YouTube video, as people paste it: {song,from}, or null. from: the second it starts at
export function link(s){let u; try{u=new URL(/^https?:\/\//i.test(s)?s:'https://'+s)}catch{return null} const h=u.hostname.toLowerCase().replace(/^(www|m|music)\./,''), p=u.pathname.split('/');
  const id=song(h==='youtu.be'?p[1]:h==='youtube.com'||h==='youtube-nocookie.com'?p[1]==='watch'?u.searchParams.get('v'):/^(shorts|live|embed)$/.test(p[1])?p[2]:null:null); if(!id)return null;
  const t=/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(u.searchParams.get('t')??u.searchParams.get('start')??''), from=t?(+(t[1]??0)*60+ +(t[2]??0))*60+ +(t[3]??0):0; return {song:id,from:from<=36e3?from:0}}
// what the DJ may change: the song and the volume, nothing else. null when nothing of it is right
export function knob(o){const w={}; if(o.song===null||song(o.song)){w.song=o.song; if(o.song)w.from=num(o.from,0,36e3,0)} if(num(o.vol,0,100,-1)>=0)w.vol=o.vol; return Object.keys(w).length?w:null}
// what comes out of a wish. on: false ends it. a wish names only what changes
export function mix(was,o,now){if(was?.until&&now>=was.until)was=null; if(o.on===false||!was&&o.on!==true)return null;
  const s=was?{...was,began:was.began??was.at}:{song:null,bpm:HOUSE,first:0,vol:70,at:now+LEAD,began:now+LEAD,until:null,...(o.by&&{by:o.by,who:o.who})};   // by: the wallet of whoever paid, which nobody else may ever hear. who: their name
  if('song' in o){s.song=song(o.song); s.bpm=HOUSE; s.first=0; s.at=now+LEAD-Math.round(num(o.from,0,36e3,0)*1000)}
  if(s.song){s.bpm=num(o.bpm,40,220,s.bpm); s.first=num(o.first,0,600,s.first)}
  s.vol=Math.round(num(o.vol,0,100,s.vol)); if('minutes' in o){const m=num(o.minutes,1,1440,0); s.until=m?now+m*6e4:null} return s}
// the same for the pages. their clocks are not ours, so all times count from t. since: how long the song plays already, below 0 before it starts. early: how much longer the disco itself goes on, because the cats stopped then. left: how long the disco goes on, or null
export const news=(s,now)=>!s||s.until&&now>=s.until?null:{song:s.song,bpm:s.bpm,first:s.first,vol:s.vol,t:now%2**32,since:now-s.at,early:s.at-(s.began??s.at),left:s.until?s.until-now:null,...(s.who&&{who:s.who})};
