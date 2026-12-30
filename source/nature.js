// Wind, water, fountains, splashes and moving trees. app2.js calls init() once, tick() before every picture, and splash() or wade() when somebody gets wet.
// One wind drives everything: gusts travel over the campus, bend the trees, push the spray and roughen the water.
// Every drop of the fountains is a real particle on the graphics card: thrown up, slowed by the air, pushed by the wind, stopped by you. Where one lands it makes its own ring.
// Positions here are three.js metres: x to the right, y up, z towards the plaza (minus the plan's y).
import * as THREE from 'three';
import {SKY,GLSL,L} from './sky.js';
const STEP=1/60, G=9.81, SMALL=innerWidth<800;
export const SUND=new THREE.Vector3(-38,44,58).normalize();
export const time={value:0};
// helicopter rotor downwash: (x, y, z, strength 0..1) in three.js world metres; bends trees, blows fountain spray, ripples pools
export const wash={value:new THREE.Vector4(0,-999,0,0)};
let washCool=0;
export function setWash(x,y,z,strength){
  wash.value.set(x,y,z,strength);
  if(strength>.15&&y<14){
    const wy=waterAt(x,z);
    if(wy!==null&&y-wy<11&&y>wy-.5){
      const k=strength*(1-(y-wy)/11);
      if(++washCool%2===0){
        const a=Math.random()*6.283, r=.6+Math.random()*2.2;
        hitWater(x+Math.cos(a)*r,z+Math.sin(a)*r,.45+k*.55,-.025*k,-.9*k,.28*k);
        if(k>.35&&Math.random()<.45)bit(x+Math.cos(a)*r*.9,wy+.03,z+Math.sin(a)*r*.9,Math.cos(a)*(1.6+2.2*k),.4+1.4*k,Math.sin(a)*(1.6+2.2*k),.08+.12*k,2);
      }
    }
  }
}

// ---------------------------------------------------------------- the wind
// GLSL and JavaScript hold the same formula, so sounds and physics agree with the picture. Change both or none
const WX=.86, WZ=.51;
export const WIND=`
const vec2 WD=vec2(${WX},${WZ});
float gustAt(vec2 p,float t){float s=dot(p,WD), c=dot(p,vec2(-WD.y,WD.x)), a=s*.055-t*.36; return smoothstep(-.75,.95,.5*sin(a+.35*sin(c*.045+t*.05))+.3*sin(a*2.3+c*.03+1.7)+.2*sin(a*4.7-c*.06+t*.13+.6));}
`;
export function gust(x,z,t=time.value){const s=x*WX+z*WZ, c=-x*WZ+z*WX, a=s*.055-t*.36, g=.5*Math.sin(a+.35*Math.sin(c*.045+t*.05))+.3*Math.sin(a*2.3+c*.03+1.7)+.2*Math.sin(a*4.7-c*.06+t*.13+.6), k=Math.max(0,Math.min(1,(g+.75)/1.7)); return k*k*(3-2*k)}
const NOISE=`
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=h1(i),b=h1(i+vec2(1,0)),c=h1(i+vec2(0,1)),d=h1(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
`;
const OUT=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;

let R,sc,cam,ok=false, clock=0, acc=0, camera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2)); quad.frustumCulled=false;
const pass=(mat,rt,clear)=>{quad.material=mat; R.setRenderTarget(rt); if(clear)R.clear(); R.render(quad,camera)};

// ---------------------------------------------------------------- the surface: a square of water around you where waves really travel, meet and bounce off the edges
const SIM=SMALL?320:512, SIZE=24, CELL=SIZE/SIM;
const S={on:{value:0},tex:{value:null},c:{value:new THREE.Vector2(1e4,1e4)}};
let wave=[], mask, stepMat, dropMat, hitMat, rings, hits, hitPos, hitVal, nHits=0;
const HITS=256, waterTris=[], waterMeshes=[], waterBox=new THREE.Box3();
const WAVEV='varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}';
function makeWaves(){
  const o={type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
  wave=[new THREE.WebGLRenderTarget(SIM,SIM,o),new THREE.WebGLRenderTarget(SIM,SIM,o)]; mask=new THREE.WebGLRenderTarget(SIM,SIM,{depthBuffer:false,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
  // red is the height in metres, green how fast it moves up, blue the foam
  stepMat=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{uA:{value:null},uK:{value:mask.texture},uShift:{value:new THREE.Vector2()}},vertexShader:WAVEV,fragmentShader:`uniform sampler2D uA,uK; uniform vec2 uShift; varying vec2 vU;
   void main(){ivec2 c=ivec2(gl_FragCoord.xy), s=ivec2(uShift); if(texelFetch(uK,c,0).r<.5){gl_FragColor=vec4(0.);return;}
    vec4 a=texelFetch(uA,clamp(c+s,ivec2(0),ivec2(${SIM-1})),0); if(any(notEqual(clamp(c+s,ivec2(0),ivec2(${SIM-1})),c+s)))a=vec4(0.);
    float sum=0., f=0.; for(int i=0;i<4;i++){ivec2 d=ivec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0), n=c+d; bool in_=n.x>=0&&n.y>=0&&n.x<${SIM}&&n.y<${SIM}&&texelFetch(uK,n,0).r>.5; vec4 b=in_?texelFetch(uA,clamp(n+s,ivec2(0),ivec2(${SIM-1})),0):a; sum+=b.r; f+=b.b;}   // the edge of the pool throws waves back
    float v=a.g+(sum-4.*a.r)*${(1.1**2/CELL**2*STEP).toFixed(4)}; v*=.982; vec2 e=min(vU,1.-vU); v*=mix(.86,1.,smoothstep(0.,.06,min(e.x,e.y)));
    float h=(a.r+v*${STEP.toFixed(6)})*.998; gl_FragColor=vec4(clamp(h,-.25,.25),clamp(v,-4.,4.),min(1.6,mix(a.b,f*.25,.16)*.978),1.);}`});
  // where the fountains' drops came down in this step
  const n=DT.w*DT.h, g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));
  const add={transparent:true,depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendEquation:THREE.AddEquation};
  // what is pushed down in the middle comes up around it, so no water is ever lost
  const DOT='varying vec3 vI; void main(){vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.)discard; float k=(1.-r)*(1.-r), m=k*(1.-4.*r); gl_FragColor=vec4(vI.x*m,vI.y*m,vI.z*k,0.);}';
  dropMat=new THREE.ShaderMaterial({...add,uniforms:{uP0:{value:null},uP1:{value:null},uV0:{value:null},uJ:{value:DT.J},uC:S.c},vertexShader:`uniform sampler2D uP0,uP1,uV0,uJ; uniform vec2 uC; varying vec3 vI;
   void main(){ivec2 c=ivec2(gl_VertexID%${DT.w},gl_VertexID/${DT.w}); vec4 a=texelFetch(uP0,c,0), b=texelFetch(uP1,c,0), v=texelFetch(uV0,c,0), j=texelFetch(uJ,c,0); vec2 p=(j.xy+a.xz-uC)/${(SIZE/2).toFixed(1)}; vI=vec3(0.); gl_PointSize=1.;
    if(b.w<a.w&&a.y<.25&&max(abs(p.x),abs(p.y))<1.){float e=clamp(length(v.xyz)/5.,.1,1.3)*(v.w>.5?.35:1.); float f=fract(a.w*97.+v.x*31.); vI=vec3(0.,-.62*e/(.6+f),.022*e); gl_PointSize=${(.36/CELL).toFixed(2)}*(.45+.75*f); gl_Position=vec4(p,0.,1.);} else gl_Position=vec4(3.,3.,0.,1.);}`,fragmentShader:DOT});
  rings=new THREE.Points(g,dropMat); rings.frustumCulled=false;
  // and everything else that hits the water: you, your steps, the drops of a splash
  const q=new THREE.BufferGeometry(); hitPos=new THREE.BufferAttribute(new Float32Array(HITS*3),3); hitVal=new THREE.BufferAttribute(new Float32Array(HITS*3),3); q.setAttribute('position',hitPos); q.setAttribute('aI',hitVal);
  hitMat=new THREE.ShaderMaterial({...add,uniforms:{uC:S.c},vertexShader:`attribute vec3 aI; uniform vec2 uC; varying vec3 vI; void main(){vI=aI; gl_PointSize=position.z*${(2/CELL).toFixed(2)}; gl_Position=vec4((position.xy-uC)/${(SIZE/2).toFixed(1)},0.,1.);}`,fragmentShader:DOT});
  hits=new THREE.Points(q,hitMat); hits.frustumCulled=false}
