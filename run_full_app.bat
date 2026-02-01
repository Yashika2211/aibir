@echo off
echo ========================================
echo    AIBIR - Full Application Setup
echo ========================================
echo.

echo Checking prerequisites...

:: Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js found

:: Check Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Python is not installed!
    echo Please install Python from https://python.org/
    pause
    exit /b 1
)
echo ✓ Python found

echo.
echo Setting up frontend...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend setup failed!
    pause
    exit /b 1
)

echo.
echo Setting up backend...
python setup_backend.py
if %errorlevel% neq 0 (
    echo WARNING: Backend setup had issues, but continuing...
)

echo.
echo ========================================
echo    AIBIR Setup Complete!
echo ========================================
echo.
echo To start the application:
echo 1. Frontend: Double-click run_frontend.bat
echo 2. Backend: Double-click start_backend.bat
echo.
echo Frontend URL: http://localhost:5173
echo Backend URL: http://localhost:8000
echo API Docs: http://localhost:8000/api/docs
echo.
pause