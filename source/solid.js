// What you bump into. three.js brings an Octree for this, but it copies every long wall into thousands of small boxes: ten seconds and more than a gigabyte here.
// This is a tree over the triangles themselves. It is ready in a few milliseconds, and the bump itself is still worked out by three.js, so walking feels the same.
import {Ray,Vector3} from 'three';
import {Octree} from 'three/examples/jsm/math/Octree.js';
const LEAF=6, line=new Ray(), spot=new Vector3();
export class Solid extends Octree{
  build(){
    const T=this.triangles, n=T.length, B=new Float64Array(n*6), ids=this.ids=Uint32Array.from({length:n},(_,i)=>i), nodes=[];
    T.forEach(({a,b,c},i)=>{B.set([Math.min(a.x,b.x,c.x),Math.min(a.y,b.y,c.y),Math.min(a.z,b.z,c.z),Math.max(a.x,b.x,c.x),Math.max(a.y,b.y,c.y),Math.max(a.z,b.z,c.z)],i*6)});
    // node: box, then the first triangle and how many, or the two children and 0
    const grow=(from,to)=>{const at=nodes.length/9, b=[1e9,1e9,1e9,-1e9,-1e9,-1e9], m=[1e9,1e9,1e9,-1e9,-1e9,-1e9]; nodes.push(0,0,0,0,0,0,0,0,0);
      for(let i=from;i<to;i++){const o=ids[i]*6; for(let k=0;k<3;k++){b[k]=Math.min(b[k],B[o+k]); b[k+3]=Math.max(b[k+3],B[o+k+3]); const c=B[o+k]+B[o+k+3]; m[k]=Math.min(m[k],c); m[k+3]=Math.max(m[k+3],c)}}
      let p=from,q=0; if(to-from<=LEAF)p=from,q=to-from; else {let k=0; for(const j of [1,2])if(m[j+3]-m[j]>m[k+3]-m[k])k=j; ids.subarray(from,to).sort((i,j)=>B[i*6+k]+B[i*6+k+3]-B[j*6+k]-B[j*6+k+3]||i-j); const mid=from+to>>1; p=grow(from,mid); q=-grow(mid,to)}
      nodes.splice(at*9,9,...b,p,q,0); return at};
    if(n)grow(0,n); this.nodes=Float64Array.from(nodes); this.boxes=B; this.stack=[]; return this}
  // every triangle whose box touches the box of the capsule, in the order of the model
  getCapsuleTriangles(c,out){const N=this.nodes; if(!N.length)return; const r=c.radius,s=c.start,e=c.end, x0=Math.min(s.x,e.x)-r,y0=Math.min(s.y,e.y)-r,z0=Math.min(s.z,e.z)-r,x1=Math.max(s.x,e.x)+r,y1=Math.max(s.y,e.y)+r,z1=Math.max(s.z,e.z)+r, B=this.boxes, S=this.stack, hit=[]; S.push(0);
    while(S.length){const o=S.pop()*9; if(N[o]>x1||N[o+3]<x0||N[o+1]>y1||N[o+4]<y0||N[o+2]>z1||N[o+5]<z0)continue; const p=N[o+6],q=N[o+7]; if(q<0){S.push(p,-q);continue}
      for(let i=p;i<p+q;i++){const t=this.ids[i], b=t*6; if(B[b]<=x1&&B[b+3]>=x0&&B[b+1]<=y1&&B[b+4]>=y0&&B[b+2]<=z1&&B[b+5]>=z0)hit.push(t)}}
    hit.sort((a,b)=>a-b); for(const t of hit)out.push(this.triangles[t])}
  // the highest floor at x,z between two heights, or null. walls do not count
  floor(x,z,top,low){const N=this.nodes, B=this.boxes, S=this.stack; let best=null; if(!N.length)return null; S.push(0);
    while(S.length){const o=S.pop()*9; if(N[o]>x||N[o+3]<x||N[o+2]>z||N[o+5]<z||N[o+1]>top||N[o+4]<(best??low))continue; const p=N[o+6],q=N[o+7]; if(q<0){S.push(p,-q);continue}
      for(let i=p;i<p+q;i++){const t=this.ids[i], b=t*6; if(B[b]>x||B[b+3]<x||B[b+2]>z||B[b+5]<z||B[b+1]>top||B[b+4]<(best??low))continue; const {a,b:c,c:d}=this.triangles[t], k=(c.x-a.x)*(d.z-a.z)-(d.x-a.x)*(c.z-a.z); if(Math.abs(k)<1e-9)continue;
        const u=((x-a.x)*(d.z-a.z)-(d.x-a.x)*(z-a.z))/k, v=((c.x-a.x)*(z-a.z)-(x-a.x)*(c.z-a.z))/k; if(u<-1e-6||v<-1e-6||u+v>1+1e-6)continue; const y=a.y+u*(c.y-a.y)+v*(d.y-a.y); if(y<=top&&y>=low&&(best===null||y>best))best=y}}
    return best}
  steep(t){const {a,b,c}=t, x=(b.y-a.y)*(c.z-a.z)-(b.z-a.z)*(c.y-a.y), y=(b.z-a.z)*(c.x-a.x)-(b.x-a.x)*(c.z-a.z), z=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x); return y*y<.2*(x*x+y*y+z*z)}   // a wall, not a floor or a ramp
  // is there a wall between two points
  blocked(a,b){const T=[]; this.getCapsuleTriangles({start:a,end:b,radius:0},T); const far=a.distanceTo(b); line.origin.copy(a); line.direction.subVectors(b,a).normalize(); return T.some(t=>line.intersectTriangle(t.a,t.b,t.c,false,spot)&&spot.distanceTo(a)<far)}
}
