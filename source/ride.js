// How the cars, the motorbike and the bicycle move. No pictures in here, so test_drive.js can check the numbers without a browser.
// Every vehicle is a solid body on springs. Each tyre pushes with a grip that rises with slip, reaches its best and then falls when the tyre slides. Drifts and donuts come out of that by themselves.
// Metres, seconds, kilograms. Axes are those of three.js: x right, y up, and a vehicle looks along -z. Steering is positive to the left.
const G=9.81, TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), D2R=Math.PI/180;
// Kestrel K2 flight specification (PR #103), shared with fair.js so the page (Ride.fly) and the server (heliStep) check the
// same numbers. vmax bounds the horizontal speed vector (forward/back 21 m/s, sideways 11 m/s, any combined cyclic is
// normalised to the vmax circle), vup/vdown the vertical speed, turn the yaw rate, ceil the height above the floor, range
// half of the 320 m flight square, spinup/spindown the rotor response in seconds.
export const HELI_FLIGHT={vmax:21,vside:11,vup:4,vdown:4,turn:1.22,ceil:120,range:320,spinup:5,spindown:.25};
// the Kestrel flies inside a 320 m square around the START of app2.js (plan 21.5, -59 = three x 21.5, z 59)
export const HELI_HOME=[21.5,59];
// torque: [turns per minute, newton metres]. rear is the part of the engine's push that goes to the rear wheels. half: half the width and length of the body
export const SPEC={
  m4:{name:'BMW M4',mass:1610,half:[.9,2.33],cg:.47,back:.02,torque:[[800,280],[1800,520],[5500,550],[7300,415],[7600,330]],idle:850,red:7400,gears:[4.4,2.59,1.70,1.28,1,.84],final:3.46,rear:1,lsd:260,brake:5200,grip:[1.12,1.04],drag:.42,spin:.22,lock:38,cyl:6},
  golf:{name:'Volkswagen Golf R32',mass:1480,half:[.86,2.07],cg:.5,back:-.08,torque:[[800,200],[2800,320],[5200,305],[6250,270],[6700,200]],idle:800,red:6500,gears:[3.36,2.09,1.47,1.1,.87],final:3.94,rear:.86,lsd:200,brake:4400,grip:[1.06,.97],drag:.41,spin:.2,lock:37,cyl:6},
  getz:{name:'Hyundai Getz',mass:1090,half:[.83,1.9],cg:.5,back:-.04,torque:[[800,130],[2400,205],[4800,215],[6200,175],[6700,120]],idle:850,red:6500,gears:[3.55,1.95,1.37,1.03,.82],final:4.1,rear:1,lsd:130,brake:3200,grip:[1.0,.92],drag:.39,spin:.14,lock:38,cyl:4},
  moto:{name:'Sanya motorbike',two:true,mass:215,half:[.34,1.0],cg:.62,back:.04,torque:[[1400,11],[5000,18],[7500,18.5],[9000,14],[9800,7]],idle:1400,red:9400,gears:[25,16.6,12.6,10.2,8.8],final:1,rear:1,lsd:0,brake:760,grip:[1.08,1.0],drag:.36,spin:.012,lock:34,lean:46,cyl:1},
  bike:{name:'mountain bike',two:true,legs:true,mass:90,half:[.3,.88],cg:.85,back:.06,power:520,push:210,brake:300,grip:[.98,.92],drag:.3,spin:.002,lock:40,lean:36,gears:[1],final:1,rear:1,lsd:0,cyl:0},
  // Kestrel K2 (PR #103): a two-seat helicopter. The flight numbers are one specification for the page (Ride.fly) and the
  // server (fair.js heliStep): forward/back 21 m/s, sideways 11 m/s, climb and descent 4 m/s, yaw 1.22 rad/s, ceiling 120 m,
  // boundary 320 m around HELI_HOME, 5 s to spin the rotor up. The cyclic is normalised to the vmax circle, so the horizontal
  // speed never exceeds vmax (21 m/s): full forward + full sideways gives 18.57 forward and 9.75 sideways (21 m/s in all).
  heli:{name:'Kestrel K2',heli:true,mass:640,half:[1.05,2.45],cg:.55,back:0,idle:0,red:480,lock:0,cyl:0,vmax:HELI_FLIGHT.vmax,vside:HELI_FLIGHT.vside,vup:HELI_FLIGHT.vup,vdown:HELI_FLIGHT.vdown,turn:HELI_FLIGHT.turn,dragAir:1.5,dragGround:9,ceil:HELI_FLIGHT.ceil,range:HELI_FLIGHT.range,spinup:HELI_FLIGHT.spinup,spindown:HELI_FLIGHT.spindown}};
// where the Kestrel stands when nobody flies it (plan x, z = three z): PARKED[HELI_INDEX] in fleet.js (7.8, 13.0 on the main building rooftop); it is NOT the centre of the 320 m square
const curve=(P,x)=>{if(x<=P[0][0])return P[0][1]; for(let i=1;i<P.length;i++)if(x<=P[i][0]){const [a,b]=P[i-1],[c,d]=P[i]; return b+(d-b)*(x-a)/(c-a)} return P[P.length-1][1]};
// ground: 0 hard, 1 earth, 2 grass, 3 gravel. grip and how much it holds you back
const SOFT=[[1,.012],[.62,.05],[.56,.06],[.66,.055]], WET=.09;

