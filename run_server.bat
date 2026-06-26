@echo off
title Strivora Web Server Launcher
echo Starting Strivora Web Server...
echo.

:: Run the server.ps1 script using PowerShell with ExecutionPolicy Bypass
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"

if %ERRORLEVEL% neq 0 (
    echo.
    echo ERROR: Failed to start the server.
    pause
)
