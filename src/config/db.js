const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

pool.query(`
  CREATE TABLE IF NOT EXISTS vehicles (
    id SERIAL PRIMARY KEY,
    marca VARCHAR(100) NOT NULL,
    localidad VARCHAR(100) NOT NULL,
    aspirante VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
  )
`)
  .then(() => console.log('DB connected and table ready ✅'))
  .catch(err => console.error('DB error:', err.message));

module.exports = pool;