export class Ride{
  // shape comes from lib/rides.bin: front and rear are the axles in front of the middle, track is half the distance between the wheels, r the wheel, w the tyre
  constructor(kind,shape){const s=this.s=SPEC[kind]; this.kind=kind; this.shape=shape; const m=s.mass; this.at=[0,0,0]; this.q=[0,0,0,1]; this.v=[0,0,0]; this.w=[0,0,0]; this.M=new Float64Array(9);
    const L=s.half[1]*2,W=s.half[0]*2,H=1.2; this.I=s.two?[m*.35,m*.32,m*.12]:[m*(L*L+H*H)/12*1.05,m*(L*L+W*W)/12*.98,m*(W*W+H*H)/12*1.25];
    const zc=s.heli?0:(shape.front+shape.rear)/2-s.back, xs=s.two?[0]:[-1,1]; this.zc=-zc; this.wheels=[];
    if(!s.heli)for(const [i,z] of [[0,shape.front],[1,shape.rear]])for(const x of xs){const share=(i?shape.front-zc:zc-shape.rear)/(shape.front-shape.rear)/xs.length, N=m*G*share, f=i?1.75:1.6, k=m*share*(TAU*f)**2; this.wheels.push({rear:!!i,x:x*(shape.track??0),z:-z,N0:N,k,c:2*.38*Math.sqrt(k*m*share),rest:N/k,spin:0,turn:0,N,lift:0,slip:0,skid:0,ground:null,hit:[0,0,0],side:x})}
    this.spinI=s.two?(s.legs?.12:.5):1.15; this.engine=s.idle??0; this.gear=1; this.shift=0; this.steer=0; this.lean=0; this.hold=0; this.free=9; this.awake=false; this.still=0; this.load=0; this.pedal=0; this.air=0; this.wetness=0; this.bang=0; this.last={bump:0};
    if(s.heli){this.rotor=0; this.on=false; this.pitch=0; this.bank=0; this.hx=0; this.gy=0; this.sideIn=0; this.crashed=0; this.crashT=0; this.spinOut=0; this.tiltGoal=[0,0]; this.impact=null; this.brush=0; this.bounced=false; this.hitCool=0}   // rotor 0..1, engine on, airframe tilt, floor below, sideways cyclic -1..1, crash state 0/1/2
    this.matrix()}
  place(x,y,z,yaw){this.q=[0,Math.sin(yaw/2),0,Math.cos(yaw/2)]; this.matrix(); this.at=[x,y+this.s.cg,z]; const o=this.dir(0,0,this.zc); this.at[0]+=o[0]; this.at[2]+=o[2]; this.v=[0,0,0]; this.w=[0,0,0]; this.lean=0; this.steer=0; this.gear=1; for(const w of this.wheels)w.spin=0; if(this.s.heli){this.rotor=0; this.on=false; this.pitch=0; this.bank=0; this.sideIn=0; this.gy=this.hx=y; this.crashed=0; this.crashT=0; this.spinOut=0; this.tiltGoal=[0,0]; this.impact=null; this.brush=0; this.bounced=false; this.hitCool=0} return this}
  matrix(){const [x,y,z,w]=this.q, M=this.M; M[0]=1-2*(y*y+z*z); M[1]=2*(x*y+z*w); M[2]=2*(x*z-y*w); M[3]=2*(x*y-z*w); M[4]=1-2*(x*x+z*z); M[5]=2*(y*z+x*w); M[6]=2*(x*z+y*w); M[7]=2*(y*z-x*w); M[8]=1-2*(x*x+y*y)}
  dir(x,y,z){const M=this.M; return [M[0]*x+M[3]*y+M[6]*z,M[1]*x+M[4]*y+M[7]*z,M[2]*x+M[5]*y+M[8]*z]}
  point(x,y,z){const d=this.dir(x,y-this.s.cg,z-this.zc); return [this.at[0]+d[0],this.at[1]+d[1],this.at[2]+d[2]]}   // a point of the model, in the world
  get yaw(){return Math.atan2(this.M[6],this.M[8])}
  get speed(){const M=this.M,v=this.v; return -(v[0]*M[6]+v[1]*M[7]+v[2]*M[8])}   // forward
  get side(){const M=this.M,v=this.v; return v[0]*M[0]+v[1]*M[1]+v[2]*M[2]}
  get drift(){const f=this.speed; return Math.hypot(f,this.side)<2.5?0:Math.atan2(this.side,Math.abs(f))}
  push(F,p,h){const m=this.s.mass, x=p[0]-this.at[0],y=p[1]-this.at[1],z=p[2]-this.at[2]; for(let i=0;i<3;i++)this.v[i]+=F[i]*h/m; this.twist([y*F[2]-z*F[1],z*F[0]-x*F[2],x*F[1]-y*F[0]],h)}
  twist(T,h){const M=this.M,I=this.I; const a=(M[0]*T[0]+M[1]*T[1]+M[2]*T[2])*h/I[0], b=(M[3]*T[0]+M[4]*T[1]+M[5]*T[2])*h/I[1], c=(M[6]*T[0]+M[7]*T[1]+M[8]*T[2])*h/I[2]; for(let i=0;i<3;i++)this.w[i]+=M[i]*a+M[3+i]*b+M[6+i]*c}
  velocityAt(p){const x=p[0]-this.at[0],y=p[1]-this.at[1],z=p[2]-this.at[2],w=this.w,v=this.v; return [v[0]+w[1]*z-w[2]*y,v[1]+w[2]*x-w[0]*z,v[2]+w[0]*y-w[1]*x]}

