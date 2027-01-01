// node squeeze.mjs   makes the model small: out/full.glb becomes out/shell.glb (buildings, garden, doors, collider) and out/furn.glb (furniture).
// Positions snap to an eighth of a millimetre, the light map to a twentieth of a texel, so nothing you can see moves. Needs out/pics.json from pics.py.
// Pictures stay outside: a material only says which one it wants, in extras.pic. files.js brings them.
import {MeshoptEncoder as E,MeshoptSimplifier as Z} from 'meshoptimizer';
import fs from 'node:fs';
await E.ready; await Z.ready;
const b=fs.readFileSync('out/full.glb'), jl=b.readUInt32LE(12), J=JSON.parse(b.subarray(20,20+jl)), B=b.subarray(28+jl), PICS=JSON.parse(fs.readFileSync('out/pics.json'));
const DORM=/^6 /, OUTSIDE=/^T\|(o_|palm|tree|jet)/, LATE=/^0 (Home|Yard)\|/, WIDE={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
const read=i=>{if(i===undefined)return null; const A=J.accessors[i], v=J.bufferViews[A.bufferView], k=WIDE[A.type], T={5126:Float32Array,5123:Uint16Array,5125:Uint32Array}[A.componentType], o=B.byteOffset+(v.byteOffset||0)+(A.byteOffset||0); return new T(B.buffer.slice(o,o+A.count*k*T.BYTES_PER_ELEMENT))};
const picture=t=>t&&J.images?.[J.textures[t.index].extensions.EXT_texture_webp.source].name;
// materials without their pictures (reads extras.pic from export_image_format='NONE', or falls back to embedded glTF textures)
const mats=J.materials.map(m=>{m=structuredClone(m); const p=m.pbrMetallicRoughness??={}, e=m.extras?.pic, pic=e?{map:e.map,emissive:e.emissive,normal:e.normal,bump:e.bump}:{map:picture(p.baseColorTexture),emissive:picture(m.emissiveTexture),normal:picture(m.normalTexture),bump:m.normalTexture?.scale}; delete p.baseColorTexture; delete m.emissiveTexture; delete m.normalTexture; if(pic.map&&p.baseColorFactor&&p.baseColorFactor[3]===1)delete p.baseColorFactor; if(pic.map||pic.emissive||pic.normal)m.extras={pic}; return m});
const part=p=>{const a=p.attributes, col=read(a.COLOR_0); return {mat:p.material,pos:read(a.POSITION),nor:read(a.NORMAL),uv:read(a.TEXCOORD_0),uv1:read(a.TEXCOORD_1),col:col&&Float32Array.from(col,x=>x/65535),idx:Uint32Array.from(read(p.indices))}};
const join=(P,mat)=>{const n=P.reduce((s,p)=>s+p.pos.length/3,0), o={mat,idx:new Uint32Array(P.reduce((s,p)=>s+p.idx.length,0))}; for(const [k,w] of [['pos',3],['nor',3],['uv',2],['uv1',2],['col',4]])if(P[0][k])o[k]=new Float32Array(n*w); let v=0,i=0; for(const p of P){for(const [k,w] of [['pos',3],['nor',3],['uv',2],['uv1',2],['col',4]])if(o[k])o[k].set(p[k],v*w); for(const x of p.idx)o.idx[i++]=x+v; v+=p.pos.length/3} return o};
// from far away a chair is a handful of triangles in one colour each. screens keep their own material, because they glow
const FAR=mats.push({name:'far',pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.6}})-1;
function far(P){const lit=[], plain=[]; for(const p of P){const m=mats[p.mat], x=m.extras?.pic; if(m.alphaMode==='BLEND')continue; if(m.emissiveFactor||x?.emissive){lit.push(p);continue} const c=m.pbrMetallicRoughness.baseColorFactor??[1,1,1,1], t=x?.map?PICS[x.map].mean:[1,1,1], n=p.pos.length/3, col=new Float32Array(n*4); for(let i=0;i<n;i++)for(let k=0;k<4;k++)col[i*4+k]=k===3?1:Math.min(1,c[k]*t[k]*(p.col?p.col[i*4+k]:1)); plain.push({...p,uv:null,uv1:null,col})}
  if(plain.length){const o=join(plain,FAR), want=Math.max(90,Math.round(o.idx.length/3*.12))*3; if(o.idx.length>want)o.idx=Z.simplify(o.idx,o.pos,3,want,.04)[0]; if(o.idx.length>want*2)o.idx=Z.simplifySloppy(o.idx,o.pos,3,null,want,.08)[0]; return [o,...lit]} return lit}

