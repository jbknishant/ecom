import client from './client.js';

export const getCart        = ()           => client.get('/api/cart').then(r => r.data);
export const addToCart      = (product_id, quantity) => client.post('/api/cart', { product_id, quantity }).then(r => r.data);
export const updateCartItem = (id, quantity)         => client.put(`/api/cart/${id}`, { quantity }).then(r => r.data);
export const removeCartItem = (id)                   => client.delete(`/api/cart/${id}`).then(r => r.data);
export const clearCartAPI   = ()                     => client.delete('/api/cart').then(r => r.data);
