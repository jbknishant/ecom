import { useEffect, useState } from 'react';
import { getStats } from '../../api/admin.js';

const STAT_CARDS = [
  { key: 'totalUsers',    label: 'Total Users',    icon: '👤', color: '#6366f1', fmt: v => v },
  { key: 'totalProducts', label: 'Total Products', icon: '⬛', color: '#0ea5e9', fmt: v => v },
  { key: 'cartItems',     label: 'Cart Items',     icon: '🛒', color: '#f59e0b', fmt: v => v },
  { key: 'wishlistItems', label: 'Wishlist Items', icon: '♡',  color: '#f43f5e', fmt: v => v },
];

function fmt$(n) { return '$' + parseFloat(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function fmtDate(d) { return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }); }

export default function DashboardPage() {
  const [stats, setStats]   = useState(null);
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true); setError('');
    try { setStats(await getStats()); }
    catch { setError('Failed to load dashboard stats.'); }
    finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  if (loading) return (
    <div>
      <div className="adm-page-header"><h1 className="adm-page-title">Dashboard</h1></div>
      <div className="adm-stats-grid">
        {[1,2,3,4].map(i => <div key={i} className="adm-stat-card adm-skeleton" style={{ height: 110 }} />)}
      </div>
    </div>
  );

  if (error) return (
    <div className="adm-error-banner">
      {error} <button className="adm-btn-ghost" onClick={load}>Retry</button>
    </div>
  );

  const maxCat = Math.max(...(stats.catBreakdown || []).map(c => c.count), 1);

  return (
    <div>
      <div className="adm-page-header">
        <h1 className="adm-page-title">Dashboard</h1>
        <p className="adm-page-sub">Welcome back — here's what's happening.</p>
      </div>

      {/* Stat cards */}
      <div className="adm-stats-grid">
        {STAT_CARDS.map(card => (
          <div key={card.key} className="adm-stat-card">
            <div className="adm-stat-icon" style={{ background: card.color + '22', color: card.color }}>
              {card.icon}
            </div>
            <div className="adm-stat-val">{card.fmt(stats[card.key])}</div>
            <div className="adm-stat-label">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Extra metrics */}
      <div className="adm-metrics-row">
        <div className="adm-metric-box">
          <div className="adm-metric-label">Stock Value</div>
          <div className="adm-metric-val">{fmt$(stats.stockValue)}</div>
        </div>
        <div className="adm-metric-box">
          <div className="adm-metric-label">Avg. Product Price</div>
          <div className="adm-metric-val">{fmt$(stats.avgPrice)}</div>
        </div>
      </div>

      <div className="adm-two-col">
        {/* Products by category */}
        <div className="adm-panel">
          <div className="adm-panel-title">Products by Category</div>
          <div className="adm-bar-list">
            {stats.catBreakdown.map(c => (
              <div key={c.category} className="adm-bar-row">
                <span className="adm-bar-label">{c.category}</span>
                <div className="adm-bar-track">
                  <div
                    className="adm-bar-fill"
                    style={{ width: `${(c.count / maxCat) * 100}%` }}
                  />
                </div>
                <span className="adm-bar-count">{c.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent users */}
        <div className="adm-panel">
          <div className="adm-panel-title">Recent Users</div>
          <table className="adm-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentUsers.map(u => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td className="adm-td-muted">{u.email}</td>
                  <td>
                    <span className={u.is_admin ? 'adm-badge adm-badge-admin' : 'adm-badge adm-badge-user'}>
                      {u.is_admin ? 'Admin' : 'User'}
                    </span>
                  </td>
                  <td className="adm-td-muted">{fmtDate(u.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recently added products */}
      <div className="adm-panel" style={{ marginTop: 24 }}>
        <div className="adm-panel-title">Recently Added Products</div>
        <table className="adm-table">
          <thead>
            <tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Added</th></tr>
          </thead>
          <tbody>
            {stats.recentProducts.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td><span className="adm-badge adm-badge-cat">{p.category}</span></td>
                <td>${p.price}</td>
                <td>{p.stock}</td>
                <td className="adm-td-muted">{fmtDate(p.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
