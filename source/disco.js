// Disco mode: the campus goes dark, two mirror balls turn, coloured lights wander over everything, music plays and whoever stands still dances.
// The server says when, see show.js. This file only shows it. All movement counts from the clock of the server, so everybody sees and hears the same moment.
// A song is a YouTube video on the stage screen of floor 3. YouTube gives no pictures away, so the real player lies behind the canvas, and the canvas has a hole where the screen is. Chairs and people in front of the screen still cover it.
import * as THREE from 'three';
import * as files from './files.js';
import * as sky from './sky.js';
import {groove} from './people.js';
const BPM=118, BARS=32, PAD=.5, LEN=BARS*240/BPM;   // audio/disco.mp3, see disco.py
const BALLS=[[22.4,7.8,4.05,.45],[35,7.8,14.25,.3]], GRID=12.6;   // plan metres and radius: the entrance hall and the stage on floor 3. the light also acts as if one hung every GRID metres, and both of these lie on that grid
export const TV={x:40.1,y:7.8,z:13.5,w:5.5,h:1.8,px:[1280,720]}, FILM=TV.h*16/9;   // the stage screen in furn.py. the film stands in its middle
const TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=t=>t*t*(3-2*t);

// ---------------------------------------------------------------- the light
// uDJ: [how dark, angle of the balls, beat, calm], then four beams: where they point, then their colours. one plain array, because three.js copies everything else for every material
const D=new Float32Array(36), dim={value:1};
THREE.ShaderLib.physical.uniforms.uDJ={value:D}; const C=THREE.ShaderChunk, H0=BALLS[0][2].toFixed(2), H3=BALLS[1][2].toFixed(2);
C.lights_physical_pars_fragment+=`
uniform vec4 uDJ[9]; float djKeep=0.;
vec3 djHue(float h){vec3 c=clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.); return c*(.4+.6*c);}
// one ball for each point, never more: a blend of neighbours costs too much on every pixel. instead every second ball is the mirror image of the one beside it, so both throw the same light on the edge between them and nothing is cut there.
// the ball of the next floor takes over on a wall close to the slab: it slides from one height to the other, and the spots fade there, or they turn into thin lines. floors and ceilings keep the ball of their room. the 25 mm put the ceilings that lie exactly on an edge below it
vec3 disco(vec3 P,vec3 N,float far){
  vec3 k=P.y<2.3?vec3(-.3,-.9,${H0}):P.y<6.6?vec3(4.95,${H0},7.7):P.y<9.9?vec3(8.25,7.7,10.95):P.y<13.1?vec3(11.5,10.95,${H3}):vec3(14.8,${H3},19.);   // where a floor ends, and how high the balls below and above that hang
  float up=1.-smoothstep(.35,.75,abs(N.y)), b=mix(.02,.3,up), v=smoothstep(k.x-b,k.x+b,P.y-.025*(1.-up)), flip=k.z==${H3}?v:k.y==${H3}?1.-v:0.;   // the ball at the stage hangs one place further. on its floor the others are the mirror images, so its light fits its beams
  vec2 g=(P.xz-vec2(${BALLS[0][0].toFixed(1)},${(-BALLS[0][1]).toFixed(1)}))/${GRID.toFixed(1)}, own=floor(g+.5), f=g-own, u=.5-abs(f), to=(.5-sqrt(u*u+.0012))*${GRID.toFixed(1)}*sign(f), turn=1.-2.*mod(own,2.); turn.x*=1.-2.*flip;   // the root rounds the fold, or it shows as a faint line
  vec3 d=vec3(to.x,P.y-mix(k.y,k.z,v),to.y); float L=max(length(d),.05); d/=L;
  float face=.42+.58*clamp(-dot(N,d*vec3(min(u*5.,1.),1.).xzy),0.,1.), near=1./(1.+L*L*.028); d.xz*=turn;
  // the spots of the mirror ball: rows from pole to pole, each turning a little differently
  float lat=asin(clamp(d.y,-1.,1.))*5.41127, row=floor(lat), n=max(3.,floor(30.*cos((row+.5)*.184799))), lon=(atan(d.z,d.x)*.159155+uDJ[0].y*(mod(row,2.)<.5?1.:.86))*n;
  float id=mod(floor(lon),n), h=fract(sin(id*12.99+row*78.23)*43758.5), q=length(vec2(fract(lon)-.5,fract(lat)-.5)), soft=.1+min(.4,far*.012);
  vec3 sum=mix(vec3(1.),djHue(h),.72)*((1.-smoothstep(.2-soft*.5,.2+soft,q))*(.55+.45*h)*(2.1+.5*uDJ[0].z)*smoothstep(.45,.95,abs(2.*v-1.)));
  vec4 a=vec4(dot(d,uDJ[1].xyz),dot(d,uDJ[2].xyz),dot(d,uDJ[3].xyz),dot(d,uDJ[4].xyz)); a=smoothstep(.87,.985,a)*3.2+smoothstep(-.3,1.,a)*.2;
  return (sum+uDJ[5].rgb*a.x+uDJ[6].rgb*a.y+uDJ[7].rgb*a.z+uDJ[8].rgb*a.w)*(face*near);}
`;
C.opaque_fragment=`#ifdef STANDARD
if(uDJ[0].x>0.){vec3 djP=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz, djN=(vec4(normal,0.)*viewMatrix).xyz, glow=totalEmissiveRadiance;
  outgoingLight=mix(outgoingLight,max(outgoingLight-glow,0.)*vec3(.06,.05,.10)+glow/(1.+2.*glow)+reflectedLight.indirectSpecular*djKeep+diffuseColor.rgb*disco(djP,djN,length(vViewPosition)),uDJ[0].x);}
#endif
`+C.opaque_fragment;
// water and drops have shaders of their own. they only get darker
function darker(root){root.traverse(o=>{const m=o.material; if(!m?.isShaderMaterial||m.uniforms.tDiffuse||m.uniforms.uDim||m.userData.disco)return; m.uniforms.uDim=dim; m.fragmentShader='uniform float uDim;\n'+m.fragmentShader.replace(/\}\s*$/,'gl_FragColor.rgb*=uDim;}')})}

