// src/components/Layout.jsx
import React, { Suspense, lazy, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import PageTransition from './PageTransition';

// Lazy-load Jarvis – pure 2D SVG, no WebGL, loads instantly after main bundle
const Jarvis = lazy(() => import('./Jarvis/Jarvis'));

/**
 * ScrollToTop – restores scroll position on route change
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

/**
 * Layout component - Wraps all pages with Navbar, Footer, and page transitions.
 * Jarvis is injected here once so it appears on every route
 * without modifying any individual page component.
 * @returns {JSX.Element} Page layout with navigation and footer
 */
const Layout = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-ivory-50 dark:bg-ivory-900 transition-colors duration-300">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      {/* Jarvis floats above all content via fixed positioning */}
      <Suspense fallback={null}>
        <Jarvis />
      </Suspense>
    </div>
  );
};

export default Layout;
