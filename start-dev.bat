@echo off
echo Starting Retail Media Creative Tool - Development Mode
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if MongoDB is running (optional check)
echo Checking MongoDB connection...
echo NOTE: Make sure MongoDB is running on localhost:27017
echo.

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
)

if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    call npm run install:all
    cd ..
)

REM Start backend services
echo Starting backend services...
start "Backend Services" cmd /k "cd backend && npm run start:all"

REM Wait a bit for services to start
timeout /t 5 /nobreak >nul

REM Start frontend
echo Starting frontend...
start "Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo Development servers started!
echo ========================================
echo Frontend: http://localhost:5173
echo Backend Services:
echo   - Project API: http://localhost:3001
echo   - Asset API: http://localhost:3000
echo   - Validation API: http://localhost:3002
echo   - AI Core: http://localhost:3003
echo   - Rendering API: http://localhost:3004
echo   - Publishing API: http://localhost:3005
echo   - Analytics API: http://localhost:3006
echo ========================================
echo.
echo Press any key to exit...
pause >nul

