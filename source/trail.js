// Where a visitor spends time, for the heat map in PostHog. app2.js asks once a second, so this costs nothing in a frame.
// The seconds add up in squares of one metre. Once a minute they go out as one event, time_spent, and the rest when the page goes away.
// A square is "floor,x,y,kind,seconds" in plan metres, where x and y are its lower left corner. floor: 0 ground, 1 mezzanine, 2 to 4 the floors 1 to 3, 5 parking, the same as CUT in map.js.
// kind: w walks or stands, d drives, m sits at an iMac, s sits, i idle, which means no key, no mouse and no step for two minutes.
const FLOORS=[0,2.75,5.3,8.55,11.8], EVERY=60, REST=120;
export const floorOf=z=>z<-1.2?5:FLOORS.reduce((k,h,i)=>z>h-1.2?i:k,0);
export function trail(send){const cells=new Map(); let full=0, still=0, was=null;
  const out=how=>{if(!cells.size)return; const list=[...cells].map(([k,s])=>k+','+Math.round(s*10)/10).filter(c=>!c.endsWith(',0')), sum=Math.round(full); cells.clear(); full=0; if(list.length)send('time_spent',{seconds:sum,cells:list},how)};
  return {out,
    // a key, a click or a move of the mouse
    awake(){still=0},
    // sec: how long since the last call. a computer that slept does not count
    add(sec,[x,y,z],kind){if(!(sec>0)||![x,y,z].every(Number.isFinite))return; sec=Math.min(sec,2); if(was&&Math.hypot(x-was[0],y-was[1],z-was[2])>.3)still=0; else still+=sec; if(!was||still===0)was=[x,y,z];
      const k=[floorOf(z),Math.floor(x),Math.floor(y),still>REST?'i':kind].join(); cells.set(k,(cells.get(k)??0)+sec); full+=sec; if(full>=EVERY)out()}}}
