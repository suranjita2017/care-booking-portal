@echo off
REM CARE Booking Portal - Quick Fix Script
REM Run this file to fix the Node.js security policy issue

echo.
echo ============================================================
echo   CARE BOOKING PORTAL - QUICK FIX
echo ============================================================
echo.

REM Activate venv
call venv\Scripts\activate.bat

REM Run the Python fix script
python fix_project.py

REM Keep window open
pause
