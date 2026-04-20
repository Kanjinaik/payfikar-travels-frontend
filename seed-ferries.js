// Seed ferries into the backend database
const http = require('http');

function postFerry(ferryData) {
  return new Promise((resolve) => {
    const jsonData = JSON.stringify(ferryData);
    
    const options = {
      hostname: '127.0.0.1',
      port: 8000,
      path: '/api/ferries',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(jsonData),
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

    req.write(jsonData);
    req.end();
  });
}

async function seedFerries() {
  console.log('🚢 Seeding ferries into database...\n');

  const ferries = [
    {
      name: 'M2M-1',
      route: 'Mumbai → Mandwa',
      departure_time: '06:00',
      arrival_time: '07:30',
      seats: 500,
      price: 300,
      status: 'active',
      description: 'High-Speed Ro-Pax Ferry with AC lounge and outdoor seating'
    },
    {
      name: 'M2M-2',
      route: 'Mandwa → Mumbai',
      departure_time: '08:00',
      arrival_time: '09:30',
      seats: 400,
      price: 300,
      status: 'active',
      description: 'Premium Passenger Ferry with panoramic windows and VIP lounge'
    },
    {
      name: 'M2M-3',
      route: 'Mumbai → Alibaug',
      departure_time: '07:00',
      arrival_time: '09:00',
      seats: 350,
      price: 350,
      status: 'active',
      description: 'Vehicle Transport Ferry with large vehicle deck'
    },
    {
      name: 'M2M-4',
      route: 'Alibaug → Mumbai',
      departure_time: '17:00',
      arrival_time: '19:00',
      seats: 350,
      price: 350,
      status: 'active',
      description: 'Eco-Friendly Ferry with solar panels and low emissions'
    }
  ];

  for (const ferry of ferries) {
    console.log(`Creating ferry: ${ferry.name} (${ferry.route})`);
    const res = await postFerry(ferry);
    if (res.status === 201 || res.status === 200) {
      console.log('✅ Created successfully');
    } else {
      console.log('⚠️  Status:', res.status);
      try {
        const parsed = JSON.parse(res.data);
        console.log('Response:', parsed);
      } catch (e) {
        console.log('Response:', res.data.substring(0, 200));
      }
    }
    console.log('');
  }

  console.log('✅ Ferry seeding complete!\n');
  console.log('Now try the booking flow:');
  console.log('1. Go to http://localhost:3000/');
  console.log('2. Click on a ferry in the hero section');
  console.log('3. Click "Book Now"');
  console.log('4. Fill in booking details and submit');
}

seedFerries();
