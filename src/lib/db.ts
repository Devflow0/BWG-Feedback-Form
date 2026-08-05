import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Ensure the data directory exists
const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(path.join(dataDir, 'feedback.db'));

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    property TEXT NOT NULL,
    rating INTEGER NOT NULL,
    staff_rating INTEGER,
    room_rating INTEGER,
    food_rating INTEGER,
    value_rating INTEGER,
    comments TEXT,
    guest_name TEXT,
    guest_email TEXT,
    status TEXT DEFAULT 'New',
    ip_address TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const addColumn = (query: string) => {
  try {
    db.exec(query);
  } catch (e) {
    // Column likely already exists
  }
};

addColumn(`ALTER TABLE feedback ADD COLUMN staff_rating INTEGER;`);
addColumn(`ALTER TABLE feedback ADD COLUMN room_rating INTEGER;`);
addColumn(`ALTER TABLE feedback ADD COLUMN food_rating INTEGER;`);
addColumn(`ALTER TABLE feedback ADD COLUMN value_rating INTEGER;`);
addColumn(`ALTER TABLE feedback ADD COLUMN has_issue INTEGER DEFAULT 0;`);
addColumn(`ALTER TABLE feedback ADD COLUMN issue_details TEXT;`);

export default db;
