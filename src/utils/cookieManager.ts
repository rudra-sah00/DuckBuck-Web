/**
 * Cookie and consent management utility
 * Handles Chrome's third-party cookie deprecation and consent management
 */
import { initializeAnalytics } from '../config/firebase';

// Cookie preference types
export interface CookiePreferences {
  essential: boolean;  // Always true, can't be turned off
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}

// Default cookie preferences
export const DEFAULT_PREFERENCES: CookiePreferences = {
  essential: true,
  functional: true,
  analytics: false,
  marketing: false
};

/**
 * Save user cookie consent preferences
 */
export const savePreferences = (preferences: CookiePreferences): void => {
  localStorage.setItem('cookieConsent', 'true');
  localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
  
  // Update consent state for various tools
  updateConsentState(preferences);
};

/**
 * Load stored cookie preferences
 */
export const loadPreferences = (): CookiePreferences => {
  try {
    const consentStatus = localStorage.getItem('cookieConsent');
    
    // If no consent is stored, return default
    if (!consentStatus) {
      return DEFAULT_PREFERENCES;
    }
    
    // If user declined all cookies, return minimal set
    if (consentStatus === 'minimal') {
      return {
        essential: true,
        functional: false,
        analytics: false,
        marketing: false
      };
    }
    
    // Otherwise load saved preferences
    const savedPrefs = JSON.parse(localStorage.getItem('cookiePreferences') || '{}');
    
    // Ensure essential cookies are always enabled
    return {
      ...DEFAULT_PREFERENCES,
      ...savedPrefs,
      essential: true
    };
  } catch (error) {
    // If there's an error parsing, return default without logging
    return DEFAULT_PREFERENCES;
  }
};

/**
 * Check if user has already given cookie consent
 */
export const hasGivenConsent = (): boolean => {
  return localStorage.getItem('cookieConsent') !== null;
};

/**
 * Update consent state for various tools based on preferences
 */
const updateConsentState = (preferences: CookiePreferences): void => {
  // Initialize Firebase Analytics based on user consent
  initializeAnalytics(preferences);
  
  // Handle Google Analytics consent (if used)
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: preferences.analytics ? 'granted' : 'denied',
      ad_storage: preferences.marketing ? 'granted' : 'denied',
      functionality_storage: preferences.functional ? 'granted' : 'denied',
      // Always grant essential cookies
      security_storage: 'granted',
      wait_for_update: 500
    });
  }
  
  // Handle Chrome's third-party cookie deprecation
  handleChromeCookieChanges(preferences);
};

/**
 * Add window.gtag type for TypeScript
 */
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

/**
 * Handle Chrome's third-party cookie deprecation
 * https://developers.google.com/privacy-sandbox/3pcd
 */
const handleChromeCookieChanges = (preferences: CookiePreferences): void => {
  try {
    // Check if the browser supports the relevant APIs
    if (document.featurePolicy && 
        typeof document.featurePolicy.allowsFeature === 'function' &&
        document.featurePolicy.allowedFeatures().includes('attribution-reporting')) {
      
      // Enable relevant Privacy Sandbox APIs based on user consent
      if (preferences.marketing) {
        // Marketing/advertising related APIs
        document.featurePolicy.allowFeature('attribution-reporting');
        document.featurePolicy.allowFeature('shared-storage');
        document.featurePolicy.allowFeature('browsing-topics');
      }
      
      if (preferences.analytics) {
        // Analytics related APIs
        document.featurePolicy.allowFeature('run-ad-auction');
      }
    }
    
    // Handle Storage Access API for third-party contexts
    if (document.requestStorageAccess && preferences.functional) {
      // Request storage access when needed (for embedded content)
      document.requestStorageAccess()
        .then(() => {
          // Storage access granted - silent success
        })
        .catch(() => {
          // Access denied or another error occurred - silent failure
        });
    }
  } catch (error) {
    // Silent error handling in production
  }
};

// Export a function to initialize cookie management
export const initCookieManager = (): void => {
  // Load saved preferences
  const preferences = loadPreferences();
  
  // Apply preferences to the current session
  updateConsentState(preferences);
}; 