  // trigger a realistic helicopter crash (crashed=1 mid-air spin-out, transitions to crashed=2 once settled on floor)
  crash(hard=6,kind='wall',nx=0,ny=1,nz=0,px=this.at[0],py=this.at[1],pz=this.at[2]){
    if(!this.s.heli||this.crashed===2)return;
    const was=this.crashed; this.crashed=1; this.on=false; this.awake=true; this.still=0; this.hitCool=.45;
    const dir=(Math.sin(this.at[0]*13.7+this.at[2]*7.3)>=0?1:-1);
    if(!was){
      this.crashT=0; this.bounced=false;
      this.spinOut=dir*clamp(3.0+hard*.22,3.0,4.8);
      this.tiltGoal=[(dir>0?.18:-.16),dir*.34];
      this.pitch=clamp(this.pitch+dir*.26,-.52,.52);
      this.bank=clamp(this.bank-dir*.34,-.56,.56);
    }
    this.impact={hard,kind,at:[px,py,pz],n:[nx,ny,nz],first:!was};
  }
  // go: 0 to 1 gas, stop: 0 to 1 brake, turn: -1 to 1 (left is 1), hand: handbrake, full: no help from the electronics, so the wheels may spin
  // Kestrel K2: the two-seat helicopter of PR #103. It has no wheels: a rotor holds it in the air. With the engine on
  // (this.on) the rotor spins up in five seconds and down in about four; at full rotor speed the collective (hand: climb,
  // full: descend, at most 4 m/s) and the cyclic (go / stop: forward / back 21 m/s, sideIn: sideways 11 m/s, turn: yaw
  // 1.22 rad/s) move it, and it hovers when they are released. pitch and bank show the tilt of the airframe; the quaternion
  // is a pure yaw (the server reads the heading from it). Limits are those of kestrel/flight.mjs: ceiling 120 m above the
  // last floor under the skids, and a 320 m square around HELI_HOME. At the boundary the speed that leads out is set to 0.
  // The skids rest on the floor the ground probe finds under the middle and the four corners; on the ground the cyclic
  // does not bite and it does not turn. Engine off in the air is an autorotation descent: it comes down at no more than
  // 4 m/s (the same limit the server allows) and lands. park stops the engine. gy is the floor for the shadow: the floor
  // found now, or the last one found (hx) while far above it.
  fly(h,{go=0,stop=0,turn=0,hand=false,full=false,park=false}={},world){
    const s=this.s, sy=Math.sin(this.yaw), cy=Math.cos(this.yaw);   // forward is (-sin yaw, 0, -cos yaw)
    if(this.hitCool>0)this.hitCool=Math.max(0,this.hitCool-h);
    const g0=this.at[1]-s.cg, hw=this.crashed?.6:s.half[0], hl=this.crashed?.6:s.half[1]; let gy=-1e9, found=false;
    if(world){for(let i=0;i<5;i++){const lx=SKIDS[i*2]*hw, lz=SKIDS[i*2+1]*hl, wx=this.crashed?lx:lx*cy+lz*sy, wz=this.crashed?lz:-lx*sy+lz*cy; const y=world.floorY(this.at[0]+wx,g0+.35,this.at[2]+wz); if(y>gy){gy=y; found=true}}}
    if(found)this.hx=gy;                     // the floor under it now (and the datum of the 120 m ceiling)
    this.gy=found?gy:this.hx;                // the shadow lies on that floor (or the last floor seen)
    // ---- crashed physics: mid-air spin-out tumble (1) -> single ground bounce -> rock-solid wrecked rest (2)
    if(this.crashed){
      this.on=false; this.load=0; this.crashT+=h;
      const hitFloor=found&&g0<=gy+.12;
      if(this.crashed===1){
        this.rotor=Math.max(0,this.rotor-h*.65); this.engine=this.rotor*s.red;
        const airD=Math.exp(-h*.42); this.v[0]*=airD; this.v[2]*=airD;
        this.v[1]=Math.max(-18.5,this.v[1]-G*.95*h);
        this.w[1]=this.spinOut;
        const ph=this.crashT*5.2, amp=this.bounced?.14:1;
        this.pitch+=(Math.sin(ph)*.44*amp+this.tiltGoal[0]-this.pitch)*Math.min(1,h*7);
        this.bank+=(Math.cos(ph*1.17)*.50*amp+this.tiltGoal[1]-this.bank)*Math.min(1,h*7);
      } else {
        this.rotor=Math.max(0,this.rotor-h*2.8); this.engine=this.rotor*s.red;
        const grD=Math.exp(-h*6.5); this.v[0]*=grD; this.v[2]*=grD;
        if(Math.hypot(this.v[0],this.v[2])<.04){this.v[0]=0; this.v[2]=0}
        this.v[1]=hitFloor?0:Math.max(-14,this.v[1]-G*h);
        this.spinOut*=Math.exp(-h*6.5); this.w[1]=Math.abs(this.spinOut)>.04?this.spinOut:0;
        const dp=this.tiltGoal[0]-this.pitch, db=this.tiltGoal[1]-this.bank;
        this.pitch=Math.abs(dp)<.002?this.tiltGoal[0]:this.pitch+dp*Math.min(1,h*8);
        this.bank=Math.abs(db)<.002?this.tiltGoal[1]:this.bank+db*Math.min(1,h*8);
      }
      for(let i=0;i<3;i++)this.at[i]+=this.v[i]*h;
      if(this.w[1]){const q=this.q, a=this.w[1]*h*.5, c=Math.cos(a), sn=Math.sin(a), q0=q[0], q1=q[1], q2=q[2], q3=q[3]; q[0]=c*q0+sn*q2; q[1]=c*q1+sn*q3; q[2]=c*q2-sn*q0; q[3]=c*q3-sn*q1}
      this.matrix();
      if(found&&this.at[1]-s.cg<=gy+(this.crashed===2?.12:0)){
        const slam=-this.v[1]; this.at[1]=gy+s.cg;
        if(this.crashed===1&&!this.bounced&&slam>4.0){
          this.bounced=true;
          this.v[1]=Math.min(2.6,slam*.20); this.v[0]*=.45; this.v[2]*=.45; this.spinOut*=.25;
          this.impact={hard:Math.max(7,slam*1.25),kind:'ground',at:[this.at[0],gy,this.at[2]],n:[0,1,0],first:false};
        } else {
          if(this.crashed===1&&!this.bounced&&slam>1.2)this.impact={hard:Math.max(4,slam*1.1),kind:'ground',at:[this.at[0],gy,this.at[2]],n:[0,1,0],first:false};
          this.crashed=2; this.bounced=true; this.v[1]=0; this.v[0]*=.5; this.v[2]*=.5; this.spinOut*=.35;
        }
      }
      const px=this.at[0]-HELI_HOME[0], pz=this.at[2]-HELI_HOME[1];
      if(px>s.range){this.at[0]=HELI_HOME[0]+s.range; if(this.v[0]>0)this.v[0]=0} else if(px<-s.range){this.at[0]=HELI_HOME[0]-s.range; if(this.v[0]<0)this.v[0]=0}
      if(pz>s.range){this.at[2]=HELI_HOME[1]+s.range; if(this.v[2]>0)this.v[2]=0} else if(pz<-s.range){this.at[2]=HELI_HOME[1]-s.range; if(this.v[2]<0)this.v[2]=0}
      this.air=this.crashed===1?1:0;
      this.still=this.crashed===2&&this.rotor===0&&Math.hypot(this.v[0],this.v[2])<.08&&Math.abs(this.w[1])<.05?this.still+h:0;
      return;
    }
    if(park)this.on=false;
    this.rotor=clamp(this.rotor+(this.on?h/s.spinup:-h*s.spindown),0,1); if(this.rotor===0&&this.hx!==undefined&&this.at[1]-s.cg-this.hx<=.08)this.on=false;
    this.engine=this.rotor*s.red; this.load=this.on?1:0; this.gear=1;
    const rest=found&&g0-gy<=.06&&g0-gy>=-.12;   // the skids rest on the floor
    const yag=found?Math.max(0,g0-gy):1e3;   // clearance above the floor (1e3: far above any floor in reach of the probe)
    this.air=rest?0:1;
    const power=this.rotor>=.999&&this.on, air=power&&!rest, ctrl=power&&!rest&&yag>.12;
    let f=this.v[0]*(-sy)+this.v[2]*(-cy), l=this.v[0]*cy+this.v[2]*(-sy); const drag=1-Math.exp(-h*(air?s.dragAir:s.dragGround));
    const kf=ctrl?clamp(go-stop,-1,1):0, kl=ctrl?clamp(this.sideIn||0,-1,1):0;
    // cyclic: forward/back up to vmax, sideways up to vside, but the combined command is normalised to the vmax circle
    // (fair.js heliStep bounds the horizontal speed vector by vmax): full forward + full sideways gives 18.57 + 9.75 m/s,
    // 21 m/s in all, never sqrt(21^2 + 11^2) = 23.7 m/s.
    let tf=kf*s.vmax, tl=kl*s.vside; const tm=Math.hypot(tf,tl); if(tm>s.vmax){const k=s.vmax/tm; tf*=k; tl*=k}
    f+=(tf-f)*drag; l+=(tl-l)*drag;
    this.v[0]=(-sy)*f+cy*l; this.v[2]=(-cy)*f+(-sy)*l;
    // realistic cyclic pitch + lateral strafe bank + coordinated bank when yawing at forward speed
    const turnBank=ctrl&&Math.abs(f)>3?clamp(turn*f*.012,-.20,.20):0;
    this.pitch+=(tf/s.vmax*.17-this.pitch)*drag; this.bank+=(clamp(-tl/s.vside*.22-turnBank,-.28,.28)-this.bank)*drag;
    // vertical: rotor on and at speed -> collective (climb / descend, hold otherwise); subtle ground-effect cushion near floor; engine off -> autorotation <= 4 m/s
    const over=g0>this.hx+s.ceil+.05, ge=power&&yag<.8&&!full?1.08:1;
    let vy=this.v[1]; const tv=over?-s.vdown:power?clamp((hand?1:0)-(full?1:0),-1,1)*(hand>0?s.vup*ge:s.vdown):rest?0:-s.vdown;
    vy+=(tv-vy)*(1-Math.exp(-(power?4:2.5)*h));
    this.v[1]=vy; this.w[1]=ctrl?clamp(turn,-1,1)*s.turn:0;
    for(let i=0;i<3;i++)this.at[i]+=this.v[i]*h;
    if(this.w[1]){const q=this.q, a=this.w[1]*h*.5, c=Math.cos(a), sn=Math.sin(a), q0=q[0], q1=q[1], q2=q[2], q3=q[3]; q[0]=c*q0+sn*q2; q[1]=c*q1+sn*q3; q[2]=c*q2-sn*q0; q[3]=c*q3-sn*q1}
    this.matrix();
    if(found&&this.at[1]-s.cg<=gy){
      const slam=-this.v[1]; this.at[1]=gy+s.cg;
      if(slam>5.8){this.crash(slam*1.2,'ground',0,1,0,this.at[0],gy,this.at[2]); this.v[1]=Math.min(2.6,slam*.22)}
      else{if(this.v[1]<0)this.v[1]=0; this.pitch*=Math.exp(-h*8); this.bank*=Math.exp(-h*8); if(rest||yag<=.02)this.w[1]=0}
    }
    else if(!over&&this.at[1]-s.cg>this.hx+s.ceil){this.at[1]=this.hx+s.ceil+s.cg; if(this.v[1]>0)this.v[1]=0}
    const px=this.at[0]-HELI_HOME[0], pz=this.at[2]-HELI_HOME[1];
    if(px>s.range){this.at[0]=HELI_HOME[0]+s.range; if(this.v[0]>0)this.v[0]=0} else if(px<-s.range){this.at[0]=HELI_HOME[0]-s.range; if(this.v[0]<0)this.v[0]=0}
    if(pz>s.range){this.at[2]=HELI_HOME[1]+s.range; if(this.v[2]>0)this.v[2]=0} else if(pz<-s.range){this.at[2]=HELI_HOME[1]-s.range; if(this.v[2]<0)this.v[2]=0}
    this.still=rest&&this.rotor===0&&!kf&&!kl&&!turn&&!hand?this.still+h:0;   // a Kestrel whose rotor still turns is not asleep: the spin-down finishes
  }
  step(h,input={},world){if(this.s.heli)return this.fly(h,input,world);
    let {go=0,stop=0,turn=0,hand=false,full=false,park=false}=input;
    const s=this.s, f=this.speed, vel=Math.hypot(f,this.side), W=this.wheels; this.free+=h; if(hand||full)this.free=0;
    // forward or back. the brake turns into reverse once you stand, and the other way round
    let gas=go, brake=stop; if(this.gear>0){if(stop>.05&&go<.05&&f<.6&&!s.legs)this.gear=-1; else if(s.legs&&stop>.05&&f<.3){this.gear=-1}} else if(go>.05&&stop<.05&&f>-.6)this.gear=1; if(this.gear<0){gas=stop;brake=go}
    if(park){gas=0;brake=1;hand=true}
    if(!gas&&!brake&&vel<.5)brake=.6;   // stands still on a slope
    this.steering(h,turn,f,vel,hand);
    const pin=this.pin=full&&!s.two&&gas>.5&&Math.abs(turn)>.7&&vel<8.5&&this.gear===1?clamp((vel-4)*.3,0,.45):0;   // a donut: hold the front with the brake while the back spins
    const T=this.motor(h,gas,f,vel,full,hand), M=this.M; let grounded=0, wet=0; this.load+=(gas-this.load)*Math.min(1,h*9);
    const X=[]; for(const w of W){const p=this.point(w.x,0,w.z), g=world.ground(p[0],p[1]+.42,p[2],w); w.ground=g; w.lift=0; let x=g?w.rest+(g.y-p[1])*g.n[1]:-1; X.push({p,g,x})}
    const bars=s.two?0:.35;   // the bars that keep a car flat in a corner
    for(let i=0;i<W.length;i++){const w=W[i],{p,g}=X[i]; let x=X[i].x; w.N=0; w.slip=0; w.skid=0; w.comp=clamp(x-w.rest,-.11,.085); const dr=T*(w.rear?s.rear:1-s.rear)/(s.two?1:2); let drive=dr;
      const mate=s.two?null:W[i^1]; if(mate&&w.rear&&s.lsd)drive+=clamp((mate.spin-w.spin)*90,-s.lsd,s.lsd);
      const stopT=brake*s.brake*(w.rear?.36:.64)/(s.two?1:2)+(w.rear?0:pin*s.brake*.32)+(hand&&w.rear?s.brake*(s.two?.7:.62):0)+(s.legs?.3:1.5);
      const inertia=this.spinI+(w.rear?s.spin*(this.ratio||0)**2/(s.two?1:2)*(this.shift>0?0:1):0);
      if(!g||x<=0){w.spin+=drive*h/inertia; this.grab(w,stopT,h,inertia); continue}
      grounded++; const n=g.n, v=this.velocityAt(p), vn=v[0]*n[0]+v[1]*n[1]+v[2]*n[2]; let N=w.k*x-w.c*vn; if(mate)N+=w.k*bars*(x-Math.max(0,X[i^1].x)); if(x>w.rest+.075)N+=w.k*7*(x-w.rest-.075); N=clamp(N,0,w.N0*7); w.N=N; const hit=w.hit=[p[0],g.y,p[2]];
      // where the wheel points, along the ground
      const a=w.rear?0:this.steer, c=Math.cos(a), sn=Math.sin(a); let F=this.dir(-sn,0,-c), d=F[0]*n[0]+F[1]*n[1]+F[2]*n[2]; F=[F[0]-n[0]*d,F[1]-n[1]*d,F[2]-n[2]*d]; const l=Math.hypot(...F)||1; F=[F[0]/l,F[1]/l,F[2]/l]; const S=[F[1]*n[2]-F[2]*n[1],F[2]*n[0]-F[0]*n[2],F[0]*n[1]-F[1]*n[0]];
      const vx=v[0]*F[0]+v[1]*F[1]+v[2]*F[2], vy=v[0]*S[0]+v[1]*S[1]+v[2]*S[2], r=this.shape.r, [mu0,roll]=SOFT[g.soft||0], mu=mu0*s.grip[w.rear?1:0]*(1-.06*(N/w.N0-1)), V=Math.max(Math.abs(vx),2.4);
      let sx=(w.spin*r-vx)/V/.11, sy=-vy/V/.15; const q=Math.hypot(sx,sy), k=q>1e-6?mu*N*Math.sin(1.4*Math.atan(2.08*q))/q:mu*N*2.9; let Fx=sx*k, Fy=sy*k;
      // the wheel itself, solved together with the grip, or it would shake at small steps
      const stiff=k/V/.11*r*r; w.spin+=(drive-Fx*r)*h/(inertia+stiff*h); this.grab(w,stopT,h,inertia+stiff*h);
      const drag=roll*N*clamp(vx/.5,-1,1); Fx-=drag; if(g.wet)Fx-=N*.16*clamp(vx,-1,1)*(1+Math.abs(vx)*.25),wet++;
      const slide=Math.hypot(w.spin*r-vx,vy); w.slip=q; w.slide=slide; w.skid=q>1.25&&slide>1.4?clamp((slide-1.2)/5,.15,1)*clamp(N/w.N0,0,1.3):0; w.soft=g.soft||0;
      const at=s.two?[hit[0],hit[1],hit[2]]:[hit[0],hit[1]+.12,hit[2]];   // a little above the ground, so a car leans but does not fall over
      this.push([n[0]*N+F[0]*Fx+S[0]*Fy,n[1]*N+F[1]*Fx+S[1]*Fy,n[2]*N+F[2]*Fx+S[2]*Fy],at,h)}
    this.air=grounded?0:this.air+h; this.wetness=wet;
    for(const w of W)w.turn+=w.spin*h;
    // air, weight, and hands that calm the car unless you ask for a slide
    const u=Math.hypot(...this.v), D=s.drag*u*h/s.mass; this.v[0]-=this.v[0]*D; this.v[1]+=-G*h-this.v[1]*D; this.v[2]-=this.v[2]*D;
    if(grounded){const want=s.two?0:clamp(f*Math.tan(this.steer)/(this.shape.front-this.shape.rear),-8/Math.max(vel,2),8/Math.max(vel,2)), calm=(this.free>.9?3.2*clamp(vel/6,0,1):.25); if(!s.two)this.w[1]+=(want-this.w[1])*Math.min(1,calm*h)*(this.free>.9?1:clamp(Math.abs(this.drift)-1.05,0,1))}
    if(!s.two&&grounded&&this.free<.9){const d=this.drift, w=this.w[1], over=Math.abs(d)-.72, loose=W.some(w=>w.rear&&w.slip>1.2);
      if(vel>4.5&&over>0&&d*w>0)this.w[1]-=w*Math.min(1,over*9*h);   // a slide past forty degrees or so is a spin. good hands stop it there
      if(full&&loose&&gas>.5&&vel<9&&Math.abs(turn)>.6)this.w[1]+=(turn*2.7-w)*Math.min(1,h*3.6)}
    if(s.two)this.balance(h,f,grounded);
    const e=1-.35*h; this.w[0]*=e; this.w[1]*=e; this.w[2]*=e;
    for(let i=0;i<3;i++)this.at[i]+=this.v[i]*h; const [x,y,z,w]=this.q,[a,b,c]=this.w, k=h/2; const Q=[x+k*(a*w+b*z-c*y),y+k*(b*w+c*x-a*z),z+k*(c*w+a*y-b*x),w-k*(a*x+b*y+c*z)], l=Math.hypot(...Q); this.q=Q.map(v=>v/l); this.matrix();
    // the roof and the corners must not sink into the ground after a roll
    if(!s.two&&this.M[4]<.75){const g=world.ground(this.at[0],this.at[1]+.5,this.at[2]); if(g)for(const [px,py,pz] of [[-1,1.35,-.4],[1,1.35,-.4],[-1,1.35,.5],[1,1.35,.5],[-1,.4,-.95],[1,.4,-.95],[-1,.4,.95],[1,.4,.95]]){const P=this.point(px*s.half[0]*(py>1?.75:1),py,pz*s.half[1]), deep=g.y-P[1]; if(deep>0){const v=this.velocityAt(P); this.push([-v[0]*s.mass*.8,Math.max(0,deep*s.mass*120-v[1]*s.mass*6),-v[2]*s.mass*.8],P,h)}}}
    this.still=vel<.12&&Math.abs(this.w[1])<.05&&!go&&!stop?this.still+h:0}
  // a brake can stop a wheel, never turn it back
  grab(w,T,h,I){const d=T*h/I; w.spin=Math.abs(w.spin)<=d?0:w.spin-Math.sign(w.spin)*d}
  steering(h,turn,f,vel,hand){const s=this.s, base=this.shape.front-this.shape.rear;
    if(s.two){   // a bike turns as far as it dares to lean
      const most=Math.tan(s.lean*D2R*Math.min(1,.42+vel/13))*G*.93, wide=s.lock*D2R, max=Math.min(wide,Math.atan(most*base/Math.max(vel*vel,.01))), want=turn*max; this.steer+=(want-this.steer)*Math.min(1,h*(vel<3?6:4.2)); return}
    const max=s.lock*D2R/(1+(Math.max(0,vel-3)/15)**1.5*1.25), slide=vel>3.5&&f>0?-Math.atan2(this.side+this.w[1]*0,Math.max(f,.5)):0;   // the front wheels want to roll the way the car moves. that catches a slide
    const free=clamp((Math.abs(slide)-.05)/.12,0,1), want=clamp(turn*(max+(s.lock*D2R*.55-max)*free*(max<s.lock*D2R*.55?1:0))+slide*free*(turn*this.w[1]>0?.86-.62*Math.abs(turn):.86),-s.lock*D2R,s.lock*D2R), rate=turn||free?7.5:9; this.steer+=clamp((want-this.steer)*Math.min(1,h*rate*1.6),-h*5.2,h*5.2)}
  motor(h,gas,f,vel,full,hand){const s=this.s, W=this.wheels.filter(w=>w.rear), spin=W.reduce((a,w)=>a+w.spin,0)/W.length, r=this.shape.r;
    if(s.legs){this.ratio=0; const v=Math.abs(spin*r), tired=this.gear<0?.25:1; if(this.gear<0&&v>1.3)gas=0; this.cadence=gas?clamp(v*2.2,2,10.5):0; this.pedal+=this.cadence*h; return gas*Math.min(s.push,s.power/Math.max(v,1.2))*r*tired*(this.gear<0?-1:1)}
    const R=(this.gear<0?-s.gears[0]*.95:s.gears[this.gear-1])*s.final, wheel=Math.abs(spin*R)*60/TAU; this.ratio=Math.abs(R);
    // the clutch slips while you pull away
    const start=s.idle+(gas?(s.red-s.idle)*(s.two?.38:.30)*gas:0), target=this.shift>0?this.engine*.86:Math.max(wheel,Math.abs(vel)<9&&this.gear*this.gear===1?start*clamp(1.15-vel/9,0,1):s.idle,s.idle); this.engine+=(target-this.engine)*Math.min(1,h*(target>this.engine?16:11)); this.engine=Math.min(this.engine,s.red*1.03);
    if(this.shift>0){this.shift-=h; return 0}
    const slip=W.reduce((a,w)=>Math.max(a,w.N?Math.abs(w.spin*r-f):0),0), sliding=!full&&this.free<.9||full;
    if(this.gear>0){const up=s.red*(gas>.6?.955:.5+.4*gas), n=s.gears.length; if(wheel>up&&this.gear<n&&!(sliding&&slip>3.2&&(this.gear>=2||this.pin||full&&Math.abs(this.steer)>.3&&vel<9))){this.gear++; this.shift=s.two?.16:.13} else if(this.gear>1){const lower=wheel*s.gears[this.gear-2]/s.gears[this.gear-1]; if(lower<s.red*(gas>.7?.80:.42)){this.gear--; this.shift=.08}}}
    let T=wheel>s.red?-20:gas?curve(s.torque,Math.max(this.engine,wheel))*gas:0; if(!gas)T=-s.torque[1][1]*.11*clamp(wheel/2500,0,1)*Math.sign(spin*R||1);
    if(gas&&!full&&this.free>.9){const over=(slip-Math.max(1.5,Math.abs(f)*.16))/2; T*=clamp(1-over,.08,1); T*=1-.55*clamp(Math.abs(this.steer)/.6,0,1)*clamp(Math.abs(this.gear)===1?1:.4,0,1)}   // traction control
    return T*R*(gas?.9:1)}
  // two wheels stay up because you lean into the turn. the lean follows the turn, not the other way round
  balance(h,f,grounded){const s=this.s, M=this.M, yaw=this.yaw, want=grounded?clamp(Math.atan(this.w[1]*f/G),-s.lean*D2R,s.lean*D2R):this.lean*.5; this.lean+=(want-this.lean)*Math.min(1,h*6.5);
    const F=[-M[6],-M[7],-M[8]]; let pitch=Math.asin(clamp(F[1],-1,1)); pitch=clamp(pitch,-.55,.6); const roll=this.lean, cy=Math.cos(yaw/2),sy=Math.sin(yaw/2),cp=Math.cos(pitch/2),sp=Math.sin(pitch/2),cr=Math.cos(roll/2),sr=Math.sin(roll/2);
    // turn, then nose up, then lean
    const q1=[cy*sp,sy*cp,-sy*sp,cy*cp]; this.tilt=roll; this.q=q1; this.matrix(); const u=this.w[1]; const R0=[M[0],M[1],M[2]], along=this.w[0]*R0[0]+this.w[2]*R0[2]; this.w=[R0[0]*along*.98,u,R0[2]*along*.98]; void cr; void sr}
}

