@echo off
echo ========================================
echo Starting Medicare Backend Server
echo ========================================
echo.

REM Ensure we're in the correct directory (where pom.xml is)
if not exist "pom.xml" (
    echo ERROR: pom.xml not found in current directory!
    echo Please run this script from the project root directory.
    echo Current directory: %CD%
    pause
    exit /b 1
)

echo Checking if Java is installed...
call java -version
if errorlevel 1 (
    echo Java is not installed or not in PATH
    echo Please install Java 21 and try again
    pause
    exit /b 1
)
echo.
echo Building the project...
echo This may take a few minutes on first run...
echo.
call mvnw.cmd clean install -DskipTests
if errorlevel 1 (
    echo Build failed!
    pause
    exit /b 1
)
echo.
echo Starting Spring Boot application...
echo Backend will run on http://localhost:8080
echo Press Ctrl+C to stop the server
echo.
call mvnw.cmd spring-boot:run
