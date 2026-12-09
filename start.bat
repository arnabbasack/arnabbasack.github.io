@echo off
title Graminova AI - Secure Local Server
cd /d "%~dp0"
echo.
echo  Starting Graminova AI (Hardened) on http://127.0.0.1:5500/index.html
echo  Keep this window open while you use the website.
echo  Press Ctrl+C to stop the server.
echo.
start "" "http://127.0.0.1:5500/index.html"
python server.py
if errorlevel 1 python -m http.server 5500 --bind 127.0.0.1
pause