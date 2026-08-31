const BASE_URL = 'http://localhost:5000/api';

// Helper for authenticated & unauthenticated fetch requests
export const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = data.error || data.message || `Request failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return data;
};

// Task Endpoints
export const getTasks = (search = '', priority = '') => {
  let query = '';
  const params = new URLSearchParams();
  if (search) params.append('search', search);
  if (priority) params.append('priority', priority);
  if (params.toString()) query = `?${params.toString()}`;
  return apiFetch(`/tasks${query}`);
};

export const createTask = (taskData) => {
  return apiFetch('/tasks', {
    method: 'POST',
    body: JSON.stringify(taskData),
  });
};

export const updateTask = (id, taskData) => {
  return apiFetch(`/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(taskData),
  });
};

export const deleteTask = (id) => {
  return apiFetch(`/tasks/${id}`, {
    method: 'DELETE',
  });
};

// Auth Endpoints
export const registerUserApi = (userData) => {
  return apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
};

export const loginUserApi = (credentials) => {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
};