// ---------------------------------------------------------------- bumps
// a hit at a point, along n which points away from what you hit. other is a vehicle, or null for a wall. returns how hard it was, in metres per second
export function bounce(a,b,p,n,deep,h){
  const ma=1/a.s.mass, mb=b?1/b.s.mass:0, ya=1/a.I[1], yb=b?1/b.I[1]:0, ra=[p[0]-a.at[0],p[1]-a.at[2]], rb=b?[p[0]-b.at[0],p[1]-b.at[2]]:[0,0];
  const at=(o,r)=>o?[o.v[0]+o.w[1]*r[1],o.v[2]-o.w[1]*r[0]]:[0,0], A=at(a,ra), B=at(b,rb), v=[A[0]-B[0],A[1]-B[1]], vn=v[0]*n[0]+v[1]*n[1], t=[-n[1],n[0]], vt=v[0]*t[0]+v[1]*t[1];
  const cross=(r,d)=>r[1]*d[0]-r[0]*d[1], can=cross(ra,n), cbn=cross(rb,n), cat=cross(ra,t), cbt=cross(rb,t);
  if(vn<0){const J=-(1+(vn<-1.2?.22:0))*vn/(ma+mb+can*can*ya+cbn*cbn*yb), K=clamp(-vt/(ma+mb+cat*cat*ya+cbt*cbt*yb),-J*.32,J*.32), I=[n[0]*J+t[0]*K,n[1]*J+t[1]*K];
    a.v[0]+=I[0]*ma; a.v[2]+=I[1]*ma; a.w[1]+=cross(ra,I)*ya; if(b){b.v[0]-=I[0]*mb; b.v[2]-=I[1]*mb; b.w[1]-=cross(rb,I)*yb; b.awake=true; b.still=0}}
  const fix=Math.max(0,deep-.004)*.55, k=ma+mb; a.at[0]+=n[0]*fix*ma/k; a.at[2]+=n[1]*fix*ma/k; if(b){b.at[0]-=n[0]*fix*mb/k; b.at[2]-=n[1]*fix*mb/k}
  return Math.max(0,-vn)}
