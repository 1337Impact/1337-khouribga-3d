// The small round map. It is a real picture of the campus from straight above: the site in tiles, and one cut through the building for every floor.
// A picture is only taken when you come near it, at most one before each frame, and kept while you stay near it; far behind you it is let go and taken again if you come back. The spot you stand on never waits. The way you look is always up.
import * as THREE from 'three';
import {card,drained} from './files.js';
const TILE=48, PX=640, PLAN={x0:-8.5,x1:48.5,y0:-4,y1:22}, CUT=[0,2.75,5.3,8.55,11.8,-3.5];   // plan metres. CUT holds the floor heights, the parking comes last
const tiles=new Map(), camera=new THREE.OrthographicCamera(), INK='#24303a';
const capMat=new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide,toneMapped:false,fog:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-400});
let o=null, ctx, cv, at=[0,0,0], wait=0, zoom=0, said='', last=0, ci=NaN, cj=NaN;   // ci, cj: the cell the outdoor tiles were last pruned for
export function init(options){o=options; cv=o.canvas; ctx=cv.getContext('2d')}
const floorOf=z=>{let k=0; if(z<-1.2)return 5; CUT.forEach((h,i)=>{if(i<5&&z>h-1.2)k=i}); return k};
// take one picture. the main canvas is used as paper, the real frame is drawn over it a moment later
function shoot(key,x0,y0,x1,y1,top,near,far,cap){
  const {R,sc}=o, buf=R.getDrawingBufferSize(new THREE.Vector2()), ratio=R.getPixelRatio(), k=Math.min((x1-x0)/(y1-y0)*PX*(cap?1.1:1),buf.x), w=Math.floor(Math.min(k,buf.y*(x1-x0)/(y1-y0))), h=Math.floor(w*(y1-y0)/(x1-x0));
  Object.assign(camera,{left:-(x1-x0)/2,right:(x1-x0)/2,top:(y1-y0)/2,bottom:-(y1-y0)/2,near,far}); camera.position.set((x0+x1)/2,top,-(y0+y1)/2); camera.rotation.set(-Math.PI/2,0,0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const {near:fog0,far:fog1}=sc.fog, expo=R.toneMappingExposure, on=o.U.on.value, auto=R.autoClear, clear=R.getClearColor(new THREE.Color()), sky=o.sky; sc.fog.near=1e7; sc.fog.far=2e7; o.U.on.value=0; sky.visible=false; R.toneMappingExposure=cap?1.25:.8; R.setClearColor(INK); o.lod(false,camera);
  R.setViewport(0,0,w/ratio,h/ratio); R.setScissor(0,0,w/ratio,h/ratio); R.setScissorTest(true); R.clear(); R.autoClear=false; o.day(()=>R.render(sc,camera));   // always by daylight
  if(cap){sc.overrideMaterial=capMat; R.render(sc,camera); sc.overrideMaterial=null}   // you look into the walls where they are cut, so fill them with ink
  const c=document.createElement('canvas'), p=c.getContext('2d'); c.width=w; c.height=h; p.fillStyle=INK; p.fillRect(0,0,w,h);
  // copying the picture at once would stop the page until the graphics card is done with it. so the card keeps a copy, and we fetch it when it is ready. its first row is the lowest one
  const g=R.getContext(), b=g.createBuffer(), n=w*4; g.bindBuffer(g.PIXEL_PACK_BUFFER,b); g.bufferData(g.PIXEL_PACK_BUFFER,n*h,g.STREAM_READ); g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,0); g.bindBuffer(g.PIXEL_PACK_BUFFER,null);
  drained(R).then(()=>{if(card.gone(R))return tiles.delete(key); const d=new Uint8Array(n*h), q=p.createImageData(w,h); g.bindBuffer(g.PIXEL_PACK_BUFFER,b); g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,d); g.bindBuffer(g.PIXEL_PACK_BUFFER,null); g.deleteBuffer(b); for(let y=0;y<h;y++)q.data.set(d.subarray((h-1-y)*n,(h-y)*n),y*n); for(let i=3;i<n*h;i+=4)q.data[i]=255; p.putImageData(q,0,0)});
  R.setScissorTest(false); R.setViewport(0,0,buf.x/ratio,buf.y/ratio); R.autoClear=auto; R.setClearColor(clear); R.toneMappingExposure=expo; sky.visible=true; o.U.on.value=on; sc.fog.near=fog0; sc.fog.far=fog1;
  tiles.set(key,{c,x0,y0,x1,y1,i:key[0]==='f'?undefined:Math.round(x0/TILE),j:key[0]==='f'?undefined:Math.round(y0/TILE)})}
