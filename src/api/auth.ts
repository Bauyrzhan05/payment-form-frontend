import api from './axios';

// Backend LoginRequest: email + password (username емес!)
export const login = (email: string, password: string) =>
  api.post('/api/auth/login', { email, password });

// Backend RegisterRequest: username + email + password
export const register = (username: string, email: string, password: string) =>
  api.post('/api/auth/register', { username, email, password });