// ---------------------------------------------------------------- what plays
let X=null, all=null, room=null, fest=null, own=null, show=null, on=0, stage=null, beams=[], vol=0, close_=1; const calm=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const wrap=x=>((x+2**31)%2**32+2**32)%2**32-2**31, after=(s=show)=>s.own?performance.now()-s.t:wrap(X.net.now()-s.t);   // milliseconds since the news came. the clock of the server starts over every 49 days
const played=()=>show?(show.since+after())/1000:-Infinity, key=()=>show&&show.song+'|'+Math.round((show.t-show.since)/250);   // without a show nothing plays: -Infinity keeps the >=0 and <0 tests right while a silent film fades out   // the same key: only the volume changed
// from the server, or null when it is over
export function news(s){room=s&&typeof s==='object'?{...s,song:/^[\w-]{11}$/.test(s.song??'')?s.song:null}:null; all=fest??room; choose()}
// a disco that every page starts by itself at a fixed moment, so the server knows nothing of it. it goes before the one of the server. only newyear.js uses it
export function party(s){fest=s&&{first:0,...s,own:true,t:performance.now()}; all=fest??room; choose()}
// all is the disco of everybody and own is what a visitor chose for their own eyes and ears: true, false, or null to go with the others. when both say the same, they go with the others again. see view.js
function choose(){if(own===!!all)own=null; show=own===null?all:own?show?.own?show:{own:true,song:null,bpm:BPM,first:0,vol:70,t:performance.now(),since:0,left:null}:null}
export function mine(yes){own=yes; choose()}

// the built-in music. it runs on the clock of the sound card, so look after it now and then
let bytes=null, buf=null, src=null, gain=null, from=0;
function hush(sec=.5){if(!src)return; const t=src.context.currentTime; gain.gain.cancelScheduledValues(t); gain.gain.setTargetAtTime(0,t,sec/4); src.stop(t+sec); src=null}
function loop(yes,loud){const ctx=X.sound.ctx, out=X.sound.master; if(!yes||!ctx||!out)return hush(1.2); if(ctx.state!=='running')return hush(.05);
  if(!buf){bytes??=files.get('audio/disco').then(b=>ctx.decodeAudioData(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))).then(b=>{buf=b},e=>{console.warn('no disco music',e); setTimeout(()=>{bytes=null},2e4)}); return}
  const t=ctx.currentTime, want=((played()+.05)%LEN+LEN)%LEN; if(src){let off=Math.abs((t+.05-from)%LEN-want); off=Math.min(off,LEN-off); if(off>.09)hush(.15)}
  if(!src){src=ctx.createBufferSource(); src.buffer=buf; src.loop=true; src.loopStart=PAD; src.loopEnd=PAD+LEN; gain=ctx.createGain(); gain.gain.value=0; src.connect(gain); gain.connect(out); src.start(t+.05,PAD+want); from=t+.05-want}
  gain.gain.setTargetAtTime(loud*.75,t,.15)}