// x, z, radius, height added, speed added, foam
function hitWater(x,z,r,h,v,f=0){if(nHits>=HITS)return; hitPos.setXYZ(nHits,x,z,r); hitVal.setXYZ(nHits,h,v,f); nHits++}
const maskMat=new THREE.ShaderMaterial({side:THREE.DoubleSide,depthTest:false,depthWrite:false,uniforms:{uC:S.c},vertexShader:`uniform vec2 uC; void main(){vec3 w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=vec4((w.xz-uC)/${(SIZE/2).toFixed(1)},0.,1.);}`,fragmentShader:'void main(){gl_FragColor=vec4(1.);}'});
const maskScene=new THREE.Scene(), fw=new THREE.Vector3();
// the square follows you in whole cells, so the waves stay where they are
function follow(){cam.getWorldDirection(fw); const l=Math.hypot(fw.x,fw.z)||1, x=cam.position.x+fw.x/l*6, z=cam.position.z+fw.z/l*6, c=S.c.value; stepMat.uniforms.uShift.value.set(0,0); if(Math.hypot(x-c.x,z-c.y)<2.5)return;
  const nx=Math.round(x/CELL)*CELL, nz=Math.round(z/CELL)*CELL; stepMat.uniforms.uShift.value.set(Math.max(-9999,Math.min(9999,Math.round((nx-c.x)/CELL))),Math.max(-9999,Math.min(9999,Math.round((nz-c.y)/CELL)))); c.set(nx,nz);
  R.setRenderTarget(mask); R.clear(); R.render(maskScene,camera)}

