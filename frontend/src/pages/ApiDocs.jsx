import React, { useState } from 'react';
import { Server, Code, Play, CheckCircle, AlertCircle, Copy, FileText, Lock, Globe } from 'lucide-react';

function ApiDocs() {
  const [activeTab, setActiveTab] = useState('all');
  const [testResult, setTestResult] = useState(null);
  const [testingEndpoint, setTestingEndpoint] = useState(null);

  const endpoints = [
    {
      id: 'health',
      method: 'GET',
      path: '/api/health',
      category: 'System',
      authRequired: false,
      description: 'Check backend server health status and uptime timestamp.',
      sampleResponse: `{
  "status": "OK",
  "message": "Backend server is running smoothly",
  "timestamp": "2026-08-31T08:46:02.691Z"
}`
    },
    {
      id: 'register',
      method: 'POST',
      path: '/api/auth/register',
      category: 'Auth',
      authRequired: false,
      description: 'Register a new student user with bcrypt password hashing & JWT generation.',
      sampleRequest: `{
  "name": "Kunj Sheth",
  "email": "24ce116@charusat.edu.in",
  "password": "password123"
}`,
      sampleResponse: `{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Kunj Sheth",
    "email": "24ce116@charusat.edu.in"
  }
}`
    },
    {
      id: 'login',
      method: 'POST',
      path: '/api/auth/login',
      category: 'Auth',
      authRequired: false,
      description: 'Authenticate user credentials and return signed 1-hour JWT access token.',
      sampleRequest: `{
  "email": "24ce116@charusat.edu.in",
  "password": "password123"
}`,
      sampleResponse: `{
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Kunj Sheth",
    "email": "24ce116@charusat.edu.in"
  }
}`
    },
    {
      id: 'me',
      method: 'GET',
      path: '/api/auth/me',
      category: 'Auth',
      authRequired: true,
      description: 'Get profile details of the currently authenticated JWT user token.',
      sampleResponse: `{
  "user": {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Kunj Sheth",
    "email": "24ce116@charusat.edu.in",
    "createdAt": "2026-08-31T08:00:00.000Z"
  }
}`
    },
    {
      id: 'get-tasks',
      method: 'GET',
      path: '/api/tasks',
      category: 'Tasks',
      authRequired: false,
      description: 'Fetch all tasks with optional search query (?search=...) & priority filter (?priority=...).',
      sampleResponse: `[
  {
    "_id": "1",
    "title": "Complete Practical 1 (React Components)",
    "description": "Build Header, About, Skills, and Footer reusable components.",
    "completed": true,
    "priority": "high",
    "createdAt": "2026-08-31T08:00:00.000Z"
  }
]`
    },
    {
      id: 'create-task',
      method: 'POST',
      path: '/api/tasks',
      category: 'Tasks',
      authRequired: false,
      description: 'Create a new task document in MongoDB database with automatic title trimming.',
      sampleRequest: `{
  "title": "Build Practical 7 JWT Pipeline",
  "description": "Verify token header Bearer pattern",
  "priority": "high"
}`,
      sampleResponse: `{
  "_id": "64f1a999c4d5e6f7a8b9c0d9",
  "title": "Build Practical 7 JWT Pipeline",
  "description": "Verify token header Bearer pattern",
  "priority": "high",
  "completed": false,
  "createdAt": "2026-08-31T08:45:00.000Z"
}`
    },
    {
      id: 'update-task',
      method: 'PUT',
      path: '/api/tasks/:id',
      category: 'Tasks',
      authRequired: false,
      description: 'Update existing task title, description, completed status, or priority level by ID.',
      sampleRequest: `{
  "completed": true,
  "priority": "medium"
}`,
      sampleResponse: `{
  "_id": "1",
  "title": "Complete Practical 1 (React Components)",
  "completed": true,
  "priority": "medium"
}`
    },
    {
      id: 'delete-task',
      method: 'DELETE',
      path: '/api/tasks/:id',
      category: 'Tasks',
      authRequired: false,
      description: 'Remove a task document from MongoDB by ID.',
      sampleResponse: `{
  "message": "Task deleted successfully",
  "id": "1"
}`
    }
  ];

  const filteredEndpoints = activeTab === 'all'
    ? endpoints
    : endpoints.filter(e => e.category.toLowerCase() === activeTab.toLowerCase());

  const handleTestEndpoint = async (endpoint) => {
    setTestingEndpoint(endpoint.id);
    setTestResult(null);
    try {
      let url = `http://localhost:5000${endpoint.path}`;
      let options = { method: endpoint.method, headers: { 'Content-Type': 'application/json' } };

      const token = localStorage.getItem('token');
      if (token) {
        options.headers['Authorization'] = `Bearer ${token}`;
      }

      if (endpoint.id === 'get-tasks') {
        url = 'http://localhost:5000/api/tasks';
      } else if (endpoint.id === 'create-task') {
        options.body = JSON.stringify({ title: 'Test Task from API Docs', priority: 'medium', description: 'Generated via interactive API explorer' });
      }

      if (endpoint.id === 'update-task' || endpoint.id === 'delete-task') {
        // Fetch tasks first to get a real ID
        const tasksRes = await fetch('http://localhost:5000/api/tasks');
        const tasksData = await tasksRes.json();
        if (Array.isArray(tasksData) && tasksData.length > 0) {
          const testId = tasksData[0]._id;
          url = `http://localhost:5000/api/tasks/${testId}`;
          if (endpoint.id === 'update-task') {
            options.body = JSON.stringify({ title: tasksData[0].title, completed: !tasksData[0].completed });
          }
        }
      }

      const response = await fetch(url, options);
      const data = await response.json();
      setTestResult({
        endpointId: endpoint.id,
        status: response.status,
        ok: response.ok,
        data
      });
    } catch (err) {
      setTestResult({
        endpointId: endpoint.id,
        status: 'Error',
        ok: false,
        data: { error: err.message || 'Server connection failed' }
      });
    } finally {
      setTestingEndpoint(null);
    }
  };

  const getMethodBadgeClass = (method) => {
    switch (method) {
      case 'GET': return 'badge-success';
      case 'POST': return 'badge-high';
      case 'PUT': return 'badge-medium';
      case 'DELETE': return 'badge-danger';
      default: return 'badge';
    }
  };

  return (
    <div>
      <div className="glass-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Server size={26} color="var(--accent-color)" /> Express REST API Specification & Explorer
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Practicals 4, 5, 6 & 7: Endpoints Reference, Request/Response Schemas & Live Tester
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <span className="badge" style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-color)' }}>
              Base URL: http://localhost:5000/api
            </span>
          </div>
        </div>

        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.2rem' }}>
          {['all', 'system', 'auth', 'tasks'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              style={{ textTransform: 'capitalize' }}
            >
              {tab === 'all' ? 'All Endpoints' : `${tab} APIs`}
            </button>
          ))}
        </div>
      </div>

      {/* Endpoints List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        {filteredEndpoints.map(endpoint => (
          <div key={endpoint.id} className="glass-card" style={{ marginBottom: 0 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <span className={`badge ${getMethodBadgeClass(endpoint.method)}`} style={{ fontSize: '0.85rem', padding: '0.3rem 0.7rem' }}>
                  {endpoint.method}
                </span>
                <code style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {endpoint.path}
                </code>
                {endpoint.authRequired ? (
                  <span className="badge" style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#ef4444', fontSize: '0.75rem' }}>
                    <Lock size={12} style={{ marginRight: '3px' }} /> Auth Required
                  </span>
                ) : (
                  <span className="badge" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981', fontSize: '0.75rem' }}>
                    <Globe size={12} style={{ marginRight: '3px' }} /> Public
                  </span>
                )}
              </div>

              <button
                onClick={() => handleTestEndpoint(endpoint)}
                disabled={testingEndpoint === endpoint.id}
                className="btn btn-secondary btn-sm"
                style={{ gap: '0.4rem' }}
              >
                <Play size={14} color="var(--accent-color)" />
                {testingEndpoint === endpoint.id ? 'Executing...' : 'Test Endpoint'}
              </button>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1rem' }}>
              {endpoint.description}
            </p>

            <div className="grid-2" style={{ gap: '1rem' }}>
              {endpoint.sampleRequest && (
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                    SAMPLE REQUEST BODY (JSON)
                  </span>
                  <pre style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', border: 'var(--glass-border)', fontSize: '0.82rem', overflowX: 'auto', color: '#a7f3d0' }}>
                    {endpoint.sampleRequest}
                  </pre>
                </div>
              )}

              <div style={{ gridColumn: endpoint.sampleRequest ? 'auto' : '1 / -1' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                  SAMPLE RESPONSE (JSON)
                </span>
                <pre style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', border: 'var(--glass-border)', fontSize: '0.82rem', overflowX: 'auto', color: '#93c5fd' }}>
                  {endpoint.sampleResponse}
                </pre>
              </div>
            </div>

            {/* Live Test Results Output */}
            {testResult && testResult.endpointId === endpoint.id && (
              <div style={{ marginTop: '1.2rem', padding: '1rem', borderRadius: '8px', background: testResult.ok ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', border: `1px solid ${testResult.ok ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}` }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: testResult.ok ? '#10b981' : '#ef4444', fontWeight: 600, fontSize: '0.9rem' }}>
                    {testResult.ok ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                    Live Execution Result (HTTP {testResult.status})
                  </div>
                </div>
                <pre style={{ background: 'rgba(0,0,0,0.4)', padding: '0.8rem', borderRadius: '6px', fontSize: '0.8rem', overflowX: 'auto', color: testResult.ok ? '#a7f3d0' : '#fca5a5', margin: 0 }}>
                  {JSON.stringify(testResult.data, null, 2)}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApiDocs;
