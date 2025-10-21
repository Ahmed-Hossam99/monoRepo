@echo off
echo Rebuilding API Gateway...

cd apps\api-gateway
call npm run build
cd ..\..

echo API Gateway rebuilt successfully!
