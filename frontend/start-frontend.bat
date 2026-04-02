@echo off
echo ========================================
echo Starting Medicare Frontend
echo ========================================
echo.
echo Checking if Node.js is installed...
call node --version
if errorlevel 1 (
    echo Node.js is not installed or not in PATH
    pause
    exit /b 1
)
echo.
echo Installing dependencies...
call npm install
if errorlevel 1 (
    echo npm install failed!
    pause
    exit /b 1
)
echo.
echo Starting development server...
echo Frontend will run on http://localhost:5173
echo.
call npm run dev
