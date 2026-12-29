// How many new lines one address may open, in all rooms together. functions/ws.js asks before it opens a room, so a script that comes back again and again never reaches one.
// A bucket of FULL lines that fills up again by RATE a second. A whole school shares one address, and a visitor may knock at several rooms until one has a place, so both numbers are far above what people need.
export const FULL=300, RATE=2;
// b: {n, t} from the last time, or nothing. returns the new bucket, and ok says whether the door opens. whoever stands before a closed door does not make it worse
export function knock(b,now){const n=Math.min(FULL,(b?b.n:FULL)+Math.max(0,now-(b?.t??now))/1e3*RATE), ok=n>=1; return {ok,n:ok?n-1:n,t:now}}
// one connection at home owns 2^64 addresses of the new kind, so only the first half counts
export const line=ip=>{if(!ip.includes(':'))return ip; if(ip.includes('.'))return ip.slice(ip.lastIndexOf(':')+1); const [a,b='']=ip.split('::'), A=a.split(':').filter(Boolean), B=b.split(':').filter(Boolean); return [...A,...ip.includes('::')?Array(Math.max(0,8-A.length-B.length)).fill('0'):[],...B].slice(0,4).map(v=>parseInt(v,16).toString(16)).join(':')};
// does one kind of device behind this address count as one visitor? list: SHARED_IPS, the addresses that many people share, like a school full of the same iMacs. a star at the end stands for the rest.
// without that setting the rule is off, or the first deploy would throw a whole school out. none: there is no such address
export const alone=(home,list)=>!!list&&home!=='unknown'&&!String(list).split(/[\s,]+/).filter(Boolean).some(a=>a.endsWith('*')?home.startsWith(a.slice(0,-1).toLowerCase()):line(a)===home);
