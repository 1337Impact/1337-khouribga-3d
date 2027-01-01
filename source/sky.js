// The time of day: the sun, the moon, the sky, the lamps outside and how much each kind of light counts.
// Everybody sees the time of Khouribga, wherever they are. The sun sets at 18:00 and rises at 6:00, from the direction of the student residence.
// ?time=21:30 after the address stops the clock there, for tests and pictures.
// The light of the day is one baked picture. The night has a second one, where red is the light of yellow lamps, green of white lamps and blue of the sky, see NIGHT in bake.py.
// So nothing is baked again for dusk: this file only changes how strong the parts are and which colour they have.
import * as THREE from 'three';
const lerp=(a,b,k)=>a+(b-a)*k, mixed=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)), clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), smooth=(a,b,v)=>{const k=clamp((v-a)/(b-a)); return k*k*(3-2*k)};

// ---------------------------------------------------------------- the clock
const given=/^(\d{1,2})(?::(\d\d))?$/.exec(new URLSearchParams(location.search).get('time')??''); let fixed=given?(+given[1]%24)+(+(given[2]??0))/60:null;
const tell=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Casablanca',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const clock=()=>{if(fixed!==null)return fixed; const [h,m,s]=tell.format(new Date()).split(':').map(Number); return h+m/60+s/3600};
export let hour=clock();
// a visitor can choose a time of day for their own eyes, see view.js. own is that choice, and it stays until they choose again. null means the time of everybody, and so does 'live' in a wish
export const HOURS={sunrise:6.1,day:12,sunset:18.05,night:21}; let own=null, want=null; const moodAt=h=>h<5.5||h>=18.75?'night':h<7?'sunrise':h<17.25?'day':'sunset';
const mineHour=()=>own===null?clock():HOURS[own];
export function mine(m){own=m in HOURS&&m!==moodAt(clock())?m:null; last=-1}
// what everybody sees, what you see or soon will, and if that is your own choice
export const moodForAll=()=>moodAt(clock()), mood=()=>want===null?own??moodForAll():want==='live'?moodForAll():want, apart=()=>want===null?own!==null:mood()!==moodForAll(), wish=v=>{want=v}, wished=()=>want;

// ---------------------------------------------------------------- what the shaders read
// 0 horizon and how many clouds, 1 zenith and stars, 2 glow round the sun and how low it lies, 3 direction and strength of the sun, 4 the same for the moon, 5 light on the clouds and the time, 6 light on foam and spray and how much the sun sparkles, 7 colour of the sun and how much darker the disco makes the sky, 8 weather: cloud cover, cloud darkness, haze, wind scale
export const SKY=new Float32Array(36);
export const L={sky:{value:SKY},led:{value:0},glow:{value:0},tower:{value:0},rooms:{value:0},gain:{value:1},
  inside:{day:{value:new THREE.Color(1,1,1)},warm:{value:new THREE.Color()},white:{value:new THREE.Color()},air:{value:new THREE.Color()}},
  outside:{day:{value:new THREE.Color(1,1,1)},warm:{value:new THREE.Color()},white:{value:new THREE.Color()},air:{value:new THREE.Color()}},
  park:{day:{value:new THREE.Color(1,1,1)},warm:{value:new THREE.Color()},white:{value:new THREE.Color()},air:{value:new THREE.Color()}}};
// shared weather uniforms. weather.js writes them, sky/nature/grass/baked materials read them. clear weather leaves all of them neutral
// uCover starts as the existing lamp field (already uploaded) until the first rain builds the real cover heightfield, so clear weather allocates no texture
export const WU={rain:{value:0},cloud:{value:0},haze:{value:0},wind:{value:1},sun:{value:1},ambient:{value:0},amb:{value:0},
  wet:{value:0},puddle:{value:0},lean:{value:0},time:{value:0},
  cover:{value:null},coverBox:{value:new THREE.Vector4(0,0,1,1)},coverRange:{value:new THREE.Vector2(-10,56)},
  lamp:{value:null},lampBox:{value:new THREE.Vector4(-170,-150,440,760)},rainCol:{value:new THREE.Color(.62,.68,.78)},windDir:{value:new THREE.Vector2(.86,.51)}};