// ---------------------------------------------------------------- how water looks
// every fountain has a lamp under the water that can take any colour. the show changes twice a minute: blue to pink, a wave through the pools, each on its own, all together
const NJ=24, LED=new Float32Array(NJ*2*3), hue=h=>[0,2/3,1/3].map(o=>{const c=Math.max(0,Math.min(1,Math.abs(((h+o)%1+1)%1*6-3)-1)); return c*c*(3-2*c)});
const SHOWS=[(q,t)=>hue(.72+.14*Math.sin(t*.45+q*1.1)),(q,t)=>hue(q*.09-t*.08),(q,t)=>{const a=t/2.5+q*.37, k=Math.floor(a), f=Math.max(0,(a-k-.75)*4); return blend(hue(k*.381+q*.618),hue((k+1)*.381+q*.618),f)},(q,t)=>hue(t*.05+q*.015)], blend=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
let party=null; export const dance=o=>{party=o; for(const m of [waterMat,rillMat,spray?.material,bitMesh?.material])if(m)m.userData.disco=true};   // disco.js, which says how the lamps move with the music. by day it switches them on
function lights(t){const p=party?.S.on??0, on=Math.max(L.led.value,p)*(1+p*1.4); const a=t/30, n=Math.floor(a), f=Math.max(0,(a-n-.93)/.07); for(let i=0;i<NJ*2;i++){const q=i%NJ, own=blend(SHOWS[n%4](q,t),SHOWS[(n+1)%4](q,t),f); let c=own; if(p){const [h,l]=party.pools(q,NJ); c=blend(own,hue(h).map(v=>v*l),p)} LED.set([c[0]*on,c[1]*.72*on,c[2]*1.35*on],i*3)}}
export const dark=()=>LED.fill(0);
const list=()=>({value:Array.from({length:NJ},()=>new THREE.Vector4(0,0,0,0))}), poolJ=list(), rillJ=list();
export let waterMat, rillMat;
export function materials(U){
  const uniforms={uOn:U.on,uM:U.mat,uR:U.tex,uSky:{value:SKY},uT:time,uS:{value:SUND},uSim:S.tex,uSimOn:S.on,uC:S.c};
  const m=J=>new THREE.ShaderMaterial({uniforms:{...uniforms,uJ:J,uLed:{value:J===poolJ?LED.subarray(0,NJ*3):LED.subarray(NJ*3)}},vertexShader:'varying vec3 vW; void main(){vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
   fragmentShader:`varying vec3 vW; uniform float uOn,uT,uSimOn; uniform mat4 uM; uniform sampler2D uR,uSim; uniform vec3 uS; uniform vec2 uC; uniform vec4 uJ[${NJ}]; uniform vec3 uLed[${NJ}];
  ${GLSL}${WIND}${NOISE}
  // slope of the surface: small wind waves, each layer turned and moving on its own. layers that are too fine to see from here become roughness
  vec2 waves(vec2 p,float px,float g0,out float rough){vec2 g=vec2(0.); rough=0.; float k=1.9,a=.052; mat2 m=mat2(.8,.6,-.6,.8); vec2 q=p; mat2 M=mat2(1.); for(int i=0;i<5;i++){float fi=float(i), w=1.-smoothstep(.12,.5,px*k); if(w>0.){vec3 n=nd(q*k+vec2(uT*(.75+.30*fi),uT*.27*(fi+1.))*(mod(fi,2.)<.5?-1.:1.)); g+=(n.yz*M)*a*w;} rough+=a*a*(1.-w*w); q=m*q; M=m*M; k*=2.05; a*=1.02;} float s=.45+.95*g0; rough*=s*s; return g*s;}
  float tile(vec2 p){vec2 f=abs(fract(p*3.3)-.5); float w=fwidth(p.x)*3.3+fwidth(p.y)*3.3; return 1.-smoothstep(.478-w,.478+w,max(f.x,f.y))*clamp(1.-w*2.,0.,1.);}
  float caus(vec2 p){vec2 w=vec2(nd(p*1.7+uT*.2).x,nd(p*1.7-uT*.23+9.).x)*.9; float a=nd(p*3.6+w+uT*.45).x*.7+nd(p*7.1-w).x*.3, b=nd(p*4.3-w-uT*.4+7.).x*.7+nd(p*8.3+w+3.).x*.3; return pow(max(1.-abs(a-b)*1.5,0.),5.);}
  float wt(vec2 p){vec2 e=abs(p-uC)/${SIZE.toFixed(1)}; return uSimOn*smoothstep(.49,.40,max(e.x,e.y));}
  vec4 sim(vec2 p){return texture2D(uSim,(p-uC)/${SIZE.toFixed(1)}+.5);}
  void main(){vec3 V=normalize(cameraPosition-vW); float d=length(cameraPosition-vW); vec2 p=vW.xz; float px=d*.0016/max(V.y,.06), g0=gustAt(p,uT), rough; vec2 g=waves(p,px,g0,rough); float foam=0., lens=0.;
   float near=wt(p); if(near>0.){float e=max(${CELL.toFixed(4)},px*.7); vec4 s0=sim(p); float a=sim(p+vec2(e,0.)).r,b=sim(p-vec2(e,0.)).r,c=sim(p+vec2(0.,e)).r,f=sim(p-vec2(0.,e)).r; g+=vec2(a-b,c-f)/(2.*e)*near; foam=s0.b*near; lens=(4.*s0.r-a-b-c-f)/(e*e)*near;}
   // fountains outside the square: rings from a formula, uneven like the real ones
   if(near<1.)for(int i=0;i<${NJ};i++){vec4 j=uJ[i]; if(j.w<.01)continue; vec2 o=p-j.xy; float q=length(o); if(q>6.)continue; vec2 n=o/max(q,.001); float u=nd(p*1.9+j.z+uT*.6).x, A=.16*(1.-near)*min(1.,j.w)*exp(-q*.75)*smoothstep(.05,.5,q)*(.3+1.2*u); g+=n*A*(cos(q*17.-uT*13.+j.z+u*5.)+.6*cos(q*9.-uT*8.+u*4.)); foam=max(foam,(1.-near)*min(1.,j.w)*exp(-q*q/(.10+.12*j.w))*.9);}
   vec3 N=normalize(vec3(-g.x,1.,-g.y)); float nv=max(dot(V,N),.02), sg=sqrt(rough); vec3 r=reflect(-V,N); r.y=abs(r.y)+sg*.7;
   vec3 A=uSky[6].rgb, c=skyAt(r)*skyDim(); if(uOn>.5){vec4 q=uM*vec4(vW,1.); vec2 u=q.xy/q.w, k=N.xz*vec2(.20,.42)*(1.+4./(1.+d*.2)); u=clamp(u+k+vec2(0.,sg*.10),.002,.998); c=mix(c,textureLod(uR,u,clamp(sg*18.,0.,3.)).rgb,.86);}
   float F=.02+.98*pow(max(1.-nv,0.),5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
   // the floor, seen through moving water. waves gather the sunlight into bright lines
   vec3 t=refract(-V,N,.752); float dep=.40/max(-t.y,.2); vec2 fl=p+t.xz*dep; float w=tile(fl); vec3 bed=mix(vec3(.030,.075,.10),mix(vec3(.030,.125,.215),vec3(.048,.170,.275),h1(floor(fl*3.3))),w); bed*=.58+.55*caus(fl)+clamp(lens*.035,-.3,1.3); vec3 ab=exp(-vec3(1.6,.55,.30)*dep*1.35); vec3 deep=(bed*ab*1.6+vec3(.006,.030,.055))*A, glow=vec3(0.);
   // the lamps of the fountains light the floor of the pool, the water and the foam
   if(uSky[6].w<.999)for(int i=0;i<${NJ};i++){if(uJ[i].w<.01)continue; vec2 o=fl-uJ[i].xy; float q=dot(o,o); if(q>90.)continue; vec3 l=uLed[i]*smoothstep(90.,40.,q); deep+=l*(bed*ab*(13.*exp(-q*1.1)+1.1/(1.+q*.7))+vec3(.045)*exp(-q*.5)+vec3(1.1)*exp(-q*26.)); glow+=l*exp(-q*.6);}
   c=mix(deep,c,clamp(F,0.,1.)); vec3 H=normalize(V+uS); float nh=max(dot(N,H),0.), sh=mix(900.,120.,clamp(sg*9.,0.,1.)); c+=uSky[6].w*(vec3(9.,8.3,7.2)*pow(nh,sh)*(.2+F*3.)*2.*sh/900.+vec3(1.,.93,.8)*pow(nh,90.)*.07);
   // foam is made of bubbles: thick foam covers, thin foam breaks up into lace
   if(foam>.01){float b=nd(p*13.+g*.5+uT*.15).x*.55+nd(p*31.-uT*.2).x*.45, m1=smoothstep(b*1.1,b*1.1+.55,min(foam,.95)); c=mix(c,(vec3(1.35,1.55,1.70)*A+glow*.75)*(.62+.40*max(0.,dot(N,uS)))*(.72+.5*b),clamp(m1*.85+foam*.16,0.,.84));}
   float fg=smoothstep(150.,560.,d); if(fg>0.)c=mix(c,skyAt(-V)*skyDim(),fg); gl_FragColor=vec4(c,1.);${OUT}}`});
  waterMat=m(poolJ); rillMat=m(rillJ)}