// before a frame: is a picture missing near you?
export function paint(){if(!o)return; const [x,y,z]=at, out=o.outside(); wait--;
  if(!out){const f=floorOf(z), key='f'+f; if(!tiles.has(key)){shoot(key,PLAN.x0,PLAN.y0,PLAN.x1,PLAN.y1,CUT[f]+2.15,.01,f===1?5.2:2.6,true); wait=20} return}
  const i0=Math.floor(x/TILE), j0=Math.floor(y/TILE); if(i0!==ci||j0!==cj){ci=i0; cj=j0; for(const k of tiles.keys()){const t=tiles.get(k); if(t.i!==undefined&&(Math.abs(t.i-i0)>2||Math.abs(t.j-j0)>2))tiles.delete(k)}}   // only when you enter another cell: the tiles more than two cells away go, so walking across an edge and back does not shoot them again
  let best=null, m=46; for(let i=i0-1;i<=i0+1;i++)for(let j=j0-1;j<=j0+1;j++){if(tiles.has(i+','+j))continue; const d=Math.hypot(Math.max(i*TILE-x,0,x-(i+1)*TILE),Math.max(j*TILE-y,0,y-(j+1)*TILE)); if(d<m){m=d;best=[i,j]}}
  if(best&&(m===0||wait<=0)){shoot(best.join(),best[0]*TILE,best[1]*TILE,(best[0]+1)*TILE,(best[1]+1)*TILE,95,1,130,false); wait=8}}
// after a frame: draw the map with you in the middle
export function show(x,y,z,yaw){at=[x,y,z]; const now=performance.now(); if(!o||now-last<30)return; last=now; const out=o.outside(), f=floorOf(z), css=cv.clientWidth; if(!css)return; const dpr=Math.min(devicePixelRatio||1,2), S=Math.round(css*dpr); if(cv.width!==S)cv.width=cv.height=S;
  const goal=out?27:10.5; zoom=zoom?zoom+(goal-zoom)*.12:goal; const k=S/2/zoom, c=ctx; c.setTransform(1,0,0,1,0,0); c.fillStyle=INK; c.fillRect(0,0,S,S); c.imageSmoothingQuality='high';
  c.translate(S/2,S/2); c.rotate(yaw); c.scale(k,k); const put=t=>c.drawImage(t.c,t.x0-x,-(t.y1-y),t.x1-t.x0+.05,t.y1-t.y0+.05), R_=zoom*1.02;
  for(const [key,t] of tiles)if(key[0]!=='f'&&t.x1>x-R_&&t.x0<x+R_&&t.y1>y-R_&&t.y0<y+R_)put(t);
  if(!out){c.fillStyle='rgba(20,28,36,.62)'; c.fillRect(-R_*2,-R_*2,R_*4,R_*4); const t=tiles.get('f'+f); if(t)put(t)}
  // the other people. somebody on another floor is only a faint dot
  for(const [px,py,pz,col] of o.dots?.()??[]){if(Math.hypot(px-x,py-y)>reach())continue; c.globalAlpha=Math.abs(pz-z)>2.2?.4:1; c.beginPath(); c.arc(px-x,y-py,4.2*S/132/k,0,7); c.fillStyle=col; c.fill(); c.lineWidth=1.6*S/132/k; c.strokeStyle='#fff'; c.stroke()} c.globalAlpha=1;
  // north, then you: a cone of view and a dot
  c.setTransform(1,0,0,1,S/2,S/2); const u=S/132, a=yaw+Math.PI/2-.119, r=S/2-9*u; c.fillStyle='#fff'; c.font=`700 ${10.5*u}px system-ui,sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=3*u; c.strokeStyle='rgba(16,24,32,.75)'; c.strokeText('N',Math.sin(a)*r,-Math.cos(a)*r); c.fillText('N',Math.sin(a)*r,-Math.cos(a)*r);
  const g=c.createRadialGradient(0,0,0,0,0,34*u); g.addColorStop(0,'rgba(255,255,255,.75)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(0,0); c.arc(0,0,34*u,-Math.PI/2-.62,-Math.PI/2+.62); c.fill();
  c.beginPath(); c.arc(0,0,5.2*u,0,7); c.fillStyle='#e5482d'; c.fill(); c.lineWidth=2*u; c.strokeStyle='#fff'; c.stroke();
  const s='Map. You are '+(out&&z<2&&!o.home()?'outside':'on: '+o.level(z)); if(s!==said){said=s; cv.setAttribute('aria-label',s)}}
// how far the map shows other people, in metres. way.js points at everybody beyond that
export const reach=()=>zoom*.94;
// the pictures got sharper, so take them again
export function again(){tiles.clear(); ci=cj=NaN}
export const debug={tiles};
