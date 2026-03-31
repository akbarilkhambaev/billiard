@echo off
echo ========================================
echo   GITHUB'GA YUKLASH (Qo'lda)
echo ========================================
echo.
echo 1. GitHub'ga o'ting: https://github.com
echo 2. "New repository" tugmasini bosing
echo 3. Nom: biliard-pro
echo 4. "Create repository" bosing
echo.
echo 5. Repository URL'ni ko'chirib oling
echo    Masalan: https://github.com/USERNAME/biliard-pro.git
echo.
echo ========================================
echo.
set /p REPO_URL="Repository URL'ni kiriting: "

echo.
echo Yuklanyapti...
echo.

git remote add origin %REPO_URL%
git branch -M main
git push -u origin main

echo.
echo ========================================
echo   TAYYOR!
echo ========================================
echo.
echo GitHub'da repository yaratildi!
echo Endi Vercel'ga deploy qilishingiz mumkin.
echo.
pause
