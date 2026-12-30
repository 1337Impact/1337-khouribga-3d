// node rides.mjs   packs what rides.py made (out/rides) into lib/rides.bin: a list in front, then every mesh, small enough for the web. drive.js reads it.
// then run node cabins.mjs, which adds the inside of the cars
// A vehicle whose out/rides/<name>.json is missing keeps the entry it had in lib/rides.bin (so building one vehicle, e.g. the heli,
// needs only its own files); run with all the files present to rebuild the whole file as before.
import {MeshoptEncoder as E,MeshoptSimplifier as Z} from 'meshoptimizer';
import fs from 'node:fs';
await E.ready; await Z.ready;
const list={}, parts=[]; let at=0; const put=b=>{parts.push(Buffer.from(b)); at+=b.length; return [at-b.length,b.length]};
let hadHeli=false;
const rebuild=new Set(['golf','m4','getz','moto','bike','rider','heli'].filter(f=>fs.existsSync(`out/rides/${f}.json`)));
if(fs.existsSync('lib/rides.bin')){
  const old=fs.readFileSync('lib/rides.bin'), n=old.readUInt32LE(0), head=JSON.parse(old.subarray(4,4+n).toString()), body=old.subarray(4+n);
  for(const [k,v] of Object.entries(head)){
    if(rebuild.has(k.split(':')[0])||(k==='heli_pivots'&&rebuild.has('heli'))) continue;   // drop entries being rebuilt so no dead bytes stay behind
    if(v&&typeof v==='object'){
      const m={...v}; for(const b of ['pos','nor','col','mat','idx','far']) if(Array.isArray(m[b])) m[b]=put(body.subarray(m[b][0],m[b][0]+m[b][1]));
      list[k]=m;
    } else list[k]=v;
  }
}
for(const f of ['golf','m4','getz','moto','bike','rider','heli']){
  if(!fs.existsSync(`out/rides/${f}.json`)) continue; if(f==='heli')hadHeli=true;
  const J=JSON.parse(fs.readFileSync(`out/rides/${f}.json`)), raw=fs.readFileSync(`out/rides/${f}.raw`), cut=(T,o,n)=>new T(raw.buffer.slice(raw.byteOffset+o,raw.byteOffset+o+n*T.BYTES_PER_ELEMENT));
  for(const [name,m] of Object.entries(J)){
    if(!m.box){list[name]=m;continue}
    const idx=cut(Uint32Array,m.idx,m.t*3), [re,n]=E.reorderMesh(idx,true,true), P=cut(Float32Array,m.pos,m.n*3), N=cut(Float32Array,m.nor,m.n*3), C=cut(Uint8Array,m.col,m.n*4), S=cut(Uint8Array,m.mat,m.n*4), lo=m.box[0], size=Math.max(...m.box[1].map((x,i)=>x-lo[i]));
    const pos=new Uint16Array(n*4), nor=new Float32Array(n*4), col=new Uint8Array(n*4), mat=new Uint8Array(n*4);
    for(let i=0;i<m.n;i++){const j=re[i]; for(let k=0;k<3;k++){pos[j*4+k]=Math.max(0,Math.min(65535,Math.round((P[i*3+k]-lo[k])/size*65535))); nor[j*4+k]=N[i*3+k]} for(let k=0;k<4;k++){col[j*4+k]=C[i*4+k]; mat[j*4+k]=S[i*4+k]}}
    if(n>65535)throw new Error(name+' has too many corners');
    const u=a=>new Uint8Array(a.buffer);
    // from far away fewer triangles do, between the same corners
    const low=(want,err)=>{const F=new Float32Array(n*3), A=new Float32Array(n*3); for(let i=0;i<n;i++)for(let k=0;k<3;k++){F[i*3+k]=pos[i*4+k]/65535*size; A[i*3+k]=nor[i*4+k]} let r=Z.simplifyWithAttributes(Uint32Array.from(idx),F,3,A,3,[.02,.02,.02],null,want*3,err,['ErrorAbsolute','Prune'])[0]; return r};
    const far=/rider/.test(name)?null:low(Math.max(160,Math.round(m.t*.14)),.03);
    list[name]={n,t:m.t,lo,size,pos:put(E.encodeVertexBuffer(u(pos),n,8)),nor:put(E.encodeVertexBuffer(E.encodeFilterOct(nor,n,4,8),n,4)),col:put(E.encodeVertexBuffer(col,n,4)),mat:put(E.encodeVertexBuffer(mat,n,4)),idx:put(E.encodeIndexBuffer(u(Uint16Array.from(idx)),m.t*3,2)),...(far?{f:far.length/3,far:put(E.encodeIndexBuffer(u(Uint16Array.from(far)),far.length,2))}:{})}}} 
if(hadHeli){ try{ list.heli_pivots=JSON.parse(fs.readFileSync('out/rides/heli_pivots.json')) }catch{} }
let head=Buffer.from(JSON.stringify(list)); const h=Buffer.alloc(4); h.writeUInt32LE(head.length); fs.writeFileSync('lib/rides.bin',Buffer.concat([h,head,...parts]));
const {gzipSync}=await import('node:zlib'); console.log(`vehicles ${(gzipSync(fs.readFileSync('lib/rides.bin'),{level:9}).length/1024).toFixed(0)} KiB`,Object.entries(list).filter(([,m])=>m.t).map(([k,m])=>`${k} ${m.t}/${m.n}${m.f?' far '+m.f:''}`).join(', '));
