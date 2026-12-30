// node cabins.mjs   finishes lib/rides.bin after rides.mjs: what you see when you sit in a car. It needs no Blender file, only what rides.mjs packed.
// The Golf had painted windows and nothing behind them. Its windows become glass, and it gets the seats, the doors and the dashboard of the Getz, made to fit. The Getz loses its fixed steering wheel, because all cars get one that turns. The M4 gets what its bare dashboard lacks.
// A mesh with "of" has no corners of its own, it borrows those of that mesh.
import {MeshoptEncoder as E,MeshoptDecoder as D,MeshoptSimplifier as Z} from 'meshoptimizer';
import fs from 'node:fs';
import {SEATS} from './seats.js';
await E.ready; await D.ready; await Z.ready;
const IN=process.argv[2]??'lib/rides.bin', b=fs.readFileSync(IN), n0=b.readUInt32LE(0), old=JSON.parse(b.subarray(4,4+n0)), base=4+n0;
if(old['cabin:wheel']){console.log('lib/rides.bin has its cabins already. to change them run rides.mjs first, or give an older rides.bin'); process.exit(0)}
const list={}, parts=[]; let at=0; const put=x=>{parts.push(Buffer.from(x)); at+=x.length; return [at-x.length,x.length]}, u8=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);
for(const [k,m] of Object.entries(old))list[k]={...m};
// ---------------------------------------------------------------- reading and writing a mesh
const cut=([o,l],count,stride,mode,filter)=>{const t=new Uint8Array(count*stride); D.decodeGltfBuffer(t,count,stride,b.subarray(base+o,base+o+l),mode,filter); return t.buffer};
function read(name){const m=old[name], q=new Uint16Array(cut(m.pos,m.n,8,'ATTRIBUTES')), P=new Float32Array(m.n*3), N8=new Int8Array(cut(m.nor,m.n,4,'ATTRIBUTES','OCTAHEDRAL')), N=new Float32Array(m.n*3); for(let i=0;i<m.n;i++)for(let k=0;k<3;k++){P[i*3+k]=m.lo[k]+q[i*4+k]/65535*m.size; N[i*3+k]=N8[i*4+k]/127}
  return {n:m.n,P,N,C:new Uint8Array(cut(m.col,m.n,4,'ATTRIBUTES')),S:new Uint8Array(cut(m.mat,m.n,4,'ATTRIBUTES')),I:new Uint16Array(cut(m.idx,m.t*3,2,'TRIANGLES')),F:new Uint16Array(cut(m.far,m.f*3,2,'TRIANGLES'))}}
const tris=I=>{const A=Uint16Array.from(I); return put(E.encodeIndexBuffer(u8(A),A.length,2))};
function index(name,I,F){Object.assign(list[name],{t:I.length/3,idx:tris(I),f:F.length/3,far:tris(F)})}
function write(name,M,share=.3){const [re,n]=E.reorderMesh(Uint32Array.from(M.I),true,true), idx=Uint32Array.from(M.I,i=>re[i]), lo=[9,9,9], hi=[-9,-9,-9]; M.P.forEach((v,i)=>{lo[i%3]=Math.min(lo[i%3],v); hi[i%3]=Math.max(hi[i%3],v)}); const size=Math.max(...hi.map((v,i)=>v-lo[i])), pos=new Uint16Array(n*4), nor=new Float32Array(n*4), col=new Uint8Array(n*4), mat=new Uint8Array(n*4), F3=new Float32Array(n*3), A3=new Float32Array(n*3);
  for(let i=0;i<re.length;i++){const j=re[i]; if(j===0xffffffff)continue; for(let k=0;k<3;k++){pos[j*4+k]=Math.round((M.P[i*3+k]-lo[k])/size*65535); nor[j*4+k]=A3[j*3+k]=M.N[i*3+k]; F3[j*3+k]=M.P[i*3+k]} for(let k=0;k<4;k++){col[j*4+k]=M.C[i*4+k]; mat[j*4+k]=M.S[i*4+k]}}
  const I=idx, far=share?Z.simplifyWithAttributes(I,F3,3,A3,3,[.02,.02,.02],null,Math.round(I.length/3*share)*3,.03,['ErrorAbsolute','Prune'])[0]:null;
  list[name]={n,t:I.length/3,lo:lo.map(v=>+v.toFixed(5)),size:+size.toFixed(5),pos:put(E.encodeVertexBuffer(u8(pos),n,8)),nor:put(E.encodeVertexBuffer(E.encodeFilterOct(nor,n,4,8),n,4)),col:put(E.encodeVertexBuffer(col,n,4)),mat:put(E.encodeVertexBuffer(mat,n,4)),idx:tris(I),...(far?{f:far.length/3,far:tris(far)}:{})}}
