import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './HomePage';
import VersionPage from './pages/versions';
import PrivacyPolicy from './pages/privacy_policy';
import TermsOfService from './pages/terms_of_service';
import ContactUs from './pages/contact_us';
import NotFound from './pages/404';
import CursorEffect from './components/CursorEffect';
import LoadingScreen from './components/LoadingScreen';
import Interactive from './pages/Interactive';

function App() {
  const [isLoading, setIsLoading] = useState(true);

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
                <div className="min-h-screen bg-black text-white">
                  <Header />
                  <main>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/versions" element={<VersionPage />} />
                      <Route path="/privacy" element={<PrivacyPolicy />} />
                      <Route path="/terms" element={<TermsOfService />} />
                      <Route path="/contact-us" element={<ContactUs />} />
                      <Route path="/fun" element={<Interactive />} />
                      {/* Handle all auth callback URLs */}
                      <Route path="/__/*" element={<Navigate to="/" />} />
                      <Route path="/auth/*" element={<Navigate to="/" />} />
                      <Route path="/*/__/auth/*" element={<Navigate to="/" />} />
                      {/* 404 routes should be last */}
                      <Route path="/404" element={<NotFound />} />
                      <Route path="*" element={<Navigate to="/404" />} />
                    </Routes>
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