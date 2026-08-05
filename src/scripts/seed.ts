import db from '../lib/db';
import bcrypt from 'bcrypt';

async function seed() {
  console.log('Seeding database...');

  const users = [
    {
      name: 'Brand & Communications',
      email: 'brandandcomms@feedback.local',
      password: 'BWG_Brand2026!',
      role: 'brandandcomms',
    },
    {
      name: 'HR',
      email: 'hr@feedback.local',
      password: 'BWG_HR2026!',
      role: 'hr',
    },
    {
      name: 'Executive',
      email: 'executives@feedback.local',
      password: 'BWG_Exec2026!',
      role: 'executives',
    },
  ];

  const insertUser = db.prepare(`
    INSERT OR IGNORE INTO users (name, email, password_hash, role)
    VALUES (@name, @email, @password_hash, @role)
  `);

  for (const user of users) {
    const hash = await bcrypt.hash(user.password, 10);
    insertUser.run({
      name: user.name,
      email: user.email,
      password_hash: hash,
      role: user.role,
    });
    console.log(`Seeded user: ${user.email}`);
  }

  console.log('Database seeded successfully.');
}

seed().catch(console.error);