// tell the physics where the water is. y is the height of its surface
export function addWater(m,y){waterMeshes.push(m); waterBox.expandByObject(m); const p=m.geometry.attributes.position, ix=m.geometry.index, v=new THREE.Vector3(), at=i=>{v.fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(m.matrixWorld); return [v.x,v.z]}; for(let i=0,n=ix?ix.count:p.count;i<n;i+=3)waterTris.push([at(i),at(i+1),at(i+2),y]); const q=new THREE.Mesh(m.geometry,maskMat); q.matrixAutoUpdate=false; q.matrix.copy(m.matrixWorld); q.frustumCulled=false; maskScene.add(q)}
// height of the water at a place, or null on dry land
export function waterAt(x,z){for(const [a,b,c,y] of waterTris){const s=(p,q)=>(q[0]-p[0])*(z-p[1])-(q[1]-p[1])*(x-p[0]), u=s(a,b), v=s(b,c), w=s(c,a); if(u>=0&&v>=0&&w>=0||u<=0&&v<=0&&w<=0)return y} return null}

// ---------------------------------------------------------------- the fountains
const DT={w:192,h:1,n:0,J:null,K:null}, jets=[]; let state=[], moveMat, spray;
// A holds the places from the model. h0 to h0+h1 is how high they throw, n the drops each one has in the air
export function fountains(A,kind,h0,h1,n,nozzle){const U=kind==='rill'?rillJ:poolJ; A.slice(0,NJ).forEach((a,i)=>{const h=h0+h1*((i*.618+.13)%1); U.value[i].set(a[2],-a[3],i*2.1,h); jets.push({x:a[2],z:-a[3],y:a[4],h,n,nozzle,seed:i*2.1+(kind==='rill'?50:0)})})}
export const DROPS=SMALL?450:1300;
const FLIGHT=`
uniform sampler2D uP,uV,uJ,uK; uniform float uT; uniform vec4 uMe,uWash; uniform float uDt;
layout(location=0) out highp vec4 oP; layout(location=1) out highp vec4 oV;
${WIND}
vec4 rnd(vec2 p,float t){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099)+fract(t*vec4(.731,.417,.913,.559))); q+=dot(q,q.wzxy+33.33); return fract((q.xxyz+q.yzzw)*q.zywx);}
void main(){ivec2 c=ivec2(gl_FragCoord.xy); vec4 P=texelFetch(uP,c,0), V=texelFetch(uV,c,0), J=texelFetch(uJ,c,0), K=texelFetch(uK,c,0);
 if(J.z<.01){oP=vec4(0.);oV=vec4(0.);return;}
 float dt=uDt, h=J.z; bool mist=K.y>.95, core=K.y<.66; vec4 r=rnd(gl_FragCoord.xy,uT); vec4 r2=rnd(gl_FragCoord.yx+71.,uT*1.37+3.);
 // air: big drops hardly notice it, the closed column shields itself on the way up, mist goes where the wind goes
 float gu=gustAt(J.xy,uT); vec3 air=vec3(WD.x,0.,WD.y)*(.35+2.6*gu)*(.35+.4*clamp(P.y,0.,1.6));
 if(uWash.w>.01){vec3 wp=vec3(J.x+P.x,K.w+P.y,J.y+P.z)-uWash.xyz; float whd=length(wp.xz), wvd=-wp.y; float hw=uWash.w*smoothstep(22.,1.5,whd)*smoothstep(26.,1.,max(0.,wvd))*smoothstep(-4.,1.,wvd); vec2 wrd=whd>.2?wp.xz/whd:vec2(1.,0.); air+=vec3(wrd.x,-.35,wrd.y)*(hw*11.);}
 vec3 q=V.xyz-air; float k=mist?2.4:core?(V.y>0.?.018:.10):mix(.07,.17,K.z); V.xyz-=(vec3(0.,${G},0.)*(mist?.45:1.)+k*length(q)*q)*dt; vec3 at=P.xyz+V.xyz*dt; float age=P.w+dt;
 // you stand in the way: drops bounce off
 vec2 o=J.xy+at.xz-uMe.xz; float y=K.w+at.y-uMe.y, l=length(o); if(l<.30&&y>0.&&y<1.75&&uMe.w>.5){vec2 n=o/max(l,.01); at.xz+=n*(.31-l); float in_=dot(V.xz,n); V.xz+=n*(max(0.,-in_)*1.4+.5*r.x); V.y*=.55; V.xz+=(r.yz-.5)*.8;}
 bool down=at.y<0.&&V.y<0., gone=mist&&age>.8+1.3*K.z;
 if(!down&&!gone){oP=vec4(at,age);oV=V;return;}
 if(down&&!mist&&V.w<.5&&r.x<.38){   // a drop that lands throws up a few small ones
  float a=6.2832*r.y, s=.15+.75*r.z*r.z, e=min(1.,length(V.xyz)/5.); oV=vec4(cos(a)*s,(.5+1.7*r.w)*e,sin(a)*s,1.); oP=vec4(at.x,.004,at.z,0.); return;}
 // a new drop leaves the nozzle. the pressure is never quite steady, and drops that leave together share the same push
 float v0=sqrt(${(2*G).toFixed(2)}*h)*(1.+.035*h), tt=uT-dt*r.w, z=J.w, pu=1.+.055*sin(tt*3.1+z*3.)+.045*sin(tt*7.7+z)+.035*sin(tt*19.+z*5.); vec2 sway=vec2(sin(tt*6.3+z)+.6*sin(tt*13.7+z*2.),cos(tt*5.6+z*2.)+.6*sin(tt*16.1+z))*.0085;
 float a=6.2832*r.x, sp=core?.030*sqrt(-log(max(r.y,.02))):.03+.105*r.y*r.y; float v=v0*pu*(core?mix(.70,1.,pow(r2.x,.55)):mix(.72,1.05,r2.x)); if(mist){v*=.8;sp=.05+.07*r.y;}
 oV=vec4((cos(a)*sp+sway.x)*v0,v,(sin(a)*sp+sway.y)*v0,0.); vec2 at0=vec2(cos(a),sin(a))*r2.y*.016*min(1.,h+.3); oP=vec4(vec3(at0.x,K.x,at0.y)+oV.xyz*dt*r.w,dt*r.w*.5);}`;
