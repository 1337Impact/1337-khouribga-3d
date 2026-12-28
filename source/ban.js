// Who may not come in. The table ban in the database of the wallets holds the list, and every room reads it again every few seconds, so a ban needs no deploy. Add one: INSERT OR IGNORE INTO ban (who) VALUES ('NAME'). Take it back: DELETE FROM ban WHERE who='NAME' OR why='NAME'.
// who: a login, or the hash of a browser like in bank.js. You only ever write logins. As soon as somebody comes with one, the room adds the hash of that browser, so a new name does not help. why: the login a hash belongs to.
// This stops a browser and not a person. Another computer or an empty browser gets in again.
export const EVERY=5e3, TABLE='CREATE TABLE IF NOT EXISTS ban (who TEXT PRIMARY KEY COLLATE NOCASE, why TEXT COLLATE NOCASE)';
const ID=/^b:[0-9a-f]{32}$/, key=n=>String(n??'').normalize('NFC').trim().toLowerCase();
export class Bans{
  constructor(db){this.db=db; this.t=-Infinity; this.ids=new Set(); this.names=new Map()}
  get any(){return this.ids.size+this.names.size>0}
  due(now){return !!this.db&&now-this.t>=EVERY}
  // without the database the last list stays, and nobody waits for it
  async read(now){if(!this.db)return; this.t=now; const ask=()=>this.db.prepare('SELECT who FROM ban').all();
    try{const {results}=await ask().catch(async e=>{if(!/no such table/i.test(e.message))throw e; await this.db.prepare(TABLE).run(); return ask()}), ids=new Set(), names=new Map(); for(const {who} of results)if(ID.test(who))ids.add(who); else if(key(who))names.set(key(who),who); this.ids=ids; this.names=names}catch(e){console.error('bans',e.message)}}
  // is this browser banned, or one of these names? a banned name takes the browser with it
  hit(id,...names){const why=names.map(n=>this.names.get(key(n))).find(Boolean); if(why&&id&&!this.ids.has(id)){this.ids.add(id); this.keep(id,why)} return !!why||this.ids.has(id)}
  // only while the name still stands there, or a ban that you just took back would come again
  async keep(id,why){try{await this.db.prepare('INSERT OR IGNORE INTO ban (who,why) SELECT ?1,?2 WHERE EXISTS (SELECT 1 FROM ban WHERE who=?2)').bind(id,why).run()}catch(e){console.error('ban',e.message)}}
}
