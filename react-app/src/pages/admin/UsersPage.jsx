import { useEffect, useRef, useState } from 'react';
import { getAdminUsers, updateUserRole, deleteUser } from '../../api/admin.js';
import { useAuth } from '../../context/AuthContext.jsx';

function fmtDate(d) { return new Date(d).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }); }

function ConfirmDialog({ msg, onConfirm, onCancel, loading, danger = true }) {
  return (
    <div className="adm-modal-overlay">
      <div className="adm-modal adm-confirm">
        <div className="adm-modal-body" style={{ textAlign:'center', padding:'32px 28px' }}>
          <div style={{ fontSize:'2.5rem', marginBottom:14 }}>{danger ? '⚠️' : '🔒'}</div>
          <p style={{ marginBottom:24, lineHeight:1.6 }}>{msg}</p>
          <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
            <button className="adm-btn-ghost" onClick={onCancel} disabled={loading}>Cancel</button>
            <button className={danger ? 'adm-btn-danger' : 'adm-btn-primary'} onClick={onConfirm} disabled={loading}>
              {loading ? 'Saving…' : 'Confirm'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UsersPage() {
  const { user: me }  = useAuth();
  const [data,        setData]        = useState([]);
  const [total,       setTotal]       = useState(0);
  const [page,        setPage]        = useState(1);
  const [totalPages,  setTotalPages]  = useState(1);
  const [search,      setSearch]      = useState('');
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState('');
  const [actionLoad,  setActionLoad]  = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [roleTarget,   setRoleTarget]   = useState(null);
  const debounceRef = useRef(null);

  async function load(p = page, s = search) {
    setLoading(true); setError('');
    try {
      const res = await getAdminUsers({ page: p, limit: 12, search: s });
      setData(res.data); setTotal(res.total);
      setPage(res.page); setTotalPages(res.totalPages);
    } catch { setError('Failed to load users.'); }
    finally  { setLoading(false); }
  }

  useEffect(() => { load(1, ''); }, []);

  function handleSearch(val) {
    setSearch(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { setPage(1); load(1, val); }, 300);
  }

  function goPage(p) { setPage(p); load(p, search); }

  async function handleRoleChange() {
    if (!roleTarget) return;
    setActionLoad(roleTarget.id);
    try {
      await updateUserRole(roleTarget.id, roleTarget.newRole);
      setRoleTarget(null);
      load(page, search);
    } catch (ex) {
      setError(ex?.response?.data?.error || 'Role update failed.');
    } finally { setActionLoad(null); }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setActionLoad(deleteTarget.id);
    try {
      await deleteUser(deleteTarget.id);
      setDeleteTarget(null);
      load(page, search);
    } catch (ex) {
      setError(ex?.response?.data?.error || 'Delete failed.');
    } finally { setActionLoad(null); }
  }

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Users</h1>
          <p className="adm-page-sub">{total} registered users</p>
        </div>
      </div>

      {error && <div className="adm-error-banner">{error} <button className="adm-btn-ghost" style={{marginLeft:8}} onClick={() => setError('')}>✕</button></div>}

      <div className="adm-toolbar">
        <input
          className="adm-search-input"
          placeholder="Search by name or email…"
          value={search}
          onChange={e => handleSearch(e.target.value)}
        />
      </div>

      <div className="adm-table-wrap">
        {loading ? (
          <div className="adm-table-loading">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="adm-skeleton" style={{ height:52, marginBottom:2 }} />
            ))}
          </div>
        ) : data.length === 0 ? (
          <div className="adm-empty">No users found.</div>
        ) : (
          <table className="adm-table">
            <thead>
              <tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {data.map(u => {
                const isSelf = u.id === me?.id;
                return (
                  <tr key={u.id}>
                    <td className="adm-td-muted">#{u.id}</td>
                    <td>
                      <div className="adm-user-cell">
                        <div className="adm-user-av-sm">{u.name[0].toUpperCase()}</div>
                        <span>{u.name}</span>
                        {isSelf && <span className="adm-you-badge">you</span>}
                      </div>
                    </td>
                    <td className="adm-td-muted">{u.email}</td>
                    <td>
                      <span className={u.is_admin ? 'adm-badge adm-badge-admin' : 'adm-badge adm-badge-user'}>
                        {u.is_admin ? '⭐ Admin' : 'User'}
                      </span>
                    </td>
                    <td className="adm-td-muted">{fmtDate(u.created_at)}</td>
                    <td>
                      <div className="adm-actions-cell">
                        <button
                          className={u.is_admin ? 'adm-btn-ghost' : 'adm-btn-edit'}
                          disabled={isSelf || actionLoad === u.id}
                          title={isSelf ? 'Cannot modify your own account' : ''}
                          onClick={() => setRoleTarget({ id: u.id, name: u.name, newRole: u.is_admin ? 0 : 1 })}
                        >
                          {u.is_admin ? 'Demote' : 'Make Admin'}
                        </button>
                        <button
                          className="adm-btn-danger-sm"
                          disabled={isSelf || actionLoad === u.id}
                          title={isSelf ? 'Cannot delete your own account' : ''}
                          onClick={() => setDeleteTarget({ id: u.id, name: u.name })}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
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

      {/* Role confirm */}
      {roleTarget && (
        <ConfirmDialog
          danger={false}
          msg={<>
            {roleTarget.newRole === 1
              ? <>Make <strong>{roleTarget.name}</strong> an <strong>Admin</strong>?</>
              : <>Remove admin from <strong>{roleTarget.name}</strong>?</>
            }
          </>}
          onConfirm={handleRoleChange}
          onCancel={() => setRoleTarget(null)}
          loading={actionLoad === roleTarget?.id}
        />
      )}

      {/* Delete confirm */}
      {deleteTarget && (
        <ConfirmDialog
          msg={<>Permanently delete <strong>{deleteTarget.name}</strong>? This cannot be undone.</>}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={actionLoad === deleteTarget?.id}
        />
      )}
    </div>
  );
}