function makeDrops(){
  const n=jets.reduce((a,j)=>a+j.n,0); DT.n=n; DT.h=Math.ceil(n/DT.w); const N=DT.w*DT.h, J=new Float32Array(N*4), K=new Float32Array(N*4), P=new Float32Array(N*4), V=new Float32Array(N*4); let q=1, k=0; const rnd=()=>(q=(q*16807)%2147483647)/2147483647;
  for(const j of jets)for(let i=0;i<j.n;i++,k++){J.set([j.x,j.z,j.h,j.seed],k*4); K.set([j.nozzle,rnd(),rnd(),j.y],k*4); const v=Math.sqrt(2*G*j.h)*(.7+.3*rnd()), t=rnd()*2*v/G; P.set([(rnd()-.5)*.1*t,Math.max(.01,v*t-G/2*t*t),(rnd()-.5)*.1*t,t],k*4); V.set([0,v-G*t,0,0],k*4)}
  const tex=a=>{const t=new THREE.DataTexture(a,DT.w,DT.h,THREE.RGBAFormat,THREE.FloatType); t.needsUpdate=true; return t}; DT.J=tex(J); DT.K=tex(K);
  const o={count:2,type:R.extensions.has('EXT_color_buffer_float')?THREE.FloatType:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:false};
  state=[new THREE.WebGLRenderTarget(DT.w,DT.h,o),new THREE.WebGLRenderTarget(DT.w,DT.h,o)];
  moveMat=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,depthTest:false,depthWrite:false,uniforms:{uP:{value:tex(P)},uV:{value:tex(V)},uJ:{value:DT.J},uK:{value:DT.K},uT:{value:0},uDt:{value:STEP},uMe:{value:new THREE.Vector4()},uWash:wash},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:FLIGHT});
  const g=new THREE.InstancedBufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)); g.setIndex([0,1,2,0,2,3]); g.instanceCount=n;
  spray=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uP:{value:null},uV:{value:null},uJ:{value:DT.J},uK:{value:DT.K},uLate:{value:0},uS:{value:SUND},uSky:{value:SKY},uLed:{value:LED}},
   vertexShader:`uniform sampler2D uP,uV,uJ,uK; uniform float uLate; uniform vec3 uS; uniform vec3 uLed[${NJ*2}]; varying vec3 vC; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){ivec2 c=ivec2(gl_InstanceID%${DT.w},gl_InstanceID/${DT.w}); vec4 P=texelFetch(uP,c,0),V=texelFetch(uV,c,0),J=texelFetch(uJ,c,0),K=texelFetch(uK,c,0); bool mist=K.y>.95, core=K.y<.66, bit=V.w>.5; float h=J.z, age=P.w;
    vec3 rel=P.xyz+V.xyz*uLate; rel.y=max(rel.y,.003); vec3 w=vec3(J.x,K.w,J.y)+rel; vec4 mv=viewMatrix*vec4(w,1.); vec3 vv=(viewMatrix*vec4(V.xyz,0.)).xyz; float sl=length(vv.xy); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x);
    float big=min(1.,.30+h*.45), s, len, a; vK=bit?0.:core?1.:mist?2.:0.;
    if(mist){s=(.09+.20*age)*big*(.6+.8*K.z); len=1.; a=.055*smoothstep(0.,.12,age)*(1.-smoothstep(.5,.8+1.3*K.z,age));}
    else if(core&&!bit){float up=clamp(rel.y/h,0.,1.); s=mix(.020,.050,smoothstep(0.,.5,up))*big*(.55+.9*K.z); if(V.y<0.)s*=.72; len=1.+min(sl*.017/s,5.); a=V.y>0.?.62:.50;}
    else {s=(bit?mix(.0035,.008,K.z):mix(.005,.0125,K.z*K.z))*(.55+.45*big); len=1.+min(sl*.010/s,7.); a=.92;}
    float px=-mv.z*.00085; if(s<px){a*=max(.25,s/px); s=px;} a*=smoothstep(.12,.5,-mv.z);
    mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vB=K.z; vA=a; vD=-mv.z; vL=.5+.5*dot(normalize(rel.xz+vec2(.0001)),normalize(uS.xz))*smoothstep(0.,.03,length(rel.xz)); vC=uLed[int((J.w<50.?J.w:J.w-50.)/2.1+.5)+(J.w<50.?0:${NJ})]*(1.25*exp(-rel.y*1.6)+.30); gl_Position=projectionMatrix*mv;}`,
   fragmentShader:DROPF})); const jb=new THREE.Box3(); for(const j of jets){jb.expandByPoint(new THREE.Vector3(j.x-4,j.y-.5,j.z-4)); jb.expandByPoint(new THREE.Vector3(j.x+4,j.y+j.h+3,j.z+4))} waterBox.union(jb); g.boundingBox=jb; g.boundingSphere=jb.getBoundingSphere(new THREE.Sphere()); spray.frustumCulled=true; spray.renderOrder=3; sc.add(spray)}
// how a drop looks. white broken water, or a clear bead with a bright edge and a dark middle, or a breath of mist
const DROPF=`varying vec3 vC; varying vec2 vU; varying float vA,vK,vB,vD,vL; ${GLSL}${NOISE}
 void main(){float r=dot(vU,vU); if(r>1.)discard; float a; vec3 c;
  if(vK>1.5){a=vA*(1.-r)*(1.-r); c=vec3(1.5,1.68,1.85);}
  else if(vK>.5){float n=nd(vU*vec2(1.7,2.3)+vB*91.).x; a=vA*smoothstep(1.05,.25,r+(n-.5)*1.1); c=mix(vec3(.60,.80,1.02),vec3(1.95,1.95,1.93),smoothstep(.1,.95,vL*.62+n*.45+vU.y*.08));}
  else {a=vA*smoothstep(1.,.45,r); float g=length(vU-vec2(-.3,.35)); c=mix(vec3(1.25,1.45,1.65),vec3(.50,.72,.95),smoothstep(.75,.0,r)*.75)+vec3(2.6,2.5,2.3)*smoothstep(.42,.05,g);}
  c=c*uSky[6].rgb+vC*dot(c,vec3(.45)); c=mix(c,uSky[0].rgb,smoothstep(150.,560.,vD)); gl_FragColor=vec4(c,a);${OUT}}`;