// the player on the stage. without it, or when YouTube refuses the video here, the built-in music plays
let api=null, tv=null, film=null;
const youtube=()=>api??=new Promise((ok,no)=>{if(window.YT?.Player)return ok(); const was=window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady=()=>{was?.(); ok()}; const s=document.createElement('script'); s.src='https://www.youtube.com/iframe_api'; s.onerror=()=>no(new Error('YouTube does not answer')); document.head.append(s); setTimeout(s.onerror,12e3)}).catch(e=>{api=null; throw e});
// one player for all songs. a phone gives the sound to a player only after a tap, and a new player would need a new tap
let deck=null; const clock=()=>performance.now()/1000;
function eject(){if(!film)return; film=null; try{deck?.p?.pauseVideo()}catch{} if(deck)deck.box.style.visibility='hidden'}
function scrap(){try{deck?.p?.destroy()}catch{} deck?.box.remove(); deck=null}
const load=f=>{f.cue=clock(); f.p.cueVideoById(f.song)};   // state 5 says it is there. all states before belong to the song before
function insert(k){eject(); const f=film={k,song:show.song,cue:0,p:null,ready:false,state:-1,asked:0,tries:0,silent:!!deck?.silent,bad:false,tired:false,met:false,vol:-1,mute:null,sought:0,stuck:0,loose:false,heard:clock()};
  if(deck){f.p=deck.p; deck.box.style.visibility=''; if(deck.ready){f.ready=true; load(f)} return}
  const d=deck={p:null,ready:false,silent:false,box:document.createElement('div')}, i=document.createElement('iframe');
  d.box.id='tv'; Object.assign(d.box.style,{position:'fixed',left:0,top:0,width:TV.px[0]+'px',height:TV.px[1]+'px',transformOrigin:'0 0',pointerEvents:'none',background:'#000'});
  Object.assign(i,{title:'The video on the stage screen',allow:'autoplay; encrypted-media',referrerPolicy:'strict-origin-when-cross-origin',tabIndex:-1}); i.style.cssText='width:100%;height:100%;border:0;display:block';
  i.src=`https://www.youtube-nocookie.com/embed/${f.song}?`+new URLSearchParams({enablejsapi:1,controls:0,playsinline:1,disablekb:1,fs:0,rel:0,iv_load_policy:3,...location.protocol==='file:'?{}:{origin:location.origin}}); d.box.append(i); X.R.domElement.before(d.box);
  const bad=e=>{if(deck===d&&film&&!film.bad){film.bad=true; console.warn('no video',e?.data??e)}}, dead=e=>{if(deck===d&&!d.ready){bad(e); scrap()}};
  youtube().then(()=>{if(deck!==d)return; d.p=new window.YT.Player(i,{host:'https://www.youtube-nocookie.com',events:{onReady:()=>{d.ready=true; const n=film; if(!n)return; n.p=d.p; n.ready=true; if(n.song!==f.song)load(n)},onAutoplayBlocked:()=>refused(),onError:bad,
    onStateChange:e=>{const n=film, was=n?.state; if(!n||n.cue&&e.data!==5)return; n.cue=0; n.state=e.data; if((e.data===-1&&was===3||e.data===2)&&n.asked&&!n.loose&&clock()-n.asked<4)refused()}}}); setTimeout(()=>dead('no answer'),15e3)}).catch(dead)}
