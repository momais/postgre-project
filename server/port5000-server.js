const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();
const config = require('./config');

const app = express();
const PORT = config.PORT;

// Middleware
app.use(cors({
  origin: config.CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());

// PostgreSQL connection - Neon Database
const pool = new Pool({
  connectionString: config.DATABASE_URL,
  ssl: {
    rejectUnauthorized: config.SSL_REJECT_UNAUTHORIZED
  }
});

// Test database connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('✅ Database connected successfully');
  }
});

// Create clients table if it doesn't exist
const createTableQuery = `
  CREATE TABLE IF NOT EXISTS clients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    job VARCHAR(100) NOT NULL,
    role VARCHAR(100) NOT NULL,
    status VARCHAR(20) DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;

pool.query(createTableQuery, (err, res) => {
  if (err) {
    console.error('Error creating table:', err);
  } else {
    console.log('✅ Clients table ready');
  }
});

// Routes

// GET all clients (both /clients and /api/clients)
app.get('/clients', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM clients ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching clients:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/clients', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM clients ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching clients:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST new client
app.post('/api/clients', async (req, res) => {
  try {
    const { name, email, job, role, status } = req.body;
    
    if (!name || !email || !job || !role) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    
    const { rows } = await pool.query(
      'INSERT INTO clients (name, email, job, role, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, email, job, role, status || 'Active']
    );
    
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    console.error('Error creating client:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT update client
app.put('/api/clients/:id', async (req, res) => {
  try {
    const { id } = req.params;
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
    
    res.json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    console.error('Error updating client:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE client
app.delete('/api/clients/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query('DELETE FROM clients WHERE id = $1 RETURNING *', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Client not found' });
    }
    
    res.json({ message: 'Client deleted successfully' });
  } catch (err) {
    console.error('Error deleting client:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Search clients
app.get('/api/clients/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const searchQuery = `%${query}%`;
    
    const { rows } = await pool.query(
      `SELECT * FROM clients 
       WHERE name ILIKE $1 OR email ILIKE $1 OR job ILIKE $1 OR role ILIKE $1 
       ORDER BY created_at DESC`,
      [searchQuery]
    );
    
    res.json(rows);
  } catch (err) {
    console.error('Error searching clients:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is working!', timestamp: new Date().toISOString() });
});

app.get('/test', (req, res) => {
  res.json({ message: 'Server is working!', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Server accessible at http://localhost:${PORT}`);
  console.log(`📊 API endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/clients`);
  console.log(`   GET  http://localhost:${PORT}/api/clients`);
  console.log(`   POST http://localhost:${PORT}/api/clients`);
  console.log(`   GET  http://localhost:${PORT}/test`);
  console.log(`   GET  http://localhost:${PORT}/api/test`);
});
