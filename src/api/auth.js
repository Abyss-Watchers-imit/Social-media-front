import { apiRequest } from './client';

export async function login(email, password) {
  const data = await apiRequest('/login', {
    method: 'POST',
    body: { email, password },
  });
  if (data?.token) {
    localStorage.setItem('token', data.token);
  }
  return data;
}

export async function register(name, email, password) {
  const data = await apiRequest('/register', {
    method: 'POST',
    body: { name, email, password },
  });
  if (data?.token) {
    localStorage.setItem('token', data.token);
  }
  return data;
}

export async function getMe() {
  return apiRequest('/me');
}
