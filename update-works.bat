@echo off
rem Double-click after changing works in Assets or texts in "ТЕКСТЫ САЙТА.txt" (and before uploading to hosting).
rem 1) compresses new media  2) rebuilds the list of works (works.js)  3) rebuilds the site texts (texts.js)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\compress-videos.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\update-works.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\update-texts.ps1"
pause
