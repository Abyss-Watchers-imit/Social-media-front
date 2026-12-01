import { apiRequest } from './client';

export async function login(email, password) {
  return apiRequest('/login', {
    method: 'POST',
    body: { email, password },
  });
}

export async function register(name, email, password) {
  return apiRequest('/register', {
    method: 'POST',
    body: { name, email, password },
  });
}

export async function getMe() {
  return apiRequest('/me');
}
