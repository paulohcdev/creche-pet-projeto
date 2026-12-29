@echo off
title Back-end Spring Boot - Creche Familia Pet
echo ====================================================
echo  Iniciando Back-end Spring Boot (Porta 8080)...
echo ====================================================
cd /d "%~dp0creche-back"
call .\mvnw.cmd spring-boot:run
pause