// the pieces of a mesh that hang together, each with its box
function pieces(M){const {P,I,n}=M, up=Int32Array.from({length:n},(_,i)=>i), f=i=>{while(up[i]!==i)i=up[i]=up[up[i]]; return i}, seen=new Map(); for(let i=0;i<n;i++){const q=[0,1,2].map(j=>Math.round(P[i*3+j]*1500)).join(); if(seen.has(q))up[f(i)]=f(seen.get(q)); else seen.set(q,i)} for(let i=0;i<I.length;i+=3){up[f(I[i])]=f(I[i+1]); up[f(I[i+1])]=f(I[i+2])}
  const out=new Map(); for(let i=0;i<I.length;i+=3){const r=f(I[i]); let c=out.get(r); if(!c)out.set(r,c={I:[],lo:[9,9,9],hi:[-9,-9,-9]}); c.I.push(I[i],I[i+1],I[i+2]); for(let j=0;j<3;j++)for(let a=0;a<3;a++){const v=P[I[i+j]*3+a]; c.lo[a]=Math.min(c.lo[a],v); c.hi[a]=Math.max(c.hi[a],v)}} return [...out.values()]}

// ---------------------------------------------------------------- own shapes. a colour, how rough, how much metal
const DARK=[[.022,.022,.024],.7,0], SOFT=[[.012,.012,.013],.55,0], GLOSS=[[.006,.006,.007],.14,0], SILVER=[[.42,.43,.45],.32,1], CLOTH=[[.035,.036,.04],.95,0], RED=[[.45,.01,.01],.4,0], BLUE=[[.02,.12,.5],.4,0], SKY=[[.12,.42,.75],.4,0], MIRROR=[[.7,.75,.8],.04,1];
const empty=()=>({n:0,P:[],N:[],C:[],S:[],I:[]}), turned=([x,y,z],[a,b=0,c=0])=>{let q=[x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c),z]; q=[q[0],q[1]*Math.cos(a)-q[2]*Math.sin(a),q[1]*Math.sin(a)+q[2]*Math.cos(a)]; return [q[0]*Math.cos(b)+q[2]*Math.sin(b),q[1],-q[0]*Math.sin(b)+q[2]*Math.cos(b)]};   // first around z, then x, then y
function corner(M,p,n,[c,r,m],ao=1){M.P.push(...p); M.N.push(...n); M.C.push(...c.map(v=>Math.round(Math.sqrt(v*ao)*255)),0); M.S.push(Math.round(r*255),Math.round(m*255),0,0); return M.n++}
// a box with round edges
function box(M,at,size,mat,r=.012,rot=[0]){const h=size.map(s=>s/2), R=Math.min(r,...h), fine=Math.min(...size)>.03*(M.big??1), U=fine?[-1,-.42,0,0,.42,1]:[-1,0,0,1], S=U.map((_,i)=>i<U.length/2?-1:1), L=U.length; for(let ax=0;ax<3;ax++)for(const s of [-1,1]){const id=[]; for(let i=0;i<L;i++)for(let j=0;j<L;j++){const n=[0,0,0], g=[0,0,0]; n[ax]=s; g[ax]=s; n[(ax+1)%3]=U[i]; g[(ax+1)%3]=S[i]; n[(ax+2)%3]=U[j]; g[(ax+2)%3]=S[j]; const l=Math.hypot(...n), q=n.map(v=>v/l), p=q.map((v,k)=>g[k]*(h[k]-R)+v*R), t=turned(p,rot); id.push(corner(M,t.map((v,k)=>v+at[k]),turned(q,rot),mat))} for(let i=0;i<L-1;i++)for(let j=0;j<L-1;j++){const a=id[i*L+j],b=id[i*L+j+1],c=id[i*L+L+j],d=id[i*L+L+1+j]; if(s>0)M.I.push(a,c,d,a,d,b); else M.I.push(a,d,c,a,b,d)}}}
// a tube along points. closed: a ring. flat makes it wider than thick
function tube(M,L,r,mat,{closed=false,seg=10,flat=[1,1],up=[0,0,1]}={}){const N=L.length, rows=[]; const sub=(a,b)=>a.map((v,i)=>v-b[i]), nor=a=>{const l=Math.hypot(...a)||1; return a.map(v=>v/l)}, x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]; for(let i=0;i<N;i++){const d=nor(sub(L[closed?(i+1)%N:Math.min(N-1,i+1)],L[closed?(i-1+N)%N:Math.max(0,i-1)])), s=nor(x(d,up)), t=x(s,d), m=typeof mat==='function'?mat(i/N):mat, w=typeof r==='function'?r(i/(N-1)):r; rows.push(Array.from({length:seg},(_,k)=>{const a=k/seg*Math.PI*2, c=Math.cos(a), e=Math.sin(a); return corner(M,L[i].map((v,q)=>v+w*(s[q]*c*flat[0]+t[q]*e*flat[1])),nor(s.map((v,q)=>v*c/flat[0]+t[q]*e/flat[1])),m)}))}
  for(let i=0;i<(closed?N:N-1);i++)for(let k=0;k<seg;k++){const a=rows[i][k],b=rows[i][(k+1)%seg],c=rows[(i+1)%N][k],d=rows[(i+1)%N][(k+1)%seg]; M.I.push(a,b,d,a,d,c)}}
