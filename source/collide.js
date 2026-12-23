// What you can bump into. three.js cuts space into millions of tiny boxes for this, which froze the page for seconds while loading.
// People walk on the ground, so a flat grid of 2 m squares finds the same triangles and is ready in a few milliseconds.
import {Octree} from 'three/examples/jsm/math/Octree.js';
const CELL=2, NEAR=.1;   // metres. NEAR is a little extra round the body
export class Ground extends Octree{
  build(){const A=this.triangles, B=this.b=new Float32Array(A.length*6), cells=this.cells=new Map(); this.wide=[]; this.seen=new Uint32Array(A.length); this.ask=0;
    A.forEach(({a,b,c},n)=>{B.set([Math.min(a.x,b.x,c.x),Math.min(a.y,b.y,c.y),Math.min(a.z,b.z,c.z),Math.max(a.x,b.x,c.x),Math.max(a.y,b.y,c.y),Math.max(a.z,b.z,c.z)],n*6);
      const [i0,j0,i1,j1]=[B[n*6],B[n*6+2],B[n*6+3],B[n*6+5]].map(v=>Math.floor(v/CELL)); if((i1-i0+1)*(j1-j0+1)>600){this.wide.push(n);return}   // the few huge ones are always asked
      for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=i*65536+j, L=cells.get(k); if(L)L.push(n); else cells.set(k,[n])}}); return this}
  getCapsuleTriangles(p,out){const {start:s,end:e}=p, r=p.radius+NEAR, x0=Math.min(s.x,e.x)-r,x1=Math.max(s.x,e.x)+r,y0=Math.min(s.y,e.y)-r,y1=Math.max(s.y,e.y)+r,z0=Math.min(s.z,e.z)-r,z1=Math.max(s.z,e.z)+r, B=this.b, S=this.seen, q=++this.ask;
    const look=L=>{for(const n of L){if(S[n]===q)continue; S[n]=q; const k=n*6; if(B[k]<=x1&&B[k+3]>=x0&&B[k+1]<=y1&&B[k+4]>=y0&&B[k+2]<=z1&&B[k+5]>=z0)out.push(this.triangles[n])}};
    look(this.wide); for(let i=Math.floor(x0/CELL);i<=Math.floor(x1/CELL);i++)for(let j=Math.floor(z0/CELL);j<=Math.floor(z1/CELL);j++){const L=this.cells.get(i*65536+j); if(L)look(L)}}
}
