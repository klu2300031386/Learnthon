@echo off
echo ========================================
echo MediBots Healthcare RCM Setup
echo ========================================
echo.

echo Step 1: Setting up Database...
echo Please ensure MySQL is running on localhost:3306
echo Default credentials: root/root
echo.
pause

echo.
echo Step 2: Creating Database Schema...
echo Run this command in MySQL:
echo mysql -u root -p ^< database\schema.sql
echo.
pause

echo.
echo Step 3: Backend Setup...
echo Installing Maven dependencies and starting Spring Boot...
cd backend
start cmd /k "mvn spring-boot:run"
cd ..
echo Backend will start on http://localhost:8080
echo.

echo Waiting 30 seconds for backend to start...
timeout /t 30 /nobreak

echo.
echo Step 4: Frontend Setup...
echo Installing npm dependencies and starting React...
cd frontend
start cmd /k "npm install && npm start"
cd ..
echo Frontend will start on http://localhost:3000
echo.

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo.
echo Check the opened terminal windows for logs
echo.
pause
