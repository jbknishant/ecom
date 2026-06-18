require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes     = require('./src/routes/auth');
const productRoutes  = require('./src/routes/products');
const cartRoutes     = require('./src/routes/cart');
const wishlistRoutes = require('./src/routes/wishlist');
const adminRoutes    = require('./src/routes/admin');

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

app.use('/api/auth',     authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart',     cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/admin',    adminRoutes);

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
