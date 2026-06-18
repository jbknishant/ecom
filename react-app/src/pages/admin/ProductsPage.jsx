import { useEffect, useRef, useState } from 'react';
import { getAdminProducts, createProduct, updateProduct, deleteProduct } from '../../api/admin.js';

const CATS    = ['headphones','monitors','midi','amps','accessories'];
const BADGES  = ['','new','hot','sale','limited'];
const CSS_CLS = ['ci1','ci2','ci3','ci4','ci5','ci6','ci7','ci8','ci9','ci10','ci11','ci12'];

const EMPTY_FORM = {
  name:'', category:'headphones', price:'', old_price:'', emoji:'🎧',
  css_class:'ci1', badge:'', rating:'', reviews_count:'', stock:'', description:'',
};

function ConfirmDialog({ msg, onConfirm, onCancel, loading }) {
  return (
    <div className="adm-modal-overlay">
      <div className="adm-modal adm-confirm">
        <div className="adm-modal-body" style={{ textAlign:'center', padding:'32px 28px' }}>
          <div style={{ fontSize:'2.5rem', marginBottom:14 }}>⚠️</div>
          <p style={{ marginBottom:24, lineHeight:1.6 }}>{msg}</p>
          <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
            <button className="adm-btn-ghost" onClick={onCancel} disabled={loading}>Cancel</button>
            <button className="adm-btn-danger" onClick={onConfirm} disabled={loading}>
              {loading ? 'Deleting…' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductModal({ product, onSave, onClose }) {
  const [form, setForm]   = useState(product ? {
    name: product.name, category: product.category, price: product.price,
    old_price: product.old_price || '', emoji: product.emoji || '',
    css_class: product.css_class || 'ci1', badge: product.badge || '',
    rating: product.rating || '', reviews_count: product.reviews_count || '',
    stock: product.stock || 0, description: product.description || '',
  } : EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [err, setErr]       = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErr('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.price) { setErr('Name and price are required.'); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        price:         parseFloat(form.price),
        old_price:     form.old_price ? parseFloat(form.old_price) : null,
        rating:        form.rating    ? parseFloat(form.rating)    : 0,
        reviews_count: form.reviews_count ? parseInt(form.reviews_count) : 0,
        stock:         form.stock     ? parseInt(form.stock)         : 0,
        badge:         form.badge || null,
      };
      await onSave(payload);
    } catch (ex) {
      setErr(ex?.response?.data?.error || 'Save failed.');
    } finally { setSaving(false); }
  }

  return (
    <div className="adm-modal-overlay">
      <div className="adm-modal">
        <div className="adm-modal-header">
          <h2 className="adm-modal-title">{product ? 'Edit Product' : 'Add Product'}</h2>
          <button className="adm-modal-close" onClick={onClose}>✕</button>
        </div>
        <form className="adm-modal-body adm-form" onSubmit={handleSubmit}>
          {err && <div className="adm-form-error">{err}</div>}

          <div className="adm-form-row">
            <div className="adm-field">
              <label>Product Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Pro Headset X1" required />
            </div>
            <div className="adm-field">
              <label>Category *</label>
              <select name="category" value={form.category} onChange={handleChange}>
                {CATS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="adm-form-row">
            <div className="adm-field">
              <label>Price ($) *</label>
              <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} placeholder="299.00" required />
            </div>
            <div className="adm-field">
              <label>Old Price ($)</label>
              <input name="old_price" type="number" min="0" step="0.01" value={form.old_price} onChange={handleChange} placeholder="349.00" />
            </div>
          </div>

          <div className="adm-form-row">
            <div className="adm-field">
              <label>Emoji</label>
              <input name="emoji" value={form.emoji} onChange={handleChange} placeholder="🎧" />
            </div>
            <div className="adm-field">
              <label>Card Style</label>
              <select name="css_class" value={form.css_class} onChange={handleChange}>
                {CSS_CLS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="adm-form-row">
            <div className="adm-field">
              <label>Badge</label>
              <select name="badge" value={form.badge} onChange={handleChange}>
                {BADGES.map(b => <option key={b} value={b}>{b || '— none —'}</option>)}
              </select>
            </div>
            <div className="adm-field">
              <label>Stock</label>
              <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} placeholder="100" />
            </div>
          </div>

          <div className="adm-form-row">
            <div className="adm-field">
              <label>Rating (0–5)</label>
              <input name="rating" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={handleChange} placeholder="4.8" />
            </div>
            <div className="adm-field">
              <label>Reviews Count</label>
              <input name="reviews_count" type="number" min="0" value={form.reviews_count} onChange={handleChange} placeholder="1240" />
            </div>
          </div>

          <div className="adm-field">
            <label>Description</label>
            <textarea name="description" rows={3} value={form.description} onChange={handleChange} placeholder="Short product description…" />
          </div>

          <div className="adm-modal-footer">
            <button type="button" className="adm-btn-ghost" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className="adm-btn-primary" disabled={saving}>
              {saving ? 'Saving…' : product ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [data,       setData]       = useState([]);
  const [total,      setTotal]      = useState(0);
  const [page,       setPage]       = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search,     setSearch]     = useState('');
  const [category,   setCategory]   = useState('');
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState('');
  const [editProduct, setEditProduct] = useState(null);   // null | false | product
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const debounceRef = useRef(null);

  async function load(p = page, s = search, c = category) {
    setLoading(true); setError('');
    try {
      const res = await getAdminProducts({ page: p, limit: 12, search: s, category: c });
      setData(res.data); setTotal(res.total);
      setPage(res.page); setTotalPages(res.totalPages);
    } catch { setError('Failed to load products.'); }
    finally  { setLoading(false); }
  }

  useEffect(() => { load(1, search, category); }, []);

  function handleSearch(val) {
    setSearch(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { setPage(1); load(1, val, category); }, 300);
  }

  function handleCat(val) {
    setCategory(val); setPage(1); load(1, search, val);
  }

  function goPage(p) { setPage(p); load(p, search, category); }

  async function handleSave(payload) {
    if (editProduct?.id) { await updateProduct(editProduct.id, payload); }
    else                 { await createProduct(payload); }
    setEditProduct(null);
    load(page, search, category);
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try { await deleteProduct(deleteTarget.id); setDeleteTarget(null); load(page, search, category); }
    catch { setError('Delete failed.'); }
    finally { setDeleteLoading(false); }
  }

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Products</h1>
          <p className="adm-page-sub">{total} products total</p>
        </div>
        <button className="adm-btn-primary" onClick={() => setEditProduct(false)}>+ Add Product</button>
      </div>

      {error && <div className="adm-error-banner">{error}</div>}

      <div className="adm-toolbar">
        <input
          className="adm-search-input"
          placeholder="Search products…"
          value={search}
          onChange={e => handleSearch(e.target.value)}
        />
        <select className="adm-filter-select" value={category} onChange={e => handleCat(e.target.value)}>
          <option value="">All Categories</option>
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="adm-table-wrap">
        {loading ? (
          <div className="adm-table-loading">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="adm-skeleton" style={{ height:52, marginBottom:2 }} />
            ))}
          </div>
        ) : data.length === 0 ? (
          <div className="adm-empty">No products found.</div>
        ) : (
          <table className="adm-table">
            <thead>
              <tr>
                <th>ID</th><th>Product</th><th>Category</th><th>Price</th>
                <th>Old Price</th><th>Stock</th><th>Badge</th><th>Rating</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map(p => (
                <tr key={p.id}>
                  <td className="adm-td-muted">#{p.id}</td>
                  <td>
                    <div className="adm-prod-cell">
                      <span className="adm-prod-emoji">{p.emoji}</span>
                      <span className="adm-prod-name">{p.name}</span>
                    </div>
                  </td>
                  <td><span className="adm-badge adm-badge-cat">{p.category}</span></td>
                  <td><strong>${p.price}</strong></td>
                  <td className="adm-td-muted">{p.old_price ? `$${p.old_price}` : '—'}</td>
                  <td>{p.stock}</td>
                  <td>{p.badge ? <span className={`adm-badge adm-badge-${p.badge}`}>{p.badge}</span> : <span className="adm-td-muted">—</span>}</td>
                  <td>⭐ {p.rating}</td>
                  <td>
                    <div className="adm-actions-cell">
                      <button className="adm-btn-edit" onClick={() => setEditProduct(p)}>Edit</button>
                      <button className="adm-btn-danger-sm" onClick={() => setDeleteTarget(p)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="adm-pagination">
          <button className="adm-page-btn" onClick={() => goPage(page - 1)} disabled={page === 1}>‹</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              className={`adm-page-btn${p === page ? ' active' : ''}`}
              onClick={() => goPage(p)}
            >{p}</button>
          ))}
          <button className="adm-page-btn" onClick={() => goPage(page + 1)} disabled={page === totalPages}>›</button>
        </div>
      )}

      {/* Add/Edit modal */}
      {(editProduct !== null) && (
        <ProductModal
          product={editProduct || null}
          onSave={handleSave}
          onClose={() => setEditProduct(null)}
        />
      )}

      {/* Delete confirm */}
      {deleteTarget && (
        <ConfirmDialog
          msg={<>Delete <strong>{deleteTarget.name}</strong>? This cannot be undone.</>}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={deleteLoading}
        />
      )}
    </div>
  );
}
