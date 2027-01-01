// Adapted from esc-ouni/Three_Playground, Imported-Models-GLTF/src/script.js.
// Table coordinates in metres, with +z towards the player and y above the surface.
// In a duel the room drives both bats. In solo play the bot feeds the serve.
export const WIDTH=.76, LENGTH=1.37, NET=.15, BALL=.031, END=1.39, WIN=7, BAT_SPEED=4.8;
const G=9.8, BOUNCE=.89, SLIDE=.75, STEP=1/240, TOSS=.5;
// Height above the line from the open palm to the paddle, for a fraction of the toss.
export const tossHeight=t=>.5*G*TOSS*TOSS*t*(1-t);
const clamp=(x,r)=>Math.max(-r,Math.min(r,x));

// The drawing and the room use the same blade, including the thin wooden rim.
export const BLADE={wood:.124,face:.12,aspect:1.1,core:.022,rubber:.008,layer:.014,segments:36,pvp:.85};
const REST_Z=END+.047, STROKE=.085, FOLLOW=.44, LIFT=.16;
const BACK=BLADE.layer+BLADE.rubber/2;
const EXTENT=Math.max(Math.hypot(BLADE.wood*BLADE.aspect,BLADE.core/2),Math.hypot(BLADE.face*BLADE.aspect,BACK));
export function paddlePose(p,duel,side,x,swing,y,z){
  const stroke=Math.sin(swing*Math.PI), push=duel?stroke*stroke:stroke;
  const reach=Math.max(0,1-Math.abs(side*z-END)/FOLLOW);
  p.push=push;
  p.y=.32+reach*clamp(y-.32,LIFT)+push*.024;
  p.z=side*(REST_Z-push*STROKE);
  p.rx=duel?side*(-.58+push*.68):-.27+side*push*.42;
  // Turning the table around flips pitch and roll, but preserves yaw.
  p.ry=-x*(duel?side*.32:.26);
  p.rz=duel?side*.32-x*.56:-.46-x*.38;
}

