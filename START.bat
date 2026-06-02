@echo off
title Girls Hostel - Local Server
cd /d "%~dp0"

where php >nul 2>&1
if errorlevel 1 (
    echo PHP not found. Install: winget install PHP.PHP.8.3
    pause
    exit /b 1
)

echo Installing database...
php api\install.php >nul 2>&1

echo.
echo ========================================
echo   Girls Hostel is running!
echo   Open in browser:  http://localhost:8080
echo   Press Ctrl+C to stop
echo ========================================
echo.

start "" "http://localhost:8080/index.html"
php -S localhost:8080 -t "%CD%"
pause
