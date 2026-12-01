@echo off
title NEXA AI - Expor Web
color 0A
echo.
echo ========================================
echo   NEXA AI - EXPORTAR PARA INTERNET
echo ========================================
echo.
echo Este script cria um tunel publico para seu backend
echo usando o Cloudflare Tunnel (cloudflared).
echo.
echo O link sera algo como:
echo   https://palavras-aleatorias.trycloudflare.com
echo.
echo IMPORTANTE: O link muda toda vez que voce reiniciar.
echo.
echo Pressione qualquer tecla para continuar...
pause > nul

echo.
echo Verificando se o cloudflared esta instalado...
where cloudflared > nul 2>&1
if %errorlevel% neq 0 (
    echo Instalando cloudflared...
    winget install --id Cloudflare.cloudflared -e > nul 2>&1
)

echo.
echo Certifique-se de que o BACKEND esta rodando (2-EXECUTAR.bat)
echo antes de continuar.
echo.
echo Pressione qualquer tecla para iniciar o tunel...
pause > nul

echo.
echo ========================================
echo   INICIANDO TUNEL CLOUDFLARE
echo   (Deixe esta janela aberta!)
echo ========================================
echo.
cloudflared tunnel --url http://localhost:3001

pause