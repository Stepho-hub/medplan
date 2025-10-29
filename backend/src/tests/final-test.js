const axios = require('axios');

// Test the main server first
async function testMainServer() {
  try {
    const healthCheck = await axios.get('http://localhost:4000/api/health');
    console.log('Main server health check:', healthCheck.data);

    const mockClerkId = `test_${Date.now()}`;
    const mockHeaders = {
      'x-clerk-user-id': mockClerkId,
      'x-clerk-user-email': 'test@example.com',
      'x-clerk-user-name': 'Test User',
      'x-clerk-user-phone': '+254700000000'
    };

    // Try auth sync
    const syncResponse = await axios.post('http://localhost:4000/api/auth/sync', {}, {
      headers: mockHeaders
    });
    console.log('Auth sync response:', syncResponse.data);

    // Try appointments list
    const appointmentsResponse = await axios.get('http://localhost:4000/api/appointments/my', {
      headers: mockHeaders
    });
    console.log('Appointments response:', appointmentsResponse.data);

  } catch (error) {
    console.error('Error:', {
      message: error.message,
      data: error.response?.data,
      status: error.response?.status,
      url: error.config?.url
    });
    process.exit(1);
  }
}

testMainServer();