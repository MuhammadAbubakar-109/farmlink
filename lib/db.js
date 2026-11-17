import sqlite3 from "sqlite3";

export function connectDB() {
  return new sqlite3.Database("./database.db");
}