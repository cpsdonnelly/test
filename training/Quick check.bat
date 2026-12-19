@echo off
rem Double-click to check all three trainers work, in a few minutes (Windows)
cd /d "%~dp0"
for %%j in (tuning evaluation fleet-builder) do (node run.mjs %%j --quick || (echo A check failed. & pause & exit /b 1))
echo.
echo All three trainers work.
pause