// the outline of a vehicle from above: middle, forward, right
export function plan(o){const M=o.M, l=Math.hypot(M[6],M[8])||1, f=[-M[6]/l,-M[8]/l], c=o.point(0,0,0); return {c:[c[0],c[2]],f,r:[-f[1],f[0]],w:o.s.half[0],l:o.s.half[1],y:c[1]}}
// does a wall from P to Q touch the outline? n is the side of the wall you can stand on. returns the spot, the way out and the depth
export function touch(o,P,Q,n){
  const loc=p=>{const x=p[0]-o.c[0],y=p[1]-o.c[1]; return [x*o.r[0]+y*o.r[1],x*o.f[0]+y*o.f[1]]}; if((o.c[0]-P[0])*n[0]+(o.c[1]-P[1])*n[1]<-.02)return null;
  const a=loc(P),b=loc(Q), x0=Math.min(a[0],b[0]),x1=Math.max(a[0],b[0]),y0=Math.min(a[1],b[1]),y1=Math.max(a[1],b[1]); if(x0>o.w||x1<-o.w||y0>o.l||y1<-o.l)return null;
  const N=[n[0]*o.r[0]+n[1]*o.r[1],n[0]*o.f[0]+n[1]*o.f[1]], reach=o.w*Math.abs(N[0])+o.l*Math.abs(N[1]), dn=reach+(a[0]*N[0]+a[1]*N[1]); if(dn<=0)return null;   // how far the outline goes through the wall
  const dx=[[x1+o.w,[1,0]],[o.w-x0,[-1,0]]].sort((p,q)=>p[0]-q[0])[0], dy=[[y1+o.l,[0,1]],[o.l-y0,[0,-1]]].sort((p,q)=>p[0]-q[0])[0]; let best=[dn,N], pt;
  if(dx[0]<best[0]*.98)best=dx; if(dy[0]<best[0]*.98)best=dy; const u=best[1];
  if(best[1]===N){const cx=-Math.sign(N[0])*o.w*(Math.abs(N[0])>.06?1:0), cy=-Math.sign(N[1])*o.l*(Math.abs(N[1])>.06?1:0), e=[b[0]-a[0],b[1]-a[1]], L=e[0]*e[0]+e[1]*e[1]||1; let t0=((cx||-1e9)-a[0])*e[0]+((cy||-1e9)-a[1])*e[1]; void t0;
    // the part of the wall that lies along the outline. a flat hit pushes at its middle, a corner at the corner
    const S=[]; for(const [x,y] of [[-o.w,-o.l],[o.w,-o.l],[-o.w,o.l],[o.w,o.l]])if(x*N[0]+y*N[1]<a[0]*N[0]+a[1]*N[1]+.02)S.push(clamp(((x-a[0])*e[0]+(y-a[1])*e[1])/L,0,1)); if(!S.length)return null; const t=S.reduce((p,q)=>p+q,0)/S.length; pt=[a[0]+e[0]*t,a[1]+e[1]*t]}
  else {const inx=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]; let sx=0,k=0; for(let i=0;i<=8;i++){const p=inx(i/8); if(Math.abs(p[0])<=o.w+.01&&Math.abs(p[1])<=o.l+.01){sx+=i/8;k++}} if(!k)return null; pt=inx(sx/k)}
  const out=(p)=>[p[0]*o.r[0]+p[1]*o.f[0],p[0]*o.r[1]+p[1]*o.f[1]], w=out(pt), m=out(u); return {p:[o.c[0]+w[0],o.c[1]+w[1]],n:m,deep:best[0]}}
