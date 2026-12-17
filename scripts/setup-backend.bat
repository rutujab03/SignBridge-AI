@echo off
echo Setting up SignBridge AI Backend...
cd backend
echo Creating virtual environment...
python -m venv venv
echo Activating virtual environment...
call venv\Scripts\activate
echo Installing dependencies...
pip install -r requirements.txt
echo.
echo IMPORTANT: Edit backend\.env with your configuration
echo - Set MONGODB_URI (MongoDB connection string)
echo - Set SECRET_KEY (for JWT authentication)
echo.
echo Backend setup complete!
echo.
echo To start the backend:
echo   cd backend
echo   venv\Scripts\activate
echo   python -m app.main
pause