export const GLSL=`
uniform vec4 uSky[9];
vec3 skyAt(vec3 d){float y=clamp(d.y,0.,1.); vec3 c=mix(uSky[0].rgb,uSky[1].rgb,pow(y,.6)); float s=dot(normalize(d.xz+vec2(1e-5)),normalize(uSky[3].xz+vec2(1e-5)))*.5+.5; c+=uSky[2].rgb*(pow(max(s,0.),6.)*exp(-y*uSky[2].w)+.16*s*exp(-y*uSky[2].w*.45));
 float cov=uSky[8].x, hz=uSky[8].z; if(cov>0.||hz>0.){float lum=dot(c,vec3(.2126,.7152,.0722)); c=mix(c,lum*vec3(.94,.97,1.03),cov*.55); c*=1.-cov*.20; c=mix(c,mix(c,uSky[0].rgb*vec3(.85,.90,1.),.35),hz*.5);} return c;}
vec3 skyDim(){float f=1.+uSky[7].w; return f*mix(vec3(1.,.65,.9),vec3(1.),f);}
`;

// ---------------------------------------------------------------- the day in numbers. e is the height of the sun in degrees
//        e, horizon, zenith, glow, how low, clouds, their light, stars, brighter eyes outside, light of the sky on things
const DAY=[[30,[1.35,1.75,2.2],[.13,.36,1.15],[0,0,0],5,0,[1.6,1.6,1.6],0,1,[.79,.90,1.1]],
 [13,[1.50,1.68,1.90],[.125,.33,1.02],[.55,.30,.08],5,.15,[2.2,1.75,1.3],0,1,[.72,.78,.92]],
 [5,[1.18,1.02,1.0],[.10,.23,.66],[2.6,1.05,.20],4.2,.8,[2.7,1.25,.50],0,1.05,[.50,.48,.56]],
 [0,[.60,.38,.42],[.05,.10,.30],[3.6,1.05,.10],3.6,1,[2.3,.60,.22],0,1.12,[.27,.22,.29]],
 [-5,[.21,.14,.20],[.022,.036,.115],[1.45,.36,.05],4.4,.9,[.72,.15,.10],.25,1.55,[.095,.075,.115]],
 [-11,[.068,.048,.062],[.0085,.0125,.032],[.17,.06,.035],5,.5,[.10,.045,.055],.8,2,[.040,.036,.050]],
 [-18,[.044,.032,.033],[.0048,.0068,.0155],[.012,.006,.004],5,.32,[.045,.034,.034],1,2.3,[.032,.032,.044]]];
