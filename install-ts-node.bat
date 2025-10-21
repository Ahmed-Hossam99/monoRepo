@echo off
echo Installing ts-node in each service...

echo Installing ts-node in auth service...
cd apps\auth-service
call npm install --save-dev ts-node tsconfig-paths
cd ..\..

echo Installing ts-node in machine service...
cd apps\machine-service
call npm install --save-dev ts-node tsconfig-paths
cd ..\..

echo Installing ts-node in API gateway...
cd apps\api-gateway
call npm install --save-dev ts-node tsconfig-paths
cd ..\..

echo ts-node installation completed!
