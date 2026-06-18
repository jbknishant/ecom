import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext.jsx';
import * as wishlistAPI from '../api/wishlist.js';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { isLoggedIn, loading: authLoading } = useAuth();
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    if (authLoading) return;
    if (isLoggedIn) {
      fetchWishlist();
    } else {
      setItems([]);
    }
  }, [isLoggedIn, authLoading]);

  async function fetchWishlist() {
    setLoading(true);
    setError(null);
    try {
      const data = await wishlistAPI.getWishlist();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // product is the full product object from PRODUCTS (has .id = product DB id)
  async function toggleWishlist(product) {
    const existing = items.find(i => i.product_id === product.id);
    if (existing) {
      setItems(prev => prev.filter(i => i.id !== existing.id));
      try {
        await wishlistAPI.removeFromWishlist(existing.id);
      } catch (err) {
        setError(err.message);
        fetchWishlist(); // revert
      }
    } else {
      try {
        const newItem = await wishlistAPI.addToWishlist(product.id);
        setItems(prev => [...prev, newItem]);
      } catch (err) {
        if (!err.message.includes('Already')) setError(err.message);
      }
    }
  }

  // wishlistItemId is the wishlist row id (item.id from the wishlist items)
  async function removeFromWishlist(wishlistItemId) {
    setItems(prev => prev.filter(i => i.id !== wishlistItemId));
    try {
      await wishlistAPI.removeFromWishlist(wishlistItemId);
    } catch {}
  }

  function isWishlisted(productId) {
    return items.some(i => i.product_id === productId);
  }

  function clearWishlist() {
    setItems([]);
  }

  return (
    <WishlistContext.Provider value={{ items, count: items.length, loading, error, toggleWishlist, removeFromWishlist, isWishlisted, clearWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
