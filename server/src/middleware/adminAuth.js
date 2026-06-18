const authMiddleware = require('./auth');
const pool = require('../config/db');

module.exports = function adminAuth(req, res, next) {
  authMiddleware(req, res, async () => {
    try {
      const [[user]] = await pool.query(
        'SELECT is_admin FROM users WHERE id = ?',
        [req.user.id]
      );
      if (!user || !user.is_admin) {
        return res.status(403).json({ error: 'Admin access required' });
      }
      next();
    } catch (err) {
      console.error('adminAuth error:', err);
      res.status(500).json({ error: 'Server error' });
    }
  });
};