// ---------------------------------------------------------------- splashes: these drops are few, so the processor moves them
const NB=SMALL?900:2200, bits=Array.from({length:NB},()=>({t:9,life:0})); let nextBit=0, bitP, bitV, bitMesh, bitsOn=false; const me=new THREE.Vector4(0,-99,0,0);
function makeBits(){const g=new THREE.InstancedBufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)); g.setIndex([0,1,2,0,2,3]); bitP=new THREE.InstancedBufferAttribute(new Float32Array(NB*4),4); bitV=new THREE.InstancedBufferAttribute(new Float32Array(NB*4),4); for(const b of [bitP,bitV])b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aP',bitP); g.setAttribute('aV',bitV); g.instanceCount=0;
  bitMesh=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uSky:{value:SKY},uJ:poolJ,uLed:{value:LED.subarray(0,NJ*3)}},vertexShader:`attribute vec4 aP,aV; uniform vec4 uJ[${NJ}]; uniform vec3 uLed[${NJ}]; varying vec3 vC; varying vec2 vU; varying float vA,vK,vB,vD,vL;
   void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.); vec3 vv=(viewMatrix*vec4(aV.xyz,0.)).xyz; float sl=length(vv.xy), s=aP.w, k=floor(aV.w), a=fract(aV.w); vec2 dir=sl>.05?vv.xy/sl:vec2(0.,1.), nr=vec2(-dir.y,dir.x); float px=-mv.z*.00085; if(s<px){a*=max(.3,s/px);s=px;} a*=k<.5?smoothstep(.10,.55,-mv.z):smoothstep(.45,1.5,-mv.z); float len=k>1.5?1.:1.+min(sl*(k>.5?.016:.012)/s,8.); mv.xy+=nr*position.x*s+dir*position.y*s*len; vU=position.xy; vA=a; vK=k; vB=fract(aP.w*977.); vL=.65; vD=-mv.z; vC=vec3(0.); for(int i=0;i<${NJ};i++){vec2 o=aP.xz-uJ[i].xy; vC+=uLed[i]*step(.01,uJ[i].w)*.8/(1.+dot(o,o)*1.2);} gl_Position=projectionMatrix*mv;}`,fragmentShader:DROPF})); bitMesh.frustumCulled=false; bitMesh.renderOrder=3; sc.add(bitMesh)}
const rand=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
// kind 0 a clear drop, 1 a lump of white water, 2 mist. wait lets it start later
function bit(x,y,z,vx,vy,vz,s,kind,wait=0){bitsOn=true; const b=bits[nextBit]; nextBit=(nextBit+1)%NB; Object.assign(b,{x,y,z,vx,vy,vz,s,kind,t:-wait,life:kind===2?rand(.5,1.1):3,wy:waterAt(x,z)??-.02})}
// somebody lands in the water. power is the speed of the fall in m/s, vx and vz how fast he moves along
export function splash(x,y,z,power,vx=0,vz=0){const p=Math.min(1,power/5), n=Math.round((SMALL?.45:1)*(60+1150*p)), w=rand(6.28), R0=.26+.10*p;
  // the body pushes the water down and out. the hole closes, and a second jet jumps up in the middle
  hitWater(x,z,.70,-.15*p-.02,-2.2*p,.35+.6*p); for(let k=0;k<10;k++){const a=k*.628+w; hitWater(x+Math.cos(a)*.5,z+Math.sin(a)*.5,.22,.045*p,.5*p,.5*p)} late.push([.17,()=>hitWater(x,z,.50,.07*p,2.9*p,.6*p)]);
  for(let i=0;i<n;i++){const a=rand(6.283), crown=1+.45*Math.cos(a*7+w)+.25*Math.cos(a*12+w*2), e=rand(), up=(1.1+4.3*p)*(.22+.78*e*e**.4)*(.6+.4*crown), o=(.5+1.5*p)*(.35+.75*rand())*(1.1-.35*e), r=R0*rand(.75,1.2), kind=i%2&&e<.80&&p>.12?1:0; bit(x+Math.cos(a)*r,y+.01,z+Math.sin(a)*r,Math.cos(a)*o+vx*.35,up*(kind?.85:1),Math.sin(a)*o+vz*.35,kind?rand(.005,.018):.0014+.0040*Math.random()**2.5,kind,rand(.10))}
  for(let i=0;i<n*.22;i++){const a=rand(6.283),r=rand(.09); bit(x+Math.cos(a)*r,y+.02,z+Math.sin(a)*r,rand(-.35,.35)+vx*.2,rand(1.2,2.2+3.0*p),rand(-.35,.35)+vz*.2,i%2?rand(.002,.006):rand(.012,.034),i%2?0:1,rand(.17,.28))}
  for(let i=0;i<46*p;i++){const a=rand(6.283); bit(x+Math.cos(a)*.3,y+.1,z+Math.sin(a)*.3,Math.cos(a)*rand(.3,1),rand(.8,2.6),Math.sin(a)*rand(.3,1),rand(.10,.26),2,rand(.12))}}
const late=[]; let stride=0, leg=1;
// walking through it: a wave in front of the legs, a trail of foam, and a small splash with every step. returns true when a foot comes down
export function wade(dt,x,y,z,vx,vz){const v=Math.hypot(vx,vz); if(v<.15){stride=.3;return false} const k=Math.min(1,v/2.2), ux=vx/v, uz=vz/v; for(const s of [-1,1]){hitWater(x+ux*.24-uz*s*.13,z+uz*.24+ux*s*.13,.17,0,1.9*k*dt*60*.10,.035*k); hitWater(x-ux*.18-uz*s*.12,z-uz*.18+ux*s*.12,.16,0,-1.7*k*dt*60*.10,.02*k)}
  stride+=v*dt; if(stride<.62)return false; stride=0; leg=-leg; const fx=x+ux*.3-uz*leg*.13, fz=z+uz*.3+ux*leg*.13; hitWater(fx,fz,.24,-.012,-.5*k,.35*k); for(let i=0;i<(SMALL?20:48)*k;i++){const a=rand(6.283), f=rand(.3,1); bit(fx+Math.cos(a)*.1,y+.01,fz+Math.sin(a)*.1,Math.cos(a)*f*.8+ux*f*1.3*k,rand(.5,1.9)*k,Math.sin(a)*f*.8+uz*f*1.3*k,i%4?rand(.0018,.0055):rand(.008,.020),i%4?0:1,rand(.05))} return true}
function moveBits(dt){if(!bitsOn&&!late.length)return; for(let i=late.length-1;i>=0;i--)if((late[i][0]-=dt)<=0){late[i][1]();late.splice(i,1)}
  let any=false; for(const b of bits){if(b.t>=b.life)continue; any=true; b.t+=dt; if(b.t<0)continue; const gu=.35+2.6*gust(b.x,b.z), k=b.kind===2?2.2:b.kind?.05:.11, qx=b.vx-WX*gu*.6, qz=b.vz-WZ*gu*.6, l=Math.hypot(qx,b.vy,qz)*k; b.vx-=qx*l*dt; b.vy-=(G*(b.kind===2?.35:1)+b.vy*l)*dt; b.vz-=qz*l*dt; b.x+=b.vx*dt; b.y+=b.vy*dt; b.z+=b.vz*dt;
    if(b.y<b.wy&&b.vy<0){const w=waterAt(b.x,b.z); if(w!==null&&b.kind!==2)hitWater(b.x,b.z,b.kind?.10:.07,0,b.kind?-.45:-.28,b.kind?.16:.05); b.life=0}} bitsOn=any}
