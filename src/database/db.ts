import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("myAppDB.db");

export const initDB = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT,
      address TEXT,
      avatarUrl TEXT,
      description TEXT
    );
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      authorName TEXT,
      title TEXT,
      detail TEXT,
      date TEXT
    );
  `);
  try {
    db.runSync(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      ["Alice", "test@mail.com", "○○○○"]
    );

    const dateStr = "24/03/2026";
    for (let i = 0; i < 3; i++) {
      db.runSync(
        "INSERT INTO posts (authorName, title, detail, date) VALUES (?, ?, ?, ?)",
        ["Alice", "This is test content.", "This is test content.", dateStr]
      );
    }
  } catch (e) {
  }

  console.log("Database initialized & Seeded");
};

export default db;