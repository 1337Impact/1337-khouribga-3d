// One table per room. The first visitor issues an open challenge, the next
// accepts. While they play, the same line holds the next pair in order.
import {Rally,WIDTH,LENGTH} from './rally.js';

// The table in furn.py is turned 90 degrees. Allow the same approach as
// pong.look(), with a small margin for the last step sent to the room.
export function atTable(p){
  return !!p&&!(p.f&(2|4|16))&&Math.abs(p.z)<.5&&
    Math.hypot(Math.max(0,Math.abs(p.x-27.4)-LENGTH),Math.max(0,Math.abs(p.y-2)-WIDTH))<1.65;
}

const mm=x=>Math.round(x*1000);
export class PongTable {
  players=[];
  queue=[];
  game=null;
  has(id){return this.players.includes(id)||this.queue.includes(id)}
  moving(){
    const g=this.game;
    return g&&(g.phase!=='ready'||g.player!==g.aim||g.cpu!==g.otherAim);
  }
  row(){return {t:'pong',players:this.players,queue:this.queue}}
  advance(now){
    if(!this.game){
      if(this.queue.length>=2){
        this.players=this.queue.splice(0,2);
        this.game=new Rally(()=>{},Math.random,true);
        this.last=now;
      }
      this.until=now+30000; // unanswered challenge or first serve
    }
    return [[0,this.row()]];
  }
  finish(now,reason){
    const out=reason?this.both({t:'pong',end:reason}):[];
    this.players=[];
    this.game=null;
    return this.advance(now).concat(out);
  }
  leave(id,now){
    if(this.players.includes(id))return this.finish(now,'Opponent left');
    const i=this.queue.indexOf(id);
    if(i<0)return;
    this.queue.splice(i,1);
    return this.advance(now);
  }
  hear(id,o,now,eligible){
    if(o.do==='leave')return this.leave(id,now);
    if(o.do==='join'){
      if(this.has(id))return;
      if(!eligible(id))return [[id,{t:'pong',end:'Stand beside the table to play'}]];
      this.queue.push(id);
      return this.advance(now);
    }
    const side=this.players.indexOf(id), g=this.game;
    if(side<0)return;
    if(o.do==='serve'&&!side&&g.phase==='ready'){
      g.serve();
      this.last=now;
      this.until=now+60000;
      return []; // wake the simulation
    }else if(o.do==='aim'&&Number.isFinite(o.x)&&Math.abs(o.x)<=WIDTH){
      // Each player sees their own end in front. Only targets cross the wire.
      if((side?-g.otherAim:g.aim)===o.x)return;
      const wake=!this.moving();
      g.move(side?-o.x:o.x,!!side);
      if(wake){this.last=now; return []}
      if(g.phase==='play')this.until=now+60000;
    }
  }
  both(m){return [[this.players[0],m],[this.players[1],m]]}
  tick(now){
    const g=this.game;
    if(!g){
      if(this.queue.length&&now>=this.until){
        const id=this.queue.shift();
        return [[0,this.row()],[id,{t:'pong',end:'Challenge expired'}]];
      }
      return [];
    }
    if(now>=this.until)return this.finish(now,'Match timed out');
    const still=g.phase!=='play'&&g.phase!=='toss'&&g.player===g.aim&&g.cpu===g.otherAim&&!g.swing&&!g.reply;
    const phase=g.phase, rally=g.rally;
    g.tick(Math.max(0,Math.min(.1,(now-this.last)/1000)));
    this.last=now;
    if(still&&phase===g.phase)return [];
    // Only the two players need frames. Metres and swing fractions in thousandths.
    const frame=[g.phase,g.you,g.bot,g.rally,mm(g.x),mm(g.y),mm(g.z),
      mm(g.player),mm(g.cpu),mm(g.swing),mm(g.reply),+!!g.bounced];
    if(g.phase==='toss')frame.push(mm(g.toss));
    // Contact can happen between room ticks. Give both views the exact turn.
    if(g.rally>rally)frame.push(mm(g.hitX),mm(g.hitY),mm(g.hitZ),mm(g.hitBat));
    const out=this.both({t:'pong',frame});
    return g.phase==='over'?out.concat(this.finish(now)):out;
  }
}
