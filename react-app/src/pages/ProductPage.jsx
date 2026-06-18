import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { SwiperSlide } from 'swiper/react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import CardSwiper from '../components/shared/CardSwiper.jsx';
import ProductCard from '../components/shared/ProductCard.jsx';
import { PRODUCTS, toSlug, CARD_BREAKPOINTS } from '../data/index.js';
import { getProductDetail } from '../data/productDetails.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';

/* ── HELPERS ── */
function Stars({ rating, size = 'md' }) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span className={`star-display star-${size}`}>
      {'★'.repeat(full)}{half ? '½' : ''}{'☆'.repeat(empty)}
    </span>
  );
}

function getDeliveryRange() {
  const now  = new Date();
  const from = new Date(now); from.setDate(from.getDate() + 2);
  const to   = new Date(now); to.setDate(to.getDate()   + 5);
  const fmt  = { month: 'short', day: 'numeric' };
  return `${from.toLocaleDateString('en-US', fmt)} – ${to.toLocaleDateString('en-US', fmt)}`;
}

/* ── GALLERY ── */
function ProductGallery({ product, detail }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="pg-gallery">
      <div className={`pg-main-img ${detail.images[active].ci}${zoomed ? ' zoomed' : ''}`}
           onClick={() => setZoomed(z => !z)}
           title={zoomed ? 'Click to zoom out' : 'Click to zoom in'}>
        <span className="pg-emoji">{product.e}</span>
        <span className="pg-view-label">{detail.images[active].label}</span>
        {product.old && (
          <div className="pg-discount-badge">
            -{Math.round((1 - product.price / product.old) * 100)}%
          </div>
        )}
        <div className="pg-zoom-hint">{zoomed ? '🔍−' : '🔍+'}</div>
      </div>

      <div className="pg-thumbs">
        {detail.images.map((img, i) => (
          <button
            key={i}
            className={`pg-thumb ${img.ci}${active === i ? ' active' : ''}`}
            onClick={() => { setActive(i); setZoomed(false); }}
            aria-label={img.label}
            title={img.label}
          >
            <span className="pg-thumb-emoji">{product.e}</span>
            <span className="pg-thumb-label">{img.label}</span>
          </button>
        ))}
      </div>

      <div className="pg-share-row">
        <span className="pg-share-label">Share:</span>
        {[{ icon: 'f', label: 'Facebook' }, { icon: '𝕏', label: 'Twitter' }, { icon: '◉', label: 'Instagram' }, { icon: '▶', label: 'YouTube' }].map(s => (
          <a key={s.label} href="#" className="pg-share-icon" aria-label={s.label}>{s.icon}</a>
        ))}
      </div>
    </div>
  );
}

