@echo off
REM Starts all 3 services in separate windows (run setup steps from README first)
start "PhishX ML (Flask)" cmd /k "cd /d %~dp0ml-service && python App.py"
start "PhishX Server (Node)" cmd /k "cd /d %~dp0server && npm start"
start "PhishX Client (Vite)" cmd /k "cd /d %~dp0client && npm run dev"
echo Open http://localhost:5173
