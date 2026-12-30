// node ground.mjs   writes ground.json, the heights where somebody can stand or drive. The server reads it in fair.js, so nobody can fly.
// It comes from the same collision shape that stops you in the page. pack2.sh runs it after every change of a shape.
// The plan lies in squares of CELL metres. Each square holds pairs of heights in steps of 5 cm, from the lowest to the highest point of a floor inside it.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
const CELL=.5, STEP=.05, STEEP=.35, JOIN=5, RIM=1.6, OUT=new URL('ground.json',import.meta.url);   // STEEP: the same as in World.gather of ride.js. JOIN: floors closer than this many steps count as one. RIM: anything lower is furniture, not a wall
await MeshoptDecoder.ready; const b=readFileSync(new URL('out/shell.glb',import.meta.url)), loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const glb=await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''); let col=null; glb.scene.updateMatrixWorld(true); glb.scene.traverse(o=>{if(o.name==='COLLIDER')col=o}); if(!col)throw new Error('no collision shape in out/shell.glb');
const T=[]; col.traverse(o=>{if(!o.isMesh)return; const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry, p=g.attributes.position.clone().applyMatrix4(o.matrixWorld); for(let i=0;i<p.count;i+=3)T.push([0,1,2].map(k=>[p.getX(i+k),-p.getZ(i+k),p.getY(i+k)]))});   // plan metres: x, y, height
// the inside of the student residence is one shape for all five bars, and dorm.js puts it into place. the same here
if(existsSync(new URL('out/dormcol.json',import.meta.url))){const rd=n=>JSON.parse(readFileSync(new URL('out/'+n,import.meta.url),'utf8')), C=rd('dormcol.json'), D=rd('full.json').dorm, turn=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
  const put=([x,y,deg],{v,f},u=0,w=0,z=0,k=1)=>{const [c,s]=turn(deg), p=i=>{const a=u+k*v[i*3], b=w+k*v[i*3+1]; return [x+a*c-b*s,y+a*s+b*c,z+v[i*3+2]]}; for(const q of f)for(let i=2;i<q.length;i++)T.push([p(q[0]),p(q[i-1]),p(q[i])])};
  for(const [,...at] of D.bars){put(at,C.Ground); D.z.forEach((z,k)=>{if(!k)return; put(at,C.Floor,0,0,z); put(at,k<3?C.Stair:C.Top,0,0,z); D.slots.forEach(([b,x,y],i)=>{if(!D.gone.some(g=>g[0]===k&&g[1]===i))put(at,b?C.RoomB:C.RoomA,x,y,z,b?-1:1)})})} put(D.rest,C.Rest)}
// the part of a polygon on one side of a line
const cut=(P,k,v,s)=>{const R=[]; P.forEach((a,i)=>{const c=P[(i+1)%P.length], p=(a[k]-v)*s, q=(c[k]-v)*s; if(p>=0)R.push(a); if(p*q<0){const t=p/(p-q); R.push(a.map((x,j)=>x+(c[j]-x)*t))}}); return R};
// the squares cover everything that is built. far out there is only the plain, and out is its height
const wide=t=>[0,1].some(k=>Math.max(...t.map(p=>p[k]))-Math.min(...t.map(p=>p[k]))>300), near=T.filter(t=>!wide(t)).flat(), plain=T.filter(wide).flat().map(p=>Math.round(p[2]/STEP)), edge=(k,f)=>Math.floor(near.reduce((m,p)=>f(m,p[k]),f===Math.min?1e9:-1e9)/CELL);
const cells=new Map(), add=(i,j,p,q)=>{const k=i+','+j; if(!cells.has(k))cells.set(k,[]); cells.get(k).push([Math.floor(p/STEP),Math.ceil(q/STEP)])}, x0=edge(0,Math.min)-4, y0=edge(1,Math.min)-4, x1=edge(0,Math.max)+4, y1=edge(1,Math.max)+4, out=[Math.min(...plain),Math.max(...plain)];
for(const t of T){const [a,c,d]=t, u=c.map((x,i)=>x-a[i]), w=d.map((x,i)=>x-a[i]), n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]], l=Math.hypot(...n); if(l<1e-9)continue;
  // the boxes of tables and chairs have no lid, but you can jump onto their rim
  if(n[2]/l<=STEEP){const s=[...t].sort((p,q)=>q[2]-p[2]), [p,q]=s; if(Math.abs(n[2]/l)<.1&&p[2]-s[2][2]<RIM&&p[2]-q[2]<.02){const m=Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/CELL*2)||1; for(let k=0;k<=m;k++)add(Math.floor((p[0]+(q[0]-p[0])*k/m)/CELL),Math.floor((p[1]+(q[1]-p[1])*k/m)/CELL),p[2],p[2])} continue}
  const lo=k=>Math.max(k?y0:x0,Math.floor(Math.min(a[k],c[k],d[k])/CELL)), hi=k=>Math.min(k?y1:x1,Math.floor(Math.max(a[k],c[k],d[k])/CELL));
  for(let i=lo(0);i<=hi(0);i++){const A=cut(cut(t,0,i*CELL,1),0,(i+1)*CELL,-1); if(A.length)for(let j=lo(1);j<=hi(1);j++){const P=cut(cut(A,1,j*CELL,1),1,(j+1)*CELL,-1); if(!P.length)continue; const z=P.map(p=>p[2]); add(i,j,Math.min(...z),Math.max(...z))}}}
// one list of heights for each different square, because most of them look the same
const w=x1-x0+1, h=y1-y0+1, kinds=[[]], known=new Map([['[]',0]]), map=new Uint16Array(w*h);
for(const [k,L] of cells){const [i,j]=k.split(',').map(Number), R=[]; for(const [p,q] of L.sort((p,q)=>p[0]-q[0]||p[1]-q[1])){const l=R.at(-1); if(l&&p-l[1]<=JOIN)l[1]=Math.max(l[1],q); else R.push([p,q])} const s=JSON.stringify(R); if(!known.has(s)){known.set(s,kinds.length); kinds.push(R.flat())} map[(j-y0)*w+i-x0]=known.get(s)}
if(kinds.length>65535)throw new Error('too many kinds of ground');
// how often, then which one
const runs=[]; for(let i=0;i<map.length;){let n=1; while(i+n<map.length&&map[i+n]===map[i])n++; runs.push(n,map[i]); i+=n}
const text=JSON.stringify({cell:CELL,step:STEP,x:x0,y:y0,w,h,out,kinds,runs}), old=existsSync(OUT)?readFileSync(OUT,'utf8'):''; if(text!==old)writeFileSync(OUT,text);
console.log(`ground ${w} x ${h} squares, ${kinds.length} kinds, ${(text.length/1024).toFixed(0)} KiB${text===old?'':', new'}`);
