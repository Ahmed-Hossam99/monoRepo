# Running the Virtual Machine Management Platform

This guide provides step-by-step instructions for setting up and running the VM Management Platform.

## Prerequisites

1. **Node.js**: Version 16 or higher
2. **MongoDB**: Version 4.4 or higher
3. **npm**: Latest version

## Installation Steps

### 1. Install MongoDB

If you don't have MongoDB installed:

1. Run the `install-mongodb.bat` script which will guide you through the installation process
2. Ensure MongoDB is running on `mongodb://localhost:27017`

### 2. Install Dependencies

Run the setup script to install all required dependencies:

```bash
# On Windows
setup.bat

# On Linux/Mac
chmod +x setup.sh
./setup.sh
```

This script will:
- Install root dependencies
- Build and install dependencies for shared libraries
- Build and install dependencies for all microservices

### 3. Start the Services

Run the services using the provided script:

```bash
# On Windows
run.bat
```

This will start all three services in separate terminal windows:
- Auth Service: http://localhost:3001
- Machine Service: http://localhost:3002
- API Gateway: http://localhost:3000

## Testing the API

You can test the API using the provided `test-api.http` file. If you're using VS Code, install the "REST Client" extension to run these requests directly from the editor.

### Test Flow

1. **Register a user**
   - Send a POST request to `/auth/register`
   - This creates a new user account

2. **Login**
   - Send a POST request to `/auth/login`
   - This returns access and refresh tokens
   - Copy the access token for subsequent requests

3. **Create a VM**
   - Send a POST request to `/machines` with the access token
   - This creates a new virtual machine

4. **List VMs**
   - Send a GET request to `/machines` with the access token
   - This returns all VMs for the current user

## Troubleshooting

### Connection Issues

If you encounter connection issues:

1. Ensure MongoDB is running: `mongo` or `mongosh` in terminal
2. Check if the services are running on the correct ports
3. Verify the environment variables in the `.env` files

### Authentication Issues

If you encounter authentication issues:

1. Ensure you're using the correct token format: `Bearer <token>`
2. Check if the token has expired (default is 15 minutes)
3. Use the refresh token endpoint to get a new access token

## Manual Service Start

If you need to start services individually:

```bash
# Auth Service
cd apps/auth-service
npm run start:dev

# Machine Service
cd apps/machine-service
npm run start:dev

# API Gateway
cd apps/api-gateway
npm run start:dev
```
