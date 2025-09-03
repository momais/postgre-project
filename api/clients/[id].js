const { Pool } = require('pg');

// PostgreSQL connection - Neon Database
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// GET, PUT, DELETE client by ID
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

  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const { rows } = await pool.query('SELECT * FROM clients WHERE id = $1', [id]);
      
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Client not found' });
      }
      
      res.status(200).json(rows[0]);
    } catch (err) {
      console.error('Error fetching client:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  } else if (req.method === 'PUT') {
    try {
      const { name, email, job, role, status } = req.body;
      
      if (!name || !email || !job || !role) {
        return res.status(400).json({ error: 'All fields are required' });
      }
      
      const { rows } = await pool.query(
        'UPDATE clients SET name = $1, email = $2, job = $3, role = $4, status = $5, updated_at = CURRENT_TIMESTAMP WHERE id = $6 RETURNING *',
        [name, email, job, role, status, id]
      );
      
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Client not found' });
      }
      
      res.status(200).json(rows[0]);
    } catch (err) {
      if (err.code === '23505') {
        return res.status(400).json({ error: 'Email already exists' });
      }
      console.error('Error updating client:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  } else if (req.method === 'DELETE') {
    try {
      const { rows } = await pool.query('DELETE FROM clients WHERE id = $1 RETURNING *', [id]);
      
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Client not found' });
      }
      
      res.status(200).json({ message: 'Client deleted successfully' });
    } catch (err) {
      console.error('Error deleting client:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
