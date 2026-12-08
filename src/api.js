// API client for the Django backend.
// Set REACT_APP_API_URL in a .env file to point at a deployed backend.
// Default is the local Django dev server.
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  if (res.status === 204) return null;
  return res.json();
}

export const getTasks = () => request('/tasks/');
export const createTask = (title) =>
  request('/tasks/', { method: 'POST', body: JSON.stringify({ title }) });
export const updateTask = (id, data) =>
  request(`/tasks/${id}/`, { method: 'PATCH', body: JSON.stringify(data) });
export const deleteTaskApi = (id) =>
  request(`/tasks/${id}/`, { method: 'DELETE' });
