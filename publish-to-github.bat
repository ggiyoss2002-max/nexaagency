@echo off
rem Double-click to publish your changes (texts, works, contacts) to GitHub.
rem 1) prepares media, works list and texts  2) saves a new version  3) uploads it to GitHub
chcp 65001 >nul
cd /d "%~dp0"

echo === Preparing media, works and texts ===
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\compress-videos.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\update-works.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\update-texts.ps1"

echo.
echo === Saving changes ===
git add -A
git diff --cached --quiet
if %errorlevel%==0 (
  echo Nothing changed - GitHub is already up to date.
  goto done
)
git commit -m "Site update %date% %time:~0,5%"

echo.
echo === Uploading to GitHub ===
git push
if errorlevel 1 (
  echo.
  echo Upload failed. Check the internet connection and try again.
) else (
  echo.
  echo Done! Your changes are on GitHub.
)

:done
echo.
pause
