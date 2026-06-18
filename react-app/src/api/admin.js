import client from './client.js';

export const getStats          = ()           => client.get('/api/admin/stats').then(r => r.data);

export const getAdminProducts  = (params)     => client.get('/api/admin/products', { params }).then(r => r.data);
export const createProduct     = (data)       => client.post('/api/admin/products', data).then(r => r.data);
export const updateProduct     = (id, data)   => client.put(`/api/admin/products/${id}`, data).then(r => r.data);
export const deleteProduct     = (id)         => client.delete(`/api/admin/products/${id}`).then(r => r.data);

export const getAdminUsers     = (params)     => client.get('/api/admin/users', { params }).then(r => r.data);
export const updateUserRole    = (id, is_admin) => client.patch(`/api/admin/users/${id}/role`, { is_admin }).then(r => r.data);
export const deleteUser        = (id)         => client.delete(`/api/admin/users/${id}`).then(r => r.data);
