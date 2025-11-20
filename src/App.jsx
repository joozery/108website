import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Project from '@/pages/Project';
import ProductDetail from '@/pages/ProductDetail';
import BlogDetail from '@/pages/BlogDetail';
import PromotionDetail from '@/pages/PromotionDetail';
import EventDetail from '@/pages/EventDetail';
import ProductsServices from '@/pages/ProductsServices';

// Admin imports
import AdminLogin from '@/pages/admin/Login';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminDashboard from '@/pages/admin/Dashboard';
import AdminProducts from '@/pages/admin/Products';
import HeroSection from '@/pages/admin/HeroSection';
import Promotions from '@/pages/admin/Promotions';
import Events from '@/pages/admin/Events';
import Blog from '@/pages/admin/Blog';
import Users from '@/pages/admin/Users';
import Settings from '@/pages/admin/Settings';
import ProtectedRoute from '@/components/admin/ProtectedRoute';

import { AnimatePresence } from 'framer-motion';

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  
  // Admin Routes - No animation to prevent flickering
  if (isAdminRoute) {
    return (
      <Routes location={location}>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="hero" element={<HeroSection />} />
          <Route path="events" element={<Events />} />
          <Route path="promotions" element={<Promotions />} />
          <Route path="blog" element={<Blog />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    );
  }

  // Public Routes - With animation
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="products-services" element={<ProductsServices />} />
          <Route path="product/:productId" element={<ProductDetail />} />
          <Route path="project/:projectId" element={<Project />} />
          <Route path="blog/:blogId" element={<BlogDetail />} />
          <Route path="promotion/:promotionId" element={<PromotionDetail />} />
          <Route path="event/:eventId" element={<EventDetail />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;