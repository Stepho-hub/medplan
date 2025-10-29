const axios = require('axios');

const API_URL = 'http://localhost:4000/api';
let mockClerkId;

async function testWithRetry(fn, retries = 3) {
    for (let i = 0; i < retries; i++) {
        try {
            return await fn();
        } catch (error) {
            if (i === retries - 1) throw error;
            await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
        }
    }
}

async function testEndpoints() {
    try {
        // 1. Test health endpoint
        console.log('\n1. Testing /health...');
        const health = await testWithRetry(() => axios.get(`${API_URL}/health`));
        console.log('✅ Health check successful:', health.data);

        // 2. Simulate Clerk user sync (mock Clerk headers)
        console.log('\n2. Testing /auth/sync with mock Clerk user...');
        mockClerkId = 'test_' + Date.now();
        const sync = await testWithRetry(() =>
            axios.post(`${API_URL}/auth/sync`,
                {
                    email: 'test@example.com',
                    name: 'Test User',
                    phone: '+254700000000'
                },
                {
                    headers: {
                        'x-clerk-user-id': mockClerkId,
                        'x-clerk-user-email': 'test@example.com',
                        'x-clerk-user-name': 'Test User',
                        'x-clerk-user-phone': '+254700000000'
                    }
                }
            )
        );
        console.log('✅ User synced:', sync.data);

        // 3. Test protected appointment endpoints
        console.log('\n3. Testing protected /appointments/my...');
        const appointments = await testWithRetry(() =>
            axios.get(`${API_URL}/appointments/my`, {
                headers: { 'x-clerk-user-id': mockClerkId }
            })
        );
        console.log('✅ Appointments retrieved:', appointments.data);

        // 4. Test clinic endpoints
        console.log('\n4. Testing clinic slot availability...');
        const clinicId = '68ffdc55081f6ab2865f52e8'; // Our seeded clinic ID
        const slots = await testWithRetry(() =>
            axios.get(`${API_URL}/appointments/slots/${clinicId}`, {
                params: { date: new Date().toISOString().split('T')[0] },
                headers: { 'x-clerk-user-id': mockClerkId }
            })
        );
        console.log('✅ Slots retrieved:', slots.data);

    } catch (error) {
        if (error.response) {
            console.error('❌ API Error:', {
                endpoint: error.config?.url,
                status: error.response.status,
                data: error.response.data
            });
        } else {
            console.error('❌ Network Error:', error.message);
        }
        process.exit(1);
    }
}

testEndpoints().catch(error => {
    console.error('❌ Test execution failed:', error);
    process.exit(1);
});