function at(e){let i=0; while(i<DAY.length-2&&e<DAY[i+1][0])i++; const a=DAY[i], b=DAY[i+1], k=clamp((a[0]-e)/(a[0]-b[0])); return a.map((v,j)=>Array.isArray(v)?mixed(v,b[j],k):lerp(v,b[j],k))}
// the sun comes up behind the residence, stands in the south at noon and goes down behind the school. x points north and z east here, so south is -x
const RISE=Math.atan2(.85,.53), HIGH=62*Math.PI/180;
const path=h=>{const k=(h-6)/12, y=Math.sin(k*Math.PI)*HIGH, a=RISE+k*Math.PI; return [Math.cos(a)*Math.cos(y),Math.sin(y),Math.sin(a)*Math.cos(y)]};
export const now={e:90,sun:1,lamps:0,open:1,morning:false};   // height of the sun, how much of the daylight picture counts, how far the lamps are on, light for the eyes outside
const YELLOW=[1.30,.70,.27], LED=[.74,.92,1.20], OFFICE=[1.03,1.0,.93];   // lanterns, street lamps, the lamps in the rooms
let foam=SKY.slice(24,28);   // the light on the water as the hour says it, before the disco takes it away
const lampsAt=h=>{const e=62*Math.sin((h-6)/12*Math.PI); return h<12?1-smooth(-3,1,e):1-smooth(0,2.2,e)};
export const lampsForAll=()=>lampsAt(clock());   // what counts for everybody, whatever you chose
let base=null;
const lum=c=>c[0]*.2126+c[1]*.7152+c[2]*.0722, mulc=(c,k)=>[c[0]*k,c[1]*k,c[2]*k], desat=(c,k)=>{const l=lum(c); return [c[0]+(l*.94-c[0])*k,c[1]+(l*.97-c[1])*k,c[2]+(l*1.03-c[2])*k]};
function set(h){
  const e=62*Math.sin((h-6)/12*Math.PI), am=h<12, q=at(e), dir=path(h), moon=path((h+12)%24), S=(i,c,w)=>SKY.set([...c,w],i*4);
  const sun=am?smooth(-.5,9,e):smooth(1.5,14,e), tint=am?mixed([1.08,.62,.34],[1,1,1],smooth(2,26,e)):mixed([1.06,.70,.42],[1,1,1],smooth(4,26,e)), lamps=lampsAt(h), night=smooth(-4,-14,e), sunW=smooth(-1.2,.4,e);
  const air=q[9], rest=1-sun, col=(g,k,lamp,warm,white)=>({day:tint.map(v=>v*sun),air:air.map(v=>v*k*rest),warm:warm.map(v=>v*lamp),white:white.map(v=>v*lamp)});
  base={e,am,q,dir,moon,sun,night,sunW,tint,lamps,rest,air,
    inside:col(L.inside,2,rest*1.9,YELLOW,OFFICE),park:col(L.park,1,rest,YELLOW,OFFICE),outside:col(L.outside,1,lamps,YELLOW,LED),
    foam:mixed(q[9].map(v=>v*1.05),[1,1,1],sun),sunCol:mixed([5,1.5,.28],[14,12.5,10],smooth(0,22,e)),
    gain:lerp(3.5,1,sun),rooms:am?1-smooth(-8,2,e):1-smooth(-7,3,e)};
  S(0,q[1],q[5]); S(1,q[2],q[7]); S(2,q[3],q[4]); S(3,dir,sunW); S(4,moon,night); S(5,q[6],SKY[23]); S(6,base.foam,sun); S(7,base.sunCol,0); SKY[31]=0; SKY[32]=0; SKY[33]=0; SKY[34]=0; SKY[35]=1;
  Object.assign(now,{e,sun,lamps,open:q[8],morning:am});
  applyWeather();
  L.led.value=lamps; L.glow.value=lamps; L.tower.value=lamps; L.rooms.value=base.rooms; L.gain.value=base.gain}
// layer the current weather over the clear-sky baseline. Every term is neutral when WU holds clear values, so clear weather matches the original sky exactly
export function applyWeather(){
  if(!base)return;
  const wc=clamp(WU.cloud.value), wr=clamp(WU.rain.value), wh=clamp(WU.haze.value), ws=clamp(WU.sun.value), wa=clamp(WU.ambient.value), wwind=WU.wind.value;
  const b=base, q=b.q, day=clamp(b.sun*1.25,0,1), dark=clamp(wc*.72+wr*.2,0,1), S=(i,c,w)=>SKY.set([...c,w],i*4);
  const hor=mulc(desat(q[1],wc*.5), 1-wc*(.16+.06*day)-wr*.08), zen=mulc(desat(q[2],wc*.45), 1-wc*(.20+.08*day)-wr*.06);
  const glow=mulc(q[3], (1-wc*.78)*(1-wr*.25)), cl=mulc(desat(q[6],wc*.35), (1-wc*.38-wr*.18));
  S(0,hor,Math.min(1.8,q[5]+wc*1.15+wr*.15)); S(1,zen,q[7]*(1-wc*.95)); S(2,glow,q[4]); S(3,b.dir,b.sunW*ws);
  S(4,b.moon,b.night*(1-wc*.8-wr*.12)); S(5,cl,SKY[23]); S(6,mulc(b.foam,.55+.45*ws),b.sun*ws);
  SKY.set([...mulc(b.sunCol,.72+.28*ws)],28); SKY[32]=wc; SKY[33]=dark; SKY[34]=wh; SKY[35]=wwind;
  const dayK=.60+.40*ws, setG=(g,c)=>{g.day.value.setRGB(...mulc(c.day,dayK)); g.air.value.setRGB(...c.air); g.warm.value.setRGB(...c.warm); g.white.value.setRGB(...c.white)};
  setG(L.inside,b.inside); setG(L.park,b.park); setG(L.outside,b.outside);
  // a little extra cool diffuse on outside materials under thick cloud (uWxAmb is zero in clear weather)
  WU.amb.value=wa; WU.sun.value=ws;
}
// run a render with the clear-weather baseline, then put the current weather back. Used when the room reflections are
// captured, so an environment map made while it rains or under thick cloud is identical to the clear one and never leaves
// a zone darker or warmer after the weather returns to clear.
export function clearWeather(fn){
  const c=WU.cloud.value,r=WU.rain.value,h=WU.haze.value,s=WU.sun.value,a=WU.ambient.value,ab=WU.amb.value,w=WU.wet.value,p=WU.puddle.value;
  WU.cloud.value=0; WU.rain.value=0; WU.haze.value=0; WU.sun.value=1; WU.ambient.value=0; WU.amb.value=0; WU.wet.value=0; WU.puddle.value=0;
  applyWeather();
  try{return fn()} finally {
    WU.cloud.value=c; WU.rain.value=r; WU.haze.value=h; WU.sun.value=s; WU.ambient.value=a; WU.amb.value=ab; WU.wet.value=w; WU.puddle.value=p;
    applyWeather();
  }
}
// the light on everything that has no baked picture: people, cars, trees. it comes from one place, by day the sun and by night the moon
const MOON=new THREE.Color(.50,.66,1);
export function shine(sun,strong){const e=now.e, m=smooth(-6,-16,e)*.10; sun.intensity=strong*now.sun*WU.sun.value+m*(1-.85*clamp(WU.cloud.value)); sun.color.setRGB(1,.93,.82); if(now.sun>0)sun.color.multiply(L.outside.day.value.clone().multiplyScalar(1/now.sun)); else sun.color.copy(MOON)}
// is one of the two sets of light pictures still needed?
export const needsNight=()=>want!==null&&mood()!=='day'||now.sun<1||now.e<34&&!now.morning||now.morning&&now.e<0, needsDay=()=>want!==null&&want!=='sunset'&&mood()!=='night'||now.sun>0||now.morning&&now.e>-14;

