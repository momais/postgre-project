@echo off
echo Starting Client Management System with Neon Database...
echo.

echo Killing any existing Node.js processes...
taskkill /f /im node.exe >nul 2>&1

echo Starting Backend Server on port 5000...
start "Backend Server" cmd /k "cd server && node port5000-server.js"

echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo Starting Frontend...
start "Frontend" cmd /k "npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Test URLs:
echo - http://localhost:5000/test
echo - http://localhost:5000/clients
echo - http://localhost:5000/api/clients
echo.
echo If you still get connection errors, try:
echo 1. Open http://localhost:5000/test in your browser
echo 2. Check if Windows Firewall is blocking the connection
echo 3. Try running as Administrator
echo 4. Try a different browser
echo.
echo Press any key to close this window...
pause >nul
