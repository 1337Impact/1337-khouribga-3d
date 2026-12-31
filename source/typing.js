// Typing in the chat: who is writing right now, and for how long that shows. Pure rules, so test_typing.mjs can check them without a browser.
// Nothing here holds a draft: the sender only tells whether the box has words, at most once every KEEP ms, and stops after IDLE ms without typing.
// Receivers forget a writer after EXPIRE ms even when the stop message was lost.
export const KEEP=2000, IDLE=2500, EXPIRE=5000, REACH=12;   // milliseconds: refresh at most this often, stop after this much idle, forget after this long without news; metres: how near the dots show

// the sender's side. edit() and off() say what to send now ('on' or 'off'), or null for nothing
export class Typer{
  constructor(){this.on=false; this.at=0}
  // has the box words in it, at time now? empty text stops at once
  edit(hasText,now){if(!hasText)return this.off(now); if(!this.on||now-this.at>=KEEP){this.on=true; this.at=now; return 'on'} return null}
  off(now){if(!this.on)return null; this.on=false; this.at=now; return 'off'}
  reset(){this.on=false; this.at=0}
}

// the receivers' side: who typed when, from the starting and stopping news of the room
export class Peers{
  constructor(){this.m=new Map()}
  hear(id,on,now){if(on)this.m.set(id,now); else this.m.delete(id)}
  typing(id,now){const t=this.m.get(id); if(t===undefined)return false; if(now-t>=EXPIRE){this.m.delete(id); return false} return true}
  drop(id){this.m.delete(id)}
  clear(){this.m.clear()}
}
