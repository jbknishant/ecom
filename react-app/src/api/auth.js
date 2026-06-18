import client from './client.js';

export const login = (email, password) =>
  client.post('/api/auth/login', { email, password }).then(r => r.data);

export const register = (name, email, password) =>
  client.post('/api/auth/register', { name, email, password }).then(r => r.data);

export const changePassword = (currentPassword, newPassword) =>
  client.put('/api/auth/password', { currentPassword, newPassword }).then(r => r.data);