function drawBits(late_){if(!bitsOn){if(bitMesh.visible){bitMesh.geometry.instanceCount=0; bitMesh.visible=false} return} let n=0; for(const b of bits){if(b.t>=b.life||b.t<0)continue; bitP.setXYZW(n,b.x+b.vx*late_,b.y+b.vy*late_,b.z+b.vz*late_,b.kind===2?b.s*(1+b.t*1.5):b.s); bitV.setXYZW(n,b.vx,b.vy,b.vz,b.kind+(b.kind===2?.12*(1-b.t/b.life):b.kind?.62:.85)); n++} bitMesh.geometry.instanceCount=n; bitMesh.visible=n>0; if(n)bitP.needsUpdate=bitV.needsUpdate=true}

// ---------------------------------------------------------------- trees in the wind
// height, how far the top leans, how often it swings in a second, how far a branch moves, how much a leaf turns, 1 for hanging leaves or 2 for fan leaves of a palm
const PLANTS={palm:[6.6,.34,.34,.30,0,2],tree:[2.9,.085,.85,.055,.34,0],o_tree:[6.2,.20,.46,.15,.36,0],o_weep:[5.6,.17,.42,.13,.20,1],o_orch:[2.8,.08,.8,.06,.34,0],o_shrub:[.75,.035,1.3,.02,.30,0],o_bush:[.95,.03,1.2,.018,.28,0],o_bushf:[.8,.03,1.2,.018,.28,0],o_bushg:[1.5,.05,1.0,.025,.28,0],o_thuja:[1,.035,1.5,.01,.16,0]};
export const plants=Object.keys(PLANTS);
const SWAY=`${WIND}
uniform float uT; uniform vec4 uTree,uWash; uniform vec2 uLeaf;
#ifdef USE_CARD
attribute vec4 aCard;
#endif
// moves a point of the plant and turns its normal. n is only used for the light
void sway(inout vec3 p,inout vec3 n){
 mat3 I=mat3(1.); vec3 o=vec3(0.); float sc=1.;
 #ifdef USE_INSTANCING
  I=mat3(instanceMatrix); o=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz; sc=length(I[0]); I/=sc;
 #endif
 vec3 to=vec3(WD.x,0.,WD.y)*I, side=vec3(-WD.y,0.,WD.x)*I;   // the wind as this plant sees it
 float ph=fract(sin(dot(o.xz,vec2(12.99,78.23)))*437.58)*6.2832, g=gustAt(o.xz,uT), g1=gustAt(o.xz,uT-.7), H=uTree.x, w0=6.2832*uTree.z/sqrt(max(sc,.3));
 // helicopter rotor downwash cone: bends trees radially outward and whips branches & leaves
 vec3 wrel=(o+vec3(0.,H*sc*.5,0.))-uWash.xyz; float whd=length(wrel.xz), wvd=uWash.y-(o.y+H*sc*.45);
 float hw=uWash.w*smoothstep(28.,2.5,whd)*smoothstep(34.,1.5,max(0.,wvd))*smoothstep(-7.,1.5,wvd);
 vec2 wrd=whd>.25?wrel.xz/whd:vec2(sin(ph),cos(ph)); vec3 wto=vec3(wrd.x,0.,wrd.y)*I, wside=vec3(-wrd.y,0.,wrd.x)*I;
 vec3 q=p; float fl=0.;
 #ifdef USE_CARD
  // a twig turns as one piece round its middle. gusts and rotor downwash make it shake violently
  vec3 c=aCard.xyz; float rn=aCard.w, w=uT*(5.5+5.*rn), e=(.18+.95*g*g+hw*1.35)*uLeaf.x; vec3 r=p-c, ax=normalize(side+to*(rn-.5)*1.4), ay=vec3(0.,1.,0.);
  float t1=e*(sin(w+rn*40.)+.45*sin(w*2.3+rn*17.)+.35)+hw*uLeaf.x*.85*sin(uT*24.+rn*37.+ph), t2=e*.8*sin(w*.77+rn*63.); r+=cross(ax,r)*t1+cross(ay,r)*t2; n=normalize(n+cross(ax,n)*t1*1.3+cross(ay,n)*t2);
  if(uLeaf.y>.5&&uLeaf.y<1.5){float lo=clamp((c.y+1.-p.y)*.5,0.,1.); float s=lo*lo*(.10+.55*g+.16*(.3+g)*sin(uT*2.1+dot(c.xz,vec2(1.3,.9))+ph)+.05*sin(uT*4.7+rn*9.)); r+=to*s+side*lo*lo*.10*(.3+g)*sin(uT*1.7+c.x*2.+ph)+wto*(lo*lo*hw*(.65+.35*sin(uT*13.+ph+rn*19.))); r.y+=s*s*.35;}
  q=c; fl=1.;
 #endif
 // branches: neighbours move together, the trunk does not. bark and leaves use the same rule, so they stay attached
 float out_=smoothstep(.12,.55,length(q.xz)/(H*.32))*smoothstep(.25,.6,q.y/H), y=clamp(q.y/H,0.,1.15); vec3 d=vec3(0.);
 if(uLeaf.y<1.5){float b=dot(q,vec3(1.7,1.1,1.3))+ph; d+=uTree.w*out_*(.25+.95*g)*(to*(sin(uT*w0*.55+b)+.4*sin(uT*w0*.97+b*1.9))+side*.6*sin(uT*w0*.46+b*1.4)+vec3(0.,.55,0.)*sin(uT*w0*.63+b*1.2));
  if(hw>.001)d+=hw*(uTree.w*2.5+.10)*out_*(wto*(.75+.55*sin(uT*13.+b))+wside*.55*sin(uT*17.+b*1.7)+vec3(0.,-.25+.45*sin(uT*21.+b),0.));}
 else {vec3 f=q-vec3(0.,H-.1,0.); float l=length(f.xz), a=smoothstep(H-1.6,H-.5,q.y); vec3 u=f/max(length(f),.05); float b=dot(u,vec3(4.1,2.7,3.6))+ph, m=l*l*a;   // a fan leaf is a spring: soft at the tip, stiff at the trunk
  d+=uTree.w*m*((.15+.85*g)*(to*(.55+.45*sin(uT*2.6+b))+side*.35*sin(uT*2.1+b*1.7))+vec3(0.,1.,0.)*(.10+.5*g)*(sin(uT*3.1+b*1.3)*.55+.25*sin(uT*6.7+b*2.9))-vec3(0.,.35*g1,0.));
  d+=.030*g*l*l*a*sin(uT*17.+q.x*9.+q.z*7.+b)*(u*.2+vec3(0.,1.,0.));
  if(hw>.001)d+=hw*(uTree.w*2.2+.12)*m*(wto*(.85+.55*sin(uT*11.+b))+wside*.45*sin(uT*15.+b*1.4)+vec3(0.,-.50+.40*sin(uT*19.+b*2.1),0.));
  n=normalize(n+d*.5);}
 // the whole plant leans away from the wind and rotor downwash and swings back
 float lean=uTree.y*y*y*(.50*g1+.30*g+.05+(.10+.30*g)*sin(uT*w0+ph)), s2=uTree.y*y*y*(.06+.20*g)*sin(uT*w0*.87+ph*1.7); d+=to*lean+side*s2; d.y-=(lean*lean+s2*s2)/(H*1.2);
 if(hw>.001){float wlean=(uTree.y*2.8+.16)*y*y*hw*(.78+.28*sin(uT*9.5+ph)), ws2=(uTree.y*1.1+.06)*y*y*hw*sin(uT*12.5+ph*1.9); d+=wto*wlean+wside*ws2; d.y-=(wlean*wlean+ws2*ws2)/(H*1.1);}
 #ifdef USE_CARD
  p=c+r+d;
 #else
  p+=d;
 #endif
}`;
// every separate leaf picture gets its middle and a random number
function cards(g){const ix=g.index, p=g.attributes.position, n=p.count, up=new Int32Array(n).map((_,i)=>i), root=i=>{while(up[i]!==i)i=up[i]=up[up[i]]; return i}; for(let i=0;i<ix.count;i+=3){const a=root(ix.getX(i)); up[root(ix.getX(i+1))]=a; up[root(ix.getX(i+2))]=a}
  const s=new Float32Array(n*4), out=new Float32Array(n*4); for(let i=0;i<n;i++){const r=root(i)*4; s[r]+=p.getX(i);s[r+1]+=p.getY(i);s[r+2]+=p.getZ(i);s[r+3]++} for(let i=0;i<n;i++){const r=root(i)*4,c=s[r+3], q=Math.sin((s[r]*12.99+s[r+1]*78.23+s[r+2]*37.72)/c)*43758.5; out.set([s[r]/c,s[r+1]/c,s[r+2]/c,q-Math.floor(q)],i*4)} g.setAttribute('aCard',new THREE.BufferAttribute(out,4))}