const disc=(M,at,r,mat,rot=[0],seg=24)=>{const c=corner(M,at,turned([0,0,1],rot),mat), id=Array.from({length:seg},(_,i)=>{const a=i/seg*Math.PI*2; return corner(M,turned([r*Math.cos(a),r*Math.sin(a),0],rot).map((v,k)=>v+at[k]),turned([0,0,1],rot),mat)}); id.forEach((a,i)=>M.I.push(c,a,id[(i+1)%seg]))};

// ---------------------------------------------------------------- the steering wheel. its middle is the zero, it faces the driver along +z, and its radius is 1. drive.js makes it as big as SEATS says
{const M=empty(), k=M.big=1/.18, ring=(r,z,n=48)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2; return [r*Math.cos(a),r*Math.sin(a),z]});
  tube(M,ring(1-.015*k,0),.0155*k,SOFT,{closed:true,seg:8});
  for(const [a,w] of [[.12,.036],[Math.PI-.12,.036],[-Math.PI/2,.044]]){const c=Math.cos(a), s=Math.sin(a), d=.105*k; box(M,[c*d,s*d-.004*k,-.012*k],[.125*k,w*k,.016*k],DARK,.007*k,[0,0,a])}
  for(const s of [-1,1]){box(M,[s*.086*k,.006*k,-.002*k],[.036*k,.024*k,.008*k],GLOSS,.004*k,[0,0,s*.12]); box(M,[s*.086*k,.006*k,.0022*k],[.022*k,.003*k,.003*k],SILVER,.001*k,[0,0,s*.12])}
  box(M,[0,-.004*k,-.004*k],[.115*k,.098*k,.036*k],DARK,.017*k); tube(M,ring(.023*k,.0145*k,28),.0016*k,SILVER,{closed:true,seg:6}); disc(M,[0,0,.0150*k],.022*k,GLOSS);
  box(M,[0,-.112*k,-.0025*k],[.013*k,.055*k,.006*k],SILVER,.002*k);
  write('cabin:wheel',M,.25)}

