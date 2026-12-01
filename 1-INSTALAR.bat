@echo off
title NEXA AI - Instalacao
color 0A
echo.
echo ========================================
echo   NEXA AI - INSTALACAO AUTOMATICA
echo ========================================
echo.
echo Este script vai instalar tudo que voce precisa.
echo.
echo Pressione qualquer tecla para continuar...
pause > nul

echo.
echo [1/4] Verificando Node.js...
node --version > nul 2>&1
if %errorlevel% neq 0 (
    echo ERRO: Node.js nao encontrado!
    echo.
    echo Baixe e instale em: https://nodejs.org/
    echo Depois execute este script novamente.
    pause
    exit /b 1
)
echo Node.js encontrado: 
node --version

echo.
echo [2/4] Instalando dependencias do Backend...
cd /d "%~dp0backend"
call npm install
if %errorlevel% neq 0 (
    echo ERRO ao instalar backend!
    pause
    exit /b 1
)

echo.
echo [3/4] Inicializando banco de dados...
call node init-db.js

echo.
echo [4/4] Instalando dependencias do Frontend...
cd /d "%~dp0frontend"
call npm install
if %errorlevel% neq 0 (
    echo ERRO ao instalar frontend!
    pause
    exit /b 1
)

echo.
echo ========================================
echo   INSTALACAO CONCLUIDA COM SUCESSO!
echo ========================================
echo.
echo Agora execute o arquivo: 2-EXECUTAR.bat
echo.
pause