import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { useState } from 'react';

const NAV = [
  { to: '/admin',          label: 'Dashboard', icon: '▦',  end: true },
  { to: '/admin/products', label: 'Products',  icon: '⬛'            },
  { to: '/admin/users',    label: 'Users',     icon: '👤'            },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const { clearCart }    = useCart();
  const { clearWishlist } = useWishlist();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleLogout() {
    logout(); clearCart(); clearWishlist();
    navigate('/');
  }

  return (
    <div className="adm-shell">
      {/* Sidebar */}
      <aside className={`adm-sidebar${sidebarOpen ? ' open' : ''}`}>
        <div className="adm-sidebar-inner">
          <div className="adm-logo">
            Audio<span>Pro</span>
            <span className="adm-logo-tag">Admin</span>
          </div>

          <nav className="adm-nav">
            {NAV.map(n => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) => `adm-nav-item${isActive ? ' active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <span className="adm-nav-icon">{n.icon}</span>
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="adm-sidebar-bottom">
            <a href="/" className="adm-nav-item adm-store-link" target="_blank" rel="noopener noreferrer">
              <span className="adm-nav-icon">↗</span> View Store
            </a>
            <div className="adm-sidebar-divider" />
            <div className="adm-sidebar-user">
              <div className="adm-user-av">{user?.name?.[0]?.toUpperCase()}</div>
              <div>
                <div className="adm-user-name">{user?.name}</div>
                <div className="adm-user-role">Administrator</div>
              </div>
            </div>
            <div className="adm-sidebar-actions">
              <button className="adm-theme-btn" onClick={toggle} title="Toggle theme">
                {theme === 'dark' ? '☀' : '☾'}
              </button>
              <button className="adm-logout-btn" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && <div className="adm-overlay-backdrop" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="adm-main-wrap">
        <header className="adm-topbar">
          <button className="adm-menu-btn" onClick={() => setSidebarOpen(o => !o)}>☰</button>
          <div className="adm-topbar-right">
            <span className="adm-topbar-greeting">Hi, {user?.name?.split(' ')[0]}</span>
          </div>
        </header>
        <main className="adm-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
