/**
 * Automated Verification Script for Express Task Manager REST API (Practicals 4 - 7)
 * Student: Kunj Sheth (24CE116)
 */
const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
};

const makeRequest = (path, method = 'GET', data = null, customHeaders = {}) => {
  return new Promise((resolve, reject) => {
    const reqOptions = {
      ...options,
      path,
      method,
      headers: {
        ...options.headers,
        ...customHeaders
      }
    };

    const req = http.request(reqOptions, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({ status: res.statusCode, body: parsed });
        } catch (err) {
          resolve({ status: res.statusCode, body });
        }
      });
    });

    req.on('error', reject);
    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
};

async function runTests() {
  console.log('==================================================');
  console.log('🧪 Starting Automated Backend REST API Verification');
  console.log('==================================================\n');

  try {
    // 1. Health check
    const health = await makeRequest('/api/health');
    console.log(`[1] GET /api/health => Status: ${health.status}`, health.body.status === 'OK' ? '✅ PASS' : '❌ FAIL');

    // 2. User Registration
    const testUser = {
      name: 'Kunj Sheth Test',
      email: `test.${Date.now()}@charusat.edu.in`,
      password: 'password123'
    };
    const reg = await makeRequest('/api/auth/register', 'POST', testUser);
    console.log(`[2] POST /api/auth/register => Status: ${reg.status}`, reg.status === 201 ? '✅ PASS' : '❌ FAIL');
    const token = reg.body.token;

    // 3. User Login
    const login = await makeRequest('/api/auth/login', 'POST', { email: testUser.email, password: testUser.password });
    console.log(`[3] POST /api/auth/login => Status: ${login.status}`, login.status === 200 ? '✅ PASS' : '❌ FAIL');

    // 4. Authenticated Profile /me
    const me = await makeRequest('/api/auth/me', 'GET', null, { Authorization: `Bearer ${token}` });
    console.log(`[4] GET /api/auth/me => Status: ${me.status}`, me.status === 200 ? '✅ PASS' : '❌ FAIL');

    // 5. GET Tasks
    const getTasks = await makeRequest('/api/tasks');
    console.log(`[5] GET /api/tasks => Status: ${getTasks.status} (${Array.isArray(getTasks.body) ? getTasks.body.length : 0} tasks)`, getTasks.status === 200 ? '✅ PASS' : '❌ FAIL');

    // 6. POST Task Creation
    const newTask = {
      title: 'Automated Test Task 24CE116',
      description: 'Created by backend verification test runner',
      priority: 'high'
    };
    const postTask = await makeRequest('/api/tasks', 'POST', newTask);
    console.log(`[6] POST /api/tasks => Status: ${postTask.status}`, postTask.status === 201 ? '✅ PASS' : '❌ FAIL');
    const createdId = postTask.body._id;

    // 7. PUT Task Update
    if (createdId) {
      const putTask = await makeRequest(`/api/tasks/${createdId}`, 'PUT', { completed: true, priority: 'medium' });
      console.log(`[7] PUT /api/tasks/${createdId} => Status: ${putTask.status}`, putTask.status === 200 ? '✅ PASS' : '❌ FAIL');

      // 8. DELETE Task
      const delTask = await makeRequest(`/api/tasks/${createdId}`, 'DELETE');
      console.log(`[8] DELETE /api/tasks/${createdId} => Status: ${delTask.status}`, delTask.status === 200 ? '✅ PASS' : '❌ FAIL');
    }

    console.log('\n==================================================');
    console.log('🎉 All Backend API Endpoint Tests Completed!');
    console.log('==================================================');
  } catch (error) {
    console.error('❌ Test execution error:', error.message);
  }
}

runTests();
