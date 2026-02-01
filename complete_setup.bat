@echo off
echo ========================================
echo    AIBIR - Complete Setup Finalizer
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is NOT installed!
    echo.
    echo Please install Node.js first:
    echo 1. Go to https://nodejs.org/
    echo 2. Download the LTS version (left green button)
    echo 3. Run the installer and accept all defaults
    echo 4. Restart this terminal and run this script again
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js found!
node --version

echo.
echo Installing frontend dependencies...
call npm install

if %errorlevel% neq 0 (
    echo ❌ Frontend setup failed!
    echo Try running: npm cache clean --force
    pause
    exit /b 1
)

echo.
echo ========================================
echo    🎉 AIBIR Setup Complete!
echo ========================================
echo.
echo ✅ Backend running: http://localhost:8000
echo ✅ API Docs: http://localhost:8000/api/docs
echo.
echo To start the frontend:
echo   npm run dev
echo.
echo Frontend will be available at: http://localhost:5173
echo.
echo 🎬 Demo Instructions:
echo 1. Open http://localhost:5173 in your browser
echo 2. Sign up for a new account
echo 3. Upload a resume (PDF or TXT)
echo 4. View AI recommendations
echo 5. Try the cold email system
echo 6. Explore all features!
echo.
echo Press any key to start the frontend now...
pause >nul

echo Starting frontend...
call npm run dev