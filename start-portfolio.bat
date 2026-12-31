@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo   Sandun Thiwanka Portfolio - Dev Launcher
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js was not found in PATH.
    echo Please install Node.js ^(LTS^) from https://nodejs.org/ and try again.
    pause
    exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
    echo [ERROR] npm was not found in PATH.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo [1/2] Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo.
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
    echo.
) else (
    echo [1/2] Dependencies already installed.
    echo.
)

echo [2/2] Starting Vite dev server and opening browser...
echo Press Ctrl+C to stop the server.
echo.
call npm run dev -- --open

if errorlevel 1 (
    echo.
    echo [ERROR] Dev server exited with an error.
    pause
    exit /b 1
)

endlocal
