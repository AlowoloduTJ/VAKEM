@echo off
REM VAKEM Logistics - Database Backup Script (Windows)

set BACKUP_DIR=.\database\backups
set TIMESTAMP=%date:~-4,4%%date:~-7,2%%date:~-10,2%_%time:~0,2%%time:~3,2%%time:~6,2%
set TIMESTAMP=%TIMESTAMP: =0%

REM Create backup directory if it doesn't exist
if not exist "%BACKUP_DIR%" mkdir "%BACKUP_DIR%"

echo Starting database backup...

REM PostgreSQL backup
if "%DB_TYPE%"=="postgres" (
    set BACKUP_FILE=%BACKUP_DIR%\backup_%DB_NAME%_%TIMESTAMP%.sql
    set PGPASSWORD=%DB_PASSWORD%
    pg_dump -h %DB_HOST% -p %DB_PORT% -U %DB_USER% -d %DB_NAME% > "%BACKUP_FILE%"
    
    if errorlevel 1 (
        echo Backup failed!
        exit /b 1
    )
    
    echo Backup completed: %BACKUP_FILE%
) else if "%DB_TYPE%"=="mysql" (
    set BACKUP_FILE=%BACKUP_DIR%\backup_%DB_NAME%_%TIMESTAMP%.sql
    mysqldump -h %DB_HOST% -P %DB_PORT% -u %DB_USER% -p%DB_PASSWORD% %DB_NAME% > "%BACKUP_FILE%"
    
    if errorlevel 1 (
        echo Backup failed!
        exit /b 1
    )
    
    echo Backup completed: %BACKUP_FILE%
) else (
    echo Unsupported database type: %DB_TYPE%
    exit /b 1
)

echo Backup process completed successfully.
