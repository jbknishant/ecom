const express   = require('express');
const router    = express.Router();
const pool      = require('../config/db');
const adminAuth = require('../middleware/adminAuth');

router.use(adminAuth);

/* ─── DASHBOARD STATS ─── */
router.get('/stats', async (req, res) => {
  try {
    const [[{ totalUsers }]]    = await pool.query('SELECT COUNT(*) AS totalUsers FROM users');
    const [[{ totalProducts }]] = await pool.query('SELECT COUNT(*) AS totalProducts FROM products');
    const [[{ cartItems }]]     = await pool.query('SELECT COALESCE(SUM(quantity),0) AS cartItems FROM cart');
    const [[{ wishlistItems }]] = await pool.query('SELECT COUNT(*) AS wishlistItems FROM wishlist');
    const [[{ stockValue }]]    = await pool.query('SELECT COALESCE(SUM(price * stock),0) AS stockValue FROM products');
    const [[{ avgPrice }]]      = await pool.query('SELECT COALESCE(AVG(price),0) AS avgPrice FROM products');

    const [catBreakdown] = await pool.query(
      'SELECT category, COUNT(*) AS count FROM products GROUP BY category ORDER BY count DESC'
    );

    const [recentUsers] = await pool.query(
      'SELECT id, name, email, is_admin, created_at FROM users ORDER BY created_at DESC LIMIT 6'
    );

    const [recentProducts] = await pool.query(
      'SELECT id, name, category, price, stock, created_at FROM products ORDER BY created_at DESC LIMIT 6'
    );

    res.json({
      totalUsers,
      totalProducts,
      cartItems,
      wishlistItems,
      stockValue: parseFloat(stockValue).toFixed(2),
      avgPrice:   parseFloat(avgPrice).toFixed(2),
      catBreakdown,
      recentUsers,
      recentProducts,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

/* ─── PRODUCTS ─── */
router.get('/products', async (req, res) => {
  try {
    const page   = Math.max(1, parseInt(req.query.page)  || 1);
    const limit  = Math.min(50, parseInt(req.query.limit) || 12);
    const offset = (page - 1) * limit;
    const search = req.query.search ? `%${req.query.search}%` : null;
    const cat    = req.query.category || null;

    let where = 'WHERE 1=1';
    const params = [];
    if (search) { where += ' AND (name LIKE ? OR category LIKE ?)'; params.push(search, search); }
    if (cat)    { where += ' AND category = ?'; params.push(cat); }

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM products ${where}`, params
    );
    const [rows] = await pool.query(
      `SELECT id, name, category, price, old_price, emoji, css_class, badge,
              rating, reviews_count, stock, description, created_at
       FROM products ${where} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({ data: rows, total, page, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/products', async (req, res) => {
  try {
    const { name, category, price, old_price, emoji, css_class, badge, rating, reviews_count, stock, description } = req.body;
    if (!name || !category || price == null)
      return res.status(400).json({ error: 'name, category and price are required' });

    const [result] = await pool.query(
      `INSERT INTO products (name, category, price, old_price, emoji, css_class, badge, rating, reviews_count, stock, description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, category, price, old_price || null, emoji || '🎵', css_class || 'ci1', badge || null,
       rating || 0, reviews_count || 0, stock ?? 0, description || null]
    );
    const [[product]] = await pool.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.status(201).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/products/:id', async (req, res) => {
  try {
    const allowed = ['name','category','price','old_price','emoji','css_class','badge','rating','reviews_count','stock','description'];
    const fields  = Object.keys(req.body).filter(k => allowed.includes(k));
    if (!fields.length) return res.status(400).json({ error: 'No valid fields provided' });

    const set    = fields.map(f => `${f} = ?`).join(', ');
    const values = fields.map(f => req.body[f]);
    const [result] = await pool.query(
      `UPDATE products SET ${set} WHERE id = ?`, [...values, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Product not found' });

    const [[product]] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/products/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Product not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

/* ─── USERS ─── */
router.get('/users', async (req, res) => {
  try {
    const page   = Math.max(1, parseInt(req.query.page)  || 1);
    const limit  = Math.min(50, parseInt(req.query.limit) || 12);
    const offset = (page - 1) * limit;
    const search = req.query.search ? `%${req.query.search}%` : null;

    let where = 'WHERE 1=1';
    const params = [];
    if (search) { where += ' AND (name LIKE ? OR email LIKE ?)'; params.push(search, search); }

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM users ${where}`, params
    );
    const [rows] = await pool.query(
      `SELECT id, name, email, is_admin, created_at FROM users ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({ data: rows, total, page, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.patch('/users/:id/role', async (req, res) => {
  try {
    const targetId = parseInt(req.params.id);
    if (targetId === req.user.id)
      return res.status(400).json({ error: 'Cannot change your own role' });

    const { is_admin } = req.body;
    if (typeof is_admin !== 'number' || ![0, 1].includes(is_admin))
      return res.status(400).json({ error: 'is_admin must be 0 or 1' });

    const [result] = await pool.query(
      'UPDATE users SET is_admin = ? WHERE id = ?', [is_admin, targetId]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'User not found' });
    res.json({ success: true, is_admin });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    const targetId = parseInt(req.params.id);
    if (targetId === req.user.id)
      return res.status(400).json({ error: 'Cannot delete your own account' });

    const [result] = await pool.query('DELETE FROM users WHERE id = ?', [targetId]);
    if (!result.affectedRows) return res.status(404).json({ error: 'User not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
