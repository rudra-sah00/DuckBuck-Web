import { useState, lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import CursorEffect from './components/CursorEffect';
import LoadingScreen from './components/LoadingScreen';
import FirebaseAnalytics from './components/FirebaseAnalytics';
import { initCookieManager } from './utils/cookieManager';

// Lazy load page components for better performance
const HomePage = lazy(() => import('./HomePage'));
const VersionPage = lazy(() => import('./pages/versions'));
const PrivacyPolicy = lazy(() => import('./pages/privacy_policy'));
const TermsOfService = lazy(() => import('./pages/terms_of_service'));
const ContactUs = lazy(() => import('./pages/contact_us'));
const NotFound = lazy(() => import('./pages/404'));
const Interactive = lazy(() => import('./pages/Interactive'));
const DevelopersPage = lazy(() => import('./pages/developers'));

// Simple loading fallback for lazy-loaded components
const PageLoadingFallback = () => (
  <div className="w-full h-screen flex items-center justify-center">
    <div className="animate-pulse flex space-x-2">
      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
    </div>
  </div>
);

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Ensure cookie manager is initialized
  useEffect(() => {
    // Initialize cookie manager
    initCookieManager();
  }, []);

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      <CursorEffect />
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen onLoadComplete={handleLoadComplete} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <HelmetProvider>
              <Router>
                <FirebaseAnalytics />
                <div className="min-h-screen bg-black text-white">
                  <Header />
                  <main>
                    <Suspense fallback={<PageLoadingFallback />}>
                      <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/versions" element={<VersionPage />} />
                        <Route path="/privacy" element={<PrivacyPolicy />} />
                        <Route path="/terms" element={<TermsOfService />} />
                        <Route path="/contact-us" element={<ContactUs />} />
                        <Route path="/fun" element={<Interactive />} />
                        <Route path="/developers" element={<DevelopersPage />} />
                        {/* Handle all auth callback URLs */}
                        <Route path="/__/*" element={<Navigate to="/" />} />
                        <Route path="/auth/*" element={<Navigate to="/" />} />
                        <Route path="/*/__/auth/*" element={<Navigate to="/" />} />
                        {/* 404 routes should be last */}
                        <Route path="/404" element={<NotFound />} />
                        <Route path="*" element={<Navigate to="/404" />} />
                      </Routes>
                    </Suspense>
                  </main>
                  <Footer />
                </div>
              </Router>
            </HelmetProvider>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;