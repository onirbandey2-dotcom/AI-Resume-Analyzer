@echo off
REM Setup script for AI Resume Analyzer on Windows

echo Downloading AI Resume Analyzer...
echo.

REM Backend setup
echo Setting up backend...
cd backend
python -m venv venv
call venv\Scripts\activate.bat
pip install -r requirements.txt

REM Copy env file
if not exist .env (
    copy .env.example .env
    echo Created .env file. Please update it with your credentials.
)

REM Create uploads directory
if not exist uploads mkdir uploads

REM Frontend setup
echo.
echo Setting up frontend...
cd ..\frontend
call npm install

echo.
echo Setup complete!
echo.
echo To start development:
echo 1. Backend: cd backend && venv\Scripts\activate && python run.py
echo 2. Frontend: cd frontend && npm run dev
echo.
echo Or use Docker:
echo docker-compose -f docker/docker-compose.yml up

pause
