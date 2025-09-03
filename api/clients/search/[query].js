const { Pool } = require('pg');

// PostgreSQL connection - Neon Database
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Search clients
export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    try {
      const { query } = req.query;
      const searchQuery = `%${query}%`;
      
      const { rows } = await pool.query(
        `SELECT * FROM clients 
         WHERE name ILIKE $1 OR email ILIKE $1 OR job ILIKE $1 OR role ILIKE $1 
         ORDER BY created_at DESC`,
        [searchQuery]
      );
      
      res.status(200).json(rows);
    } catch (err) {
      console.error('Error searching clients:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
