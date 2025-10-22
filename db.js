import sqlite3 from 'sqlite3';
sqlite3.verbose();

const db = new sqlite3.Database('./alunos.db');

// Cria tabela ao iniciar
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS alunos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    serie TEXT,
    idade INTEGER,
    matematica REAL,
    geografia REAL,
    historia REAL,
    mediaGeral REAL
  )`);
});

export default db;
