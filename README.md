# Client Management System

A full-stack client management application built with React, Express.js, and PostgreSQL.

## Features

- **Modern UI**: Clean, responsive design with Tailwind CSS and DaisyUI
- **CRUD Operations**: Create, Read, Update, Delete clients
- **Real-time Search**: Search clients by name, email, job, or role
- **Status Management**: Track client status (Active, Inactive, Pending)
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Theme**: Professional black background theme

## Tech Stack

### Frontend
- React.js with Hooks
- Tailwind CSS for styling
- DaisyUI for UI components
- Responsive design

### Backend
- Node.js with Express.js
- PostgreSQL database
- RESTful API
- CORS enabled for frontend integration

## Project Structure

```
my-react-app/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation with search and add button
│   │   ├── ClientTable.jsx     # Client data table with actions
│   │   └── ClientForm.jsx      # Add/Edit client form
│   ├── services/
│   │   └── api.js              # API service for backend communication
│   ├── App.jsx                 # Main application component
│   └── App.css                 # Application styles
├── server/
│   ├── server.js               # Express.js server with API endpoints
│   ├── config.js               # Database configuration
│   ├── package.json            # Backend dependencies
│   ├── setup-db.sql            # Database setup script
│   └── README.md               # Backend documentation
├── start-app.bat               # Windows startup script
└── README.md                   # This file
```

## Quick Start

### Option 1: Use the Startup Script (Windows)
1. Double-click `start-app.bat`
2. Wait for both servers to start
3. Open http://localhost:3000 in your browser

### Option 2: Manual Setup

#### 1. Install Frontend Dependencies
```bash
npm install
```

#### 2. Setup Backend
```bash
cd server
npm install
```

#### 3. Setup PostgreSQL Database
- Install PostgreSQL on your system
- Create a database named `client_management`
- Run the setup script: `psql -d client_management -f setup-db.sql`

#### 4. Configure Database Connection
Create a `.env` file in the server directory:
```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=client_management
DB_PASSWORD=your_password
DB_PORT=5432
PORT=5000
```

#### 5. Start Backend Server
```bash
cd server
npm run dev
```

#### 6. Start Frontend
```bash
npm start
```

## Usage

### Adding a Client
1. Click the "Add Client" button in the navbar
2. Fill in the required fields (Name, Email, Job, Role)
3. Select a status (Active, Inactive, Pending)
4. Click "Add Client"

### Editing a Client
1. Click the "Update" button in the client table
2. Modify the client information
3. Click "Update Client"

### Deleting a Client
1. Click the "Delete" button in the client table
2. Confirm the deletion

### Searching Clients
1. Use the search bar in the navbar
2. Search by name, email, job, or role
3. Results update in real-time

## API Endpoints

- `GET /api/clients` - Get all clients
- `GET /api/clients/:id` - Get client by ID
- `POST /api/clients` - Create new client
- `PUT /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client
- `GET /api/clients/search/:query` - Search clients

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

## Troubleshooting

### Backend Connection Issues
- Ensure PostgreSQL is running
- Check database credentials in `.env` file
- Verify database `client_management` exists

### Frontend Issues
- Check if backend is running on port 5000
- Clear browser cache
- Check browser console for errors

### Database Issues
- Run `setup-db.sql` script
- Check PostgreSQL service status
- Verify user permissions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.
