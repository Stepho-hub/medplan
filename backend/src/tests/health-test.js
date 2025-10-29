const axios = require('axios');

async function testHealth() {
  try {
    console.log('Testing health endpoint...');
    const response = await axios.get('http://localhost:4000/api/health');
    console.log('Health check successful:', response.data);
  } catch (error) {
    console.error('Health check failed:', {
      message: error.message,
      response: error.response?.data,
      code: error.code
    });
    process.exit(1);
  }
}

testHealth();