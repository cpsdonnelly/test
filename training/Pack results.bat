@echo off
rem Packs your results into one file for Google Drive (Windows)
cd /d "%~dp0"
node run.mjs pack %*
echo.
pause