function write(file,list){
  const V={}, acc=[], out={asset:{version:'2.0'},scene:0,scenes:[{nodes:list.map((_,i)=>i)}],nodes:[],meshes:[],extensionsUsed:['EXT_meshopt_compression','KHR_mesh_quantization','KHR_materials_emissive_strength'],extensionsRequired:['EXT_meshopt_compression','KHR_mesh_quantization']}, used=new Map();
  const put=(kind,bytes,stride,mode,filter,a)=>{const q=V[kind]??={parts:[],n:0,stride,mode,filter}; acc.push({v:kind,byteOffset:q.n*stride,...a}); q.parts.push(bytes); q.n+=bytes.length/stride; return acc.length-1};
  // a number as m * 2^-q. the decoder turns it back into a float
  const fixed=(a,w,n,q)=>{const s=new Int32Array(n*w); for(let i=0;i<s.length;i++)s[i]=(-q<<24)|(Math.round(a[i]*2**q)&0xffffff); return new Uint8Array(s.buffer)};
  for(const {name,mesh,node} of list){
    const prims=mesh.map(p=>{
      const bare=name==='COLLIDER', m=mats[p.mat], door=/^D\d+$/.test(name), idx=p.idx.slice(), [re,n]=E.reorderMesh(idx,true,true), max=p.pos.length/3;
      const pick=(a,w)=>{const o=new Float32Array(n*w); for(let i=0;i<max;i++)if(re[i]!==0xffffffff)for(let c=0;c<w;c++)o[re[i]*w+c]=a[i*w+c]; return o};
      const P=pick(p.pos,3), lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9]; for(let i=0;i<P.length;i++){const q=Math.round(P[i]*8192)/8192; lo[i%3]=Math.min(lo[i%3],q); hi[i%3]=Math.max(hi[i%3],q)}
      const at={POSITION:put('pos',fixed(P,3,n,13),12,'ATTRIBUTES','EXPONENTIAL',{componentType:5126,count:n,type:'VEC3',min:lo,max:hi})};
      if(!bare){const N=pick(p.nor,3), N4=new Float32Array(n*4); for(let i=0;i<n;i++)N4.set(N.subarray(i*3,i*3+3),i*4); at.NORMAL=put('nor',E.encodeFilterOct(N4,n,8,10),8,'ATTRIBUTES','OCTAHEDRAL',{componentType:5122,normalized:true,count:n,type:'VEC3'});
        if(p.uv&&(m?.extras||door))at.TEXCOORD_0=put('uv',fixed(pick(p.uv,2),2,n,12),8,'ATTRIBUTES','EXPONENTIAL',{componentType:5126,count:n,type:'VEC2'});
        if(p.uv1)at.TEXCOORD_1=put('uv1',new Uint8Array(Uint16Array.from(pick(p.uv1,2),x=>Math.round(Math.max(0,Math.min(1,x))*65535)).buffer),4,'ATTRIBUTES','NONE',{componentType:5123,normalized:true,count:n,type:'VEC2'});
        if(p.col&&p.mat===FAR)at.COLOR_0=put('col2',new Uint8Array(Uint16Array.from(pick(p.col,4),x=>Math.round(x*65535)).buffer),8,'ATTRIBUTES','NONE',{componentType:5123,normalized:true,count:n,type:'VEC4'});
        else if(p.col)at.COLOR_0=put('col',Uint8Array.from(pick(p.col,4),x=>Math.round(x*255)),4,'ATTRIBUTES','NONE',{componentType:5121,normalized:true,count:n,type:'VEC4'})}
      const big=n>65535, I=big?idx:Uint16Array.from(idx), o={attributes:at,indices:put(big?'idx4':'idx',new Uint8Array(I.buffer),big?4:2,'TRIANGLES','NONE',{componentType:big?5125:5123,count:I.length,type:'SCALAR'})};
      if(p.mat!==undefined){if(!used.has(p.mat))used.set(p.mat,used.size); o.material=used.get(p.mat)} return o});
    out.nodes.push({name,mesh:out.meshes.length,...node}); out.meshes.push({name,primitives:prims})}
  out.materials=[...used.keys()].map(i=>mats[i]); out.bufferViews=[]; const bin=[]; let at=0, raw=0;
  for(const k in V){const v=V[k], s=Buffer.concat(v.parts), e=v.mode==='TRIANGLES'?E.encodeIndexBuffer(s,v.n,v.stride):E.encodeVertexBuffer(s,v.n,v.stride); v.i=out.bufferViews.length;
    out.bufferViews.push({buffer:1,byteOffset:raw,byteLength:s.length,...(v.mode==='TRIANGLES'?{}:{byteStride:v.stride}),extensions:{EXT_meshopt_compression:{buffer:0,byteOffset:at,byteLength:e.length,byteStride:v.stride,count:v.n,mode:v.mode,filter:v.filter}}}); raw+=s.length; const pad=Buffer.alloc((4-e.length%4)%4); bin.push(e,pad); at+=e.length+pad.length}
  out.accessors=acc.map(({v,...a})=>({bufferView:V[v].i,...a})); out.buffers=[{byteLength:at},{byteLength:raw,extensions:{EXT_meshopt_compression:{fallback:true}}}];
  let js=Buffer.from(JSON.stringify(out)); js=Buffer.concat([js,Buffer.alloc((4-js.length%4)%4,32)]); const h=Buffer.alloc(20), h2=Buffer.alloc(8); h.write('glTF'); h.writeUInt32LE(2,4); h.writeUInt32LE(28+js.length+at,8); h.writeUInt32LE(js.length,12); h.write('JSON',16); h2.writeUInt32LE(at,0); h2.write('BIN\0',4);
  fs.writeFileSync(file,Buffer.concat([h,js,h2,...bin])); return out}

