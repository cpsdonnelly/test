@echo off
rem Double-click to start (Windows)
cd /d "%~dp0"
node run.mjs fleet-builder %*
echo.
pause
