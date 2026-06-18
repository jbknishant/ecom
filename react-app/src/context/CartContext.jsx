import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext.jsx';
import * as cartAPI from '../api/cart.js';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isLoggedIn, loading: authLoading } = useAuth();
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  // Fetch cart from API when auth state resolves
  useEffect(() => {
    if (authLoading) return;
    if (isLoggedIn) {
      fetchCart();
    } else {
      setItems([]);
    }
  }, [isLoggedIn, authLoading]);

  async function fetchCart() {
    setLoading(true);
    setError(null);
    try {
      const data = await cartAPI.getCart();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function addToCart(product, qty = 1) {
    try {
      const item = await cartAPI.addToCart(product.id, qty);
      setItems(prev => {
        const exists = prev.find(i => i.product_id === product.id);
        return exists
          ? prev.map(i => i.product_id === product.id ? item : i)
          : [...prev, item];
      });
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeFromCart(cartItemId) {
    setItems(prev => prev.filter(i => i.id !== cartItemId));
    try {
      await cartAPI.removeCartItem(cartItemId);
    } catch (err) {
      setError(err.message);
      fetchCart(); // revert on failure
    }
  }

  async function updateQty(cartItemId, qty) {
    if (qty < 1) { removeFromCart(cartItemId); return; }
    setItems(prev => prev.map(i => i.id === cartItemId ? { ...i, qty } : i));
    try {
      await cartAPI.updateCartItem(cartItemId, qty);
    } catch (err) {
      setError(err.message);
      fetchCart(); // revert on failure
    }
  }

  async function clearCart() {
    setItems([]);
    try {
      await cartAPI.clearCartAPI();
    } catch {}
  }

  const count    = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, count, subtotal, loading, error, addToCart, removeFromCart, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
