// What you bump into. three.js brings an Octree for this, but it copies every long wall into thousands of small boxes: ten seconds and more than a gigabyte here.
// This is a tree over the triangles themselves. It is ready in a few milliseconds, and the bump itself is still worked out by three.js, so walking feels the same.
import {Ray,Triangle,Vector3} from 'three';
import {Octree} from 'three/examples/jsm/math/Octree.js';
const LEAF=6, line=new Ray(), spot=new Vector3();
export class Solid extends Octree{
  annex=[];   // more shapes that come and go, with tris and floor like the two below. dorm.js has the inside of the student residence there
  addMesh(o){const g=o.geometry, P=g.attributes.position, I=g.index, M=o.matrixWorld, n=I?I.count:P.count;
    for(let i=0;i<n;i+=3){const a=new Vector3().fromBufferAttribute(P,I?I.getX(i):i).applyMatrix4(M), b=new Vector3().fromBufferAttribute(P,I?I.getX(i+1):i+1).applyMatrix4(M), c=new Vector3().fromBufferAttribute(P,I?I.getX(i+2):i+2).applyMatrix4(M); this.addTriangle(new Triangle(a,b,c))}}
  build(){
    const T=this.triangles, n=T.length, B=new Float64Array(n*6), C=new Float64Array(n*3), ids=this.ids=new Uint32Array(n), nodes=new Float64Array(Math.max(1,n*2)*9); let nc=0;
    for(let i=0;i<n;i++){ids[i]=i; const {a,b,c}=T[i], o=i*6, co=i*3;
      const x0=a.x<b.x?(a.x<c.x?a.x:c.x):(b.x<c.x?b.x:c.x), y0=a.y<b.y?(a.y<c.y?a.y:c.y):(b.y<c.y?b.y:c.y), z0=a.z<b.z?(a.z<c.z?a.z:c.z):(b.z<c.z?b.z:c.z);
      const x1=a.x>b.x?(a.x>c.x?a.x:c.x):(b.x>c.x?b.x:c.x), y1=a.y>b.y?(a.y>c.y?a.y:c.y):(b.y>c.y?b.y:c.y), z1=a.z>b.z?(a.z>c.z?a.z:c.z):(b.z>c.z?b.z:c.z);
      B[o]=x0; B[o+1]=y0; B[o+2]=z0; B[o+3]=x1; B[o+4]=y1; B[o+5]=z1; C[co]=x0+x1; C[co+1]=y0+y1; C[co+2]=z0+z1}
    // node: box, then the first triangle and how many, or the two children and 0. O(N log N) midpoint partition on preallocated typed arrays
    const grow=(from,to)=>{const at=nc++, no=at*9;
      let bx0=1e9,by0=1e9,bz0=1e9,bx1=-1e9,by1=-1e9,bz1=-1e9, mx0=1e9,my0=1e9,mz0=1e9,mx1=-1e9,my1=-1e9,mz1=-1e9;
      for(let i=from;i<to;i++){const id=ids[i], o=id*6, co=id*3;
        if(B[o]<bx0)bx0=B[o]; if(B[o+1]<by0)by0=B[o+1]; if(B[o+2]<bz0)bz0=B[o+2];
        if(B[o+3]>bx1)bx1=B[o+3]; if(B[o+4]>by1)by1=B[o+4]; if(B[o+5]>bz1)bz1=B[o+5];
        const cx=C[co],cy=C[co+1],cz=C[co+2];
        if(cx<mx0)mx0=cx; if(cx>mx1)mx1=cx; if(cy<my0)my0=cy; if(cy>my1)my1=cy; if(cz<mz0)mz0=cz; if(cz>mz1)mz1=cz}
      nodes[no]=bx0; nodes[no+1]=by0; nodes[no+2]=bz0; nodes[no+3]=bx1; nodes[no+4]=by1; nodes[no+5]=bz1;
      let p=from,q=0;
      if(to-from<=LEAF){p=from; q=to-from}
      else{const dx=mx1-mx0, dy=my1-my0, dz=mz1-mz0, k=dx>=dy&&dx>=dz?0:dy>=dz?1:2, split=(k===0?mx0+mx1:k===1?my0+my1:mz0+mz1)*.5;
        let l=from, r=to-1;
        while(l<=r){if(C[ids[l]*3+k]<split)l++; else{const t=ids[l]; ids[l]=ids[r]; ids[r]=t; r--}}
        const mid=l>from&&l<to?l:(from+to)>>1; p=grow(from,mid); q=-grow(mid,to)}
      nodes[no+6]=p; nodes[no+7]=q; nodes[no+8]=0; return at};
    if(n)grow(0,n); this.nodes=nodes.subarray(0,nc*9); this.boxes=B; this.stack=[]; return this}
  // every triangle whose box touches the box of the capsule, in the order of the model
  getCapsuleTriangles(c,out){for(const a of this.annex)a.tris(c,out); const N=this.nodes; if(!N.length)return; const r=c.radius,s=c.start,e=c.end, x0=Math.min(s.x,e.x)-r,y0=Math.min(s.y,e.y)-r,z0=Math.min(s.z,e.z)-r,x1=Math.max(s.x,e.x)+r,y1=Math.max(s.y,e.y)+r,z1=Math.max(s.z,e.z)+r, B=this.boxes, S=this.stack, hit=[]; S.push(0);
    while(S.length){const o=S.pop()*9; if(N[o]>x1||N[o+3]<x0||N[o+1]>y1||N[o+4]<y0||N[o+2]>z1||N[o+5]<z0)continue; const p=N[o+6],q=N[o+7]; if(q<0){S.push(p,-q);continue}
      for(let i=p;i<p+q;i++){const t=this.ids[i], b=t*6; if(B[b]<=x1&&B[b+3]>=x0&&B[b+1]<=y1&&B[b+4]>=y0&&B[b+2]<=z1&&B[b+5]>=z0)hit.push(t)}}
    hit.sort((a,b)=>a-b); for(const t of hit)out.push(this.triangles[t])}
  // the highest floor at x,z between two heights, or null. walls do not count
  floor(x,z,top,low){const N=this.nodes, B=this.boxes, S=this.stack; let best=null; for(const a of this.annex){const y=a.floor(x,z,top,best??low); if(y!==null&&(best===null||y>best))best=y} if(!N.length)return best; S.push(0);
    while(S.length){const o=S.pop()*9; if(N[o]>x||N[o+3]<x||N[o+2]>z||N[o+5]<z||N[o+1]>top||N[o+4]<(best??low))continue; const p=N[o+6],q=N[o+7]; if(q<0){S.push(p,-q);continue}
      for(let i=p;i<p+q;i++){const t=this.ids[i], b=t*6; if(B[b]>x||B[b+3]<x||B[b+2]>z||B[b+5]<z||B[b+1]>top||B[b+4]<(best??low))continue; const {a,b:c,c:d}=this.triangles[t], k=(c.x-a.x)*(d.z-a.z)-(d.x-a.x)*(c.z-a.z); if(Math.abs(k)<1e-9)continue;
        const u=((x-a.x)*(d.z-a.z)-(d.x-a.x)*(z-a.z))/k, v=((c.x-a.x)*(z-a.z)-(x-a.x)*(c.z-a.z))/k; if(u<-1e-6||v<-1e-6||u+v>1+1e-6)continue; const y=a.y+u*(c.y-a.y)+v*(d.y-a.y); if(y<=top&&y>=low&&(best===null||y>best))best=y}}
    return best}
  steep(t){const {a,b,c}=t, x=(b.y-a.y)*(c.z-a.z)-(b.z-a.z)*(c.y-a.y), y=(b.z-a.z)*(c.x-a.x)-(b.x-a.x)*(c.z-a.z), z=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x); return y*y<.2*(x*x+y*y+z*z)}   // a wall, not a floor or a ramp
  // is there a wall between two points
  blocked(a,b){const T=[]; this.getCapsuleTriangles({start:a,end:b,radius:0},T); const far=a.distanceTo(b); line.origin.copy(a); line.direction.subVectors(b,a).normalize(); return T.some(t=>line.intersectTriangle(t.a,t.b,t.c,false,spot)&&spot.distanceTo(a)<far)}
}
