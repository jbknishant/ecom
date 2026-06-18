const express = require('express');
const router  = express.Router();
const pool    = require('../config/db');
const auth    = require('../middleware/auth');

router.use(auth);

const WISHLIST_SELECT = `
  SELECT w.id, w.product_id,
         p.name, p.category AS cat, p.price, p.old_price AS \`old\`,
         p.emoji AS e, p.css_class AS ci, p.badge, p.rating AS r, p.reviews_count AS rv
  FROM wishlist w
  JOIN products p ON w.product_id = p.id
  WHERE w.user_id = ?
`;

// GET /api/wishlist
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(WISHLIST_SELECT, [req.user.id]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/wishlist
router.post('/', async (req, res) => {
  const { product_id } = req.body;
  if (!product_id) return res.status(400).json({ error: 'product_id is required' });

  try {
    const [result] = await pool.query(
      'INSERT IGNORE INTO wishlist (user_id, product_id) VALUES (?, ?)',
      [req.user.id, product_id]
    );
    if (!result.affectedRows)
      return res.status(409).json({ error: 'Already in wishlist' });

    const [rows] = await pool.query(
      WISHLIST_SELECT + ' AND w.product_id = ?',
      [req.user.id, product_id]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/wishlist/:id
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query(
      'DELETE FROM wishlist WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Wishlist item not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
