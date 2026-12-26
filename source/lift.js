// The elevator as plain numbers. The page and the server run the same code, so everybody sees the cabin in the same place.
// HZ holds the floors 0 to 3 and then P, the parking under the building. Positions are plan metres. z is the height of the cabin, at the floor it left last, go the floor it moves to, q the floors that wait.
export const HZ=[0,5.3,8.55,11.8,-3.5], CX=22.35;
export const newLift=(at=0)=>({z:HZ[at],at,v:0,door:0,hold:0,go:null,q:[]});
// Preview rooms can outlive a building layout. Repair obsolete floors before the first visitor joins.
export async function restoreLift(storage){
  const saved=await storage.get('at');
  if(saved===undefined)return newLift();
  if(Number.isInteger(saved)&&saved>=0&&saved<HZ.length)return newLift(saved);
  await storage.put('at',0);
  return newLift()}
export function liftCall(L,k){if(L.go===null&&L.at===k){L.hold=3.2;return} if(!L.q.includes(k)&&L.go!==k)L.q.push(k)}
// somebody between the doors keeps them open
export const between=(L,x,y,z)=>Math.abs(x-CX)<.95&&y>14.15&&y<15.12&&Math.abs(z-L.z)<.6;
export const busy=L=>L.go!==null||L.q.length>0||L.door>0||L.hold>0;
// one small step in time. held() says if somebody stands between the doors. returns how far the cabin moved
export function liftMove(L,dt,held){let m=0;
  if(L.go!==null){const d=HZ[L.go]-L.z, s=Math.sign(d), a=Math.abs(d); L.v=Math.min(1.7,L.v+1.1*dt,Math.sqrt(2*1.0*a)+.04); m=Math.min(a,L.v*dt)*s; L.z+=m; if(a-Math.abs(m)<1e-4){L.z=HZ[L.go];L.at=L.go;L.go=null;L.v=0;L.hold=3.2}}
  else{L.hold=Math.max(0,L.hold-dt); const open=L.hold>0||(L.door>0&&held()); L.door=Math.max(0,Math.min(1,L.door+(open?1:-1)*dt/.9)); if(!open&&L.door===0&&L.q.length){const n=L.q.shift(); if(n===L.at)L.hold=3.2; else L.go=n}}
  return m}
// take over what the server says. its news is a little old, so a small difference means that both agree.
// late is how many seconds before the last picture that was. below zero it came after it, and debt keeps that for the next picture
// a page from before an update may not know every floor the server knows, so it leaves those out
const known=k=>HZ[k]!==undefined;
export function liftSync(L,s,late=0){s={...s,at:known(s.at)?s.at:L.at,go:known(s.go)?s.go:null,q:s.q.filter(known)}; if(late>0){for(late=Math.min(late,20);late>0;late-=.05)liftMove(s,Math.min(late,.05),()=>false); late=0} const near=Math.abs(s.z-L.z)<.12&&Math.abs(s.door-L.door)<.4, same=L.go===s.go||(L.go??L.at)===(s.go??s.at); if(!near||!same){L.go=s.go;L.at=s.at;L.v=s.v;L.door=s.door;L.hold=s.hold;L.err=s.z-L.z;L.debt=late}
  else if(L.go===null&&s.go===null)L.hold=Math.max(L.hold,s.hold);
  L.q=s.q.filter(k=>k!==L.go&&!(k===L.at&&L.go===null))}
