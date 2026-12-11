@echo off
REM Start CARE Booking Portal Docker Container

echo.
echo ╔════════════════════════════════════════════════╗
echo ║                                                ║
echo ║     Starting CARE Booking Portal...           ║
echo ║                                                ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Check if container is running
docker ps | findstr "booking-portal" > nul
if %errorlevel% equ 0 (
    echo ✅ Container is already RUNNING!
) else (
    echo Starting container...
    docker start booking-portal
    if %errorlevel% equ 0 (
        echo ✅ Container started successfully!
    ) else (
        echo ❌ Failed to start container
        echo.
        echo Trying to rebuild and run...
        docker build -t care-booking-portal .
        docker run -d -p 3000:3000 --env VITE_CARE_API_URL=http://host.docker.internal:9000 --name booking-portal care-booking-portal
        echo ✅ Container created and started!
    )
)

echo.
echo ╔════════════════════════════════════════════════╗
echo ║                                                ║
echo ║  Open your browser and go to:                 ║
echo ║  http://localhost:3000                        ║
echo ║                                                ║
echo ║  Press Enter to continue...                   ║
echo ║                                                ║
echo ╚════════════════════════════════════════════════╝
echo.

pause

REM Optional: Open browser automatically
REM start http://localhost:3000
