// Plan coordinates and position flags match crowd.js. A punch never carries a client-chosen force.
export const REACH=1.65, COOLDOWN=550, SWING=360, RECOIL=450, FORCE=2.4;
const FORBIDDEN=2|4|16|32; // water, elevator cabin, chair, iMac
export function canPunch(a,b,slack=0){
  if(!a||!b||!Number.isFinite(a.yaw)||!['x','y','z'].every(k=>Number.isFinite(a[k])&&Number.isFinite(b[k]))||((a.f|b.f)&FORBIDDEN))return false;
  const dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy);
  return Math.abs(a.z-b.z)<.6&&d>.2&&d<=REACH+slack&&(-Math.sin(a.yaw)*dx+Math.cos(a.yaw)*dy)/d>.65;
}
export function punch(a,b,from,to,now){
  if(from===to||!canPunch(a,b,.3)||now-(a.punchedAt??-Infinity)<COOLDOWN)return null;
  const d=Math.hypot(b.x-a.x,b.y-a.y);
  return {t:'punch',a:from,b:to,x:b.x,y:b.y,z:b.z,dx:(b.x-a.x)/d,dy:(b.y-a.y)/d};
}