// ---------------------------------------------------------------- the sky you see
const NOISE=`
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.; for(int i=0;i<5;i++){s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5;} return s;}
vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx);}
`;
let bowl=null; export function dome(sc){
  const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{uSky:L.sky,uTint:{value:new THREE.Color(1,1,1)},uPlain:{value:0}},vertexShader:'varying vec3 vD; void main(){vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 vD; uniform vec3 uTint; uniform float uPlain; ${GLSL}${NOISE}
    void main(){vec3 d=normalize(vD), c=skyAt(d); float up=smoothstep(-.01,.03,d.y), T=uSky[5].w;
     if(uPlain<.5){
      float s=dot(d,uSky[3].xyz), m=dot(d,uSky[4].xyz);
      if(uSky[1].w>.01&&d.y>0.){vec3 q=d*150., i=floor(q), r=h3(i); if(r.x>.968){vec3 o=fract(q)-.5-(h3(i+7.)-.5)*.5; float big=pow(fract(r.x*331.),6.); c+=mix(vec3(1.,.82,.62),vec3(.72,.85,1.),r.y)*(.10+.9*big)*smoothstep(.17+.12*big,.0,length(o))*uSky[1].w*smoothstep(0.,.25,d.y)*(.8+.2*sin(T*(2.+3.*r.z)+r.y*40.))*.75;}}
      if(uSky[4].w>.01){vec3 M=uSky[4].xyz, a=normalize(cross(M,vec3(0.,1.,0.))); vec2 p=vec2(dot(d,a),dot(d,cross(a,M)))/.0165; float r=length(p); if(m>0.){float face=smoothstep(1.,.93,r)*(.62+.55*fbm(p*1.7+4.))*(1.-.25*r*r); c+=vec3(1.25,1.2,1.08)*uSky[4].w*up*(face*1.5+.050*exp(-(r-1.)*.35)*step(1.,r)+.012*exp(-r*.06));}}
      if(uSky[3].w>.01){c+=uSky[7].rgb*uSky[3].w*up*(smoothstep(.99990,.99995,s)*2.+.10*pow(max(s,0.),900.)+.018*pow(max(s,0.),60.));}
     }
     if(uSky[0].w>.01&&d.y>0.){float cov=uSky[8].x, cd=uSky[8].y, wsp=uSky[8].w; vec2 p=d.xz/(d.y+.16)*1.25+vec2(T*.0011,T*.0006)*wsp; float a=fbm(p*.8+2.), b=fbm(p*vec2(5.,7.)+a*3.), e=smoothstep(mix(.44,.08,cov),mix(.64,.30,cov),a*.42+b*.62)*smoothstep(.0,.10,d.y)*uSky[0].w; vec2 k=normalize(uSky[3].xz+vec2(1e-5)); float to=dot(normalize(d.xz+vec2(1e-5)),k)*.5+.5; float up_=smoothstep(.0,.9,d.y); vec3 cl=uSky[5].rgb*(.45+.9*b); cl=mix(cl,cl*vec3(.55,.59,.65),cd*(.55+.45*b)); vec3 w=mix((uSky[0].rgb+uSky[1].rgb)*.42+uSky[5].rgb*.10,cl,clamp(pow(max(to,0.),2.6)*(1.-.45*up_)+.10,0.,1.)); c=mix(c,w,min(1.,e*(.85+cov*.15)));}   // clouds, thicker and darker under weather
     gl_FragColor=vec4(c*uTint*skyDim(),1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}); m.color=m.uniforms.uTint.value; m.userData.disco=true; bowl=m;   // disco.js leaves it alone, because dim below does the work
  const sky=new THREE.Mesh(new THREE.SphereGeometry(640,32,24),m); sky.renderOrder=-1; sky.frustumCulled=false; sc.add(sky); sc.userData.sky=sky; return sky}