// give one mesh of a plant its wind. name is the template, for example o_tree~lo
export function windy(mesh,name){const P=PLANTS[name.replace('~lo','')]; if(!P)return; const old=mesh.material, m=old.clone(), before=old.onBeforeCompile, key=old.customProgramCacheKey(), card=P[5]!==2&&/^img:o_(leaf|shade|weep|flora)/.test(old.name); if(card)cards(mesh.geometry);
  if(card)m.defines={...m.defines,USE_CARD:''}; const uTree={value:new THREE.Vector4(...P)}, uLeaf={value:new THREE.Vector2(P[4],P[5])};
  m.onBeforeCompile=(s,r)=>{before.call(m,s,r); Object.assign(s.uniforms,{uT:time,uTree,uLeaf,uWash:wash}); s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+SWAY).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 swayed=position; sway(swayed,objectNormal);').replace('#include <begin_vertex>','vec3 transformed=swayed;')}; m.customProgramCacheKey=()=>key+'wind'+(card?1:0); mesh.material=m}

// ---------------------------------------------------------------- start and every picture
let warmed=false;
export function init(r,scene,camera_){R=r; sc=scene; cam=camera_}
export function start(defer=false){makeBits(); ok=jets.length>0&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float')); if(ok){makeDrops(); makeWaves(); S.on.value=1} time.value=1; warmed=false; if(ok&&!defer){warmed=true; for(let i=0;i<70;i++)oneStep()} else if(spray)spray.visible=false}
export function setSpray(on){if(!spray)return false; const prev=spray.visible; spray.visible=!!(on&&warmed); return prev}
// one sixtieth of a second for everything that flows
function oneStep(){const c=R.autoClear, rt=R.getRenderTarget(); R.autoClear=false; time.value=(time.value+STEP)%7200;
  if(ok){const u=moveMat.uniforms, [a,b]=state; u.uT.value=time.value; u.uMe.value.copy(me); pass(moveMat,b); dropMat.uniforms.uP0.value=u.uP.value; dropMat.uniforms.uV0.value=u.uV.value; u.uP.value=b.textures[0]; u.uV.value=b.textures[1]; dropMat.uniforms.uP1.value=b.textures[0]; state=[b,a];
    follow(); stepMat.uniforms.uA.value=wave[0].texture; pass(stepMat,wave[1]); wave.reverse(); R.setRenderTarget(wave[0]); R.render(rings,camera);
    if(nHits){hits.geometry.setDrawRange(0,nHits); hitPos.needsUpdate=hitVal.needsUpdate=true; R.render(hits,camera)}}
  nHits=0; moveBits(STEP); R.setRenderTarget(rt); R.autoClear=c}
// x, y, z are the feet of the visitor. skip GPU water/fountain passes when underground or far from the pools
export function tick(now,x,y,z,away=false){const dt=Math.min(.07,Math.max(0,now-clock)); clock=now; const near=!away&&!waterBox.isEmpty()&&waterBox.distanceToPoint(cam.position)<140;
  if(!near&&!bitsOn&&!late.length&&!nHits){time.value=(time.value+dt)%7200; if(spray)spray.visible=false; return}
  if(ok&&near&&!warmed){warmed=true; for(let i=0;i<70;i++)oneStep()}
  lights(time.value); me.set(x,y,z,1); acc+=dt; let n=0; while(acc>=STEP&&n++<5){acc-=STEP; oneStep()} if(ok){S.tex.value=wave[0].texture; const u=spray.material.uniforms; u.uP.value=state[0].textures[0]; u.uV.value=state[0].textures[1]; u.uLate.value=acc; spray.visible=near} if(bitMesh)drawBits(acc)}
export const debug={get ok(){return ok},get drops(){return DT.n},get bits(){return bits.filter(b=>b.t<b.life).length},read(){const c=new Float32Array(SIM*SIM*4), h=new Uint16Array(SIM*SIM*4); R.readRenderTargetPixels(wave[0],0,0,SIM,SIM,h); for(let i=0;i<h.length;i++)c[i]=THREE.DataUtils.fromHalfFloat(h[i]); return c},SIM,SIZE,centre:S.c.value};
