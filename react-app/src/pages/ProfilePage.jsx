import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

const TABS = [
  { key: 'info',     label: '👤 Personal Info' },
  { key: 'address',  label: '📍 Address'        },
  { key: 'security', label: '🔒 Security'       },
  { key: 'orders',   label: '📦 Orders'         },
];

const MOCK_ORDERS = [
  { id: 'AP-10041', date: 'May 8, 2026',  items: 2, total: 748,  status: 'delivered' },
  { id: 'AP-10028', date: 'Apr 21, 2026', items: 1, total: 299,  status: 'delivered' },
  { id: 'AP-10017', date: 'Mar 30, 2026', items: 3, total: 1077, status: 'delivered' },
  { id: 'AP-10005', date: 'Feb 14, 2026', items: 1, total: 449,  status: 'delivered' },
];

const STATUS_CLASS = { delivered: 'status-delivered', shipped: 'status-shipped', pending: 'status-pending' };

function getInitials(name = '') {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function AvatarCircle({ name, avatar, size = 96 }) {
  const initials = getInitials(name);
  const colors = ['#1e1b4b', '#2d1b69', '#1a0a2e', '#7f1d1d', '#064e3b', '#0c2340'];
  const colorIdx = name.charCodeAt(0) % colors.length;
  return (
    <div className="profile-avatar" style={{ width: size, height: size, background: colors[colorIdx] }}>
      {avatar
        ? <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
        : <span style={{ fontSize: size * 0.38 }}>{initials}</span>
      }
    </div>
  );
}

/* ── Personal Info Tab ── */
function PersonalTab({ user, profile, updateProfile }) {
  const [form, setForm]     = useState({ name: user.name, phone: profile.phone || '', bio: profile.bio || '' });
  const [saved, setSaved]   = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); setSaved(false); }

  async function handleSave(e) {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    updateProfile({ name: form.name, phone: form.phone, bio: form.bio });
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <form className="profile-form" onSubmit={handleSave}>
      <div className="pf-row">
        <div className="auth-field">
          <label>Full Name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
        </div>
        <div className="auth-field">
          <label>Email Address</label>
          <input value={user.email} disabled style={{ opacity: .5, cursor: 'not-allowed' }} />
        </div>
      </div>
      <div className="auth-field">
        <label>Phone Number</label>
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" type="tel" />
      </div>
      <div className="auth-field">
        <label>Bio / About</label>
        <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Tell us a little about yourself..." rows={3} className="profile-textarea" />
      </div>
      <div className="auth-field">
        <label>Member Since</label>
        <input value={user.joinedAt ? new Date(user.joinedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'} disabled style={{ opacity: .5 }} />
      </div>
      <button type="submit" className={`auth-btn profile-save-btn${saved ? ' saved' : ''}`} disabled={loading} style={{ width: 'auto', padding: '11px 36px' }}>
        {loading ? <span className="auth-spinner" /> : saved ? '✓ Saved!' : 'Save Changes'}
      </button>
    </form>
  );
}

/* ── Address Tab ── */
function AddressTab({ profile, updateProfile }) {
  const [form, setForm] = useState({
    street:  profile.street  || '',
    city:    profile.city    || '',
    state:   profile.state   || '',
    zip:     profile.zip     || '',
    country: profile.country || '',
  });
  const [saved, setSaved]     = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); setSaved(false); }

  async function handleSave(e) {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    updateProfile(form);
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <form className="profile-form" onSubmit={handleSave}>
      <div className="auth-field">
        <label>Street Address</label>
        <input name="street" value={form.street} onChange={handleChange} placeholder="123 Main Street, Apt 4B" />
      </div>
      <div className="pf-row">
        <div className="auth-field">
          <label>City</label>
          <input name="city" value={form.city} onChange={handleChange} placeholder="New York" />
        </div>
        <div className="auth-field">
          <label>State / Province</label>
          <input name="state" value={form.state} onChange={handleChange} placeholder="NY" />
        </div>
      </div>
      <div className="pf-row">
        <div className="auth-field">
          <label>ZIP / Postal Code</label>
          <input name="zip" value={form.zip} onChange={handleChange} placeholder="10001" />
        </div>
        <div className="auth-field">
          <label>Country</label>
          <input name="country" value={form.country} onChange={handleChange} placeholder="United States" />
        </div>
      </div>
      <button type="submit" className={`auth-btn profile-save-btn${saved ? ' saved' : ''}`} disabled={loading} style={{ width: 'auto', padding: '11px 36px' }}>
        {loading ? <span className="auth-spinner" /> : saved ? '✓ Saved!' : 'Save Address'}
      </button>
    </form>
  );
}

