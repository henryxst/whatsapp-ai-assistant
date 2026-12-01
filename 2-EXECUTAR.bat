@echo off
title NEXA AI - Executar
color 0B
echo.
echo ========================================
echo   NEXA AI - INICIANDO SISTEMA
echo ========================================
echo.
echo Abrindo duas janelas:
echo   1. Backend (porta 3001)
echo   2. Frontend (porta 3000)
echo.
echo IMPORTANTE: Na janela do Backend, escaneie o QR Code
echo com seu WhatsApp para conectar!
echo.
pause

start "NEXA AI - Backend" cmd /k "cd /d %~dp0backend && node server.js"

timeout /t 3 /nobreak > nul

start "NEXA AI - Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Aguarde alguns segundos e acesse:
echo   http://localhost:3000
echo.
echo O QR Code do WhatsApp aparecera na janela do Backend.
echo.
pause