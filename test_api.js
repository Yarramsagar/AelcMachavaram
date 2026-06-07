const http = require('http');

const BASE_URL = 'http://localhost:5000/api';

function makeRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            data: JSON.parse(data)
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            data: data
          });
        }
      });
    });

    req.on('error', reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('='.repeat(80));
  console.log('TEST 2: ADMIN SEEDER & LOGIN TEST');
  console.log('='.repeat(80));

  let adminToken = null;
  
  try {
    const loginData = {
      email: 'admin@aelcmachavaram.org',
      password: 'StrongPassword123'
    };
    
    const response = await makeRequest('POST', '/auth/login', loginData);
    console.log(`✅ Status: ${response.status}`);
    console.log(`Response:`, JSON.stringify(response.data, null, 2));
    
    if (response.status === 200 && response.data.token) {
      adminToken = response.data.token;
      console.log(`✅ Admin login successful`);
      console.log(`✅ Token received: ${adminToken.substring(0, 50)}...`);
    } else {
      console.log('❌ Admin login failed');
    }
  } catch (e) {
    console.log(`❌ Error: ${e.message}`);
  }

  console.log('\n' + '='.repeat(80));
  console.log('TEST 14.1: API HEALTH ENDPOINT');
  console.log('='.repeat(80));

  try {
    const response = await makeRequest('GET', '/health');
    console.log(`✅ Status: ${response.status}`);
    console.log(`Response:`, JSON.stringify(response.data, null, 2));
    if (response.status === 200 && response.data.status === 'ok') {
      console.log('✅ Health check passed');
    }
  } catch (e) {
    console.log(`❌ Error: ${e.message}`);
  }

  console.log('\n' + '='.repeat(80));
  console.log('TEST 14.2: GET HOME CONTENT');
  console.log('='.repeat(80));

  try {
    const response = await makeRequest('GET', '/home');
    console.log(`✅ Status: ${response.status}`);
    if (response.status === 200) {
      console.log(`Response keys:`, Object.keys(response.data));
      console.log('✅ Home content retrieved');
    }
  } catch (e) {
    console.log(`❌ Error: ${e.message}`);
  }

  console.log('\n' + '='.repeat(80));
  console.log('TEST 14.3: GET ANNOUNCEMENTS');
  console.log('='.repeat(80));

  try {
    const response = await makeRequest('GET', '/announcements');
    console.log(`✅ Status: ${response.status}`);
    if (response.status === 200) {
      console.log(`Announcements count: ${Array.isArray(response.data) ? response.data.length : 'N/A'}`);
      console.log('✅ Announcements retrieved');
    }
  } catch (e) {
    console.log(`❌ Error: ${e.message}`);
  }

  console.log('\n' + '='.repeat(80));
  console.log('TEST 14.4: GET EVENTS');
  console.log('='.repeat(80));

  try {
    const response = await makeRequest('GET', '/events');
    console.log(`✅ Status: ${response.status}`);
    if (response.status === 200) {
      console.log(`Events count: ${Array.isArray(response.data) ? response.data.length : 'N/A'}`);
      console.log('✅ Events retrieved');
    }
  } catch (e) {
    console.log(`❌ Error: ${e.message}`);
  }

  console.log('\n' + '='.repeat(80));
  console.log('TEST 14.5: GET QUIZZES');
  console.log('='.repeat(80));

  try {
    const response = await makeRequest('GET', '/quizzes');
    console.log(`✅ Status: ${response.status}`);
    if (response.status === 200) {
      console.log(`Quizzes count: ${Array.isArray(response.data) ? response.data.length : 'N/A'}`);
      console.log('✅ Quizzes retrieved');
    }
  } catch (e) {
    console.log(`❌ Error: ${e.message}`);
  }

  console.log('\n' + '='.repeat(80));
  console.log('TEST 15.1: INVALID LOGIN TEST');
  console.log('='.repeat(80));

  try {
    const loginData = {
      email: 'admin@aelcmachavaram.org',
      password: 'WrongPassword123'
    };
    
    const response = await makeRequest('POST', '/auth/login', loginData);
    console.log(`Status: ${response.status}`);
    if (response.status !== 200) {
      console.log(`✅ Invalid login correctly rejected: ${response.status}`);
    } else {
      console.log('❌ Invalid login was accepted (should have failed)');
    }
  } catch (e) {
    console.log(`❌ Error: ${e.message}`);
  }

  console.log('\n' + '='.repeat(80));
  console.log('TEST 15.2: NON-EXISTENT USER LOGIN');
  console.log('='.repeat(80));

  try {
    const loginData = {
      email: 'nonexistent@example.com',
      password: 'SomePassword123'
    };
    
    const response = await makeRequest('POST', '/auth/login', loginData);
    console.log(`Status: ${response.status}`);
    if (response.status !== 200) {
      console.log(`✅ Non-existent user login correctly rejected: ${response.status}`);
    } else {
      console.log('❌ Non-existent user login was accepted (should have failed)');
    }
  } catch (e) {
    console.log(`❌ Error: ${e.message}`);
  }
}

runTests().catch(console.error);
