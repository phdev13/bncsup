
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ModalProvider } from './context/ModalContext';
import { ProductProvider } from './context/ProductContext';
import { SiteContentProvider } from './context/SiteContentContext';
import { ToastProvider } from './context/ToastContext';
import { OrderProvider } from './context/OrderContext';
import { AuthProvider } from './context/AuthContext';
import { CouponProvider } from './context/CouponContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import AddToCartModal from './components/AddToCartModal';
import ProtectedRoute from './components/ProtectedRoute';
import ToastContainer from './components/ToastContainer';

import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import ReturnPolicy from './pages/ReturnPolicy';
import CookiePolicy from './pages/CookiePolicy';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import LoginPage from './pages/LoginPage';

// Admin Pages & Layout
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProductListPage from './pages/admin/ProductListPage';
import ProductForm from './pages/admin/ProductForm';
import EditHomePage from './pages/admin/EditHomePage';
import EditAboutPage from './pages/admin/EditAboutPage';
import EditContactPage from './pages/admin/EditContactPage';
import OrderListPage from './pages/admin/OrderListPage';
import ReviewListPage from './pages/admin/ReviewListPage';
import CouponListPage from './pages/admin/CouponListPage';
import CouponForm from './pages/admin/CouponForm';


const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!pathname.startsWith('/admin')) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};

// Layout for client-facing pages
const ClientLayout = () => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    return (
        <div className="flex flex-col min-h-screen bg-gray-900">
            <Navbar onCartClick={() => setIsCartOpen(true)} />
            <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />
            <AddToCartModal />
        </div>
    );
};

const App: React.FC = () => {
  return (
    <SiteContentProvider>
      <ProductProvider>
        <OrderProvider>
          <CouponProvider>
            <CartProvider>
            <WishlistProvider>
                <ModalProvider>
                <ToastProvider>
                  <HashRouter>
                      <AuthProvider>
                          <ScrollToTop />
                          <Routes>
                              {/* Client Routes */}
                              <Route element={<ClientLayout />}>
                                  <Route path="/" element={<Home />} />
                                  <Route path="/shop" element={<Shop />} />
                                  <Route path="/product/:id" element={<ProductDetail />} />
                                  <Route path="/about" element={<About />} />
                                  <Route path="/contact" element={<Contact />} />
                                  <Route path="/cart" element={<CartPage />} />
                                  <Route path="/wishlist" element={<WishlistPage />} />
                                  <Route path="/checkout" element={<Checkout />} />
                                  <Route path="/confirmation" element={<Confirmation />} />
                                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                                  <Route path="/terms-of-use" element={<TermsOfUse />} />
                                  <Route path="/return-policy" element={<ReturnPolicy />} />
                                  <Route path="/cookie-policy" element={<CookiePolicy />} />
                              </Route>

                              {/* Public Login Route */}
                              <Route path="/login" element={<LoginPage />} />

                              {/* Protected Admin Routes */}
                              <Route element={<ProtectedRoute />}>
                                  <Route path="/admin" element={<AdminLayout />}>
                                      <Route index element={<AdminDashboard />} />
                                      <Route path="products" element={<ProductListPage />} />
                                      <Route path="products/new" element={<ProductForm />} />
                                      <Route path="products/edit/:id" element={<ProductForm />} />
                                      <Route path="orders" element={<OrderListPage />} />
                                      <Route path="reviews" element={<ReviewListPage />} />
                                      <Route path="coupons" element={<CouponListPage />} />
                                      <Route path="coupons/new" element={<CouponForm />} />
                                      <Route path="coupons/edit/:id" element={<CouponForm />} />
                                      <Route path="content/home" element={<EditHomePage />} />
                                      <Route path="content/about" element={<EditAboutPage />} />
                                      <Route path="content/contact" element={<EditContactPage />} />
                                  </Route>
                              </Route>
                          </Routes>
                          <ToastContainer />
                      </AuthProvider>
                  </HashRouter>
                </ToastProvider>
                </ModalProvider>
            </WishlistProvider>
            </CartProvider>
          </CouponProvider>
        </OrderProvider>
      </ProductProvider>
    </SiteContentProvider>
  );
};

export default App;