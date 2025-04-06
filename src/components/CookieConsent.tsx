import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X, ChevronDown, ChevronUp, Settings, Check } from 'lucide-react';
import { 
  CookiePreferences, 
  DEFAULT_PREFERENCES,
  savePreferences,
  loadPreferences,
  hasGivenConsent
} from '../utils/cookieManager';

interface CookieConsentProps {
  onAccept?: (preferences: CookiePreferences) => void;
  onDecline?: () => void;
}

const CookieConsent: React.FC<CookieConsentProps> = ({ onAccept, onDecline }) => {
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>(DEFAULT_PREFERENCES);

  useEffect(() => {
    // Check if user has already consented
    if (!hasGivenConsent()) {
      // Show banner after a short delay for better UX
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1500);
      
      return () => clearTimeout(timer);
    } else {
      // Load saved preferences
      setPreferences(loadPreferences());
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted: CookiePreferences = {
      essential: true,
      functional: true,
      analytics: true,
      marketing: true
    };
    
    savePreferences(allAccepted);
    setShowBanner(false);
    onAccept?.(allAccepted);
  };

  const handleSavePreferences = () => {
    savePreferences(preferences);
    setShowBanner(false);
    onAccept?.(preferences);
  };

  const handleDecline = () => {
    const minimalConsent: CookiePreferences = {
      essential: true,
      functional: false,
      analytics: false,
      marketing: false
    };
    
    localStorage.setItem('cookieConsent', 'minimal');
    savePreferences(minimalConsent);
    setShowBanner(false);
    onDecline?.();
  };

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === 'essential') return; // Can't toggle essential
    
    setPreferences({
      ...preferences,
      [key]: !preferences[key]
    });
  };

  if (!showBanner) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', damping: 20 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gray-900/80 backdrop-blur-md border-t border-purple-500/20"
      >
        <div className="max-w-7xl mx-auto">
          {/* Main banner */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center">
              <Cookie className="h-6 w-6 text-purple-400 mr-3 flex-shrink-0 mt-1 sm:mt-0" />
              <div>
                <h3 className="text-white text-base font-medium mb-1">Cookie Settings</h3>
                <p className="text-sm text-gray-200">
                  We use cookies to enhance your experience. Chrome is phasing out third-party cookies, and configuring your cookie preferences helps us provide a better experience.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0 w-full sm:w-auto">
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="px-4 py-2 text-sm border border-purple-500/30 bg-transparent hover:bg-gray-800 text-white rounded-md transition-colors flex items-center"
              >
                <Settings className="h-4 w-4 mr-1" />
                {showDetails ? 'Hide Details' : 'Preferences'}
                {showDetails ? <ChevronUp className="h-4 w-4 ml-1" /> : <ChevronDown className="h-4 w-4 ml-1" />}
              </button>
              
              <button
                onClick={handleDecline}
                className="px-4 py-2 text-sm bg-gray-800 hover:bg-gray-700 text-white rounded-md transition-colors"
              >
                Decline
              </button>
              
              <button
                onClick={handleAcceptAll}
                className="px-4 py-2 text-sm bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-md hover:opacity-90 transition-colors"
              >
                Accept All
              </button>
            </div>
          </div>
          
          {/* Detailed preferences */}
          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 bg-gray-800/50 rounded-lg p-4 overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Essential cookies */}
                  <div className="flex justify-between items-center p-3 bg-gray-800/80 rounded-lg">
                    <div>
                      <h4 className="text-white font-medium mb-1">Essential Cookies</h4>
                      <p className="text-xs text-gray-400">Required for the website to function properly.</p>
                    </div>
                    <div className="bg-purple-700/50 px-3 py-1 rounded-full text-xs text-white">
                      Required
                    </div>
                  </div>
                  
                  {/* Functional cookies */}
                  <div className="flex justify-between items-center p-3 bg-gray-800/80 rounded-lg">
                    <div>
                      <h4 className="text-white font-medium mb-1">Functional Cookies</h4>
                      <p className="text-xs text-gray-400">Provide enhanced functionality and personalization.</p>
                    </div>
                    <button
                      onClick={() => togglePreference('functional')}
                      className={`w-12 h-6 rounded-full relative transition-colors duration-200 
                        ${preferences.functional ? 'bg-purple-600' : 'bg-gray-700'}`}
                    >
                      <span 
                        className={`absolute top-1 w-4 h-4 rounded-full transition-transform duration-200 
                          ${preferences.functional ? 'bg-white translate-x-7' : 'bg-gray-400 translate-x-1'}`} 
                      />
                    </button>
                  </div>
                  
                  {/* Analytics cookies */}
                  <div className="flex justify-between items-center p-3 bg-gray-800/80 rounded-lg">
                    <div>
                      <h4 className="text-white font-medium mb-1">Analytics Cookies</h4>
                      <p className="text-xs text-gray-400">Help us understand how visitors interact with our website.</p>
                    </div>
                    <button
                      onClick={() => togglePreference('analytics')}
                      className={`w-12 h-6 rounded-full relative transition-colors duration-200 
                        ${preferences.analytics ? 'bg-purple-600' : 'bg-gray-700'}`}
                    >
                      <span 
                        className={`absolute top-1 w-4 h-4 rounded-full transition-transform duration-200 
                          ${preferences.analytics ? 'bg-white translate-x-7' : 'bg-gray-400 translate-x-1'}`} 
                      />
                    </button>
                  </div>
                  
                  {/* Marketing cookies */}
                  <div className="flex justify-between items-center p-3 bg-gray-800/80 rounded-lg">
                    <div>
                      <h4 className="text-white font-medium mb-1">Marketing Cookies</h4>
                      <p className="text-xs text-gray-400">Used to track visitors across websites for advertising purposes.</p>
                    </div>
                    <button
                      onClick={() => togglePreference('marketing')}
                      className={`w-12 h-6 rounded-full relative transition-colors duration-200 
                        ${preferences.marketing ? 'bg-purple-600' : 'bg-gray-700'}`}
                    >
                      <span 
                        className={`absolute top-1 w-4 h-4 rounded-full transition-transform duration-200 
                          ${preferences.marketing ? 'bg-white translate-x-7' : 'bg-gray-400 translate-x-1'}`} 
                      />
                    </button>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={handleSavePreferences}
                    className="px-4 py-2 text-sm bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-md hover:opacity-90 transition-colors"
                  >
                    Save Preferences
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Close button for entire banner */}
          <button
            onClick={() => setShowBanner(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-white"
            aria-label="Close cookie consent banner"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CookieConsent; 