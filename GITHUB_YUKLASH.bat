@echo off
echo ========================================
echo   GITHUB'GA YUKLASH
echo ========================================
echo.
echo GitHub repository manzilini kiriting:
echo Masalan: https://github.com/USERNAME/biliard-pro.git
echo.
set /p REPO_URL="Repository URL: "

echo.
echo Yuklanyapti...
git remote add origin %REPO_URL%
git branch -M main
git push -u origin main

echo.
echo ========================================
echo   TAYYOR!
echo ========================================
echo.
echo Endi Vercel'ga o'ting: https://vercel.com
echo.
pause
