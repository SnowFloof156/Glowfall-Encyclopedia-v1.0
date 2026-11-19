@echo off
setlocal
cd /d "%~dp0"

where docker >nul 2>nul
if errorlevel 1 (
  echo Docker was not found. Install/start Docker Desktop, then try again.
  exit /b 1
)

if not exist .env (
  copy .env.example .env >nul
  echo Created .env with default local development credentials.
  echo Edit .env and change the passwords before exposing this database.
)

docker compose up -d db
if errorlevel 1 exit /b %errorlevel%

echo.
echo MySQL container started. Database: glowfall_encyclopedia
echo Connect on localhost:3308.
endlocal