// nobody is to hear the video. a phone ignores its volume, so the slider at 0 has to mute it
const still=()=>X.sound.quiet||!(X.sound.disco>0);
// the browser wants a tap before it plays this with sound. until then you see the video and hear the built-in music
function refused(){const f=film; if(!f?.ready||f.silent||f.bad)return; f.silent=deck.silent=f.mute=true; f.asked=clock(); f.p.mute(); f.p.playVideo()}
function tapped(){const f=film; if(!f?.ready||!f.silent&&!f.tired||still()||played()<0||navigator.userActivation?.isActive===false)return; f.silent=deck.silent=f.mute=f.bad=f.tired=false; f.tries=0; f.asked=clock(); f.p.unMute(); f.p.playVideo()}
let note=null; function hint(){const yes=!!(film&&(film.silent||film.tired)&&!still()&&played()>=0&&document.body.classList.contains('walking')); if(!note){if(!yes)return; note=document.createElement('div'); note.id='dj'; note.textContent=matchMedia('(pointer:coarse)').matches?'Tap to hear the DJ':'Click to hear the DJ'; note.style.cssText='position:fixed;left:50%;top:62%;transform:translateX(-50%);padding:9px 16px;border-radius:99px;background:#0a130ee0;color:#fff;font-size:15px;white-space:nowrap;pointer-events:none;z-index:2'; document.body.append(note)} note.hidden=!yes}
function roll(loud){const f=film, p=f.p, now=performance.now()/1000, t=played(); if(!f.ready||f.bad)return; if(f.cue){if(now-f.cue<5)return; f.cue=0}
  const mute=f.silent||still(); if(mute!==f.mute){f.mute=mute; mute?p.mute():p.unMute()} const v=f.met?Math.round(loud*100):0; if(v!==f.vol){f.vol=v; p.setVolume(v)}
  if(t<0)return; const len=p.getDuration?.()||0, live=p.getVideoData?.()?.isLive, at=len&&!live?t%len:t, seek=()=>{f.sought=now; if(!live)p.seekTo(at,true)};
  if(f.state===3&&f.sought&&!f.loose){f.stuck||=now; if(now-f.stuck>7){f.loose=f.met=true; f.asked=now; p.loadVideoById(f.song); return}} else f.stuck=0;   // the jump to the others hangs. the right song from its start is better than none
  if(f.state===1){f.tries=0; const off=live||!len?0:Math.abs(p.getCurrentTime()-at); if(f.loose||Math.min(off,len-off)<(f.sought?3:1.2)||f.sought&&now-f.asked>9)f.met=true; else if(now-f.sought>6)seek(); return}   // an advertisement or a slow network put it behind. a new song stays silent until it is at the right place
  if(f.state===3&&now-f.asked<12||f.asked&&now-f.asked<4)return;
  if(f.tries&&!f.silent)return refused(); if(f.tries>4){f.bad=f.tired=true; return} f.tries++; f.asked=now; p.playVideo()}   // never seek before it plays, or the player stays stuck. some browsers start a video only without its sound. then you see it and hear the built-in music
// nobody dances in silence: while the video cannot be heard, the built-in music fills in
function dumb(){const f=film, now=performance.now()/1000; if(!f)return false; if(f.bad||f.silent)return true;
  if(still()||played()<0||f.ready&&f.state===1&&f.met&&!f.p.isMuted?.())f.heard=now; return now-f.heard>2.5}
// lay the player exactly behind the hole
const m4=new THREE.Matrix4(), place4=new THREE.Matrix4(), eye=new THREE.Vector3();
function aim(){if(!film||!deck)return; const {cam}=X, W=innerWidth, H=innerHeight, [w,h]=TV.px, s=deck.box.style; eye.setFromMatrixPosition(cam.matrixWorld);
  if(eye.x>TV.x-.05||eye.x<TV.x-60){s.transform='scale(.25)'; return}   // you cannot see it from here. it stays under the picture and plays on
  place4.set(0,0,0,TV.x, 0,-TV.h/h,0,TV.z+TV.h/2, FILM/w,0,0,-TV.y-FILM/2, 0,0,0,1); m4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(place4); const e=m4.elements, a=[];
  for(const c of [0,4,8,12]){const x=e[c],y=e[c+1],q=e[c+3]; a.push(c===8?0:(x+q)*W/2,c===8?0:(q-y)*H/2,c===8?1:0,c===8?0:q)} s.transform=`matrix3d(${a.map(v=>+v.toPrecision(9)).join()})`}