/* ── PRODUCT INFO ── */
function ProductInfo({ product, detail }) {
  const [qty,        setQty]      = useState(1);
  const [colorIdx,   setColorIdx] = useState(0);
  const [cartAdded,  setCartAdded]  = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const { isLoggedIn }                    = useAuth();
  const { addToCart }                     = useCart();
  const { toggleWishlist, isWishlisted }  = useWishlist();
  const navigate   = useNavigate();
  const location   = useLocation();
  const wishlisted = isWishlisted(product.id);

  const discount  = product.old ? Math.round((1 - product.price / product.old) * 100) : 0;
  const inStock   = detail.stock > 0;
  const lowStock  = detail.stock > 0 && detail.stock <= 6;
  const stockTxt  = !inStock ? 'Out of Stock'
                  : lowStock ? `Low Stock — Only ${detail.stock} left`
                  : `In Stock (${detail.stock} units)`;

  async function handleAddToCart() {
    if (!isLoggedIn) { navigate('/login', { state: { from: location } }); return; }
    if (cartLoading) return;
    setCartLoading(true);
    await addToCart(product, qty);
    setCartLoading(false);
    setCartAdded(true);
    setTimeout(() => setCartAdded(false), 2000);
  }

  function handleWishlistToggle() {
    if (!isLoggedIn) { navigate('/login', { state: { from: location } }); return; }
    toggleWishlist(product);
  }

  return (
    <div className="pg-info">
      {/* Badge row */}
      <div className="pg-badges-row">
        {product.badge && (
          <span className={`card-badge badge-${product.badge}`} style={{ position: 'static' }}>
            {{ new: 'New', hot: '🔥 Hot', sale: 'Sale', limited: 'Limited' }[product.badge]}
          </span>
        )}
        <span className="pg-brand-pill">AudioPro</span>
      </div>

      <h1 className="pg-name">{product.name}</h1>

      {/* Rating */}
      <div className="pg-rating-row">
        <Stars rating={product.r} />
        <span className="pg-rating-num">{product.r}</span>
        <a href="#reviews" className="pg-review-link">({product.rv.toLocaleString()} reviews)</a>
        <span className="pg-sep">·</span>
        <span className="pg-sku">SKU: AP-{product.ci.toUpperCase()}-001</span>
      </div>

      {/* Price */}
      <div className="pg-price-row">
        <span className="pg-price">${product.price}</span>
        {product.old && <span className="pg-old-price">${product.old}</span>}
        {discount > 0 && <span className="pg-discount-pill">-{discount}% OFF</span>}
      </div>
      {product.old && (
        <div className="pg-savings">You save ${product.old - product.price} on this order</div>
      )}

      <p className="pg-short-desc">{detail.shortDesc}</p>

      {/* Availability */}
      <div className={`pg-availability ${!inStock ? 'out-of-stock' : lowStock ? 'low-stock' : 'in-stock'}`}>
        <span className="pg-avail-dot" />
        {stockTxt}
      </div>

      {/* Color */}
      <div className="pg-option-group">
        <div className="pg-option-label">
          Color: <strong>{detail.colors[colorIdx].name}</strong>
        </div>
        <div className="pg-color-swatches">
          {detail.colors.map((c, i) => (
            <button
              key={i}
              className={`pg-swatch${colorIdx === i ? ' active' : ''}`}
              style={{ background: c.hex, border: c.hex === '#e2e8f0' || c.hex === '#f8fafc' ? '1px solid #475569' : 'none' }}
              onClick={() => setColorIdx(i)}
              title={c.name}
              aria-label={c.name}
            />
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="pg-option-group">
        <div className="pg-option-label">Quantity</div>
        <div className="pg-qty-row">
          <div className="pg-qty-stepper">
            <button onClick={() => setQty(q => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease">−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(q => Math.min(10, q + 1))} disabled={qty >= 10} aria-label="Increase">+</button>
          </div>
          <span className="pg-qty-hint">Max 10 per order</span>
        </div>
      </div>

      {/* Actions */}
      <div className="pg-actions">
        <button className={`pg-btn-cart${cartAdded ? ' added' : ''}`} onClick={handleAddToCart} disabled={!inStock || cartLoading}>
          {cartAdded ? '✓ Added to Cart' : '🛒 Add to Cart'}
        </button>
        <button className="pg-btn-buy" disabled={!inStock}>⚡ Buy Now</button>
        <button
          className={`pg-btn-wish${wishlisted ? ' active' : ''}`}
          onClick={handleWishlistToggle}
          aria-label="Wishlist"
          title={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          {wishlisted ? '♥' : '♡'}
        </button>
      </div>

      {/* Trust badges */}
      <div className="pg-trust">
        {[
          ['🚚', 'Free shipping on orders $99+'],
          ['↩️', '30-day free returns'],
          ['🛡️', '2-year warranty included'],
          ['🔒', 'Secure, encrypted checkout'],
        ].map(([icon, text]) => (
          <div key={text} className="pg-trust-item">
            <span className="pg-trust-icon">{icon}</span>
            <span>{text}</span>
          </div>
        ))}
      </div>

      {/* Delivery */}
      <div className="pg-delivery">
        <span className="pg-del-icon">📦</span>
        <div>
          <div className="pg-del-label">Estimated Delivery</div>
          <div className="pg-del-date">{getDeliveryRange()}</div>
        </div>
      </div>

      {/* Sold by */}
      <div className="pg-sold-by">
        Sold and fulfilled by <strong>AudioPro</strong> · <a href="#" className="pg-review-link">View seller profile</a>
      </div>
    </div>
  );
}

/* ── RATING BREAKDOWN ── */
function RatingBreakdown({ rating, total, breakdown }) {
  return (
    <div className="rb-wrap">
      <div className="rb-score">{rating}</div>
      <Stars rating={rating} size="lg" />
      <div className="rb-total">{total.toLocaleString()} verified reviews</div>
      <div className="rb-bars">
        {[5, 4, 3, 2, 1].map(star => (
          <div key={star} className="rb-row">
            <span className="rb-label">{star}★</span>
            <div className="rb-bar-bg">
              <div
                className="rb-bar-fill"
                style={{ width: `${Math.round((breakdown[star] ?? 0) / total * 100)}%` }}
              />
            </div>
            <span className="rb-count">{(breakdown[star] ?? 0).toLocaleString()}</span>
          </div>
        ))}
      </div>
      <button className="pg-write-review">✏️ Write a Review</button>
    </div>
  );
}

/* ── REVIEW CARD ── */
function ReviewCard({ review }) {
  const [helpful, setHelpful] = useState(review.helpful);
  const [voted,   setVoted]   = useState(false);

  function handleHelpful() {
    if (voted) return;
    setHelpful(h => h + 1);
    setVoted(true);
  }

  return (
    <div className="rev-card">
      <div className="rev-header">
        <div className="rev-av" style={{ background: review.bg }}>{review.ini}</div>
        <div className="rev-meta-col">
          <div className="rev-name">{review.name}</div>
          <div className="rev-meta">
            <Stars rating={review.rating} size="sm" />
            <span className="rev-date">{review.date}</span>
            {review.verified && <span className="rev-verified">✓ Verified Purchase</span>}
          </div>
        </div>
      </div>
      <div className="rev-title">"{review.title}"</div>
      <p className="rev-body">{review.body}</p>
      <div className="rev-footer">
        <span className="rev-helpful-txt">Was this helpful?</span>
        <button className={`rev-helpful-btn${voted ? ' voted' : ''}`} onClick={handleHelpful}>
          👍 Yes ({helpful})
        </button>
        <button className="rev-helpful-btn">👎 No</button>
      </div>
    </div>
  );
}

/* ── PRODUCT TABS ── */
function ProductTabs({ detail }) {
  const [tab, setTab] = useState('description');

  const tabs = [
    { key: 'description', label: 'Description'                         },
    { key: 'specs',       label: 'Specifications'                      },
    { key: 'reviews',     label: `Reviews (${detail.rv.toLocaleString()})` },
  ];

  return (
    <section className="pg-tabs-section" id="reviews">
      <div className="container">
        <div className="pg-tabs-bar">
          {tabs.map(t => (
            <button
              key={t.key}
              className={`pg-tab-btn${tab === t.key ? ' active' : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'description' && (
          <div className="pg-tab-content">
            <div className="pg-desc-cols">
              <div className="pg-desc-paras">
                {detail.longDesc.map((para, i) => (
                  <p key={i} className="pg-desc-para">{para}</p>
                ))}
              </div>
              <div className="pg-key-features">
                <div className="pg-kf-title">Key Specifications</div>
                {detail.specs.slice(0, 6).map(([k, v]) => (
                  <div key={k} className="pg-kf-item">
                    <div className="pg-kf-key">{k}</div>
                    <div className="pg-kf-val">{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pg-inbox">
              <div className="pg-inbox-title">📦 What's in the Box</div>
              <div className="pg-inbox-items">
                {['Product unit', 'Detachable cable / power cable', '6.35mm adapter', 'User manual & warranty card', 'Rigid carry case'].map(item => (
                  <span key={item} className="pg-inbox-item">✓ {item}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'specs' && (
          <div className="pg-tab-content">
            <table className="pg-specs-table">
              <tbody>
                {detail.specs.map(([key, val]) => (
                  <tr key={key}>
                    <td className="spec-key">{key}</td>
                    <td className="spec-val">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'reviews' && (
          <div className="pg-tab-content">
            <div className="pg-reviews-layout">
              <RatingBreakdown rating={detail.r} total={detail.rv} breakdown={detail.reviewBreakdown} />
              <div className="pg-reviews-list">
                <div className="pg-reviews-toolbar">
                  <span className="pg-reviews-count">{detail.rv.toLocaleString()} reviews</span>
                  <select className="pg-sort-select">
                    <option>Most Recent</option>
                    <option>Most Helpful</option>
                    <option>Highest Rated</option>
                    <option>Lowest Rated</option>
                  </select>
                </div>
                {detail.reviews.map((r, i) => <ReviewCard key={i} review={r} />)}
                <button className="pg-load-more">Load More Reviews</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── RELATED PRODUCTS ── */
function RelatedProducts({ product }) {
  const related = PRODUCTS
    .filter(p => p.cat === product.cat && p.name !== product.name)
    .slice(0, 6);

  if (!related.length) return null;

  return (
    <section className="pg-related">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">You May Also Like</div>
            <h2 className="section-title">Related Products</h2>
            <p className="section-sub">More from the {product.cat} collection</p>
          </div>
        </div>
        <CardSwiper breakpoints={CARD_BREAKPOINTS}>
          {related.map((item, i) => (
            <SwiperSlide key={i}>
              <ProductCard item={item} />
            </SwiperSlide>
          ))}
        </CardSwiper>
      </div>
    </section>
  );
}

/* ── MAIN PAGE ── */
export default function ProductPage() {
  const { slug }    = useParams();
  const navigate    = useNavigate();
  const product     = PRODUCTS.find(p => toSlug(p.name) === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!product) {
    return (
      <>
        <Navbar />
        <div style={{ padding: '140px 0', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
          <h2 style={{ marginBottom: 12 }}>Product not found</h2>
          <p style={{ color: '#64748b', marginBottom: 24 }}>The product you're looking for doesn't exist.</p>
          <button className="pg-btn-cart" style={{ display: 'inline-block', padding: '12px 28px' }} onClick={() => navigate('/')}>
            ← Back to Shop
          </button>
        </div>
        <Footer />
      </>
    );
  }

  const detail = getProductDetail(product);

  return (
    <>
      <Navbar />
      <main className="pg-page">

        {/* Breadcrumb */}
        <div className="pg-breadcrumb-bar">
          <div className="container">
            <nav className="pg-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>›</span>
              <Link to="/#products">{product.cat.charAt(0).toUpperCase() + product.cat.slice(1)}</Link>
              <span>›</span>
              <span>{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Product layout */}
        <div className="container">
          <div className="pg-layout">
            <ProductGallery product={product} detail={detail} />
            <ProductInfo    product={product} detail={detail} />
          </div>
        </div>

        {/* Tabs */}
        <ProductTabs detail={detail} />

        {/* Related */}
        <RelatedProducts product={product} />

      </main>
      <Footer />
    </>
  );
}
