import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toSlug } from '../../data/index.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';

const BADGE_CLASS  = { new: 'badge-new', hot: 'badge-hot', sale: 'badge-sale', limited: 'badge-limited' };
const BADGE_LABEL  = { new: 'New', hot: '🔥 Hot', sale: 'Sale', limited: 'Limited' };

function Stars({ rating }) {
  return (
    <span className="card-stars">
      {'★'.repeat(Math.floor(rating))}{rating % 1 >= 0.5 ? '½' : ''}{' '}{rating}
    </span>
  );
}

export default function ProductCard({ item, showRank = false }) {
  const [added,   setAdded]   = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();
  const { isLoggedIn }                    = useAuth();
  const { addToCart }                     = useCart();
  const { toggleWishlist, isWishlisted }  = useWishlist();
  const wishlisted = isWishlisted(item.id);

  function requireLogin(e) {
    e.stopPropagation();
    navigate('/login', { state: { from: location } });
  }

  async function handleCart(e) {
    e.stopPropagation();
    if (!isLoggedIn) { requireLogin(e); return; }
    if (loading) return;
    setLoading(true);
    await addToCart(item);
    setLoading(false);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  function handleWishlist(e) {
    e.stopPropagation();
    if (!isLoggedIn) { requireLogin(e); return; }
    toggleWishlist(item);
  }

  function handleCardClick() {
    navigate(`/product/${toSlug(item.name)}`);
  }

  return (
    <div className="product-card" onClick={handleCardClick} role="button" tabIndex={0}
         onKeyDown={e => e.key === 'Enter' && handleCardClick()}>
      <div className={`card-img ${item.ci}`}>
        {item.e}
        {item.badge && !showRank && (
          <span className={`card-badge ${BADGE_CLASS[item.badge]}`}>
            {BADGE_LABEL[item.badge]}
          </span>
        )}
        {showRank && <div className="rank-num">#{item.rank}</div>}
        {showRank && <span className="card-badge badge-hot">🔥 Bestseller</span>}
        <button
          className={`card-wishlist-btn${wishlisted ? ' wishlisted' : ''}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {wishlisted ? '♥' : '♡'}
        </button>
      </div>

      <div className="card-body">
        {!showRank && <div className="card-cat">{item.cat}</div>}
        <div className="card-name">{item.name}</div>

        <div className="card-rating">
          <Stars rating={item.r} />
          <span className="card-rv">({item.rv.toLocaleString()})</span>
        </div>

        {showRank && (
          <div style={{ fontSize: '.74rem', color: '#64748b', marginBottom: 10 }}>
            {item.sold} sold this year
          </div>
        )}

        <div className="card-footer-row">
          <div>
            <span className="card-price">${item.price}</span>
            {item.old && <span className="card-old">${item.old}</span>}
          </div>
          <button
            className={`cart-btn${added ? ' added' : ''}`}
            onClick={handleCart}
            disabled={loading}
            aria-label={`Add ${item.name} to cart`}
          >
            {loading ? '…' : added ? '✓' : '+'}
          </button>
        </div>
      </div>
    </div>
  );
}
