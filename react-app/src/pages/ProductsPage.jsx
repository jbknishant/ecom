import { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import ProductCard from '../components/shared/ProductCard.jsx';
import { PRODUCTS, toSlug } from '../data/index.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';

/* ─── constants ─── */
const SORT_OPTIONS = [
  { value: 'featured',   label: 'Featured'           },
  { value: 'price-asc',  label: 'Price: Low → High'  },
  { value: 'price-desc', label: 'Price: High → Low'  },
  { value: 'rating',     label: 'Top Rated'          },
  { value: 'reviews',    label: 'Most Reviewed'      },
  { value: 'name',       label: 'Name A–Z'           },
];

const CATS        = ['headphones', 'monitors', 'midi', 'amps', 'accessories'];
const BADGE_OPTS  = ['new', 'hot', 'sale', 'limited'];
const BADGE_LABEL = { new: 'New', hot: '🔥 Hot', sale: 'Sale', limited: 'Limited' };
const PRICE_MAX   = 1000;
const PER_PAGE    = 9;

/* ─── List-view card ─── */
function ProductListItem({ item }) {
  const [added,   setAdded]   = useState(false);
  const [loading, setLoading] = useState(false);
  const { isLoggedIn }                    = useAuth();
  const { addToCart }                     = useCart();
  const { toggleWishlist, isWishlisted }  = useWishlist();
  const navigate  = useNavigate();
  const location  = useLocation();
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

  return (
    <div className="pv-list-item" onClick={() => navigate(`/product/${toSlug(item.name)}`)}
         role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && navigate(`/product/${toSlug(item.name)}`)}>
      <div className={`pv-list-img ${item.ci}`}>{item.e}</div>
      <div className="pv-list-body">
        <div className="pv-list-meta">
          <span className="pv-list-cat">{item.cat}</span>
          {item.badge && (
            <span className={`card-badge badge-${item.badge}`} style={{ position: 'static', fontSize: '.7rem' }}>
              {BADGE_LABEL[item.badge]}
            </span>
          )}
        </div>
        <div className="pv-list-name">{item.name}</div>
        <div className="pv-list-rating">
          <span className="pv-stars">{'★'.repeat(Math.floor(item.r))}{item.r % 1 >= 0.5 ? '½' : ''}</span>
          <span className="pv-rating-num">{item.r}</span>
          <span className="pv-rv">({item.rv.toLocaleString()} reviews)</span>
        </div>
      </div>
      <div className="pv-list-right">
        <div className="pv-list-price-row">
          <span className="pv-list-price">${item.price}</span>
          {item.old && <span className="pv-list-old">${item.old}</span>}
          {item.old && <span className="pv-list-save">Save ${item.old - item.price}</span>}
        </div>
        <div className="pv-list-actions">
          <button
            className={`cart-btn${added ? ' added' : ''}`}
            onClick={handleCart}
            disabled={loading}
            aria-label={`Add ${item.name} to cart`}
          >
            {loading ? '…' : added ? '✓' : '+ Cart'}
          </button>
          <button
            className={`card-wishlist-btn${wishlisted ? ' wishlisted' : ''}`}
            onClick={handleWishlist}
            style={{ position: 'static', width: 36, height: 36 }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            {wishlisted ? '♥' : '♡'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Filter panel (shared by sidebar + mobile drawer) ─── */
function FilterPanel({ filters, setFilters, onClose }) {
  function toggleCat(cat) {
    setFilters(f => ({
      ...f,
      categories: f.categories.includes(cat)
        ? f.categories.filter(c => c !== cat)
        : [...f.categories, cat],
    }));
  }

  function toggleBadge(b) {
    setFilters(f => ({
      ...f,
      badges: f.badges.includes(b) ? f.badges.filter(x => x !== b) : [...f.badges, b],
    }));
  }

  const hasActive = filters.categories.length || filters.badges.length || filters.minRating || filters.minPrice || filters.maxPrice;

  function clearAll() {
    setFilters(f => ({ search: f.search, categories: [], badges: [], minPrice: '', maxPrice: '', minRating: 0 }));
  }

  return (
    <div className="pv-filter-panel">
      <div className="pv-filter-head">
        <span className="pv-filter-title">Filters</span>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {hasActive && <button className="pv-filter-clear-btn" onClick={clearAll}>Clear all</button>}
          {onClose && <button className="pv-drawer-close" onClick={onClose}>✕</button>}
        </div>
      </div>

      {/* Category */}
      <div className="pv-filter-section">
        <div className="pv-filter-label">Category</div>
        {CATS.map(cat => (
          <label key={cat} className="pv-filter-check">
            <input type="checkbox" checked={filters.categories.includes(cat)} onChange={() => toggleCat(cat)} />
            <span className="pv-check-box" />
            <span className="pv-check-label">{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
            <span className="pv-check-count">({PRODUCTS.filter(p => p.cat === cat).length})</span>
          </label>
        ))}
      </div>

      {/* Price range */}
      <div className="pv-filter-section">
        <div className="pv-filter-label">Price Range</div>
        <div className="pv-price-row">
          <input
            type="number" className="pv-price-input" placeholder="Min $"
            min={0} max={PRICE_MAX} value={filters.minPrice}
            onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value }))}
          />
          <span className="pv-price-sep">–</span>
          <input
            type="number" className="pv-price-input" placeholder="Max $"
            min={0} max={PRICE_MAX} value={filters.maxPrice}
            onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value }))}
          />
        </div>
        <div className="pv-price-presets">
          {[['Under $200', '', '200'], ['$200–$500', '200', '500'], ['Over $500', '500', '']].map(([label, min, max]) => (
            <button
              key={label}
              className={`pv-preset-btn${filters.minPrice === min && filters.maxPrice === max ? ' active' : ''}`}
              onClick={() => setFilters(f => ({ ...f, minPrice: min, maxPrice: max }))}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Badge / Offers */}
      <div className="pv-filter-section">
        <div className="pv-filter-label">Offers</div>
        {BADGE_OPTS.map(badge => (
          <label key={badge} className="pv-filter-check">
            <input type="checkbox" checked={filters.badges.includes(badge)} onChange={() => toggleBadge(badge)} />
            <span className="pv-check-box" />
            <span className="pv-check-label">{BADGE_LABEL[badge]}</span>
          </label>
        ))}
      </div>

      {/* Rating */}
      <div className="pv-filter-section">
        <div className="pv-filter-label">Min Rating</div>
        {[4.5, 4.0, 3.5, 0].map(r => (
          <label key={r} className="pv-filter-check">
            <input type="radio" name="pv-rating" checked={filters.minRating === r} onChange={() => setFilters(f => ({ ...f, minRating: r }))} />
            <span className="pv-check-box pv-radio-box" />
            <span className="pv-check-label">{r > 0 ? `${r}+ ★` : 'Any rating'}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

/* ─── MAIN PAGE ─── */
export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    search:     searchParams.get('q')          || '',
    categories: searchParams.getAll('cat'),
    badges:     searchParams.getAll('badge'),
    minPrice:   searchParams.get('min')        || '',
    maxPrice:   searchParams.get('max')        || '',
    minRating:  Number(searchParams.get('r'))  || 0,
  });
  const [sort,       setSort]       = useState(searchParams.get('sort') || 'featured');
  const [view,       setView]       = useState('grid');
  const [page,       setPage]       = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sync filters → URL
  useEffect(() => {
    const p = new URLSearchParams();
    if (filters.search)    p.set('q', filters.search);
    if (sort !== 'featured') p.set('sort', sort);
    filters.categories.forEach(c => p.append('cat', c));
    filters.badges.forEach(b => p.append('badge', b));
    if (filters.minPrice)  p.set('min', filters.minPrice);
    if (filters.maxPrice)  p.set('max', filters.maxPrice);
    if (filters.minRating) p.set('r', filters.minRating);
    setSearchParams(p, { replace: true });
    setPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [filters, sort]);

  /* Derived filtered + sorted list */
  const filtered = useMemo(() => {
    let r = [...PRODUCTS];
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      r = r.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
    }
    if (filters.categories.length) r = r.filter(p => filters.categories.includes(p.cat));
    if (filters.badges.length)     r = r.filter(p => p.badge && filters.badges.includes(p.badge));
    if (filters.minPrice)          r = r.filter(p => p.price >= Number(filters.minPrice));
    if (filters.maxPrice)          r = r.filter(p => p.price <= Number(filters.maxPrice));
    if (filters.minRating)         r = r.filter(p => p.r >= filters.minRating);
    switch (sort) {
      case 'price-asc':  r.sort((a, b) => a.price - b.price); break;
      case 'price-desc': r.sort((a, b) => b.price - a.price); break;
      case 'rating':     r.sort((a, b) => b.r - a.r);         break;
      case 'reviews':    r.sort((a, b) => b.rv - a.rv);       break;
      case 'name':       r.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return r;
  }, [filters, sort]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  /* Active filter chips */
  const chips = [
    ...filters.categories.map(c => ({
      key: `cat-${c}`, label: c,
      onRemove: () => setFilters(f => ({ ...f, categories: f.categories.filter(x => x !== c) })),
    })),
    ...filters.badges.map(b => ({
      key: `badge-${b}`, label: BADGE_LABEL[b],
      onRemove: () => setFilters(f => ({ ...f, badges: f.badges.filter(x => x !== b) })),
    })),
    filters.minRating && {
      key: 'rating', label: `${filters.minRating}+ ★`,
      onRemove: () => setFilters(f => ({ ...f, minRating: 0 })),
    },
    (filters.minPrice || filters.maxPrice) && {
      key: 'price', label: `$${filters.minPrice || '0'} – $${filters.maxPrice || PRICE_MAX}`,
      onRemove: () => setFilters(f => ({ ...f, minPrice: '', maxPrice: '' })),
    },
    filters.search && {
      key: 'search', label: `"${filters.search}"`,
      onRemove: () => setFilters(f => ({ ...f, search: '' })),
    },
  ].filter(Boolean);

  function clearAll() {
    setFilters({ search: '', categories: [], badges: [], minPrice: '', maxPrice: '', minRating: 0 });
    setSort('featured');
  }

  return (
    <>
      <Navbar />
      <main className="pv-page">

        {/* Hero strip */}
        <div className="pv-hero">
          <div className="container">
            <div className="pv-hero-row">
              <div>
                <nav className="pg-breadcrumb" style={{ marginBottom: 6 }}>
                  <Link to="/">Home</Link><span>›</span><span>Products</span>
                </nav>
                <h1 className="pv-hero-title">All Products</h1>
                <p className="pv-hero-sub">
                  {filtered.length} of {PRODUCTS.length} products
                  {chips.length > 0 && ' (filtered)'}
                </p>
              </div>
              <div className="pv-search-wrap">
                <span className="pv-search-icon">🔍</span>
                <input
                  className="pv-search-input"
                  type="text"
                  placeholder="Search products..."
                  value={filters.search}
                  onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
                />
                {filters.search && (
                  <button className="pv-search-clear" onClick={() => setFilters(f => ({ ...f, search: '' }))}>✕</button>
                )}
              </div>
            </div>

            {/* Category quick pills */}
            <div className="pv-cat-pills">
              <button
                className={`pv-cat-pill${filters.categories.length === 0 ? ' active' : ''}`}
                onClick={() => setFilters(f => ({ ...f, categories: [] }))}
              >
                All
              </button>
              {CATS.map(cat => (
                <button
                  key={cat}
                  className={`pv-cat-pill${filters.categories.length === 1 && filters.categories[0] === cat ? ' active' : ''}`}
                  onClick={() => setFilters(f => ({ ...f, categories: [cat] }))}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="container">
          <div className="pv-layout">

            {/* Desktop sidebar */}
            <aside className="pv-sidebar">
              <FilterPanel filters={filters} setFilters={setFilters} />
            </aside>

            {/* Main area */}
            <div className="pv-main">

              {/* Toolbar */}
              <div className="pv-toolbar">
                <button className="pv-filter-toggle" onClick={() => setDrawerOpen(true)}>
                  ⚙ Filters
                  {chips.length > 0 && <span className="pv-filter-badge">{chips.length}</span>}
                </button>

                <select className="pv-sort-select" value={sort} onChange={e => setSort(e.target.value)}>
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>

                <div className="pv-view-toggle">
                  <button className={`pv-view-btn${view === 'grid' ? ' active' : ''}`} onClick={() => setView('grid')} aria-label="Grid view" title="Grid view">⊞</button>
                  <button className={`pv-view-btn${view === 'list' ? ' active' : ''}`} onClick={() => setView('list')} aria-label="List view" title="List view">☰</button>
                </div>
              </div>

              {/* Active chips */}
              {chips.length > 0 && (
                <div className="pv-chips">
                  {chips.map(chip => (
                    <span key={chip.key} className="pv-chip">
                      {chip.label}
                      <button onClick={chip.onRemove} aria-label={`Remove ${chip.label} filter`}>✕</button>
                    </span>
                  ))}
                  <button className="pv-chips-clear" onClick={clearAll}>Clear all</button>
                </div>
              )}

              {/* Grid or list */}
              {paginated.length === 0 ? (
                <div className="pv-empty">
                  <div className="pv-empty-icon">🔍</div>
                  <h3>No products found</h3>
                  <p>Try adjusting your filters or search term.</p>
                  <button className="auth-btn" style={{ width: 'auto', padding: '10px 28px' }} onClick={clearAll}>
                    Clear Filters
                  </button>
                </div>
              ) : view === 'grid' ? (
                <div className="pv-grid">
                  {paginated.map(item => <ProductCard key={item.id} item={item} />)}
                </div>
              ) : (
                <div className="pv-list">
                  {paginated.map(item => <ProductListItem key={item.id} item={item} />)}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pv-pagination">
                  <button className="pv-page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                    <button key={n} className={`pv-page-btn${n === page ? ' active' : ''}`} onClick={() => { setPage(n); window.scrollTo({ top: 0 }); }}>
                      {n}
                    </button>
                  ))}
                  <button className="pv-page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile filter drawer */}
        {drawerOpen && (
          <>
            <div className="pv-drawer-overlay" onClick={() => setDrawerOpen(false)} />
            <div className="pv-drawer">
              <FilterPanel filters={filters} setFilters={setFilters} onClose={() => setDrawerOpen(false)} />
            </div>
          </>
        )}

      </main>
      <Footer />
    </>
  );
}
