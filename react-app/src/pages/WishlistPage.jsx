import { Link, useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { toSlug } from '../data/index.js';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  function handleMoveToCart(item) {
    // item.product_id is the DB product id; addToCart expects a product with .id
    addToCart({ ...item, id: item.product_id });
    removeFromWishlist(item.id); // wishlist row id
  }

  if (items.length === 0) {
    return (
      <div className="empty-page">
        <div className="empty-icon">♡</div>
        <h2>Your wishlist is empty</h2>
        <p>Save items you love by clicking the heart icon on any product.</p>
        <button className="auth-btn" style={{ width: 'auto', padding: '12px 32px' }} onClick={() => navigate('/')}>
          Explore Products
        </button>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="cart-header">
        <Link to="/" className="back-link">← Back to Shop</Link>
        <h1>My Wishlist <span className="cart-count-label">({items.length} {items.length === 1 ? 'item' : 'items'})</span></h1>
      </div>

      <div className="wishlist-grid">
        {items.map(item => (
          <div className="wishlist-card" key={item.id}>
            <div
              className={`wishlist-card-img ${item.ci}`}
              onClick={() => navigate(`/product/${toSlug(item.name)}`)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && navigate(`/product/${toSlug(item.name)}`)}
            >
              {item.e}
            </div>
            <div className="wishlist-card-body">
              <div className="wishlist-card-name">{item.name}</div>
              <div className="wishlist-card-cat">{item.cat}</div>
              <div className="wishlist-card-price">
                ${item.price}
                {item.old && <span className="wishlist-old">${item.old}</span>}
              </div>
              <div className="wishlist-card-actions">
                <button className="move-to-cart-btn" onClick={() => handleMoveToCart(item)}>
                  🛒 Move to Cart
                </button>
                <button className="wishlist-remove-btn" onClick={() => removeFromWishlist(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
