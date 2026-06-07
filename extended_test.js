const http = require('http');

const BASE_URL = 'http://localhost:5000';
const tests = [];

function makeRequest(method, path, body = null, token = null) {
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

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: data ? JSON.parse(data) : null
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            headers: res.headers,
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

async function test(name, fn) {
  try {
    const result = await fn();
    tests.push({ name, passed: true, result });
    console.log(`✅ ${name}`);
    if (result) console.log(`   ${result}`);
  } catch (e) {
    tests.push({ name, passed: false, error: e.message });
    console.log(`❌ ${name}`);
    console.log(`   Error: ${e.message}`);
  }
}

async function runTests() {
  console.log('='.repeat(80));
  console.log('EXTENDED INTEGRATION TEST SUITE - CMS & QUIZ FUNCTIONALITY');
  console.log('='.repeat(80));
  
  let adminToken = null;
  let memberToken = null;
  let announcementId = null;
  let eventId = null;
  let quizId = null;
  
  // Get tokens
  console.log('\n### SETUP: Getting tokens ###\n');
  
  try {
    const adminResponse = await makeRequest('POST', '/api/auth/login', {
      email: 'admin@aelcmachavaram.org',
      password: 'StrongPassword123'
    });
    adminToken = adminResponse.data.token;
    console.log('✅ Admin token obtained');
  } catch (e) {
    console.log('❌ Failed to get admin token');
    process.exit(1);
  }

  try {
    const memberResponse = await makeRequest('POST', '/api/auth/login', {
      email: 'testmember@aelcmachavaram.org',
      password: 'MemberPassword123'
    });
    memberToken = memberResponse.data.token;
    console.log('✅ Member token obtained');
  } catch (e) {
    console.log('❌ Failed to get member token');
  }

  // ========== TEST 4: Admin Dashboard - Announcements ==========
  console.log('\n### TEST 4: ADMIN DASHBOARD - ANNOUNCEMENTS ###\n');

  await test('Create announcement (admin)', async () => {
    const response = await makeRequest('POST', '/api/announcements', {
      titleEn: 'Test Announcement',
      titleTe: 'టెస్ట్ ప్రకటన',
      contentEn: 'This is a test announcement',
      contentTe: 'ఇది టెస్ట్ ప్రకటన',
      isPublished: false,
      isActive: true
    }, adminToken);
    
    if (response.status !== 201) {
      throw new Error(`Expected 201, got ${response.status}: ${JSON.stringify(response.data)}`);
    }
    
    announcementId = response.data._id;
    return `Created announcement ID: ${announcementId}`;
  });

  await test('Update announcement (admin)', async () => {
    const response = await makeRequest('PUT', `/api/announcements/${announcementId}`, {
      titleEn: 'Updated Announcement',
      titleTe: 'అప్ డేట్ చేసిన ప్రకటన'
    }, adminToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    return `Updated announcement title to: ${response.data.titleEn}`;
  });

  await test('Publish announcement (admin)', async () => {
    const response = await makeRequest('PUT', `/api/announcements/${announcementId}/publish`, {}, adminToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    if (!response.data.isPublished) {
      throw new Error('Announcement not marked as published');
    }
    
    return 'Announcement published successfully';
  });

  await test('Member sees published announcement', async () => {
    const response = await makeRequest('GET', '/api/announcements', null, memberToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    const published = response.data.some(a => a._id === announcementId && a.isPublished);
    if (!published) {
      throw new Error('Announcement not visible to member');
    }
    
    return 'Announcement visible to member';
  });

  await test('Delete announcement (mark inactive)', async () => {
    const response = await makeRequest('DELETE', `/api/announcements/${announcementId}`, {}, adminToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    return 'Announcement deleted (marked inactive)';
  });

  // ========== TEST 5: Home Page CMS ==========
  console.log('\n### TEST 5: HOME PAGE CMS ###\n');

  await test('Get home content', async () => {
    const response = await makeRequest('GET', '/api/home');
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    if (!response.data.welcomeTitle) {
      throw new Error('Missing home content structure');
    }
    
    return 'Home content structure verified';
  });

  await test('Update home content (admin)', async () => {
    const response = await makeRequest('PUT', '/api/home', {
      welcomeTitle: {
        en: 'Updated Welcome',
        te: 'అప్ డేట్ చేసిన స్వాగతం'
      }
    }, adminToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    return 'Home page content updated';
  });

  await test('Bilingual content retrieved', async () => {
    const response = await makeRequest('GET', '/api/home');
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    if (!response.data.welcomeTitle.en || !response.data.welcomeTitle.te) {
      throw new Error('Bilingual content missing');
    }
    
    return `EN: ${response.data.welcomeTitle.en}, TE: ${response.data.welcomeTitle.te}`;
  });

  // ========== TEST 6: Events CMS ==========
  console.log('\n### TEST 6: EVENTS CMS ###\n');

  await test('Create event (admin)', async () => {
    const response = await makeRequest('POST', '/api/events', {
      titleEn: 'Test Event',
      titleTe: 'టెస్ట్ ఈవెంట్',
      descriptionEn: 'A test event',
      descriptionTe: 'ఒక టెస్ట్ ఈవెంట్',
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      time: '18:00',
      venue: 'Church Hall',
      isPublished: false,
      isActive: true
    }, adminToken);
    
    if (response.status !== 201) {
      throw new Error(`Expected 201, got ${response.status}: ${JSON.stringify(response.data)}`);
    }
    
    eventId = response.data._id;
    return `Created event ID: ${eventId}`;
  });

  await test('Publish event (admin)', async () => {
    const response = await makeRequest('PUT', `/api/events/${eventId}/publish`, {}, adminToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    return 'Event published';
  });

  await test('Event appears in public list', async () => {
    const response = await makeRequest('GET', '/api/events');
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    const event = response.data.find(e => e._id === eventId);
    if (!event || !event.isPublished) {
      throw new Error('Event not visible publicly');
    }
    
    return 'Event visible in public list';
  });

  // ========== TEST 7: Quiz System ==========
  console.log('\n### TEST 7: QUIZ SYSTEM ###\n');

  await test('Create quiz with multiple question types (admin)', async () => {
    const response = await makeRequest('POST', '/api/quizzes', {
      titleEn: 'Test Quiz',
      titleTe: 'టెస్ట్ క్విజ్',
      descriptionEn: 'A test quiz',
      descriptionTe: 'ఒక టెస్ట్ క్విజ్',
      questions: [
        {
          text: 'What is 2+2?',
          type: 'multipleChoice',
          options: ['3', '4', '5', '6'],
          answer: '4',
          marks: 1
        },
        {
          text: 'True or False: Sky is blue',
          type: 'trueFalse',
          answer: 'true',
          marks: 1
        },
        {
          text: 'Fill: The capital of France is ___',
          type: 'fillBlank',
          answer: 'Paris',
          marks: 1
        },
        {
          text: 'What does God want from us?',
          type: 'shortAnswer',
          answer: 'Love',
          marks: 1
        }
      ],
      timeLimit: 5,
      totalMarks: 4,
      isPublished: false,
      isActive: true
    }, adminToken);
    
    if (response.status !== 201) {
      throw new Error(`Expected 201, got ${response.status}: ${JSON.stringify(response.data)}`);
    }
    
    quizId = response.data._id;
    if (!response.data.questions || response.data.questions.length !== 4) {
      throw new Error('Questions not properly saved');
    }
    
    return `Created quiz with 4 questions, ID: ${quizId}`;
  });

  await test('Duplicate quiz (admin)', async () => {
    const response = await makeRequest('POST', `/api/quizzes/${quizId}/duplicate`, {}, adminToken);
    
    if (response.status !== 201) {
      throw new Error(`Expected 201, got ${response.status}`);
    }
    
    if (!response.data.titleEn.includes('Copy')) {
      throw new Error('Duplicated quiz title not updated');
    }
    
    return `Duplicated quiz created: ${response.data._id}`;
  });

  await test('Publish quiz (admin)', async () => {
    const response = await makeRequest('PUT', `/api/quizzes/${quizId}/publish`, {}, adminToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    return 'Quiz published';
  });

  // ========== TEST 8: Member Experience ==========
  console.log('\n### TEST 8: MEMBER EXPERIENCE ###\n');

  await test('Member views announcements', async () => {
    const response = await makeRequest('GET', '/api/announcements', null, memberToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    return `Retrieved ${response.data.length} announcements`;
  });

  await test('Member views events', async () => {
    const response = await makeRequest('GET', '/api/events', null, memberToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    return `Retrieved ${response.data.length} events`;
  });

  await test('Member views quizzes', async () => {
    const response = await makeRequest('GET', '/api/quizzes', null, memberToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    const quiz = response.data.find(q => q._id === quizId);
    if (!quiz) {
      throw new Error('Published quiz not visible to member');
    }
    
    return `Retrieved ${response.data.length} quizzes, target quiz visible`;
  });

  // ========== TEST 9: Quiz Attempt ==========
  console.log('\n### TEST 9: QUIZ ATTEMPT & SCORING ###\n');

  await test('Member submits quiz attempt', async () => {
    const response = await makeRequest('POST', `/api/quizzes/${quizId}/submit`, {
      answers: {
        [quizId + '0']: '4',
        [quizId + '1']: 'true',
        [quizId + '2']: 'Paris',
        [quizId + '3']: 'Love'
      }
    }, memberToken);
    
    if (response.status !== 201) {
      throw new Error(`Expected 201, got ${response.status}: ${JSON.stringify(response.data)}`);
    }
    
    return `Quiz attempt submitted, score: ${response.data.score || 'withheld'}`;
  });

  // ========== TEST 10: Analytics ==========
  console.log('\n### TEST 10: ANALYTICS ###\n');

  await test('Admin views quiz analytics', async () => {
    const response = await makeRequest('GET', '/api/analytics/quizzes', null, adminToken);
    
    if (response.status !== 200) {
      throw new Error(`Expected 200, got ${response.status}`);
    }
    
    const analytics = response.data;
    if (!analytics.totalMembers || analytics.totalAttempts === undefined) {
      throw new Error('Missing analytics data');
    }
    
    return `Analytics: ${analytics.totalMembers} members, ${analytics.totalAttempts} attempts, Avg: ${analytics.averageScore}, Completion: ${analytics.completionRate}%`;
  });

  // ========== SUMMARY ==========
  console.log('\n' + '='.repeat(80));
  console.log('EXTENDED TEST SUMMARY');
  console.log('='.repeat(80) + '\n');
  
  const passed = tests.filter(t => t.passed).length;
  const failed = tests.filter(t => !t.passed).length;
  
  console.log(`Total Tests: ${tests.length}`);
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`Pass Rate: ${((passed / tests.length) * 100).toFixed(1)}%`);
  
  if (failed > 0) {
    console.log('\nFailed Tests:');
    tests.filter(t => !t.passed).forEach(t => {
      console.log(`  - ${t.name}: ${t.error}`);
    });
  }
  
  console.log('\n' + '='.repeat(80));
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(console.error);
