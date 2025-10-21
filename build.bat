@echo off
echo Building all services...

echo Building common library...
cd libs\common
call npm run build
cd ..\..

echo Building database library...
cd libs\database
call npm run build
cd ..\..

echo Building auth service...
cd apps\auth-service
call npm run build
cd ..\..

echo Building machine service...
cd apps\machine-service
call npm run build
cd ..\..

echo Building API gateway...
cd apps\api-gateway
call npm run build
cd ..\..

echo Build completed successfully!
