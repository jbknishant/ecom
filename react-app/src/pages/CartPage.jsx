import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function CartPage() {
  const { items, count, subtotal, removeFromCart, updateQty, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = subtotal > 0 ? (subtotal >= 500 ? 0 : 9.99) : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="empty-page">
        <div className="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <button className="auth-btn" style={{ width: 'auto', padding: '12px 32px' }} onClick={() => navigate('/')}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <Link to="/" className="back-link">← Continue Shopping</Link>
        <h1>Shopping Cart <span className="cart-count-label">({count} {count === 1 ? 'item' : 'items'})</span></h1>
        <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map(item => (
            <div className="cart-item" key={item.id}>
              <div className={`cart-item-img ${item.ci}`}>{item.e}</div>
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-cat">{item.cat}</div>
                <div className="cart-item-price">${item.price}</div>
              </div>
              <div className="cart-item-qty">
                <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
              </div>
              <div className="cart-item-line">${(item.price * item.qty).toFixed(2)}</div>
              <button className="cart-item-remove" onClick={() => removeFromCart(item.id)} aria-label="Remove">✕</button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span className="free-shipping">FREE</span> : `$${shipping.toFixed(2)}`}</span>
          </div>
          {shipping > 0 && (
            <div className="summary-note">Add ${(500 - subtotal).toFixed(2)} more for free shipping</div>
          )}
          <div className="summary-row">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="checkout-btn">Proceed to Checkout</button>
          <div className="summary-badges">
            <span>🔒 Secure checkout</span>
            <span>↩️ Free returns</span>
          </div>
        </div>
      </div>
    </div>
  );
}