// ---------------------------------------------------------------- the stage: mirror balls, beams and the screen
const time={value:0}, tick={value:0}, lit={value:0}, hole={value:0}, dj={value:D};
function build(){stage=new THREE.Group(); stage.visible=false; const sh=o=>{const m=new THREE.ShaderMaterial(o); m.userData.disco=true; return m};
  const glass=sh({uniforms:{uDJ:dj,uOn:lit},vertexShader:'varying vec2 vU; varying vec3 vW; varying mat3 vM; void main(){vU=uv; vM=mat3(modelMatrix); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:`uniform vec4 uDJ[9]; uniform float uOn; varying vec2 vU; varying vec3 vW; varying mat3 vM; void main(){vec2 k=vec2(36.,20.), c=(floor(vU*k)+.5)/k, f=abs(fract(vU*k)-.5); float a=c.x*6.28318, b=c.y*3.14159; vec3 N=normalize(vM*vec3(-cos(a)*sin(b),cos(b),sin(a)*sin(b))), r=reflect(normalize(vW-cameraPosition),N); float h=fract(sin(dot(floor(vU*k),vec2(12.99,78.23)))*43758.5);
     vec3 o=vec3(.10,.11,.15)*(.4+h)+vec3(.35,.38,.45)*pow(max(0.,r.y*.5+.5),3.); for(int i=0;i<4;i++)o+=uDJ[5+i].rgb*pow(max(0.,dot(r,normalize(uDJ[1+i].xyz*vec3(1.,-.6,1.)))),14.)*1.6; o+=pow(max(0.,sin(h*40.+uDJ[0].y*90.)),24.)*.9; gl_FragColor=vec4(o*(1.-smoothstep(.40,.5,max(f.x,f.y))*.75)*(.3+.7*uOn),1.);}`});
  const ray=sh({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color()},uOn:lit},vertexShader:'varying float vL; varying vec3 vN,vV; void main(){vL=uv.y; vec4 m=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=-m.xyz; gl_Position=projectionMatrix*m;}',
    fragmentShader:'uniform vec3 c; uniform float uOn; varying float vL; varying vec3 vN,vV; void main(){float e=abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4(c*uOn,.34*e*e*vL*vL*smoothstep(.2,1.2,length(vV)));}'});
  const cone=new THREE.ConeGeometry(1.05,9,28,1,true).translate(0,-4.5,0), rope=new THREE.MeshBasicMaterial({color:'#15171c'}); beams=[];
  for(const [x,y,z,r] of BALLS){const g=new THREE.Group(), ball=new THREE.Mesh(new THREE.SphereGeometry(r,36,20),glass), up=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1.2,6).translate(0,r+.6,0),rope); g.position.set(x,z,-y); g.add(ball,up); g.userData.ball=ball;
    for(let i=0;i<4;i++){const m=ray.clone(); m.userData.disco=true; m.uniforms.uOn=lit; const o=new THREE.Mesh(cone,m); o.renderOrder=4; o.userData.i=i; g.add(o); beams.push(o)} stage.add(g)}
  // the wide screen: the hole for the film, and bars that jump with the music beside it
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(TV.w,TV.h),sh({blending:THREE.NoBlending,uniforms:{uB:tick,uT:time,uOn:lit,uHole:hole},vertexShader:'varying vec2 vU; void main(){vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform float uB,uT,uOn,uHole; varying vec2 vU; void main(){float x=abs(vU.x-.5)*${TV.w.toFixed(2)}; if(uHole>.5&&x<${(FILM/2).toFixed(3)}){gl_FragColor=vec4(0.); return;}
     float i=floor(x*9.), h=fract(sin(i*91.7)*4375.5), w=.18+.5*h*(.55+.45*cos(6.28318*uB))+.24*(.5+.5*sin(uT*(1.1+2.*h)+i)), y=abs(vU.y-.5)*2., k=step(y,w)*step(.16,fract(x*9.))*step(.25,fract(vU.y*28.)); vec3 c=.55+.45*cos(6.28318*(vec3(0.,.33,.67)+x*.16+uT*.03)); gl_FragColor=vec4((c*k*(1.-y*.5)+vec3(.012,.012,.03))*uOn,1.);}`}));
  wall.rotation.y=-Math.PI/2; wall.position.set(TV.x,TV.z,-TV.y); stage.add(wall); stage.traverse(o=>{o.frustumCulled=false}); X.sc.add(stage)}
export function init(o){X=o; for(const n of ['touchend','click','keydown'])addEventListener(n,tapped,{capture:true,passive:true}); darker(o.sc); build(); o.sc.updateMatrixWorld(true)}

