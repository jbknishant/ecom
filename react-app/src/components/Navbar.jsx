import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const NAV_LINKS = [
  { to: '/products',       label: 'Products'     },
  { href: '#top-selling',  label: 'Best Sellers' },
  { href: '#vendors',      label: 'Vendors'      },
  { href: '#testimonials', label: 'Reviews'      },
  { to: '/contact',        label: 'Contact'      },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isLoggedIn, user, logout } = useAuth();
  const { count: cartCount, clearCart } = useCart();
  const { count: wishlistCount, clearWishlist } = useWishlist();
  const { theme, toggle: toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function closeMenu() { setMenuOpen(false); }

  function handleLogout() {
    logout();
    clearCart();
    clearWishlist();
    closeMenu();
    navigate('/');
  }

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <a href="#home" className="nav-logo">Audio<span>Pro</span></a>

        <ul className="nav-links">
          {NAV_LINKS.map(l => (
            <li key={l.to || l.href}>
              {l.to ? <Link to={l.to}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <Link to="/products" className="btn-nav" style={{ fontSize: '.8rem', padding: '7px 16px' }}>Shop</Link>
          <Link to="/wishlist" className="nav-icon-btn" aria-label="Wishlist">
            ♡
            {wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
          </Link>

          <Link to="/cart" className="nav-icon-btn" aria-label="Cart">
            🛒
            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </Link>

          {isLoggedIn ? (
            <div className="nav-user">
              <Link to="/profile" className="nav-username">👤 {user.name.split(' ')[0]}</Link>
              <button className="nav-logout-btn" onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <div className="nav-auth-links">
              <Link to="/login" className="nav-auth-link">Login</Link>
              <Link to="/register" className="btn-nav">Register</Link>
            </div>
          )}

          <button
            className="hamburger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {NAV_LINKS.map(l => (
          l.to
            ? <Link key={l.to}  to={l.to}     onClick={closeMenu}>{l.label}</Link>
            : <a    key={l.href} href={l.href} onClick={closeMenu}>{l.label}</a>
        ))}
        <div className="mobile-menu-divider" />
        <Link to="/wishlist" onClick={closeMenu}>♡ Wishlist {wishlistCount > 0 && `(${wishlistCount})`}</Link>
        <Link to="/cart" onClick={closeMenu}>🛒 Cart {cartCount > 0 && `(${cartCount})`}</Link>
        {isLoggedIn ? (
          <button className="mobile-logout-btn" onClick={handleLogout}>Logout ({user.name.split(' ')[0]})</button>
        ) : (
          <>
            <Link to="/login" onClick={closeMenu}>Login</Link>
            <Link to="/register" onClick={closeMenu}>Register</Link>
          </>
        )}
      </div>
    </>
  );
}
