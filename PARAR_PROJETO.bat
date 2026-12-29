@echo off
title Parar Todos os Servicos - Creche Familia Pet
echo ====================================================
echo  Encerrando os servicos do projeto...
echo ====================================================

echo [1/3] Finalizando processos Node (Front-end)...
taskkill /F /IM node.exe 2>nul

echo [2/3] Finalizando processos Java (Back-end Spring Boot)...
taskkill /F /IM java.exe 2>nul

echo [3/3] Finalizando MariaDB (WAMP porta 3307)...
taskkill /F /IM mysqld.exe 2>nul

echo.
echo ====================================================
echo  Todos os servicos foram encerrados com sucesso!
echo ====================================================
timeout /t 3
