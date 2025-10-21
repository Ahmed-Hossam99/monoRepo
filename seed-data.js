const axios = require('axios');

const API_URL = 'http://localhost:3000';
let accessToken = '';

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

// Create test users
const createTestUsers = async () => {
  const users = [
    {
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123456',
    },
    {
      username: 'user1',
      email: 'user1@example.com',
      password: 'user12345678',
    },
    {
      username: 'user2',
      email: 'user2@example.com',
      password: 'user12345678',
    },
  ];

  console.log(`${colors.blue}Creating test users...${colors.reset}`);

  for (const user of users) {
    try {
      const response = await axios.post(`${API_URL}/auth/register`, user);
      logResponse(`Created user: ${user.username}`, response);
    } catch (error) {
      if (error.response && error.response.status === 409) {
        console.log(`${colors.yellow}User ${user.username} already exists${colors.reset}`);
      } else {
        logError(`Failed to create user: ${user.username}`, error);
      }
    }
  }

  // Try to login as admin with different possible passwords
  // (since we don't know which one was used during the first creation)
  const possiblePasswords = ['admin123', 'admin123456'];
  let loggedIn = false;
  
  for (const password of possiblePasswords) {
    try {
      console.log(`${colors.yellow}Trying to login with password: ${password}${colors.reset}`);
      const response = await axios.post(`${API_URL}/auth/login`, {
        username: 'admin',
        password: password,
      });
      accessToken = response.data.accessToken;
      logResponse('Admin login', response);
      loggedIn = true;
      break;
    } catch (error) {
      console.log(`${colors.yellow}Login failed with password: ${password}${colors.reset}`);
      // Continue to next password
    }
  }
  
  if (!loggedIn) {
    console.log(`${colors.red}All login attempts failed. Creating a new admin user...${colors.reset}`);
    try {
      // Try to register a new admin with a different username
      const newAdmin = {
        username: 'admin2',
        email: 'admin2@example.com',
        password: 'admin123456'
      };
      
      const response = await axios.post(`${API_URL}/auth/register`, newAdmin);
      logResponse(`Created new admin: ${newAdmin.username}`, response);
      
      // Login with new admin
      const loginResponse = await axios.post(`${API_URL}/auth/login`, {
        username: newAdmin.username,
        password: newAdmin.password,
      });
      accessToken = loginResponse.data.accessToken;
      logResponse('New admin login', loginResponse);
    } catch (error) {
      logError('Admin creation/login', error);
      throw error;
    }
  }
};

// Create test VMs
const createTestVMs = async () => {
  const vms = [
    {
      hostname: 'web-server',
      password: 'secure123',
      cpuCores: 2,
      memorySize: 4,
      diskSize: 50,
      os: 'Ubuntu 20.04',
    },
    {
      hostname: 'db-server',
      password: 'secure123',
      cpuCores: 4,
      memorySize: 8,
      diskSize: 100,
      os: 'CentOS 8',
    },
    {
      hostname: 'app-server',
      password: 'secure123',
      cpuCores: 2,
      memorySize: 4,
      diskSize: 80,
      os: 'Debian 11',
    },
  ];

  console.log(`${colors.blue}Creating test VMs...${colors.reset}`);

  for (const vm of vms) {
    try {
      const response = await axios.post(
        `${API_URL}/machines`,
        vm,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      logResponse(`Created VM: ${vm.hostname}`, response);
    } catch (error) {
      logError(`Failed to create VM: ${vm.hostname}`, error);
    }
  }
};

// Get all VMs
const getAllVMs = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/machines`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    logResponse('All VMs', response);
    return response.data;
  } catch (error) {
    logError('Get all VMs', error);
    throw error;
  }
};

// Run the seeding process
const seedData = async () => {
  try {
    console.log(`${colors.blue}Starting data seeding...${colors.reset}`);
    
    // Check if API Gateway is available
    try {
      await axios.get(`${API_URL}`, { timeout: 5000 });
      console.log(`${colors.green}API Gateway is available at ${API_URL}${colors.reset}`);
    } catch (error) {
      console.log(`${colors.red}API Gateway is not available at ${API_URL}${colors.reset}`);
      console.log(`${colors.yellow}Make sure all services are running using .\\run.bat${colors.reset}`);
      return;
    }
    
    // Create test users
    await createTestUsers();
    
    // Create test VMs
    await createTestVMs();
    
    // Get all VMs
    await getAllVMs();
    
    console.log(`\n${colors.green}Data seeding completed successfully!${colors.reset}`);
  } catch (error) {
    console.log(`\n${colors.red}Data seeding failed: ${error.message}${colors.reset}`);
  }
};

// Run the seeding process
seedData();
