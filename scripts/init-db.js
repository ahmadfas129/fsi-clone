const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../database/fsi.db');
const schemaPath = path.join(__dirname, '../database/schema.sql');

// Ensure database directory exists
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Read schema file
const schema = fs.readFileSync(schemaPath, 'utf-8');

// Create database and execute schema
const db = new Database(dbPath);

try {
  // Execute schema (split by semicolon for multiple statements)
  db.exec(schema);
  console.log('✅ Database initialized successfully!');
  console.log('📁 Database location:', dbPath);
} catch (error) {
  console.error('❌ Error initializing database:', error);
  process.exit(1);
} finally {
  db.close();
}