// One quadrant of the same polygon used by CylinderGeometry.
const rim=Array.from({length:BLADE.segments/4+1},(_,i)=>{
  const a=i*2*Math.PI/BLADE.segments;
  return {x:Math.cos(a),y:Math.sin(a)*BLADE.aspect};
});
function edgeDistanceSq(x,y,r){
  x=Math.abs(x)/r; y=Math.abs(y)/r;
  let best=Infinity;
  for(let i=1;i<rim.length;i++){
    const a=rim[i-1], b=rim[i], dx=b.x-a.x, dy=b.y-a.y, u=x-a.x, v=y-a.y;
    if(dx*v>=dy*u)continue; // inside this edge
    const t=Math.max(0,Math.min(1,(dx*u+dy*v)/(dx*dx+dy*dy)));
    best=Math.min(best,(u-t*dx)**2+(v-t*dy)**2);
  }
  return best===Infinity?0:best*r*r;
}
// Evaluate the pose at the time of contact. The blade follows the ball's
// height and can change direction within a single simulation step.
const pose={}, path={};
// At the serve the ball starts level with the centre of the tilted face.
export function serveZ(duel,side,x){
  paddlePose(pose,duel,side,x,0,.32,0);
  const normalZ=Math.cos(pose.rx)*Math.cos(pose.ry);
  return pose.z-side*(BALL+BACK*(duel?BLADE.pvp:1))/normalZ;
}
function gap(t){
  const bat=path.bat+t*path.move, height=path.y+t*path.dy, depth=path.z+t*path.dz;
  paddlePose(pose,path.duel,path.side,bat,path.swing,height,depth);
  // Invert the rendered XYZ rotation, then measure in unscaled paddle space.
  const dx=path.x+t*path.dx-bat, dy=height-pose.y, dz=depth-pose.z;
  const cx=Math.cos(pose.rx), sx=Math.sin(pose.rx), cy=Math.cos(pose.ry), sy=Math.sin(pose.ry);
  const w=cx*dz-sx*dy, axial=path.side*(cy*w+sy*dx)/path.scale;
  if(axial>BACK)return axial-BACK; // no catching a missed ball from behind
  const z=Math.abs(axial), radius=BALL/path.scale, face=Math.max(0,z-BACK);
  if(face>radius)return face-radius;
  const cz=Math.cos(pose.rz), sz=Math.sin(pose.rz), v=cx*dy+sx*dz, u=cy*dx-sy*w;
  const x=(cz*u+sz*v)/path.scale, y=(cz*v-sz*u)/path.scale;
  const wood=Math.max(0,z-BLADE.core/2);
  return Math.sqrt(Math.min(wood*wood+edgeDistanceSq(x,y,BLADE.wood),
    face*face+edgeDistanceSq(x,y,BLADE.face)))-radius;
}
// Sweep the ball relative to the moving bat over one 240 Hz step. Discard
// intervals too short to close both gaps, searching the earliest contact first.
function contact(lo,hi,a,b,length){
  if(a<=0)return lo;
  if(a+b>length)return -1;
  if(length<.00001)return b<=0?hi:-1;
  const mid=(lo+hi)/2, d=gap(mid);
  const first=contact(lo,mid,a,d,length/2);
  return first>=0?first:contact(mid,hi,d,b,length/2);
}
function impact(g,side,from,to,x,y,z){
  const scale=g.duel?BLADE.pvp:1, swing=side>0?g.swing:g.reply;
  const reach=EXTENT*scale+BALL;
  if(side*g.z<REST_Z-(swing?STROKE:0)-reach||Math.abs(g.x-to)>reach+Math.abs(to-from)+Math.abs(g.x-x))return -1;
  path.duel=g.duel; path.scale=scale; path.side=side; path.swing=swing;
  path.bat=from; path.move=to-from;
  path.x=x; path.y=y; path.z=z;
  path.dx=g.x-x; path.dy=g.y-y; path.dz=g.z-z;
  // Bound relative travel, including vertical tracking and the rotation of the rim.
  const vertical=Math.abs(path.dy)+Math.abs(path.dz)*LIFT/FOLLOW;
  const length=Math.hypot(path.dx-path.move,vertical,path.dz)/scale+EXTENT*Math.abs(path.move);
  const a=gap(0);
  return a>length?-1:contact(0,1,a,gap(1),length);
}
export class Rally {
  constructor(hit,random=Math.random,duel=false){
    this.hit=hit;
    this.random=random;
    this.duel=duel;
    this.reset();
  }
  reset(){
    this.you=this.bot=this.rally=this.time=0;
    this.phase='ready';
    this.player=this.aim=this.speed=this.cpu=this.otherAim=this.otherSpeed=0;
    this.x=0; this.y=this.duel?.53:.32; this.z=this.duel?END-.1:-END+BALL;
    this.swing=this.reply=0;
  }
  serve(){
    if(this.phase==='over')this.reset();
    if(this.phase!=='ready'&&this.phase!=='point')return;
    if(this.duel&&this.phase==='ready'){
      this.phase='toss';
      this.toss=0;
      return;
    }
    this.hitServe();
  }
  hitServe(){
    this.phase='play';
    this.rally=0;
    // The challenger serves first. Swap ends every two points.
    const first=this.duel&&(this.you+this.bot)%4<2;
    this.x=first?this.player:this.cpu;
    this.z=serveZ(this.duel,first?1:-1,this.x);
    this.y=.32;
    // A slight angle keeps two stationary bats from rallying forever.
    this.shoot(first?-1:1,this.duel?-.75*this.x+(first?.024:-.024):(this.random()-.5)*.88);
  }
  // Choose the arc so the ball lands on the far half. Keep the line of the
  // shot through the bounce, slowing both horizontal components together.
  shoot(dir,aim){
    const distance=Math.abs(this.z), t=.61-Math.min(this.rally,12)*.01;
    this.vy=(BALL-this.y)/t+G*t/2;
    this.vz=dir*(distance+.86)/t;
    this.vx=(aim-this.x)*Math.abs(this.vz)/(distance+END);
    this.bounced=false;
    if(dir>0)this.reply=1;
    else {
      this.swing=1;
      if(!this.duel){
        this.delay=.20+this.random()*.16;
        this.target=aim+(this.random()-.5)*(.24+Math.min(10,this.rally)*.025);
      }
    }
    this.hit('bat');
  }
  point(player){
    if(player)this.you++; else this.bot++;
    this.won=player;
    this.phase=this.you===WIN||this.bot===WIN?'over':'point';
    this.wait=1.6;
  }
  move(x,other=false){
    if(other)this.otherAim=clamp(x,WIDTH);
    else this.aim=clamp(x,WIDTH);
  }
  tick(dt){
    // Fixed steps keep contact and scoring independent of the display rate.
    this.time+=dt;
    while(this.time>=STEP){this.time-=STEP; this.step()}
  }
  step(){
    const from=this.vz>0?this.player:this.cpu;
    const dx=clamp(this.aim-this.player,STEP*BAT_SPEED);
    this.player+=dx;
    this.speed+=(dx/STEP-this.speed)*.045;
    if(this.duel){
      const dx=clamp(this.otherAim-this.cpu,STEP*BAT_SPEED);
      this.cpu+=dx;
      this.otherSpeed+=(dx/STEP-this.otherSpeed)*.045;
      if(this.phase==='ready')this.x=this.player;
    }
    this.swing=Math.max(0,this.swing-STEP*4);
    this.reply=Math.max(0,this.reply-STEP*4);
    if(this.phase!=='play'){
      if(!this.duel)this.cpu+=clamp(-this.cpu,STEP*1.6);
      if(this.phase==='toss'&&(this.toss+=STEP/TOSS)>=1)this.hitServe();
      if(this.phase==='point'&&(this.wait-=STEP)<=0)this.serve();
      return;
    }
    const incoming=this.vz>0;
    if(!this.duel){
      if(incoming)this.cpu+=clamp(-this.cpu,STEP*.8);
      else if((this.delay-=STEP)<=0)this.cpu+=clamp(this.target-this.cpu,STEP*1.12);
    }
    const prev=this.z, x=this.x, y=this.y;
    this.x+=this.vx*STEP; this.z+=this.vz*STEP;
    this.y+=STEP*(this.vy-G*STEP/2); this.vy-=G*STEP;
    if(prev*this.z<=0&&this.y<NET+BALL)return this.point(incoming);
    if(this.y<=BALL&&this.vy<0){
      if(this.bounced)return this.point(!incoming);
      if(Math.abs(this.x)>WIDTH||Math.abs(this.z)>LENGTH||this.z*this.vz<0)return this.point(incoming);
      this.y=BALL; this.vy*=-BOUNCE;
      this.vx*=SLIDE; this.vz*=SLIDE;
      this.bounced=true;
      this.hit('table');
    }
    if(this.bounced){
      const to=incoming?this.player:this.cpu;
      const t=impact(this,incoming?1:-1,from,to,x,y,prev);
      if(t>=0){
        this.x=x+(this.x-x)*t;
        this.y=y+(this.y-y)*t;
        this.z=prev+(this.z-prev)*t;
        const bat=from+(to-from)*t, offset=this.x-bat;
        if(this.duel){
          this.hitX=this.x; this.hitY=this.y; this.hitZ=this.z; this.hitBat=bat;
        }
        this.rally++;
        // Steer with the edge of the bat or sweep across the ball at impact.
        const speed=incoming?this.speed:this.otherSpeed;
        const aim=incoming||this.duel?clamp(offset*4.5+speed*.24-this.x*.55,.72):(this.random()-.5)*1.32;
        this.shoot(incoming?-1:1,aim);
      }
    }
    if(Math.abs(this.z)>END+.24)this.point(this.bounced?!incoming:incoming);
  }
}
