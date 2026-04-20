// Quick API test script
const http = require('http');

function testEndpoint(path) {
  return new Promise((resolve) => {
    const options = {
      hostname: '127.0.0.1',
      port: 8000,
      path: `/api${path}`,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({ status: res.statusCode, data });
      });
    });

    req.on('error', (err) => {
      resolve({ status: 'ERROR', data: err.message });
    });

    req.end();
  });
}

async function testAPI() {
  console.log('📡 Testing Backend API endpoints...\n');

  // Test 1: Get all ferries
  console.log('1️⃣  GET /api/ferries');
  let res = await testEndpoint('/ferries');
  console.log('Status:', res.status);
  try {
    const parsed = JSON.parse(res.data);
    console.log('Response:', JSON.stringify(parsed, null, 2));
  } catch (e) {
    console.log('Response:', res.data);
  }
  console.log('');

  // Test 2: Get ferry with ID 1
  console.log('2️⃣  GET /api/ferries/1');
  res = await testEndpoint('/ferries/1');
  console.log('Status:', res.status);
  try {
    const parsed = JSON.parse(res.data);
    console.log('Response:', JSON.stringify(parsed, null, 2));
  } catch (e) {
    console.log('Response:', res.data);
  }
  console.log('');

  // Test 3: Get ferry with ID 2
  console.log('3️⃣  GET /api/ferries/2');
  res = await testEndpoint('/ferries/2');
  console.log('Status:', res.status);
  try {
    const parsed = JSON.parse(res.data);
    console.log('Response:', JSON.stringify(parsed, null, 2));
  } catch (e) {
    console.log('Response:', res.data);
  }
  console.log('');

  console.log('✅ API testing complete');
}

testAPI();
