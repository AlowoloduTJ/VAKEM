@echo off
REM VAKEM Logistics - Setup Script (Windows)

echo =========================================
echo VAKEM Logistics Setup
echo =========================================

REM Check Node.js
where node >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js is not installed!
    echo Please install Node.js v16 or higher from https://nodejs.org
    exit /b 1
)

echo Node.js version:
node -v

REM Check npm
where npm >nul 2>&1
if errorlevel 1 (
    echo Error: npm is not installed!
    exit /b 1
)

echo npm version:
npm -v

REM Install server dependencies
echo.
echo Installing server dependencies...
cd /d "%~dp0..\server"
if not exist .env (
    echo Creating .env file from .env.example...
    copy .env.example .env
    echo Please configure .env file with your settings
)

call npm install
if errorlevel 1 (
    echo Error: Failed to install server dependencies
    exit /b 1
)

echo Server dependencies installed

REM Install client dependencies
echo.
echo Installing client dependencies...
cd /d "%~dp0..\client"
if not exist .env (
    echo Creating .env file from .env.example...
    copy .env.example .env
)

call npm install
if errorlevel 1 (
    echo Error: Failed to install client dependencies
    exit /b 1
)

echo Client dependencies installed

REM Create necessary directories
echo.
echo Creating necessary directories...
cd /d "%~dp0.."
if not exist "database\backups" mkdir "database\backups"
if not exist "uploads\documents" mkdir "uploads\documents"
if not exist "uploads\receipts" mkdir "uploads\receipts"
if not exist "uploads\employee-docs" mkdir "uploads\employee-docs"
if not exist "logs\access" mkdir "logs\access"
if not exist "logs\error" mkdir "logs\error"
if not exist "logs\audit" mkdir "logs\audit"

echo Directories created

REM Run database migrations
echo.
set /p RUN_MIGRATIONS="Run database migrations? (y/n): "
if /i "%RUN_MIGRATIONS%"=="y" (
    cd /d "%~dp0..\server"
    call npm run migrate
    if not errorlevel 1 (
        echo Database migrations completed
        
        set /p SEED_DATA="Seed initial data? (y/n): "
        if /i "%SEED_DATA%"=="y" (
            call npm run seed
            if not errorlevel 1 (
                echo Database seeded
            )
        )
    ) else (
        echo Database migrations failed. Please check your database configuration.
    )
    cd /d "%~dp0.."
)

echo.
echo =========================================
echo Setup completed!
echo =========================================
echo.
echo Next steps:
echo 1. Configure .env files in server\ and client\ directories
echo 2. Ensure database is running and accessible
echo 3. Start the server: scripts\start-server.bat
echo 4. Start the client: cd client ^&^& npm start
echo.
