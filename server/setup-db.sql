-- Client Management Database Setup
-- Run this script in your PostgreSQL database

-- Create database (run this as superuser)
-- CREATE DATABASE client_management;

-- Connect to the client_management database first, then run:

-- Create clients table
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

-- Create index for better search performance
CREATE INDEX IF NOT EXISTS idx_clients_search ON clients USING gin(to_tsvector('english', name || ' ' || email || ' ' || job || ' ' || role));

-- Insert sample data (optional)
INSERT INTO clients (name, email, job, role, status) VALUES
  ('John Doe', 'john@example.com', 'Software Engineer', 'Developer', 'Active'),
  ('Jane Smith', 'jane@example.com', 'Product Manager', 'Manager', 'Active'),
  ('Bob Johnson', 'bob@example.com', 'UI Designer', 'Designer', 'Inactive'),
  ('Alice Brown', 'alice@example.com', 'Marketing Specialist', 'Specialist', 'Pending')
ON CONFLICT (email) DO NOTHING;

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

-- Grant permissions (adjust as needed)
-- GRANT ALL PRIVILEGES ON TABLE clients TO your_user;
-- GRANT USAGE, SELECT ON SEQUENCE clients_id_seq TO your_user;
