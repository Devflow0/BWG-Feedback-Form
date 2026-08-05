import { createClient } from '@libsql/client';

const db = createClient({
  url: process.env.TURSO_DATABASE_URL || 'file:./data/feedback.db',
  authToken: process.env.TURSO_AUTH_TOKEN,
});

// Initialize tables asynchronously
async function initDb() {
  try {
    await db.executeMultiple(`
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
        has_issue INTEGER DEFAULT 0,
        issue_details TEXT,
        comments TEXT,
        guest_name TEXT,
        guest_email TEXT,
        status TEXT DEFAULT 'New',
        ip_address TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const addColumn = async (query: string) => {
      try {
        await db.execute(query);
      } catch (e) {
        // Column likely already exists
      }
    };

    // Keep these for backwards compatibility with existing local sqlite files
    await addColumn(`ALTER TABLE feedback ADD COLUMN staff_rating INTEGER;`);
    await addColumn(`ALTER TABLE feedback ADD COLUMN room_rating INTEGER;`);
    await addColumn(`ALTER TABLE feedback ADD COLUMN food_rating INTEGER;`);
    await addColumn(`ALTER TABLE feedback ADD COLUMN value_rating INTEGER;`);
    await addColumn(`ALTER TABLE feedback ADD COLUMN has_issue INTEGER DEFAULT 0;`);
    await addColumn(`ALTER TABLE feedback ADD COLUMN issue_details TEXT;`);
  } catch (err) {
    console.error('Failed to initialize database tables:', err);
  }
}

// Export initialization promise so API routes can wait for it on cold start
export const dbReady = initDb().catch(console.error);

export default db;
