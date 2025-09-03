-- Neon Database Setup Script - Updated for existing table structure
-- Run this script in your Neon PostgreSQL database

-- Drop existing table if it has wrong structure
DROP TABLE IF EXISTS clients CASCADE;

-- Create clients table with correct structure
CREATE TABLE clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  job VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  status VARCHAR(20) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for better search performance
CREATE INDEX idx_clients_search ON clients USING gin(
  to_tsvector('english', name || ' ' || email || ' ' || job || ' ' || role)
);

-- Insert sample data
INSERT INTO clients (name, email, job, role, status) VALUES
  ('John Doe', 'john@example.com', 'Software Engineer', 'Developer', 'Active'),
  ('Jane Smith', 'jane@example.com', 'Product Manager', 'Manager', 'Active'),
  ('Bob Johnson', 'bob@example.com', 'UI Designer', 'Designer', 'Inactive'),
  ('Alice Brown', 'alice@example.com', 'Marketing Specialist', 'Specialist', 'Pending');

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_clients_updated_at 
    BEFORE UPDATE ON clients 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Grant permissions to your Neon user
GRANT ALL PRIVILEGES ON TABLE clients TO neondb_owner;
GRANT USAGE, SELECT ON SEQUENCE clients_id_seq TO neondb_owner;
