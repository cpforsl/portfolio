@echo off
cd /d "%~dp0"

REM Launch server+client (concurrently) in a new window and keep it open
start "Portfolio Dev" cmd /k "npm run dev"

REM Give Vite a moment to boot (adjust if needed)
timeout /t 4 /nobreak >nul

REM Open your default browser to the client
start "" http://localhost:5173/

REM (optional) keep this launcher window open so you can run it again
REM comment the next line out if you want it to close immediately
pause