/* ── Security Tab ── */
function SecurityTab({ changePassword }) {
  const [form, setForm]     = useState({ current: '', newPw: '', confirm: '' });
  const [error, setError]   = useState('');
  const [saved, setSaved]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); setError(''); setSaved(false); }

  async function handleSave(e) {
    e.preventDefault();
    if (form.newPw.length < 6) { setError('New password must be at least 6 characters.'); return; }
    if (form.newPw !== form.confirm) { setError('Passwords do not match.'); return; }
    setLoading(true);
    try {
      await changePassword(form.current, form.newPw);
      setForm({ current: '', newPw: '', confirm: '' });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="profile-form" onSubmit={handleSave}>
      {error && <div className="auth-error">{error}</div>}
      {saved && <div className="auth-success">✓ Password updated successfully!</div>}
      <div className="auth-field">
        <label>Current Password</label>
        <div className="pw-wrap">
          <input type={showPw ? 'text' : 'password'} name="current" value={form.current} onChange={handleChange} placeholder="Enter current password" required />
          <button type="button" className="pw-toggle" onClick={() => setShowPw(v => !v)}>{showPw ? '🙈' : '👁️'}</button>
        </div>
      </div>
      <div className="auth-field">
        <label>New Password</label>
        <input type={showPw ? 'text' : 'password'} name="newPw" value={form.newPw} onChange={handleChange} placeholder="Min. 6 characters" required />
      </div>
      <div className="auth-field">
        <label>Confirm New Password</label>
        <input type={showPw ? 'text' : 'password'} name="confirm" value={form.confirm} onChange={handleChange} placeholder="Repeat new password" required />
      </div>
      <button type="submit" className={`auth-btn profile-save-btn${saved ? ' saved' : ''}`} disabled={loading} style={{ width: 'auto', padding: '11px 36px' }}>
        {loading ? <span className="auth-spinner" /> : 'Update Password'}
      </button>
    </form>
  );
}

/* ── Orders Tab ── */
function OrdersTab() {
  return (
    <div className="orders-list">
      {MOCK_ORDERS.length === 0 ? (
        <div className="orders-empty">No orders yet. <Link to="/products">Start shopping →</Link></div>
      ) : (
        MOCK_ORDERS.map(order => (
          <div className="order-row" key={order.id}>
            <div className="order-icon">📦</div>
            <div className="order-info">
              <div className="order-id">{order.id}</div>
              <div className="order-meta">{order.date} · {order.items} {order.items === 1 ? 'item' : 'items'}</div>
            </div>
            <div className="order-total">${order.total.toLocaleString()}</div>
            <span className={`order-status ${STATUS_CLASS[order.status]}`}>{order.status}</span>
            <button className="order-view-btn">View</button>
          </div>
        ))
      )}
    </div>
  );
}

/* ── MAIN PROFILE PAGE ── */
export default function ProfilePage() {
  const { user, profile, updateProfile, changePassword, logout } = useAuth();
  const { count: cartCount, clearCart } = useCart();
  const { count: wishlistCount, clearWishlist } = useWishlist();
  const navigate = useNavigate();
  const [tab, setTab]       = useState('info');
  const [avatar, setAvatar] = useState(profile.avatar || null);
  const fileRef             = useRef(null);

  function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      setAvatar(ev.target.result);
      updateProfile({ avatar: ev.target.result });
    };
    reader.readAsDataURL(file);
  }

  function handleLogout() {
    logout();
    clearCart();
    clearWishlist();
    navigate('/');
  }

  return (
    <>
      <Navbar />
      <main className="profile-page">
        <div className="container">

          {/* Header card */}
          <div className="profile-hero">
            <div className="profile-avatar-wrap">
              <AvatarCircle name={user.name} avatar={avatar} size={100} />
              <button className="avatar-edit-btn" onClick={() => fileRef.current.click()} title="Change photo">✏️</button>
              <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarChange} />
            </div>
            <div className="profile-hero-info">
              <h1 className="profile-name">{user.name}</h1>
              <div className="profile-email">{user.email}</div>
              {user.joinedAt && (
                <div className="profile-since">
                  Member since {new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </div>
              )}
              <div className="profile-stats">
                <Link to="/cart" className="pstat">
                  <span className="pstat-val">{cartCount}</span>
                  <span className="pstat-label">In Cart</span>
                </Link>
                <Link to="/wishlist" className="pstat">
                  <span className="pstat-val">{wishlistCount}</span>
                  <span className="pstat-label">Wishlist</span>
                </Link>
                <div className="pstat">
                  <span className="pstat-val">{MOCK_ORDERS.length}</span>
                  <span className="pstat-label">Orders</span>
                </div>
              </div>
            </div>
            <button className="profile-logout-btn" onClick={handleLogout}>Logout</button>
          </div>

          {/* Tab layout */}
          <div className="profile-layout">
            <nav className="profile-sidebar">
              {TABS.map(t => (
                <button
                  key={t.key}
                  className={`profile-tab-btn${tab === t.key ? ' active' : ''}`}
                  onClick={() => setTab(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </nav>

            <div className="profile-content">
              <div className="profile-section-title">
                {TABS.find(t => t.key === tab)?.label}
              </div>
              {tab === 'info'     && <PersonalTab user={user} profile={profile} updateProfile={updateProfile} />}
              {tab === 'address'  && <AddressTab  profile={profile} updateProfile={updateProfile} />}
              {tab === 'security' && <SecurityTab changePassword={changePassword} />}
              {tab === 'orders'   && <OrdersTab />}
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
