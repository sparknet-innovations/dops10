import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

// Pages
import HomePage from './pages/HomePage';
import ShopNowPage from './pages/ShopNowPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactUsPage from './pages/ContactUsPage';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* Main Routes */}
        <Route index element={<HomePage />} />
        <Route path="/shop" element={<ShopNowPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />

        {/* E-Commerce Flow */}
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation" element={<OrderConfirmationPage />} />

        {/* Static Pages */}
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/contact" element={<ContactUsPage />} />

        {/* Catch-all for 404 */}
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
};

export default App;