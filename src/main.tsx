import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initCookieManager } from './utils/cookieManager';
// Import Firebase config (this will initialize Firebase)
import './config/firebase';

// Initialize cookie manager as early as possible
initCookieManager();

// Setup Privacy Sandbox opt-in for Chrome (if supported)
if (document.featurePolicy && 'attributionReporting' in document.featurePolicy.allowedFeatures()) {
  // Check if user has already accepted functional/marketing cookies
  const cookieConsent = localStorage.getItem('cookieConsent');
  const cookiePreferences = JSON.parse(localStorage.getItem('cookiePreferences') || '{}');
  
  if (cookieConsent === 'true' && cookiePreferences.marketing) {
    // If user already consented to marketing cookies, enable Privacy Sandbox features
    document.featurePolicy.allowFeature('attribution-reporting');
    document.featurePolicy.allowFeature('shared-storage');
    document.featurePolicy.allowFeature('browsing-topics');
  }
}

// Developer console warning suppress for production build
if (process.env.NODE_ENV === 'production') {
  // Suppress all console logs and warnings in production
  console.log = () => {};
  console.warn = () => {};
  console.error = (message) => {
    // Allow only critical errors
    if (message && typeof message === 'object' && message.toString().includes('Fatal')) {
      // Keep original error behavior only for fatal errors
      const originalConsoleError = window.console.error;
      originalConsoleError.call(window.console, message);
    }
  };
} else {
  // Development mode - selective warning suppression
  const originalConsoleWarn = console.warn;
  console.warn = (...args) => {
    // Suppress specific warnings
    const message = args[0]?.toString() || '';
    
    // Filter out common warnings that we can't fix or don't affect functionality
    if (message.includes('.splinecode file is more recent')) return;
    if (message.includes('@splinetool')) return;
    if (message.includes('ensure that the container has a non-static position')) return;
    if (message.includes('GSAP target null not found')) return;
    
    originalConsoleWarn.apply(console, args);
  };
}

// Your existing console messages (development only)
if (process.env.NODE_ENV === 'development') {
  console.log('%c⚠️ WARNING!', 'color: red; font-size: 48px; font-weight: bold; text-shadow: 2px 2px #000');
  console.log('%cThis is a developer tool. Any modifications here could compromise your account security!', 
    'color: red; font-size: 24px; font-weight: bold;');
  console.log('%cDo not paste or run any scripts here unless you fully understand what they do!',
    'color: yellow; font-size: 18px; font-weight: bold; background-color: black; padding: 10px;');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
