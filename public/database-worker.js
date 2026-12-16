/* global importScripts, initSqlJs */
importScripts('/sql/sql-wasm-browser.js');
self.onmessage = async ({ data }) => {
  try {
    const SQL = await initSqlJs({ locateFile: () => '/sql/sql-wasm-browser.wasm' });
    const db = new SQL.Database(new Uint8Array(data.buffer));
    db.run('PRAGMA trusted_schema=OFF');
    db.run('PRAGMA query_only=ON');
    const q = data.query.trim().replace(/;$/, '');
    if (!/^select\s/i.test(q) || q.includes(';')) throw Error('Only one SELECT is allowed.');
    const tables = db.exec("SELECT name FROM sqlite_master WHERE type='table'");
    const rows = db.exec('SELECT * FROM (' + q + '\n) LIMIT 1000');
    self.postMessage({ tables, rows });
    db.close();
  } catch (e) {
    self.postMessage({ error: String(e) });
  }
};
