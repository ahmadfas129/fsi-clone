import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database', 'fsi.db');

let db: Database.Database | null = null;

export function getDb() {
  if (!db) {
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
  }
  return db;
}

export function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}

// User operations
export function getUserByEmail(email: string) {
  const db = getDb();
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  return stmt.get(email);
}

export function createUser(email: string, password: string, name?: string) {
  const db = getDb();
  const stmt = db.prepare(
    'INSERT INTO users (email, password, name) VALUES (?, ?, ?)'
  );
  const result = stmt.run(email, password, name || null);
  return result.lastInsertRowid;
}

export function getUserById(id: number) {
  const db = getDb();
  const stmt = db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?');
  return stmt.get(id);
}

// Country operations
export function getAllCountries() {
  const db = getDb();
  const stmt = db.prepare('SELECT * FROM countries ORDER BY rank ASC');
  return stmt.all();
}

export function getCountryByCode(code: string) {
  const db = getDb();
  const stmt = db.prepare('SELECT * FROM countries WHERE code = ?');
  return stmt.get(code);
}

export function getCountryIndicators(countryId: number) {
  const db = getDb();
  const stmt = db.prepare(
    'SELECT * FROM country_indicators WHERE country_id = ?'
  );
  return stmt.all(countryId);
}

// News operations
export function getAllNews(limit = 10) {
  const db = getDb();
  const stmt = db.prepare(
    'SELECT * FROM news ORDER BY published_at DESC LIMIT ?'
  );
  return stmt.all(limit);
}

export function getNewsById(id: number) {
  const db = getDb();
  const stmt = db.prepare('SELECT * FROM news WHERE id = ?');
  return stmt.get(id);
}
