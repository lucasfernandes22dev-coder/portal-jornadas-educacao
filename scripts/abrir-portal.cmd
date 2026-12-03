@echo off
setlocal
title Portal das Jornadas de Educacao
set "PORTAL_NODE="
for /f "delims=" %%N in ('where node.exe 2^>nul') do if not defined PORTAL_NODE set "PORTAL_NODE=%%N"
if not defined PORTAL_NODE for /d %%D in ("%LOCALAPPDATA%\PortalJornadas\node\node-*") do if exist "%%~fD\node.exe" set "PORTAL_NODE=%%~fD\node.exe"
if not defined PORTAL_NODE (
  echo Node.js nao encontrado. Instale o Node.js 24 LTS com npm.
  pause
  exit /b 1
)
"%PORTAL_NODE%" "%~dp0abrir-portal.mjs" %*
if errorlevel 1 (
  echo.
  echo Nao foi possivel abrir o portal. Confira a mensagem acima.
  pause
  exit /b 1
)
