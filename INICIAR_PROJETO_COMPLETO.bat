@echo off
title Launcher - Creche Familia Pet
echo ================================================================
echo   SISTEMA CRECHE FAMILIA PET - APRESENTACAO PROJETO INTEGRADOR
echo ================================================================
echo.

echo [1/3] Verificando e iniciando Banco de Dados MariaDB (Porta 3307)...
powershell -Command "$running = Test-NetConnection -ComputerName localhost -Port 3307 -InformationLevel Quiet; if (-not $running) { Write-Host 'Iniciando servidor MariaDB...'; Start-Process 'c:\wamp64\bin\mariadb\mariadb11.4.9\bin\mysqld.exe' -ArgumentList '--defaults-file=c:\wamp64\bin\mariadb\mariadb11.4.9\my.ini' -WindowStyle Hidden; Start-Sleep -Seconds 3; Write-Host 'MariaDB pronto!' -ForegroundColor Green } else { Write-Host 'MariaDB ja estava em execucao!' -ForegroundColor Green }"

echo.
echo [2/3] Iniciando Back-end Spring Boot (Porta 8080 em janela separada)...
start "Back-end Spring Boot (:8080)" cmd /k "cd /d "%~dp0creche-back" && .\mvnw.cmd spring-boot:run"

echo.
echo [3/3] Iniciando Front-end Angular (Porta 4200 em janela separada)...
start "Front-end Angular (:4200)" cmd /k "cd /d "%~dp0creche-front" && npm start"

echo.
echo Aguardando inicializacao dos servicos (10 segundos)...
timeout /t 10 /nobreak >nul

echo.
echo Abrindo aplicacao no navegador: http://localhost:4200
start http://localhost:4200

echo.
echo ================================================================
echo   TUDO PRONTO PARA A SUA APRESENTACAO! BOA SORTE!
echo ================================================================
echo   Para encerrar todos os servicos depois, execute: PARAR_PROJETO.bat
echo ================================================================
pause
