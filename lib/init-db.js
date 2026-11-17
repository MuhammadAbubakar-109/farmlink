import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./database.db");

db.serialize(() => {
  // PRODUCTS TABLE
  db.run(`
    CREATE TABLE IF NOT EXISTS PRODUCTS (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price REAL,
      category TEXT,
      image_url TEXT,
      location TEXT
    )
  `);

  // FARMS TABLE
  db.run(`
    CREATE TABLE IF NOT EXISTS FARMS (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      size TEXT,
      soil_health TEXT,
      location TEXT
    )
  `);

  // INSIGHTS TABLE
  db.run(`
    CREATE TABLE IF NOT EXISTS INSIGHTS (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      severity TEXT
    )
  `);

  console.log("✅ Database initialized");
});

db.close();