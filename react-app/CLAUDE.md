# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development server (http://localhost:5173)
npm run dev

# Production build (output to dist/)
npm run build

# Lint
npm run lint

# Preview production build
npm run preview
```

There are no tests. The app has no test framework configured.

## Architecture

This is a Vite + React 19 SPA for an audio equipment e-commerce store called **AudioPro**.

### Global state (Context API)

Three providers wrap the entire app in `main.jsx` in this order:

```
AuthProvider > CartProvider > WishlistProvider
```

- **`AuthContext`** — Auth state, user object, extended `profile` object. Calls the real backend API via `src/api/auth.js`. JWT token stored at `localStorage.auth_token`; user object at `localStorage.auth_user`. Extended profile (phone, address, bio, avatar as base64) stored per-user at `localStorage.ap_profile_<email>` (client-side only — no backend equivalent). Exports `useAuth()`.
- **`CartContext`** — In-memory only (clears on logout/refresh). Exports `useCart()`.
- **`WishlistContext`** — In-memory only (clears on logout/refresh). Exports `useWishlist()`.

On logout, call both `clearCart()` and `clearWishlist()` explicitly — the auth context does not do this automatically. Logout is currently triggered in `Navbar.jsx` and `ProfilePage.jsx`.

### Routing

Routes defined in `App.jsx`. `/cart`, `/wishlist`, and `/profile` are wrapped in `<ProtectedRoute>` which redirects to `/login` with `state.from` (restored after login).

### Data layer

All static data lives in `src/data/index.js`:
- `PRODUCTS` (12 items) — used on homepage and product page related carousel
- `TOP_SELLING` (6 items) — separate dataset with `rank` and `sold` fields
- `VENDORS`, `TESTIMONIALS`, `CATEGORIES`, `CARD_BREAKPOINTS`
- `toSlug(name)` — converts product name to URL slug; used for `/product/:slug` routing

`src/data/productDetails.js` enriches a product object with specs, colors, long descriptions, gallery images, stock, and reviews. `getProductDetail(product)` takes the base product as a parameter to avoid circular imports.

### CSS

**Single global stylesheet: `src/index.css`.** No CSS modules, no Tailwind. All styles for every page and component live here. When adding new components, append styles to the end of this file. The `cards-swiper` class requires `padding-bottom: 48px` to accommodate Swiper pagination dots — do not remove it.

### Swiper usage pattern

`CardSwiper` (`src/components/shared/CardSwiper.jsx`) is the shared horizontal carousel wrapper. It uses external prev/next buttons (`.snav`) rather than Swiper's built-in navigation. Usage:

```jsx
<CardSwiper>
  {items.map((item, i) => (
    <SwiperSlide key={i}>
      <ProductCard item={item} />
    </SwiperSlide>
  ))}
</CardSwiper>
```

When the set of slides changes based on state (e.g. filter tabs in `Products.jsx`), pass `key={activeFilter}` to `<CardSwiper>` to force a remount instead of calling `swiper.update()`.

### ProductCard

Accepts `item` (from `PRODUCTS` or `TOP_SELLING`) and `showRank` boolean. When `showRank` is true, shows rank number and hides the category label. The card connects to both `CartContext` (add to cart) and `WishlistContext` (heart toggle).

### Product detail page

`ProductPage.jsx` is self-contained with all sub-components (`ProductGallery`, `ProductInfo`, `ProductTabs`, `RelatedProducts`, etc.) defined in the same file. It looks up the product via `PRODUCTS.find(p => toSlug(p.name) === slug)`.

### PHP version

`/var/www/demo-project/index.php` is a separate PHP landing page (not the React app) that assembles components from `/var/www/demo-project/components/`. It shares no code with the React app and is an earlier iteration of the same design.
