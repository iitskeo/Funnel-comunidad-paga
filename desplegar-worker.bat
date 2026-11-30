@echo off
rem Despliega el Worker de Cloudflare que manda el formulario de "Pidame un video" a Telegram.
rem Se corre UNA vez (y de nuevo solo si cambia worker\index.js).
cd /d "%~dp0worker"
echo.
echo 1/4  Iniciando sesion en Cloudflare (se abre el navegador, acepta)...
call npx --yes wrangler login
if errorlevel 1 goto error
echo.
echo 2/4  Desplegando el Worker...
call npx wrangler deploy > "%TEMP%\wk.txt" 2>&1
type "%TEMP%\wk.txt"
if errorlevel 1 goto error
echo.
echo 3/4  Guardando el token del bot. Pega el token y da Enter (no se ve al pegar):
call npx wrangler secret put TG_TOKEN
if errorlevel 1 goto error
echo.
echo 4/4  Poniendo la URL del Worker en el formulario...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$t=Get-Content $env:TEMP\wk.txt -Raw; if($t -match 'https://[\w.-]+\.workers\.dev'){ $u=$Matches[0]; $f='%~dp0video.html'; (Get-Content $f -Raw -Encoding UTF8) -replace 'const WORKER_URL=\"[^\"]*\"','const WORKER_URL=\"'+$u+'\"' | Set-Content $f -Encoding UTF8 -NoNewline; Write-Host ('URL del Worker: '+$u) } else { Write-Host 'No encontre la URL en la salida de arriba.'; exit 1 }"
if errorlevel 1 goto error
echo.
echo Listo. Ahora corre publicar.bat para subir el formulario a Whop.
goto fin
:error
echo.
echo Algo fallo arriba. Copiame el texto y lo reviso.
:fin
pause