// ---------------------------------------------------------------- the Golf: glass and the cabin of the Getz
{const G=read('golf:body'), clear=i=>G.C[i*4+3]<25&&G.S[i*4]===10&&G.S[i*4+1]===0, split=I=>{const a=[], c=[]; for(let i=0;i<I.length;i+=3)(clear(I[i])&&clear(I[i+1])&&clear(I[i+2])?c:a).push(I[i],I[i+1],I[i+2]); return [a,c]}, [a,c]=split(G.I), [f,g]=split(G.F); index('golf:body',a,f); list['golf:windows']={of:'golf:body',t:c.length/3,idx:tris(c),f:g.length/3,far:tris(g)}}
const Y=read('getz:body'), P=pieces(Y), has=(c,x)=>c.lo.every((v,i)=>v>=x[0][i])&&c.hi.every((v,i)=>v<=x[1][i]), close=(c,lo,hi)=>c.lo.every((v,i)=>Math.abs(v-lo[i])<.02)&&c.hi.every((v,i)=>Math.abs(v-hi[i])<.02);
const helm=P.find(c=>close(c,[-.61,.73,-.82],[-.23,1.15,-.29])); if(!helm)throw new Error('the steering wheel of the Getz is somewhere else now');
// the rim, the spokes and the pad go, the column behind them stays
const [wx,wy,wz,tilt]=SEATS.getz.wheel, front=i=>{const y=Y.P[i*3+1]-wy, z=Y.P[i*3+2]-wz; return z*Math.cos(tilt)+y*Math.sin(tilt)}, gone=new Set(), stays=[]; for(let i=0;i<helm.I.length;i+=3){const t=helm.I.slice(i,i+3), r=Math.max(...t.map(j=>Math.hypot(Y.P[j*3]-wx,Y.P[j*3+1]-wy))); if(Math.max(...t.map(front))>-.075||r>.12)for(const j of t)gone.add(j); else stays.push(...t)}
{const keep=I=>{const o=[]; for(let i=0;i<I.length;i+=3)if(!(gone.has(I[i])||gone.has(I[i+1])||gone.has(I[i+2])))o.push(I[i],I[i+1],I[i+2]); return o}; index('getz:body',keep(Y.I),keep(Y.F))}
{const M=empty(), fit=([x,y,z])=>{y-=.03; return [x*.925,y<.92?y:.92+(y-.92)*.86,z<-.5?-.5+(z+.5)*.66:z]};
  const want=P.filter(c=>c.I.length>=36&&has(c,[[-.8,.28,-1.29],[.8,1.5,1.5]])&&!c.I.some(i=>[1,2].includes(Math.round(Y.C[i*4+3]/50)))&&c!==helm&&c.lo[2]<1.2&&!(c.lo[0]>.55&&c.hi[1]>1.4&&c.lo[1]<1)&&!(c.hi[0]<-.55&&c.hi[1]>1.4&&c.lo[1]<1&&c.I.length<360)), take=[...want.map(c=>c.I),stays], map=new Map();
  for(const I of take)for(const i of I){if(!map.has(i)){const p=fit([Y.P[i*3],Y.P[i*3+1],Y.P[i*3+2]]); map.set(i,M.n); M.P.push(...p); M.N.push(Y.N[i*3],Y.N[i*3+1],Y.N[i*3+2]); M.C.push(...Y.C.subarray(i*4,i*4+3),0); M.S.push(...Y.S.subarray(i*4,i*4+4)); M.n++} M.I.push(map.get(i))}
  write('golf:cabin',M,.3)}

