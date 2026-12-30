// Adapted from esc-ouni/Three_Playground, Imported-Models-GLTF/src/script.js.
// Table coordinates in metres, with +z towards the player and y above the surface.
// The bot feeds the serve. Both bats cover the height of the rebound automatically.
export const WIDTH=.76, LENGTH=1.37, NET=.15, BALL=.031, END=1.39, WIN=7;
const G=9.8, BOUNCE=.89, SLIDE=.75, REACH=.16, STEP=1/240;
const clamp=(x,r)=>Math.max(-r,Math.min(r,x));
export class Rally {
  constructor(hit,random=Math.random){
    this.hit=hit;
    this.random=random;
    this.reset();
  }
  reset(){
    this.you=this.bot=this.rally=this.time=0;
    this.phase='ready';
    this.player=this.aim=this.speed=this.cpu=0;
    this.x=0; this.y=.32; this.z=-END+BALL;
    this.swing=this.reply=0;
  }
  serve(){
    if(this.phase==='over')this.reset();
    if(this.phase!=='ready'&&this.phase!=='point')return;
    this.phase='play';
    this.rally=0;
    this.x=this.cpu;
    this.y=.32;
    this.shoot(1,(this.random()-.5)*.88);
  }
  // Choose the arc so the ball lands on the far half. Keep the line of the
  // shot through the bounce, slowing both horizontal components together.
  shoot(dir,aim){
    this.z=-dir*END;
    const t=.61-Math.min(this.rally,12)*.01;
    this.vy=(BALL-this.y)/t+G*t/2;
    this.vz=dir*(END+.86)/t;
    this.vx=(aim-this.x)*Math.abs(this.vz)/(2*END);
    this.bounced=false;
    if(dir>0)this.reply=1;
    else {
      this.swing=1;
      this.delay=.20+this.random()*.16;
      this.target=aim+(this.random()-.5)*(.24+Math.min(10,this.rally)*.025);
    }
    this.hit('bat');
  }
  point(player){
    if(player)this.you++; else this.bot++;
    this.won=player;
    this.phase=this.you===WIN||this.bot===WIN?'over':'point';
    this.wait=1.6;
  }
  move(x){this.aim=clamp(x,WIDTH)}
  tick(dt){
    // Fixed steps keep contact and scoring independent of the display rate.
    this.time+=dt;
    while(this.time>=STEP){this.time-=STEP; this.step()}
  }
  step(){
    const dx=clamp(this.aim-this.player,STEP*4.8);
    this.player+=dx;
    this.speed+=(dx/STEP-this.speed)*.045;
    this.swing=Math.max(0,this.swing-STEP*4);
    this.reply=Math.max(0,this.reply-STEP*4);
    if(this.phase!=='play'){
      this.cpu+=clamp(-this.cpu,STEP*1.6);
      if(this.phase==='point'&&(this.wait-=STEP)<=0)this.serve();
      return;
    }
    const incoming=this.vz>0;
    if(incoming)this.cpu+=clamp(-this.cpu,STEP*.8);
    else if((this.delay-=STEP)<=0)this.cpu+=clamp(this.target-this.cpu,STEP*1.12);
    const prev=this.z;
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
    if(Math.abs(prev)<END&&Math.abs(this.z)>=END&&this.bounced){
      const offset=this.x-(incoming?this.player:this.cpu);
      if(Math.abs(offset)<=REACH){
        this.rally++;
        // Steer with the edge of the bat or sweep across the ball at impact.
        const aim=incoming?clamp(offset*4.5+this.speed*.24-this.x*.55,.72):(this.random()-.5)*1.32;
        this.shoot(incoming?-1:1,aim);
      }
    }
    if(Math.abs(this.z)>END+.24)this.point(this.bounced?!incoming:incoming);
  }
}
