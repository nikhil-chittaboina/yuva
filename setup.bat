@echo off
REM Government Jobs Explorer - Quick Start Script (Windows)

echo ========================================
echo Government Jobs Explorer - Setup Script
echo ========================================
echo.

REM Check if Node.js is installed
where /q node
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please download from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found: %NODEJS_VERSION%

REM Navigate to backend
echo.
echo [1/4] Setting up Backend...
cd backend

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
) else (
    echo Backend dependencies already installed
)

REM Create .env if not exists
if not exist ".env" (
    echo Creating .env file from template...
    copy .env.example .env
    echo ⚠️  Please edit backend\.env with your MongoDB URI
)

REM Navigate back and to frontend
cd ..
cd govt-jobs-explorer

REM Check if node_modules exists
if not exist "node_modules" (
    echo [2/4] Installing frontend dependencies...
    call npm install
) else (
    echo [2/4] Frontend dependencies already installed
)

REM Create .env if not exists
if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
)

cd ..

echo.
echo ========================================
echo ✅ Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo 1. Ensure MongoDB is running:
echo    - Local: net start MongoDB
echo    - Or use MongoDB Atlas
echo.
echo 2. Edit backend\.env with your MongoDB connection
echo.
echo 3. Start Backend:
echo    cd backend && npm run dev
echo.
echo 4. In another terminal, Start Frontend:
echo    cd govt-jobs-explorer && npm run dev
echo.
echo 5. Open http://localhost:5173 in your browser
echo.
echo Default API URL: http://localhost:3001/api
echo ========================================
echo.
pause
