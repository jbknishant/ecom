# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

**AudioPro** — a full-stack e-commerce app for audio equipment. Monorepo with two independent Node.js apps:

| Directory | Stack | Port |
|-----------|-------|------|
| `react-app/` | Vite + React 19 SPA | 5173 |
| `server/` | Express 4 REST API | 5000 |

Database: MySQL (`audioPro_db`), 4 tables: `users`, `products`, `cart`, `wishlist`.

## Commands

### Frontend (`react-app/`)
```bash
npm run dev      # Dev server → http://localhost:5173
npm run build    # Production build → dist/
npm run lint     # ESLint
npm run preview  # Preview production build
```

### Backend (`server/`)
```bash
npm run dev      # Nodemon dev server → http://localhost:5000
npm start        # Production
npm run seed     # Seed DB with 12 sample products
```

### Database setup (first time)
```bash
mysql -u root -p < server/src/db/schema.sql
cd server && npm run seed
```

No test framework is configured in either app.

## Backend architecture

**Entry point**: `server/index.js` — sets up CORS, JSON parsing, routes, and global error handler.

**Routes** (all prefixed `/api`):
- `auth` — register, login, change password
- `products` — list all, get by ID
- `cart` — CRUD (JWT required)
- `wishlist` — CRUD (JWT required)

**Auth middleware** (`server/src/middleware/auth.js`): extracts JWT from `Authorization: Bearer <token>`. JWT expires in 7 days; passwords hashed with bcryptjs.

**Database** (`server/src/config/db.js`): connection pool of 10. Configured via `.env`.

**Environment** (`server/.env`):
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=jbk123
DB_NAME=audioPro_db
JWT_SECRET=change_this_to_a_long_random_string_in_production
PORT=5000
CLIENT_URL=http://localhost:5173
```

## Frontend architecture

See `react-app/CLAUDE.md` for detailed frontend guidance. Key points:

**Provider order** in `main.jsx`: `AuthProvider → CartProvider → WishlistProvider`

**AuthContext** (`src/context/AuthContext.jsx`): calls the real backend API via `src/api/auth.js`. JWT token stored in `localStorage.auth_token`; user object in `localStorage.auth_user`. Extended profile (phone, address, bio, avatar as base64) stored per-user at `localStorage.ap_profile_<email>` (client-side only — no backend equivalent). On logout, `clearCart()` and `clearWishlist()` must be called explicitly from the call site (Navbar, ProfilePage) — `logout()` does not do this automatically.

**CartContext / WishlistContext**: in-memory only; state is lost on logout or page refresh.

**API client** (`src/api/client.js`): Axios instance that auto-attaches the JWT from localStorage. Base URL from `VITE_API_URL` (default `http://localhost:5000`).

**Static data** (`src/data/index.js`): `PRODUCTS` (12 items), `TOP_SELLING`, `VENDORS`, `TESTIMONIALS`, `CATEGORIES`, `toSlug()`. Product enrichment (specs, gallery, reviews) in `src/data/productDetails.js`.

**Frontend environment** (`react-app/.env`):
```
VITE_API_URL=http://localhost:5000
```
