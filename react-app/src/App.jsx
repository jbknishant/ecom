import { Routes, Route } from 'react-router-dom';
import HomePage       from './pages/HomePage.jsx';
import ProductPage    from './pages/ProductPage.jsx';
import LoginPage      from './pages/LoginPage.jsx';
import RegisterPage   from './pages/RegisterPage.jsx';
import CartPage       from './pages/CartPage.jsx';
import WishlistPage   from './pages/WishlistPage.jsx';
import ProfilePage    from './pages/ProfilePage.jsx';
import ProductsPage   from './pages/ProductsPage.jsx';
import ContactPage    from './pages/ContactPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminRoute     from './components/AdminRoute.jsx';
import AdminLayout    from './pages/admin/AdminLayout.jsx';
import DashboardPage  from './pages/admin/DashboardPage.jsx';
import ProductsAdminPage from './pages/admin/ProductsPage.jsx';
import UsersPage      from './pages/admin/UsersPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/"               element={<HomePage />}    />
      <Route path="/product/:slug"  element={<ProductPage />} />
      <Route path="/login"          element={<LoginPage />}   />
      <Route path="/register"       element={<RegisterPage />} />
      <Route path="/cart"           element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
      <Route path="/wishlist"       element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
      <Route path="/profile"        element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path="/products"       element={<ProductsPage />} />
      <Route path="/contact"        element={<ContactPage />} />

      <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
        <Route index           element={<DashboardPage />}     />
        <Route path="products" element={<ProductsAdminPage />} />
        <Route path="users"    element={<UsersPage />}         />
      </Route>
    </Routes>
  );
}
