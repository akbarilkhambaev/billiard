@echo off
echo ========================================
echo   BILIARD PRO - MongoDB Server
echo ========================================
echo.
echo Serverni ishga tushiryapman...
echo.

REM Node.js o'rnatilganligini tekshirish
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [XATO] Node.js o'rnatilmagan!
    echo.
    echo Node.js yuklab olish: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM npm paketlarini o'rnatish
if not exist "node_modules" (
    echo Paketlarni o'rnatyapman...
    call npm install
    echo.
)

REM Serverni ishga tushirish
echo.
echo ========================================
echo   Server ishga tushdi!
echo   URL: http://localhost:3000
echo ========================================
echo.
echo Brauzerda biliard_pro.html ni oching
echo.
echo Serverni to'xtatish uchun Ctrl+C bosing
echo.

node server.js

pause
