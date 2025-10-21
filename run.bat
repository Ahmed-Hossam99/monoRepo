@echo off
echo Starting all services...

echo Make sure MongoDB is running before starting the services!

start cmd /k "cd apps\auth-service && npx ts-node src/main.ts"
timeout /t 5
start cmd /k "cd apps\machine-service && npx ts-node src/main.ts"
timeout /t 5
start cmd /k "cd apps\api-gateway && npx ts-node src/main.ts"

echo All services started!
echo API Gateway: http://localhost:3000
echo Auth Service: http://localhost:3001
echo Machine Service: http://localhost:3002