// ---------------------------------------------------------------- the M4: what the driver touches and looks at
{const M=empty(), B=read('m4:body'), S=SEATS.m4;
  // the first surface on a line from a point: how far it is
  const ray=(o,d)=>{let best=9; for(let i=0;i<B.I.length;i+=3){const [p,q,r]=[0,1,2].map(k=>[...B.P.subarray(B.I[i+k]*3,B.I[i+k]*3+3)]), e=q.map((v,k)=>v-p[k]), f=r.map((v,k)=>v-p[k]), h=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]], t=e[0]*h[0]+e[1]*h[1]+e[2]*h[2]; if(Math.abs(t)<1e-9)continue; const s=o.map((v,k)=>v-p[k]), u=(s[0]*h[0]+s[1]*h[1]+s[2]*h[2])/t; if(u<0||u>1)continue; const g=[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]], w=(d[0]*g[0]+d[1]*g[1]+d[2]*g[2])/t; if(w<0||u+w>1)continue; const l=(f[0]*g[0]+f[1]*g[1]+f[2]*g[2])/t; if(l>.001&&l<best)best=l} return best};
  const face=(x,y)=>-.3-ray([x,y,-.3],[0,0,-1]), top=(x,z,y=1.1)=>y-ray([x,y,z],[0,-1,0]);
  if(process.env.LOOK){for(const y of [.95,.9,.85,.8,.75,.7,.65,.6,.55])console.log(y,[-.6,-.4,-.2,0,.2,.4,.6].map(x=>face(x,y).toFixed(2)).join(' ')); for(const z of [-.9,-.8,-.7,-.6,-.5,-.4,-.3,-.2,-.1,0,.1,.2,.3])console.log('z',z,[-.6,-.4,-.2,0,.2].map(x=>top(x,z).toFixed(2)).join(' '))}
  // the lower side of its roof was as black and shiny as the upper one
  {const roof=pieces(B).find(c=>close(c,[-.53,1.20,-.22],[.53,1.33,1.22])); if(!roof)throw new Error('the roof of the M4 is somewhere else now'); for(const i of roof.I)if(B.N[i*3+1]<-.2){B.C.set([92,91,90],i*4); B.S.set([240,0],i*4)} list['m4:body'].col=put(E.encodeVertexBuffer(B.C,B.n,4)); list['m4:body'].mat=put(E.encodeVertexBuffer(B.S,B.n,4))}
  const [x]=S.dial, two=f=>{f(-1); f(1)}, slats=(at,w,h)=>{box(M,at,[w,h,.022],GLOSS,.006); for(const k of [-1,0,1])box(M,[at[0],at[1]+k*h*.27,at[2]+.011],[w-.016,.003,.004],SILVER,.001)};
  // the hood over the dials, and the column behind the wheel
  box(M,[x,.952,-.592],[.31,.135,.055],DARK,.02,[-.2]); box(M,[x,1.036,-.552],[.335,.014,.105],DARK,.007,[.08]); two(s=>box(M,[x+s*.158,.975,-.552],[.016,.12,.095],DARK,.007)); box(M,[x,.795,-.475],[.075,.065,.15],DARK,.022,[.35]);
  two(s=>tube(M,[[x+s*.03,.80,-.445],[x+s*.10,.815,-.44],[x+s*.165,.83,-.435]],.0075,SOFT,{seg:6,up:[0,1,0]}));
  // the screen, the vents, a strip along the dashboard with three colours, the panel for the heating
  box(M,[0,.972,-.566],[.242,.114,.02],GLOSS,.008,[-.15]); slats([0,.888,-.528],.23,.044); two(s=>slats([s*.585,.858,-.505],.12,.05)); box(M,[.33,.812,-.512],[.42,.024,.018],SILVER,.005); [SKY,BLUE,RED].forEach((c,i)=>box(M,[.50+i*.013,.812,-.502],[.011,.018,.004],c,.001));
  box(M,[0,.735,-.538],[.23,.075,.026],GLOSS,.008); two(s=>tube(M,[[s*.085,.735,-.525],[s*.085,.735,-.506]],.02,SILVER,{seg:18,up:[0,1,0]})); two(s=>disc(M,[s*.085,.735,-.5055],.02,DARK)); for(let i=-2;i<3;i++)box(M,[i*.022,.735,-.524],[.016,.02,.006],DARK,.002);
  // between the seats
  box(M,[0,.50,-.23],[.10,.05,.15],SOFT,.02,[-.12]); tube(M,[[0,.51,-.235],[0,.58,-.222]],.009,SILVER,{seg:10,up:[1,0,0]}); box(M,[0,.605,-.216],[.046,.062,.056],GLOSS,.02,[.15]); tube(M,[[0,.455,-.075],[0,.485,-.075]],.025,SILVER,{seg:18,up:[1,0,0]}); disc(M,[0,.4855,-.075],.025,DARK,[-Math.PI/2]); box(M,[0,.50,.14],[.15,.085,.30],CLOTH,.025);
  // the pedals, the mirror, and the doors
  box(M,[x+.13,.33,-.66],[.05,.13,.014],SILVER,.005,[-.6]); box(M,[x+.02,.35,-.65],[.09,.055,.014],SILVER,.005,[-.6]); box(M,[0,1.150,-.345],[.215,.058,.022],DARK,.01,[.05,-.28]); box(M,[-.003,1.150,-.335],[.198,.043,.004],MIRROR,.002,[.05,-.28]); tube(M,[[0,1.17,-.352],[0,1.215,-.345]],.008,DARK,{seg:6,up:[1,0,0]});
  two(s=>{const d=.3+ray([s*.3,.72,-.25],[s,0,0]); if(d>.95)return; box(M,[s*(d-.018),.655,-.10],[.05,.045,.44],CLOTH,.018); box(M,[s*(d-.012),.765,-.30],[.018,.022,.11],SILVER,.006)});
  write('m4:cabin',M,.2)}

// all that did not change, exactly as it was
for(const [k,m] of Object.entries(old))if(m.t)for(const q of ['pos','nor','col','mat','idx','far'])if(m[q]&&list[k][q]===m[q])list[k][q]=put(b.subarray(base+m[q][0],base+m[q][0]+m[q][1]));
let head=Buffer.from(JSON.stringify(list)); const h=Buffer.alloc(4); h.writeUInt32LE(head.length); fs.writeFileSync('lib/rides.bin',Buffer.concat([h,head,...parts]));
const {gzipSync}=await import('node:zlib'); console.log(`vehicles with cabins ${(gzipSync(fs.readFileSync('lib/rides.bin'),{level:9}).length/1024).toFixed(0)} KiB, before ${(gzipSync(b,{level:9}).length/1024).toFixed(0)}`,Object.entries(list).filter(([k])=>/cabin|windows/.test(k)).map(([k,m])=>`${k} ${m.t}/${m.n??0}`).join(', ')); 
