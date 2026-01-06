@echo off
REM VAKEM Logistics - Start Server Script (Windows)

echo Starting VAKEM Logistics Server...

REM Navigate to server directory
cd /d "%~dp0..\server"
if errorlevel 1 (
    echo Error: Could not navigate to server directory
    exit /b 1
)

REM Check if .env exists
if not exist .env (
    echo Error: .env file not found!
    echo Please copy .env.example to .env and configure it.
    exit /b 1
)

REM Check if node_modules exists
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)

REM Start the server
if "%1"=="dev" (
    echo Starting in development mode...
    call npm run dev
) else (
    echo Starting in production mode...
    call npm start
)
