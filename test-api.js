const axios = require('axios');

const API_URL = 'http://localhost:3000';
let accessToken = '';
let refreshToken = '';
let machineId = '';

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

// Helper function to log responses
const logResponse = (title, response) => {
  console.log(`\n${colors.blue}=== ${title} ====${colors.reset}`);
  console.log(`${colors.green}Status: ${response.status}${colors.reset}`);
  console.log(`${colors.yellow}Response:${colors.reset}`, JSON.stringify(response.data, null, 2));
};

// Helper function to log errors
const logError = (title, error) => {
  console.log(`\n${colors.blue}=== ${title} ====${colors.reset}`);
  console.log(`${colors.red}Error: ${error.message}${colors.reset}`);
  if (error.response) {
    console.log(`${colors.red}Status: ${error.response.status}${colors.reset}`);
    console.log(`${colors.red}Response:${colors.reset}`, JSON.stringify(error.response.data, null, 2));
  } else if (error.request) {
    console.log(`${colors.red}No response received. Request:${colors.reset}`, error.request._currentUrl);
    console.log(`${colors.yellow}This usually means the server is not running or not reachable.${colors.reset}`);
  } else {
    console.log(`${colors.red}Error details:${colors.reset}`, error);
  }
};

// Register a new user
const register = async () => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, {
      username: `testuser_${Date.now()}`,
      email: `test_${Date.now()}@example.com`,
      password: 'password123',
    });
    logResponse('Register User', response);
    return response.data;
  } catch (error) {
    logError('Register User', error);
    throw error;
  }
};

// Login with user credentials
const login = async (username) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      username,
      password: 'password123',
    });
    logResponse('Login', response);
    accessToken = response.data.accessToken;
    refreshToken = response.data.refreshToken;
    return response.data;
  } catch (error) {
    logError('Login', error);
    throw error;
  }
};

// Create a new virtual machine
const createMachine = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/machines`,
      {
        hostname: `vm-${Date.now()}`,
        password: 'vm-password123',
        cpuCores: 2,
        memorySize: 4,
        diskSize: 50,
        os: 'Ubuntu 20.04',
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    logResponse('Create Machine', response);
    machineId = response.data.id;
    return response.data;
  } catch (error) {
    logError('Create Machine', error);
    throw error;
  }
};

// Get all machines
const getMachines = async () => {
  try {
    const response = await axios.get(`${API_URL}/machines`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    logResponse('Get Machines', response);
    return response.data;
  } catch (error) {
    logError('Get Machines', error);
    throw error;
  }
};

// Get a specific machine
const getMachine = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/machines/${id}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    logResponse('Get Machine', response);
    return response.data;
  } catch (error) {
    logError('Get Machine', error);
    throw error;
  }
};

// Refresh tokens
const refreshTokens = async () => {
  try {
    const response = await axios.post(`${API_URL}/auth/refresh`, {
      refreshToken,
    });
    logResponse('Refresh Tokens', response);
    accessToken = response.data.accessToken;
    refreshToken = response.data.refreshToken;
    return response.data;
  } catch (error) {
    logError('Refresh Tokens', error);
    throw error;
  }
};

// Check if services are running
const checkServicesAvailability = async () => {
  console.log(`${colors.blue}Checking if services are available...${colors.reset}`);
  
  try {
    await axios.get(`${API_URL}`, { timeout: 5000 });
    console.log(`${colors.green}API Gateway is available at ${API_URL}${colors.reset}`);
    return true;
  } catch (error) {
    console.log(`${colors.red}API Gateway is not available at ${API_URL}${colors.reset}`);
    console.log(`${colors.yellow}Make sure all services are running using .\run.bat${colors.reset}`);
    return false;
  }
};

// Run all tests
const runTests = async () => {
  try {
    console.log(`${colors.blue}Starting API tests...${colors.reset}`);
    
    // Check if services are available
    const servicesAvailable = await checkServicesAvailability();
    if (!servicesAvailable) {
      console.log(`${colors.red}Tests aborted: Services are not available${colors.reset}`);
      return;
    }
    
    // Register and login
    const user = await register();
    await login(user.username);
    
    // Create and get machines
    await createMachine();
    await getMachines();
    
    if (machineId) {
      await getMachine(machineId);
    }
    
    // Refresh tokens
    await refreshTokens();
    
    console.log(`\n${colors.green}All tests completed successfully!${colors.reset}`);
  } catch (error) {
    console.log(`\n${colors.red}Tests failed: ${error.message}${colors.reset}`);
  }
};

// Run the tests
runTests();
