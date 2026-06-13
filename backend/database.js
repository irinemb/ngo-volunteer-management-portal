const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("Connected to SQLite Database");
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS volunteers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      mobile TEXT,
      city TEXT,
      skills TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      eventName TEXT,
      description TEXT,
      date TEXT,
      location TEXT,
      requiredVolunteers INTEGER,
      joinedVolunteers INTEGER DEFAULT 0,
      status TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS registrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      volunteerId INTEGER,
      eventId INTEGER
    )
  `);
});

module.exports = db;