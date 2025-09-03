# Client Management Backend Server

This is the backend server for the client management system built with Express.js and PostgreSQL (Neon).

## Features

- **CRUD Operations**: Create, Read, Update, Delete clients
- **Search Functionality**: Search clients by name, email, job, or role
- **Neon PostgreSQL Database**: Cloud-hosted database with automatic scaling
- **RESTful API**: Clean API endpoints
- **CORS Enabled**: Frontend integration ready

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Neon Database Setup
- Your Neon database is already configured
- Connection string: `postgresql://neondb_owner:npg_S7Ve6hinJuaj@ep-cool-rain-a1ik7jxc-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require`

### 3. Environment Variables
Create a `.env` file in the server directory:
```env
DATABASE_URL=postgresql://neondb_owner:npg_S7Ve6hinJuaj@ep-cool-rain-a1ik7jxc-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
PORT=5000
```

### 4. Setup Database Tables
Run the setup script in your Neon database:
```bash
# Connect to Neon database
psql 'postgresql://neondb_owner:npg_S7Ve6hinJuaj@ep-cool-rain-a1ik7jxc-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'

# Run the setup script
\i setup-neon-db.sql
```

### 5. Run the Server
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

## API Endpoints

### Clients
- `GET /api/clients` - Get all clients
- `GET /api/clients/:id` - Get client by ID
- `POST /api/clients` - Create new client
- `PUT /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client
- `GET /api/clients/search/:query` - Search clients

### Request Body Example
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "job": "Software Engineer",
  "role": "Developer",
  "status": "Active"
}
```

## Database Schema

The `clients` table includes:
- `id` (SERIAL PRIMARY KEY)
- `name` (VARCHAR)
- `email` (VARCHAR, UNIQUE)
- `job` (VARCHAR)
- `role` (VARCHAR)
- `status` (VARCHAR)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Frontend Integration

The server is configured with CORS to work with the React frontend. Make sure to update the frontend API calls to use the correct server URL (default: `http://localhost:5000`).
