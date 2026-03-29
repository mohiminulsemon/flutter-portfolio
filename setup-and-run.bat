@echo off
title Portfolio - Setup & Run
color 0A

echo.
echo  =============================================
echo   Mohiminul Islam - Portfolio Setup
echo  =============================================
echo.

:: Check if node is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo  [ERROR] Node.js is not installed!
    echo  Please install it from https://nodejs.org
    pause
    exit /b 1
)

echo  [1/3] Node.js found: & node --version
echo.

:: Delete old Linux node_modules if exists
if exist "node_modules" (
    echo  [2/3] Removing old node_modules...
    rmdir /s /q node_modules
    echo  Done.
) else (
    echo  [2/3] No old node_modules found. Skipping.
)
echo.

:: Install dependencies fresh
echo  [3/3] Installing dependencies (npm install)...
echo  This may take 1-2 minutes...
echo.
call npm install
if %errorlevel% neq 0 (
    echo.
    echo  [ERROR] npm install failed. Check the error above.
    pause
    exit /b 1
)

echo.
echo  =============================================
echo   Setup Complete! Starting dev server...
echo  =============================================
echo.
echo  The app will open at: http://localhost:5173
echo  Press Ctrl+C to stop the server.
echo.

:: Start dev server
call npm run dev
pause
