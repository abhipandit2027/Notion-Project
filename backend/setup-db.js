require('dotenv').config();
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

async function setupDatabase() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
  });

  try {
    console.log('Connecting to database...');
    
    // Read and execute schema
    const schemaSQL = fs.readFileSync(path.join(__dirname, 'src/db/schema.sql'), 'utf8');
    
    console.log('Creating tables...');
    await pool.query(schemaSQL);
    
    console.log('✅ Database setup complete!');
    
    // Verify the setup
    const result = await pool.query('SELECT name, remaining_seats FROM events');
    console.log('Events in database:', result.rows);
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
  } finally {
    await pool.end();
  }
}

setupDatabase();