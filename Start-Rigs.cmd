@echo off
cd /d "%~dp0"
echo Open http://127.0.0.1:39124/ in Chrome.
echo Keep this window open while playing. Press Ctrl+C to stop.
node play.mjs
if errorlevel 1 pause
