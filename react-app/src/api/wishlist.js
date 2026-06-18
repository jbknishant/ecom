import client from './client.js';

export const getWishlist        = ()           => client.get('/api/wishlist').then(r => r.data);
export const addToWishlist      = (product_id) => client.post('/api/wishlist', { product_id }).then(r => r.data);
export const removeFromWishlist = (id)         => client.delete(`/api/wishlist/${id}`).then(r => r.data);
