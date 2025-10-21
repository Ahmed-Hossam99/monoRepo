@echo off
echo Installing root dependencies...
call npm install

echo Installing dependencies for common library...
cd libs\common
call npm install
call npm run build
cd ..\..

echo Installing dependencies for database library...
cd libs\database
call npm install
call npm run build
cd ..\..

echo Installing dependencies for auth service...
cd apps\auth-service
call npm install
call npm run build
cd ..\..

echo Installing dependencies for machine service...
cd apps\machine-service
call npm install
call npm run build
cd ..\..

echo Installing dependencies for API gateway...
cd apps\api-gateway
call npm install
call npm run build
cd ..\..

echo Setup completed successfully!
