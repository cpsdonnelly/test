@echo off
rem Double-click to start (Windows)
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get the LTS version from https://nodejs.org, install it,
  echo then close this window and double-click this file again.
  pause
  exit /b 1
)
if not exist "..\spawn-bfg\sharpbench.mjs" (
  echo The game files are missing. If you opened this from inside the ZIP, right-click the ZIP,
  echo choose Extract All, then open the training folder in the extracted copy.
  pause
  exit /b 1
)
node run.mjs fleet-builder %*
echo.
pause
