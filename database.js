// database.js
// Sets up a local SQLite database file (users.db) and creates the users table
// if it doesn't already exist. Using SQLite keeps this demo dependency-free
// (no external DB server needed) but the SQL below is standard and will work
// almost unchanged against MySQL/Postgres if you swap the driver later.

const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'users.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

module.exports = db;