const axis=new THREE.Vector3(), DOWN=new THREE.Vector3(0,-1,0), col=new THREE.Color(); let since=0, dark=0, last=0;
export function update(){if(!X)return; const now=performance.now(), dt=Math.min(1,(now-last)/1000); last=now;   // real time, so a slow computer fades as fast as the others
  if(all?.left!=null&&after(all)>all.left){if(all===fest)fest=null; else room=null; all=fest??room; choose()} const yes=!!show&&played()>=0, old=show?played()+(show.early??0)/1000:-1; groove.for=old>=0?old:null; if(!yes&&!on&&!film&&!src&&!show)return;
  on=clamp(on+(yes?dt/2.2:-dt/1.8),0,1); const t=yes?played():time.value+dt; time.value=t; const bpm=show?.bpm??BPM, beat=(t-(show?.first??0))*bpm/60, slow=bpm>150?.5:1, w=calm?.3:1;   // never more than two and a half soft pulses a second. fast flashes are dangerous for some people
  tick.value=calm?t*.2:beat*slow; const pulse=calm?0:Math.pow(.5+.5*Math.cos(beat*slow*TAU),2); D[1]=(t*.022*w)%50; D[2]=pulse; D[3]=calm?1:0; groove.on=calm?0:smooth(on); groove.beat=beat;
  for(let i=0;i<4;i++){const a=i*TAU/4+t*.31*w*(i%2?-1:1), e=-.62-.34*Math.sin(t*.47*w+i*1.7); axis.set(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)); D.set([axis.x,axis.y,axis.z,0],4+i*4);
    const step=t/(calm?16:8*60/bpm), hue=(i*.27+(Math.floor(step)+smooth(clamp((step%1)*4,0,1)))*.19)%1; col.setHSL(hue,1,.5); const k=.72+.28*pulse; D.set([col.r*k,col.g*k,col.b*k,1],20+i*4); for(const o of beams)if(o.userData.i===i){o.quaternion.setFromUnitVectors(DOWN,axis); o.material.uniforms.c.value.copy(col)}}
  lit.value=smooth(on); stage.visible=on>0; for(const g of stage.children)if(g.userData.ball)g.userData.ball.rotation.y=-D[1]*TAU;
  // the music is loudest in front of the stage. the slider in mix.js counts for the video and the built-in music
  const c=X.cam.position; close_+=((c.x>25.2&&c.y>11.4&&c.y<15?1:.55)-close_)*(1-Math.exp(-dt*2)); vol+=((show?show.vol/100:0)-vol)*(1-Math.exp(-dt*(show?6:2.4))); const loud=clamp(vol*close_*(show?1:on),0,1)*X.sound.disco;
  const k=key(); if(show?.song){if(film?.k!==k)insert(k)} else if(film&&(show||on===0))eject();
  hole.value=film&&film.state>0&&film.state<4&&!film.bad?1:0; if((since+=dt)<.1)return; since=0; if(film&&show)roll(loud); else if(film?.ready)film.p.setVolume(Math.round(loud*100)); hint();
  const fill=!!show&&dumb(); loop(yes&&(!show.song||fill),loud)}
// the lamps in the pools dance too. q is the number of a fountain and n how many there are. the answer is a colour, from 0 to 1 round the wheel, and how bright. the show changes every eight beats
const bump=x=>.28+1.5*Math.pow(.5+.5*Math.cos(x*TAU),2), hop=x=>Math.floor(x)+smooth(clamp((x-Math.floor(x))*4,0,1));   // bright on the beat and soft in between. a colour that jumps on the beat
const POOLS=[(q,n,b)=>[hop(b/4)*.19+q*.05,bump(b-q*.25)],(q,n,b)=>[(q%2?.93:.53)+hop(b/4)*.13,bump(b+q%2/2)],(q,n,b)=>[hop(b)*.382,bump(b)],(q,n,b)=>{const m=Math.abs(q-(n-1)/2); return [m*.07-hop(b/2)*.17,bump(b-m*.18)]}];
export function pools(q,n){const b=tick.value; if(D[3])return [b*.12+q*.05,1]; const a=b/8, k=Math.floor(a), f=smooth(clamp((a-k)*16,0,1)), at=i=>POOLS[((i%4)+4)%4](q,n,b), [h,l]=at(k); return [h,f<1?at(k-1)[1]*(1-f)+l*f:l]}
// before every picture. 0 is daylight: for the map, the closet and the surroundings that shiny things mirror
export function shade(k){if(!X)return; const d=k*smooth(on); if(d===0&&dark===0)return; dark=d; D[0]=d; dim.value=1-.66*d*(.1+.9*sky.now.sun);   // at night the fountains have lamps of their own
  sky.dim(d); if(k)aim()}
export const alive=()=>on>0;
export const S={get on(){return on},get show(){return show},get all(){return all},get left(){return all?.left!=null?all.left-after(all):null},get apart(){return own!==null},get film(){return film},get loop(){return !!src},get buf(){return buf},get at(){return show?played():null},D,LEN};
