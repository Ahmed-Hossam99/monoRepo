@echo off
echo Installing TypeScript type definitions...

echo Installing root types...
call npm install --save-dev @types/node

echo Installing types for common library...
cd libs\common
call npm install --save-dev @types/node
cd ..\..

echo Installing types for database library...
cd libs\database
call npm install --save-dev @types/node @types/mongoose
cd ..\..

echo Installing types for auth service...
cd apps\auth-service
call npm install --save-dev @types/node @types/mongoose @types/bcrypt @types/passport-jwt @types/passport-local
cd ..\..

echo Installing types for machine service...
cd apps\machine-service
call npm install --save-dev @types/node @types/mongoose
cd ..\..

echo Installing types for API gateway...
cd apps\api-gateway
call npm install --save-dev @types/node
cd ..\..

echo Type definitions installation completed!
