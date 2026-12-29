@echo off
title Iniciar Banco de Dados - Creche Familia Pet
echo ====================================================
echo  Verificando e Iniciando MariaDB (Porta 3307)...
echo ====================================================
powershell -Command "$running = Test-NetConnection -ComputerName localhost -Port 3307 -InformationLevel Quiet; if (-not $running) { Write-Host 'Iniciando MariaDB...'; Start-Process 'c:\wamp64\bin\mariadb\mariadb11.4.9\bin\mysqld.exe' -ArgumentList '--defaults-file=c:\wamp64\bin\mariadb\mariadb11.4.9\my.ini' -WindowStyle Hidden; Start-Sleep -Seconds 3; Write-Host 'Banco MariaDB iniciado na porta 3307!' -ForegroundColor Green } else { Write-Host 'Banco MariaDB ja esta ativo na porta 3307!' -ForegroundColor Green }"
timeout /t 3
