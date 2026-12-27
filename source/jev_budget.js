// One rolling request ledger for all rooms in a deployment. Only admitted
// requests consume budget, even when several browsers share a campus IP.
const MINUTE=60_000, HOUR=60*MINUTE;

export class JevBudget {
  constructor(sql){
    this.sql=sql;
    sql.exec('CREATE TABLE IF NOT EXISTS requests (browser TEXT, network TEXT, at_ms INTEGER)');
    sql.exec('CREATE INDEX IF NOT EXISTS by_browser ON requests(browser,at_ms)');
    sql.exec('CREATE INDEX IF NOT EXISTS by_network ON requests(network,at_ms)');
    sql.exec('CREATE INDEX IF NOT EXISTS by_time ON requests(at_ms)');
  }
  reserve(browser,network,now){
    this.sql.exec('DELETE FROM requests WHERE at_ms <= ?',now-HOUR);
    for(const [column,id,minute,hour] of [['browser',browser,12,120],['network',network,60,600]]){
      const [row]=this.sql.exec(`SELECT count(*) AS total, sum(at_ms > ?) AS recent FROM requests WHERE ${column} = ?`,now-MINUTE,id);
      if(row.total>=hour||row.recent>=minute)return false;
    }
    this.sql.exec('INSERT INTO requests VALUES (?,?,?)',browser,network,now);
    return true;
  }
}
