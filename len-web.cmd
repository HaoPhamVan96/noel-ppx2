@echo off
set "G="
for /f "delims=" %%i in ('where git') do if exist "%%~dpi..\bin\bash.exe" set "G=%%~dpi..\bin\bash.exe"
if not defined G set "G=%ProgramFiles%\Git\bin\bash.exe"
"%G%" "%~dp0len-web.sh" %*
