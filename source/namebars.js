// The three bars of a speaking nameplate. Pure numbers, so test_voice_bars.mjs can check them without a browser or a graphics card.
// A bar is a share of the tallest one (the old static bars were 16, 34 and 22 pixels tall) and moves linearly between 0 and 1.
// The first bar answers first and the last a moment later; falling takes a little longer than rising.
export const PATTERN=[16/34,1,22/34], ATTACK=[.05,.065,.08], DECAY=[.18,.22,.26], THIN=.12;
export const create=()=>new Float32Array(3);
// move the three levels toward target (0..1) for dt seconds
export function step(v,target,dt){for(let k=0;k<3;k++){const d=target-v[k], s=dt/(d>0?ATTACK[k]:DECAY[k]); v[k]=Math.abs(d)<=s?target:v[k]+Math.sign(d)*s} return v}
// height of bar k as a share of the full bar geometry, never thinner than a hair while it is shown
export const height=(v,k)=>{const h=PATTERN[k]*v[k]; return h<THIN?THIN:h>1?1:h};
