@echo off
setlocal
cd /d "%~dp0"
title TechnoMir - Local Server
set "TEHNIKA_PORT=4173"
set "TECHNOMIR_NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if exist "%TECHNOMIR_NODE%" goto run
set "TECHNOMIR_NODE=node"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install Node.js LTS and try again.
  pause
  exit /b 1
)
:run
echo Open http://127.0.0.1:4173/ in your browser.
echo Keep this window open while using the site.
echo To stop the server, close this window or press Ctrl+C.
echo If the port is already in use, the server may already be running.
echo.
"%TECHNOMIR_NODE%" scripts\serve.mjs
pause