// for the disco: the sky and the haze get equally dark at every hour. 0 is as usual and 1 is dark. set() puts it back to 0, so call it before every picture
export function dim(k){const f=clamp(.11/(SKY[0]+SKY[1]+SKY[2]),.02,.6); SKY[31]=k?(f-1)*k:0; for(let i=0;i<4;i++)SKY[24+i]=lerp(foam[i],Math.min(foam[i],i<3?.04:0),k)}
// the surroundings that shiny things mirror leave out the sun, the moon and the stars
export const plain=on=>{bowl.uniforms.uPlain.value=on?1:0};

// ---------------------------------------------------------------- every material: haze in the colour of the sky behind it, and lamps that light people, cars and trees
// FIELD is a map of the ground with the light of the lamps on it. red counts the yellow ones and green the white ones
const F={x:-170,z:-150,w:440,h:760}, data=new Uint16Array(F.w*F.h*4), field=new THREE.DataTexture(data,F.w,F.h,THREE.RGBAFormat,THREE.HalfFloatType); field.magFilter=field.minFilter=THREE.LinearFilter; field.needsUpdate=true; field.clone=()=>field; WU.lamp.value=field; if(!WU.cover.value)WU.cover.value=field; WU.lampBox.value.set(F.x,F.z,F.w,F.h);   // three.js copies the uniforms of its materials, and this keeps it one picture
const lamps_=new Float32Array(8);
function patch(){const C=THREE.ShaderChunk, swap=(k,a,b)=>{if(!C[k].includes(a))throw new Error('three.js changed '+k); C[k]=C[k].replace(a,b)};
  swap('fog_pars_vertex','varying float vFogDepth;','varying float vFogDepth; varying vec3 vFogAt;'); swap('fog_vertex','vFogDepth = - mvPosition.z;','vFogDepth = - mvPosition.z; vFogAt = mvPosition.xyz;');
  swap('fog_pars_fragment','varying float vFogDepth;','varying float vFogDepth; varying vec3 vFogAt; uniform sampler2D uField; uniform vec4 uLamps[2];\n'+GLSL);
  swap('fog_fragment','gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );',`if(fogFactor>0.){vec3 fogC=skyAt(normalize((vec4(vFogAt,0.)*viewMatrix).xyz))*skyDim();
  #ifdef TONE_MAPPING
   fogC=toneMapping(fogC);
  #endif
   gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(vec4(fogC,1.)).rgb,fogFactor);}`);
  C.lights_fragment_begin+=`
#if defined( USE_FOG ) && defined( RE_IndirectDiffuse ) && !defined( USE_LIGHTMAP )
 if(uLamps[0].w>0.){irradiance+=uLamps[0].w*vec3(.17,.16,.18); vec3 at=cameraPosition+(vec4(vFogAt,0.)*viewMatrix).xyz; vec2 f=(at.xz-vec2(${F.x}.,${F.z}.))/vec2(${F.w}.,${F.h}.); if(at.y>-.4&&all(greaterThan(f,vec2(0.)))&&all(lessThan(f,vec2(1.)))){vec2 l=texture2D(uField,f).rg; irradiance+=(l.r*uLamps[0].rgb+l.g*uLamps[1].rgb)*(1.-.75*smoothstep(3.,9.,at.y));}}
#endif
`;
  for(const s of Object.values(THREE.ShaderLib))if(s.uniforms?.fogColor)Object.assign(s.uniforms,{uSky:{value:SKY},uField:{value:field},uLamps:{value:lamps_}})}