// two vehicles
export function meet(A,B){if(Math.abs(A.y-B.y)>1.4||Math.hypot(A.c[0]-B.c[0],A.c[1]-B.c[1])>A.l+B.l+A.w+B.w)return null; const d=[B.c[0]-A.c[0],B.c[1]-A.c[1]]; let best=null;
  for(const u of [A.r,A.f,B.r,B.f]){const s=o=>o.w*Math.abs(u[0]*o.r[0]+u[1]*o.r[1])+o.l*Math.abs(u[0]*o.f[0]+u[1]*o.f[1]), t=d[0]*u[0]+d[1]*u[1], deep=s(A)+s(B)-Math.abs(t); if(deep<=0)return null; if(!best||deep<best.deep)best={deep,n:t>0?[-u[0],-u[1]]:[u[0],u[1]]}}
  const P=[]; const inside=(o,p)=>{const x=p[0]-o.c[0],y=p[1]-o.c[1]; return Math.abs(x*o.r[0]+y*o.r[1])<=o.w+.02&&Math.abs(x*o.f[0]+y*o.f[1])<=o.l+.02}, corners=o=>[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,j])=>[o.c[0]+o.r[0]*o.w*i+o.f[0]*o.l*j,o.c[1]+o.r[1]*o.w*i+o.f[1]*o.l*j]);
  for(const p of corners(A))if(inside(B,p))P.push(p); for(const p of corners(B))if(inside(A,p))P.push(p); best.p=P.length?[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length]:[(A.c[0]+B.c[0])/2,(A.c[1]+B.c[1])/2]; return best}

