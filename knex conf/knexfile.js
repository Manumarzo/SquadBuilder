module.exports = {
  client: 'sqlite3',
  connection: {
    filename: 'SquadDB.db' 
  },
  useNullAsDefault: true, 
  pool: {
    afterCreate: (conn, done) => {
      //attivo il controllo sui vincoli di chiave esterna, perchè non lo sono di default in sqlite3
      conn.run('PRAGMA foreign_keys = ON;', done);
    }
  }
};
