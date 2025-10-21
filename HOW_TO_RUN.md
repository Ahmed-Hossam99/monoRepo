# How to Run and Test the VM Management Platform

This guide provides step-by-step instructions for setting up, running, and testing the Virtual Machine Management Platform.

## Prerequisites

1. **Node.js**: Version 16 or higher
2. **MongoDB**: Version 4.4 or higher
3. **npm**: Latest version

## Step 1: Install MongoDB

If you don't have MongoDB installed:

1. Run the `install-mongodb.bat` script:
   ```
   install-mongodb.bat
   ```
2. Follow the instructions to download and install MongoDB
3. Ensure MongoDB is running on `mongodb://localhost:27017`

## Step 2: Install Dependencies

1. Run the setup script to install all required dependencies:
   ```
   setup.bat
   ```

2. If you encounter TypeScript errors, install type definitions:
   ```
   install-types.bat
   ```

## Step 3: Start the Services

1. Run all services using the provided script:
   ```
   run.bat
   ```

   This will start:
   - Auth Service: http://localhost:3001
   - Machine Service: http://localhost:3002
   - API Gateway: http://localhost:3000

## Step 4: Test the API

### Option 1: Using the Test Script

Run the automated test script:
```
run-test.bat
```

This script will:
1. Register a new user
2. Log in with the user credentials
3. Create a new virtual machine
4. List all virtual machines
5. Get details of the created virtual machine
6. Refresh the authentication tokens

### Option 2: Using REST Client

If you're using VS Code with the REST Client extension:

1. Open the `test-api.http` file
2. Send the register request
3. Send the login request and copy the access token
4. Replace `{{accessToken}}` in the subsequent requests with your actual token
5. Test the machine creation and retrieval endpoints

### Option 3: Using Postman or Similar Tool

1. Register a new user:
   ```
   POST http://localhost:3000/auth/register
   Content-Type: application/json
   
   {
     "username": "testuser",
     "email": "test@example.com",
     "password": "password123"
   }
   ```

2. Login to get tokens:
   ```
   POST http://localhost:3000/auth/login
   Content-Type: application/json
   
   {
     "username": "testuser",
     "password": "password123"
   }
   ```

3. Create a virtual machine (using the access token):
   ```
   POST http://localhost:3000/machines
   Authorization: Bearer <your_access_token>
   Content-Type: application/json
   
   {
     "hostname": "test-vm-01",
     "password": "vm-password123",
     "cpuCores": 2,
     "memorySize": 4,
     "diskSize": 50,
     "os": "Ubuntu 20.04"
   }
   ```

4. Get all virtual machines:
   ```
   GET http://localhost:3000/machines
   Authorization: Bearer <your_access_token>
   ```

## Troubleshooting

### MongoDB Connection Issues

If you encounter MongoDB connection errors:

1. Ensure MongoDB is running:
   ```
   mongosh
   ```
   
2. Check if the connection string in each service's `.env` file is correct

### Authentication Issues

If you encounter authentication issues:

1. Ensure you're using the correct token format: `Bearer <token>`
2. Check if the token has expired (default is 15 minutes)
3. Use the refresh token endpoint to get a new access token

### Service Communication Issues

If services can't communicate with each other:

1. Check if all services are running on the correct ports
2. Verify the service URLs in each service's `.env` file

## Architecture Documentation

For more information about the system architecture, refer to the `ARCHITECTURE.md` file.