// list: x, y, z of the plan, kind, colour, watts. see lamps.py
let points=null; const HALO=[.62,.8,.7,1.5,.0,.30,.55];
export function lamps(list,sc){
  const T=new Float32Array(F.w*F.h*2), REACH=17;
  for(const [x,y,z,kind,col,W] of list){const cx=x-F.x, cz=-y-F.z, h=Math.max(1,z-1.1), g=z>7.2&&kind===5||z>3.6&&kind===5&&y<-200?0:1; if(!g)continue; for(let j=Math.max(0,Math.floor(cz-REACH));j<Math.min(F.h,cz+REACH);j++)for(let i=Math.max(0,Math.floor(cx-REACH));i<Math.min(F.w,cx+REACH);i++){const q=(i+.5-cx)**2+(j+.5-cz)**2; if(q>REACH*REACH)continue; const px=i+F.x+.5,py=-(j+F.z+.5); if(px>-1&&px<44&&py>4.3&&py<20)continue; T[(j*F.w+i)*2+col]+=(kind===4?.22:1)*W/(4*Math.PI)/(q+h*h)*.36*(1-q/REACH/REACH)}}   // half of what a thing would get if it faced the lamp
  const H=THREE.DataUtils.toHalfFloat; for(let i=0;i<F.w*F.h;i++){data[i*4]=H(T[i*2]); data[i*4+1]=H(T[i*2+1])} field.needsUpdate=true;
  // the lamps themselves: a bright point and light in the air round it
  const seen=list.filter(l=>HALO[l[3]]>0), g=new THREE.BufferGeometry(), P=new Float32Array(seen.length*3), A=new Float32Array(seen.length*4); seen.forEach(([x,y,z,k,c],i)=>{P.set([x,z,-y],i*3); A.set([...(c?LED:YELLOW),HALO[k]],i*4)}); g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setAttribute('look',new THREE.BufferAttribute(A,4));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uOn:L.glow,uH:{value:600}},vertexShader:`attribute vec4 look; uniform float uH,uOn; varying vec3 vC; varying float vR; void main(){vec4 p=modelViewMatrix*vec4(position,1.); float d=length(p.xyz); p.xyz*=1.-min(.35/max(d,.5),.6); gl_Position=projectionMatrix*p; float s=look.w*2.*uH*projectionMatrix[1][1]*.5/max(.3,-p.z); gl_PointSize=uOn<.01?0.:clamp(s,5.,900.); vR=clamp(.11,1.3/gl_PointSize,.3); vC=look.rgb*uOn*exp(-d*.004)*min(1.,s/3.);}`,
    fragmentShader:'varying vec3 vC; varying float vR; void main(){float r=length(gl_PointCoord*2.-1.); if(r>1.)discard; float e=(1.-r)*(1.-r); gl_FragColor=vec4(vC*(5.*smoothstep(vR*1.5,vR*.6,r)+.42*e*e+.10*e),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
  points=new THREE.Points(g,m); points.frustumCulled=false; points.renderOrder=4; points.onBeforeRender=r=>{const t=r.getRenderTarget(); m.uniforms.uH.value=t?t.height:r.domElement.height; m.uniformsNeedUpdate=true}; sc.add(points)}

