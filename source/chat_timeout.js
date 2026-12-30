// Per room, keyed by a digest of the browser identifier. No names or chat text.
const FIRST=30_000, MAX_STEP=3_600_000, RESET=86_400_000;

export class ChatTimeouts {
  constructor(sql){
    this.sql=sql;
    sql.exec('CREATE TABLE IF NOT EXISTS chat_timeouts (visitor TEXT PRIMARY KEY, until_ms INTEGER NOT NULL, step_ms INTEGER NOT NULL)');
    sql.exec('CREATE INDEX IF NOT EXISTS chat_expiry ON chat_timeouts(until_ms)');
  }

  // Synchronous room SQL keeps concurrent tabs from overwriting each other's strikes.
  review(visitor,blocked,sent,now){
    const [row]=this.sql.exec('SELECT until_ms, step_ms FROM chat_timeouts WHERE visitor = ?',visitor);
    let until=row?.until_ms??0;
    if(blocked){
      const step=row&&until+RESET>now?Math.min(MAX_STEP,row.step_ms*2):FIRST;
      until=Math.max(now,until)+step;
      this.sql.exec('INSERT OR REPLACE INTO chat_timeouts VALUES (?, ?, ?)',visitor,until,step);
      this.sql.exec('DELETE FROM chat_timeouts WHERE until_ms <= ?',now-RESET);
    }
    // A message sent during a timeout stays suppressed even if Jev replies after expiry.
    if(until<=sent)return '';
    const seconds=Math.ceil((until-now)/1000);
    if(seconds<=0)return 'Message sent during timeout. You can chat again now.';
    const wait=seconds<60?seconds+'s':Math.floor(seconds/60)+'m '+seconds%60+'s';
    return (blocked?'Message blocked. ':'')+'Chat timed out for '+wait+'.';
  }
}