const shell=[], furn=[], same=new Map(); let joined=0;
for(const n of J.nodes){
  const mesh=J.meshes[n.mesh].primitives.map(part), node={}; for(const k of ['translation','rotation','scale','extras'])if(n[k])node[k]=n[k];
  if(n.name.startsWith('T|')){const L=OUTSIDE.test(n.name)?shell:furn; L.push({name:n.name,mesh,node}); if(L===furn&&!n.name.endsWith('~lo')&&!/\|snackc?$/.test(n.name)&&mesh.length>1){const lo=J.nodes.find(q=>q.name===n.name+'~lo'), f=far(lo?J.meshes[lo.mesh].primitives.map(part):mesh); if(f.length)furn.push({name:n.name+'~far',mesh:f,node})} continue}
  // the student residence is far from the start, so it comes with the furniture
  // walls of one floor that share a material and a light picture become one piece. furniture that hides with its floor, water and glass stay on their own
  const m=mats[mesh[0].mat], key=mesh.length===1&&!n.translation&&n.name.includes('|')&&!/^\d_Stuff\||water$/.test(n.name)&&m.alphaMode!=='BLEND'&&(DORM.test(n.name)?n.name.split('|')[0]:'')+n.extras?.atlas+'|'+mesh[0].mat+'|'+!!mesh[0].uv1;
  if(key&&same.has(key)){same.get(key).mesh.push(mesh[0]);joined++;continue} const o={name:n.name,mesh,node}; if(key)same.set(key,o); (LATE.test(n.name)?furn:shell).push(o)}
for(const o of same.values())if(o.mesh.length>1)o.mesh=[join(o.mesh,o.mesh[0].mat)];
const park=shell.filter(o=>/^5 /.test(o.name)), dorm=shell.filter(o=>DORM.test(o.name)), first=shell.filter(o=>!/^[56] /.test(o.name));   // the parking arrives after the start, the inside of the student residence when you come near it
const pk=write('out/park.glb',park), dm=write('out/dorm.glb',dorm), a=write('out/shell.glb',first), c=write('out/furn.glb',furn), size=f=>(fs.statSync(f).size/1024).toFixed(0)+' KiB';
// the order the pictures arrive in: first what you see from the start, then the rest of the buildings, then the furniture
const order=[], want=(o,f)=>{for(const n of o.nodes)if(f.test(n.name))for(const p of o.meshes[n.mesh].primitives){const x=o.materials[p.material]?.extras?.pic; for(const k of ['map','emissive','normal'])if(x?.[k]&&!order.includes(x[k]))order.push(x[k])}};
want(a,/^0 (Outside|Around|Arcade)|Facade/); want(a,/^(T\||0 )/); want(a,/./); want(c,/./); want(pk,/./); want(dm,/./); fs.writeFileSync('out/order.json',JSON.stringify(order));
const tri=o=>o.accessors.reduce((s,x)=>s+(x.type==='SCALAR'?x.count/3:0),0); console.log(`buildings ${size('out/shell.glb')} in ${a.nodes.length} pieces (${joined} joined), furniture ${size('out/furn.glb')}, inside of the residence ${size('out/dorm.glb')}`);
for(const n of c.nodes)if(/~far/.test(n.name)&&/imac|office|bagsa|shelf|yucca/.test(n.name))console.log(n.name,c.meshes[n.mesh].primitives.map(p=>c.accessors[p.indices].count/3).join('+'),'triangles');
