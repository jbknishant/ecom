const express = require('express');
const router  = express.Router();
const pool    = require('../config/db');

const SELECT_COLS = `
  id, name, category AS cat, price, old_price AS \`old\`,
  emoji AS e, css_class AS ci, badge,
  rating AS r, reviews_count AS rv, stock
`;

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`SELECT ${SELECT_COLS} FROM products ORDER BY id`);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT ${SELECT_COLS}, description FROM products WHERE id = ?`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
