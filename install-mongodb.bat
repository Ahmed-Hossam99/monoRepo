@echo off
echo This script will help you install MongoDB on Windows.
echo.
echo Please follow these steps:

echo 1. Download MongoDB Community Server from:
echo    https://www.mongodb.com/try/download/community
echo.
echo 2. Run the installer and follow the installation wizard.
echo    - Choose "Complete" installation
echo    - Install MongoDB as a service
echo.
echo 3. After installation, MongoDB should be running on:
echo    mongodb://localhost:27017
echo.
echo 4. You can install MongoDB Compass (GUI) from:
echo    https://www.mongodb.com/try/download/compass
echo.
echo Press any key to open the MongoDB download page...
pause
start "" "https://www.mongodb.com/try/download/community"
