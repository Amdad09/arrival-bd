@echo off
cd /d "%~dp0"
echo Installing ArriveBD dependencies...
call npm install
if errorlevel 1 (
  echo Installation failed. Please make sure Node.js is installed.
  pause
  exit /b 1
)
echo Starting ArriveBD...
call npm run dev
pause
