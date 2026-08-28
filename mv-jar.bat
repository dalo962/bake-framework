@echo off
setlocal

set TARGET_DIR=%~dp0jar

if exist "%TARGET_DIR%" (
    rmdir /S /Q "%TARGET_DIR%"
)

mkdir "%TARGET_DIR%"

echo Moving jars...

for /r "%~dp0bake-api-gateway\target" %%f in (*.jar) do (
    echo bake-api-gateway : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)
for /r "%~dp0bake-cme-backend\target" %%f in (*.jar) do (
    echo bake-cme-backend : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)
for /r "%~dp0bake-cme-frontend\target" %%f in (*.jar) do (
    echo bake-cme-frontend : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)
for /r "%~dp0bake-portal-backend\target" %%f in (*.jar) do (
    echo bake-portal-backend : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)
for /r "%~dp0bake-portal-frontend\target" %%f in (*.jar) do (
    echo bake-portal-frontend : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)
for /r "%~dp0bake-skm-backend\target" %%f in (*.jar) do (
    echo bake-skm-backend : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)
for /r "%~dp0bake-skm-frontend\target" %%f in (*.jar) do (
    echo bake-skm-frontend : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)
for /r "%~dp0bake-wallboard-backend\target" %%f in (*.jar) do (
    echo bake-wallboard-backend : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)
for /r "%~dp0bake-wallboard-frontend\target" %%f in (*.jar) do (
    echo bake-wallboard-frontend : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)
for /r "%~dp0bake-stat-backend\target" %%f in (*.jar) do (
    echo bake-stat-backend : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)
for /r "%~dp0bake-stat-frontend\target" %%f in (*.jar) do (
    echo bake-stat-frontend : %%~nxf
    copy /Y "%%f" "%TARGET_DIR%\"
)

echo Done.
pause