@echo off
echo 🏥 Starting DMS Hospital Medical Learning Management System...

REM Check if Java is installed
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Java is not installed. Please install Java 21 or higher.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18 or higher.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed!

REM Start backend
echo 🚀 Starting backend server...
cd backend
start "Backend Server" cmd /k "mvn spring-boot:run"

REM Wait for backend to start
echo ⏳ Waiting for backend to start...
timeout /t 30 /nobreak >nul

REM Start frontend
echo 🚀 Starting frontend server...
cd ..\frontend
start "Frontend Server" cmd /k "npm install && npm run dev"

echo ✅ Medical LMS is starting up!
echo 📱 Frontend: http://localhost:5173
echo 🔧 Backend API: http://localhost:8080
echo.
echo Press any key to exit...
pause >nul
