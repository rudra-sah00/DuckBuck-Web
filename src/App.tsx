import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './HomePage';
import VersionPage from './pages/versions';
import PrivacyPolicy from './pages/privacy_policy';
import TermsOfService from './pages/terms_of_service';
import ContactUs from './pages/contact_us';
import NotFound from './pages/404';

function App() {
  return (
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
  );
}

export default App;