// ---------------------------------------------------------------- code for the shaders of single things
const RND='float rnd1(vec3 p){p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z);}\n';
// rooms with somebody in them, in the buildings you cannot enter. one for windows painted on a picture, one for plain dark glass
const ROOM='vec3 lit(float r){return r<.62?vec3(1.,.93,.80):r<.88?vec3(1.,.70,.38):vec3(.80,.92,1.);}\n';
export const WINDOWS={uniforms:{uRooms:L.rooms},head:'uniform float uRooms;\n'+RND+ROOM,
    house:'vec3 vW=cameraPosition+(vec4(vFogAt,0.)*viewMatrix).xyz;\n',   // for the houses of the town, which have no light picture
  strip:`{vec2 w=vMapUv; float b=floor(w.x), p=fract(w.x)*6.; vec3 id=vec3(b+floor(vW.x*.013)*31.,floor((vW.y-.2)/1.62),floor(vW.z*.013)*17.+3.); float r=rnd1(id), on=step(r,.20*uRooms+.0001)*step(.01,uRooms), f=min(fract(p),1.-fract(p)); float v=fract(w.y); totalEmissiveRadiance+=lit(rnd1(id+5.))*on*smoothstep(.02,.05,f)*smoothstep(.0,.02,min(v,1.-v))*smoothstep(.005,.02,abs(v-.32))*(.55+.35*rnd1(id+vec3(floor(p),9.,1.)))*(1.05-.5*v);}`,
  pane:`{vec3 g=normalize(cross(dFdx(vW),dFdy(vW))); if(abs(g.y)<.5){vec3 id=vec3(floor(vW.x/2.7),floor((vW.y+.35)/3.4),floor(vW.z/2.7)); float r=rnd1(id+.5); totalEmissiveRadiance+=lit(rnd1(id+5.))*step(r,.30*uRooms)*step(.01,uRooms)*.62;}}`};
// the lamps behind the holes at the top of the tower. the picture of the rusted steel says where a hole is, and every hole is a small lamp that blinks on its own while waves of light run down
export const TOWER={uniforms:{uTower:L.tower,uSky:L.sky},head:'uniform float uTower;\n'+RND,
  code:`if(uTower>.01){vec2 q=fract(vMapUv)*vec2(512.,1024.); float px=max(length(dFdx(vMapUv)*vec2(512.,1024.)),length(dFdy(vMapUv)*vec2(512.,1024.))), j=floor((q.y-3.)/38.), o=mod(j,2.)*14., i=floor((q.x-o+.5)/73.); vec2 c=vec2(36.+i*73.+o,22.+j*38.); if(i>=0.&&i<7.&&j>=0.&&j<26.){vec3 a=textureLod(map,c/vec2(512.,1024.),0.).rgb; float hole=1.-smoothstep(.02,.06,a.r), T=uSky[5].w, r=rnd1(vec3(i,j,floor(vMapUv.y)*3.+7.)), s=T*(.5+.9*r)+r*50., k=floor(s), on=mix(step(.32,rnd1(vec3(i,j,k))),step(.32,rnd1(vec3(i,j,k+1.))),smoothstep(.6,1.,fract(s))), wave=.5+.5*sin(j*.42-T*1.7+.5*sin(i*1.3+T*.6)), R=max(9.5,px*1.1), e=length(q-c); totalEmissiveRadiance+=vec3(1.,.97,.90)*uTower*hole*(.10+on*(.45+1.1*wave*wave))*(3.6*smoothstep(R,R*.45,e)*min(1.,pow(9.5/R,1.2))+.22*exp(-e*e/420.));}}`};

// ---------------------------------------------------------------- running it
// changed is called when the light is so different that the surroundings have to be taken again
// what the time of day looks like, without the weather layer: weather changes never invalidate the zone environment maps
let last=-1, seen=null; const mark=()=>{const h=base?base.q[1]:[SKY[0],SKY[1],SKY[2]]; return [now.sun,now.lamps*.6,Math.log2(1e-3+h[0]+h[1]+h[2])*.35]};
export function tick(t,changed){SKY[23]=t; const s=Math.floor(t); if(s!==last||fixed!==null&&own===null&&hour!==fixed){last=s; hour=mineHour(); set(hour); lamps_.set([...L.outside.warm.value.toArray().map(v=>v*Math.PI),now.lamps,...L.outside.white.value.toArray().map(v=>v*Math.PI),0])} const m=mark(); if(!seen||m.some((v,i)=>Math.abs(v-seen[i])>.09)){const first=!seen; seen=m; if(!first)changed()}}
// the clock for tests: hours, or nothing to let it run again
export function go(h){fixed=h??null; own=null; last=-1}
// what the map draws is always the day
export function noon(f){const h=hour, t=SKY[23], g=points?.visible; set(12); lamps_[3]=0; if(points)points.visible=false; try{f()}finally{set(h); SKY[23]=t; lamps_[3]=now.lamps; if(points)points.visible=g}}
patch(); set(hour);
