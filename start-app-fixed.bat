@echo off
echo Starting Client Management System with Neon Database...
echo.

echo Starting Backend Server on port 3001...
start "Backend Server" cmd /k "cd server && node server.js"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend...
start "Frontend" cmd /k "npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:3001
echo Frontend: http://localhost:3000
echo.
echo Press any key to close this window...
pause > nul
