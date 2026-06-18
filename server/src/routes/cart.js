const express = require('express');
const router  = express.Router();
const pool    = require('../config/db');
const auth    = require('../middleware/auth');

router.use(auth);

const CART_SELECT = `
  SELECT c.id, c.product_id, c.quantity AS qty,
         p.name, p.category AS cat, p.price, p.old_price AS \`old\`,
         p.emoji AS e, p.css_class AS ci, p.badge, p.rating AS r, p.reviews_count AS rv
  FROM cart c
  JOIN products p ON c.product_id = p.id
  WHERE c.user_id = ?
`;

// GET /api/cart
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(CART_SELECT, [req.user.id]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/cart
router.post('/', async (req, res) => {
  const { product_id, quantity = 1 } = req.body;
  if (!product_id) return res.status(400).json({ error: 'product_id is required' });

  try {
    await pool.query(
      `INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
      [req.user.id, product_id, quantity]
    );
    const [rows] = await pool.query(
      CART_SELECT + ' AND c.product_id = ?',
      [req.user.id, product_id]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/cart/:id — update quantity
router.put('/:id', async (req, res) => {
  const quantity = Number(req.body.quantity);
  if (!quantity || quantity < 1) return res.status(400).json({ error: 'Invalid quantity' });

  try {
    const [result] = await pool.query(
      'UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?',
      [quantity, req.params.id, req.user.id]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Cart item not found' });
    res.json({ id: Number(req.params.id), quantity });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/cart/:id — remove single item
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query(
      'DELETE FROM cart WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Cart item not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/cart — clear entire cart
router.delete('/', async (req, res) => {
  try {
    await pool.query('DELETE FROM cart WHERE user_id = ?', [req.user.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
