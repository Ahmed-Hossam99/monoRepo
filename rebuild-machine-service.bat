@echo off
echo Rebuilding Machine Service...

cd apps\machine-service
call npm run build
cd ..\..

echo Machine Service rebuilt successfully!
