@echo off
setlocal
cd /d "%~dp0mobile" || exit /b 1
call npx.cmd expo start %*
exit /b %errorlevel%
