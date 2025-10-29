const axios = require('axios');

async function testEndpoint(url) {
  try {
    console.log(`Testing ${url}...`);
    const response = await axios.get(url);
    console.log('Success:', response.data);
    return true;
  } catch (error) {
    console.error('Error:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status
    });
    return false;
  }
}

async function runTests() {
  // Test both servers
  const endpoints = [
    'http://localhost:4000/api/health',  // Main server
    'http://localhost:4001/api/health',  // Debug server
    'http://localhost:4001/api/test'     // Debug server test endpoint
  ];

  for (const url of endpoints) {
    await testEndpoint(url);
  }
}

runTests();