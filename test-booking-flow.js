// Test login and booking flow
const http = require('http');

function makeRequest(method, path, data = null, token = null) {
  return new Promise((resolve) => {
    const jsonData = data ? JSON.stringify(data) : '';
    
    const options = {
      hostname: '127.0.0.1',
      port: 8000,
      path: `/api${path}`,
      method,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    if (jsonData) {
      options.headers['Content-Length'] = Buffer.byteLength(jsonData);
    }

    const req = http.request(options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      res.on('end', () => {
        resolve({ status: res.statusCode, data: responseData });
      });
    });

    req.on('error', (err) => {
      resolve({ status: 'ERROR', data: err.message });
    });

    if (jsonData) {
      req.write(jsonData);
    }
    req.end();
  });
}

async function testFlow() {
  console.log('🧪 Testing Complete Booking Flow\n');

  // Step 1: Login
  console.log('Step 1️⃣  - Logging in...');
  const loginRes = await makeRequest('POST', '/login', {
    email: 'john@example.com',
    password: 'password123'
  });

  console.log('Status:', loginRes.status);
  let token = null;
  
  try {
    const loginData = JSON.parse(loginRes.data);
    if (loginData.token) {
      token = loginData.token;
      console.log('✅ Login successful');
      console.log('Token:', token.substring(0, 50) + '...');
    } else {
      console.log('❌ No token in response');
      console.log('Response:', loginData);
    }
  } catch (e) {
    console.log('❌ Failed to parse login response');
    console.log('Response:', loginRes.data.substring(0, 200));
  }
  console.log('');

  if (!token) {
    console.log('❌ Skipping booking test - no valid token');
    return;
  }

  // Step 2: Get ferries
  console.log('Step 2️⃣  - Getting ferries...');
  const ferriesRes = await makeRequest('GET', '/ferries');
  console.log('Status:', ferriesRes.status);
  try {
    const ferriesData = JSON.parse(ferriesRes.data);
    if (Array.isArray(ferriesData) && ferriesData.length > 0) {
      console.log('✅ Found', ferriesData.length, 'ferries');
      console.log('First ferry:', ferriesData[0].name, '-', ferriesData[0].route);
    } else {
      console.log('❌ No ferries found');
    }
  } catch (e) {
    console.log('❌ Failed to parse ferries response');
  }
  console.log('');

  // Step 3: Create booking
  console.log('Step 3️⃣  - Creating booking...');
  const bookingPayload = {
    ferry_id: 1,
    from: 'Mumbai',
    to: 'Mandwa',
    travel_date: '2026-02-15',
    passengers: 1,
    adults: 1,
    children: 0,
    vehicle_type: 'none',
    vehicle_count: 0,
    special_requests: 'Test booking',
    total_amount: 400,
    status: 'pending'
  };

  const bookingRes = await makeRequest('POST', '/bookings', bookingPayload, token);
  console.log('Status:', bookingRes.status);
  
  try {
    const bookingData = JSON.parse(bookingRes.data);
    if (bookingRes.status === 201 || bookingRes.status === 200) {
      console.log('✅ Booking created successfully!');
      console.log('Booking ID:', bookingData.booking?.id || bookingData.id);
      console.log('Total Amount:', bookingData.total_amount || bookingData.booking?.total_amount);
    } else {
      console.log('❌ Booking failed');
      console.log('Response:', JSON.stringify(bookingData, null, 2));
    }
  } catch (e) {
    console.log('❌ Failed to parse booking response');
    console.log('Status:', bookingRes.status);
    console.log('Response:', bookingRes.data.substring(0, 300));
  }
  console.log('');

  console.log('✅ Testing complete');
}

testFlow();