const SKIDS=[0,0,-1,-1,1,-1,-1,1,1,1], CP=new Float64Array(3);
// zero-allocation closest point on triangle (a,b,c) to point (px,py,pz) -> writes into out[0..2]
function closestTri(px,py,pz,a,b,c,out){
  const abx=b.x-a.x, aby=b.y-a.y, abz=b.z-a.z, acx=c.x-a.x, acy=c.y-a.y, acz=c.z-a.z, apx=px-a.x, apy=py-a.y, apz=pz-a.z;
  const d1=abx*apx+aby*apy+abz*apz, d2=acx*apx+acy*apy+acz*apz;
  if(d1<=0&&d2<=0){out[0]=a.x; out[1]=a.y; out[2]=a.z; return}
  const bpx=px-b.x, bpy=py-b.y, bpz=pz-b.z, d3=abx*bpx+aby*bpy+abz*bpz, d4=acx*bpx+acy*bpy+acz*bpz;
  if(d3>=0&&d4<=d3){out[0]=b.x; out[1]=b.y; out[2]=b.z; return}
  const vc=d1*d4-d3*d2;
  if(vc<=0&&d1>=0&&d3<=0){const v=d1/(d1-d3); out[0]=a.x+v*abx; out[1]=a.y+v*aby; out[2]=a.z+v*abz; return}
  const cpx=px-c.x, cpy=py-c.y, cpz=pz-c.z, d5=abx*cpx+aby*cpy+abz*cpz, d6=acx*cpx+acy*cpy+acz*cpz;
  if(d6>=0&&d5<=d6){out[0]=c.x; out[1]=c.y; out[2]=c.z; return}
  const vb=d5*d2-d1*d6;
  if(vb<=0&&d2>=0&&d6<=0){const w=d2/(d2-d6); out[0]=a.x+w*acx; out[1]=a.y+w*acy; out[2]=a.z+w*acz; return}
  const va=d3*d6-d5*d4;
  if(va<=0&&(d4-d3)>=0&&(d5-d6)>=0){const w=(d4-d3)/((d4-d3)+(d5-d6)); out[0]=b.x+w*(c.x-b.x); out[1]=b.y+w*(c.y-b.y); out[2]=b.z+w*(c.z-b.z); return}
  const denom=1/(va+vb+vc), v=vb*denom, w=vc*denom;
  out[0]=a.x+abx*v+acx*w; out[1]=a.y+aby*v+acy*w; out[2]=a.z+abz*v+acz*w;
}
// ---------------------------------------------------------------- the world as a list of triangles
// solid is the tree from solid.js. extraSolid holds surrounding/town/home building meshes not in COLLIDER. soft(x,z) ground softness, water(x,z) water height, boxes(x,z) closed doors, trees flat Float32Array [x,yBase,z,trunkR,canopyR,cy0,cy1], houses flat Float32Array [x0,y0,z0,x1,y1,z1]
export class World{
  constructor({solid,extraSolid=null,soft=()=>0,water=()=>null,boxes=()=>[],trees=null,houses=null}){Object.assign(this,{solid,extraSolid,softAt:soft,waterAt:water,boxes,trees,houses}); this.near=[]; this.walls=[]; this.blocks=[]; this.ceils=[]; this.T=[]; this.cap={start:{x:0,y:0,z:0},end:{x:0,y:0,z:0},radius:.1}}
  // all that a vehicle can touch during this frame
  gather(o,reach){const c=this.cap, T=this.T, hc=!!o.s.heli; c.start.x=o.at[0]-reach; c.start.y=o.at[1]-(hc?2.0:1.6); c.start.z=o.at[2]-reach; c.end.x=o.at[0]+reach; c.end.y=o.at[1]+(hc?3.2:1.2); c.end.z=o.at[2]+reach; T.length=0; this.solid.getCapsuleTriangles(c,T); if(hc&&this.extraSolid)this.extraSolid.getCapsuleTriangles(c,T); this.near.length=this.walls.length=this.blocks.length=this.ceils.length=0;
    for(const t of T){const {a,b,c:d}=t, ux=b.x-a.x,uy=b.y-a.y,uz=b.z-a.z,vx=d.x-a.x,vy=d.y-a.y,vz=d.z-a.z; let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx; const l=Math.hypot(nx,ny,nz); if(l<1e-9)continue; nx/=l;ny/=l;nz/=l; if(ny>.35)this.near.push([a,b,d,nx,ny,nz]); if(Math.abs(ny)<.6)this.walls.push([a,b,d,nx,nz]); if(hc){if(Math.abs(ny)<.72)this.blocks.push([a,b,d,nx,ny,nz]); else if(ny<=-.72)this.ceils.push([a,b,d,nx,ny,nz])}}
    this.shut=this.boxes(o.at[0],o.at[2])}
  // fast zero-allocation highest floor below y (for helicopter skids & shadow at any altitude)
  floorY(x,y,z){let best=-1e9; const N=this.near; for(let i=0;i<N.length;i++){const t=N[i], a=t[0], b=t[1], c=t[2], nx=t[3], ny=t[4], nz=t[5]; const d1=(b.x-a.x)*(z-a.z)-(b.z-a.z)*(x-a.x), d2=(c.x-b.x)*(z-b.z)-(c.z-b.z)*(x-b.x), d3=(a.x-c.x)*(z-c.z)-(a.z-c.z)*(x-c.x); if(!(d1<=1e-6&&d2<=1e-6&&d3<=1e-6||d1>=-1e-6&&d2>=-1e-6&&d3>=-1e-6))continue; const h=a.y-(nx*(x-a.x)+nz*(z-a.z))/ny; if(h<=y&&h>best)best=h}
    if(best<-1e8){if(this.solid.floor){const f=this.solid.floor(x,z,y,-6); if(f!==null&&f>best)best=f} if(this.extraSolid?.floor){const f=this.extraSolid.floor(x,z,y,-6); if(f!==null&&f>best)best=f}} return best}
  // the highest ground below y
  ground(x,y,z){let best=null; for(const t of this.near){const [a,b,c,nx,ny,nz]=t; const d1=(b.x-a.x)*(z-a.z)-(b.z-a.z)*(x-a.x), d2=(c.x-b.x)*(z-b.z)-(c.z-b.z)*(x-b.x), d3=(a.x-c.x)*(z-c.z)-(a.z-c.z)*(x-c.x); if(!(d1<=1e-6&&d2<=1e-6&&d3<=1e-6||d1>=-1e-6&&d2>=-1e-6&&d3>=-1e-6))continue; const h=a.y-(nx*(x-a.x)+nz*(z-a.z))/ny; if(h<=y&&(!best||h>best.y))best={y:h,n:[nx,ny,nz]}}
    if(best){best.soft=best.y>-.05&&best.y<.03?this.softAt(x,z):0; const w=best.y<.1?this.waterAt(x,z):null; best.wet=w!==null&&w>best.y+.03} return best}
  // 3D helicopter collision against all building walls (main + town + dorms + houses), ceilings, spinning rotor strikes, and campus trees
  heliHit(o,h){
    o.brush=0;
    // stationary wreck on ground: skip wall tests so it never jitters or wobbles
    if(o.crashed===2&&Math.hypot(o.v[0],o.v[2])<.15)return null;
    const s=o.s, y0=o.at[1]-s.cg, M=o.M, fl=Math.hypot(M[6],M[8])||1, fx=-M[6]/fl, fz=-M[8]/fl, spin=o.rotor>.25, spd=Math.hypot(o.v[0],o.v[1],o.v[2]);
    let hard=0, kind=null, hitX=o.at[0], hitY=o.at[1], hitZ=o.at[2], rotorHit=false, bestPush=0, bnx=0, bnz=0;
    const B=this.blocks, nSph=o.crashed?1:3;
    // 1) 3D building walls & facades (pure horizontal push so walls never bounce helicopter vertically):
    //    center sphere bottom = y0+0.15 (safely above ground slab); nose/tail tested only during normal flight so spinning wreck never snags
    const sx0=o.at[0], sy0=y0+1.25, sz0=o.at[2], sx1=sx0+fx*1.25, sy1=y0+1.10, sz1=sz0+fz*1.25, sx2=sx0-fx*1.55, sy2=y0+1.25, sz2=sz0-fz*1.55, ry=y0+2.68;
    for(let i=0;i<B.length;i++){
      const t=B[i], a=t[0], b=t[1], c=t[2];
      for(let k=0;k<nSph;k++){
        const px=k===0?sx0:k===1?sx1:sx2, py=k===0?sy0:k===1?sy1:sy2, pz=k===0?sz0:k===1?sz1:sz2, rad=k===0?1.10:k===1?.85:.72;
        closestTri(px,py,pz,a,b,c,CP);
        const dx=px-CP[0], dy=py-CP[1], dz=pz-CP[2], d2=dx*dx+dy*dy+dz*dz;
        if(d2<rad*rad&&d2>1e-10){
          const hl=Math.hypot(dx,dz);
          if(hl<1e-4)continue;
          const d=Math.sqrt(d2), pen=rad-d, nx=dx/hl, nz=dz/hl;
          if(pen>bestPush){bestPush=pen; bnx=nx; bnz=nz; hitX=CP[0]; hitY=CP[1]; hitZ=CP[2]; kind='wall'}
        }
      }
      // spinning main rotor disc (radius 2.65 m at hub height y0+2.68)
      if(spin&&o.crashed===0){
        closestTri(sx0,ry,sz0,a,b,c,CP);
        const dy=Math.abs(ry-CP[1]);
        if(dy<.26){
          const dx=sx0-CP[0], dz=sz0-CP[2], hd=Math.hypot(dx,dz);
          if(hd<2.65&&hd>1e-5){
            const pen=2.65-hd, nx=dx/hd, nz=dz/hd;
            rotorHit=true;
            if(pen>bestPush){bestPush=Math.min(pen,.45); bnx=nx; bnz=nz; hitX=CP[0]; hitY=CP[1]; hitZ=CP[2]; kind='rotor'}
          }
        }
      }
    }
    // 1b) overhead ceilings / overhangs: only when climbing upward into them during normal flight
    if(o.crashed===0&&o.v[1]>.2&&this.ceils.length){
      for(let i=0;i<this.ceils.length;i++){
        const t=this.ceils[i];
        closestTri(sx0,ry,sz0,t[0],t[1],t[2],CP);
        if(CP[1]>ry-.15&&CP[1]<ry+.35&&Math.hypot(sx0-CP[0],sz0-CP[2])<2.1){
          o.at[1]=CP[1]-2.75+s.cg; o.v[1]=Math.min(o.v[1],-2.0);
          o.crash(Math.max(6,spd),'rotor',0,-1,0,CP[0],CP[1],CP[2]);
          return {hard:Math.max(6,spd),kind:'rotor',at:[CP[0],CP[1],CP[2]],crashed:true};
        }
      }
    }
    // 1c) instanced neighborhood houses (o_house AABBs: [x0,y0,z0,x1,y1,z1])
    const HS=this.houses;
    if(HS){
      for(let i=0;i<HS.length;i+=6){
        const x0=HS[i], hy0=HS[i+1], z0=HS[i+2], x1=HS[i+3], hy1=HS[i+4], z1=HS[i+5];
        if(sx0<x0-3||sx0>x1+3||sz0<z0-3||sz0>z1+3||y0+2.9<hy0||y0>hy1+.2)continue;
        const cx=clamp(sx0,x0,x1), cy=clamp(sy0,hy0,hy1), cz=clamp(sz0,z0,z1);
        const dx=sx0-cx, dy=sy0-cy, dz=sz0-cz, d2=dx*dx+dy*dy+dz*dz;
        if(d2<1.25*1.25){
          let nx=dx, nz=dz, hl=Math.hypot(nx,nz);
          if(hl<1e-4){const dl=sx0-x0, dr=x1-sx0, db=sz0-z0, df=z1-sz0; const m=Math.min(dl,dr,db,df); if(m===dl){nx=-1;nz=0}else if(m===dr){nx=1;nz=0}else if(m===db){nx=0;nz=-1}else{nx=0;nz=1}} else {nx/=hl; nz/=hl}
          const pen=1.25-Math.sqrt(d2);
          if(pen>bestPush){bestPush=pen; bnx=nx; bnz=nz; hitX=cx; hitY=cy; hitZ=cz; kind='wall'}
        } else if(spin&&o.crashed===0&&ry>=hy0&&ry<=hy1+.2){
          const rcx=clamp(sx0,x0,x1), rcz=clamp(sz0,z0,z1), rdx=sx0-rcx, rdz=sz0-rcz, hd=Math.hypot(rdx,rdz);
          if(hd<2.65&&hd>1e-4){const pen=Math.min(2.65-hd,.45); rotorHit=true; if(pen>bestPush){bestPush=pen; bnx=rdx/hd; bnz=rdz/hd; hitX=rcx; hitY=ry; hitZ=rcz; kind='rotor'}}
        }
      }
    }
    // 2) campus trees: trunks (solid impact / rotor strike) and canopies (outer brush warning, fast/deep hit -> crash)
    const TR=this.trees;
    if(TR){
      for(let i=0;i<TR.length;i+=7){
        const tx=TR[i], ty0=TR[i+1], tz=TR[i+2], tr=TR[i+3], cr=TR[i+4], cy0=TR[i+5], cy1=TR[i+6];
        const dx=sx0-tx, dz=sz0-tz, maxR=cr+3.0;
        if(dx>maxR||dx<-maxR||dz>maxR||dz<-maxR)continue;
        const hd=Math.hypot(dx,dz), nx=hd>1e-4?dx/hd:1, nz=hd>1e-4?dz/hd:0;
        // trunk check
        if(y0+2.8>ty0&&y0<cy0+.8){
          const fusHit=hd<tr+1.15&&y0+2.2>ty0&&y0<cy0+.6;
          const rotTrunk=spin&&o.crashed===0&&hd<tr+2.5&&ry>=ty0&&ry<=cy0+.8;
          if(fusHit||rotTrunk){
            const pen=fusHit?(tr+1.15-hd):Math.min(tr+2.5-hd,.4);
            if(rotTrunk)rotorHit=true;
            if(pen>bestPush){bestPush=pen; bnx=nx; bnz=nz; hitX=tx+nx*tr; hitY=Math.min(cy0,y0+1.4); hitZ=tz+nz*tr; kind='tree'}
            continue;
          }
        }
        // canopy check
        if(y0+2.85>cy0-.2&&y0<cy1+.2){
          const cyMid=(cy0+cy1)*.5, cyH=Math.max(.5,(cy1-cy0)*.5), dyF=(y0+1.4-cyMid)/cyH, dyR=(ry-cyMid)/cyH;
          const eF=Math.hypot(hd/(cr+1.1),dyF), eR=spin?Math.hypot(hd/(cr+2.1),dyR):9;
          const eMin=Math.min(eF,eR);
          if(eMin<1){
            const ov=1-eMin;
            const deep=hd<cr*.68+1.1&&(Math.abs(dyF)<.85||spin&&Math.abs(dyR)<.75);
            if(o.crashed===0&&(deep&&spin||spd>=3.4&&eF<.88)){
              const pen=Math.max(.18,ov*.6);
              if(spin)rotorHit=true;
              if(pen>bestPush){bestPush=pen; bnx=nx; bnz=nz; hitX=tx+nx*cr*.7; hitY=Math.min(cy1,y0+1.8); hitZ=tz+nz*cr*.7; kind='tree'}
            } else if(o.crashed===0){
              // brushing outer leaves: aerodynamic drag + gentle pushback + foliage rustle
              o.brush=Math.max(o.brush,ov);
              const drag=Math.exp(-h*3.2*ov); o.v[0]*=drag; o.v[2]*=drag;
              o.v[0]+=nx*ov*2.6*h; o.v[2]+=nz*ov*2.6*h;
            }
          }
        }
      }
    }
    if(bestPush>0){
      // push cleanly outside obstacle purely horizontally so helicopter never clips inside buildings/trunks or hops vertically
      const push=Math.min(bestPush+.04,1.2);
      o.at[0]+=bnx*push; o.at[2]+=bnz*push;
      const vn=o.v[0]*bnx+o.v[2]*bnz;
      if(vn<0)hard=-vn;
      const eff=Math.max(hard,spd*.65,rotorHit?7.5:0);
      if(o.crashed===0&&(rotorHit||eff>=2.2||(kind==='tree'&&eff>=1.8))){
        // decisive clean rebound away from facade so it clears balconies/windows immediately and falls smoothly
        const outSpd=Math.max(4.5,hard*.45);
        if(vn<outSpd){o.v[0]+=(outSpd-vn)*bnx; o.v[2]+=(outSpd-vn)*bnz}
        o.v[0]*=.72; o.v[2]*=.72; o.v[1]=Math.min(o.v[1],-1.5);
        o.crash(eff,kind,bnx,0,bnz,hitX,hitY,hitZ);
        return {hard:eff,kind,at:[hitX,hitY,hitZ],crashed:true};
      }
      if(vn<0){const e=o.crashed?1.15:1.3; o.v[0]-=e*vn*bnx; o.v[2]-=e*vn*bnz}
      if(o.crashed===1&&o.hitCool<=0&&eff>3.0){
        o.hitCool=.45;
        o.impact={hard:eff,kind,at:[hitX,hitY,hitZ],n:[bnx,0,bnz],first:false};
        return {hard:eff,kind,at:[hitX,hitY,hitZ],crashed:true};
      }
      if(hard>.5&&o.crashed===0)return {hard,kind:'scrape',at:[hitX,hitY,hitZ],crashed:false};
    }
    return null;
  }
  // push a vehicle out of walls. returns the hardest hit and where
  bump(o,h){let hard=0, at=null; const y=plan(o).y, lines=[], two=o.s.two;
    for(const level of [.38,.85])for(const [a,b,c,nx,nz] of this.walls){const Y=y+level, l=Math.hypot(nx,nz); if(l<.3)continue; const P=[]; for(const [p,q] of [[a,b],[b,c],[c,a]])if((p.y-Y)*(q.y-Y)<0){const t=(Y-p.y)/(q.y-p.y); P.push([p.x+(q.x-p.x)*t,p.z+(q.z-p.z)*t])} if(P.length===2)lines.push([P[0],P[1],[nx/l,nz/l]])}
    for(const [x0,z0,y0,x1,z1,y1] of this.shut)if(y+.6>y0&&y+.4<y1)lines.push([[x0,z0],[x1,z0],[0,-1]],[[x0,z1],[x1,z1],[0,1]],[[x0,z0],[x0,z1],[-1,0]],[[x1,z0],[x1,z1],[1,0]]);
    for(let i=0;i<3;i++){let any=false; for(const [P,Q,n] of lines){const c=touch(plan(o),P,Q,n); if(!c||c.deep>1.2)continue; const v=bounce(o,null,c.p,c.n,c.deep,h); if(v>hard){hard=v;at=c.p} any=true} if(!any)break} void two; return {hard,at}}
}
