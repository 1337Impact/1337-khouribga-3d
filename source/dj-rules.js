// Plan coordinates, as sent by crowd.js. The stage TV is on floor 3.
export const TV={x:40.1,y:7.8,z:13.5,w:5.5,h:1.8};
export function nearTV(p){return !!p&&p.z>=11.8&&p.z<14.9&&p.x<TV.x&&p.x>TV.x-4&&Math.abs(p.y-TV.y)<TV.w/2+1}
export function nextSong(list,current){const songs=list.filter(s=>typeof s==='string'&&/^[\w-]{11}$/.test(s)); return songs.length?songs[(songs.indexOf(current)+1)%songs.length]:undefined}
