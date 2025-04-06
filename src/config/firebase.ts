// Import the Firebase modules that we need
import { initializeApp } from 'firebase/app';
import { getAnalytics, setAnalyticsCollectionEnabled, logEvent, setUserId, setUserProperties } from 'firebase/analytics';
import { CookiePreferences } from '../utils/cookieManager';

// Get Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Only initialize Firebase if configuration is available
const app = initializeApp(firebaseConfig);

// Initialize Analytics only in a browser environment
let analytics: any = null;

try {
  // Check if we're in a browser environment where analytics can work
  if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
    analytics = getAnalytics(app);
    // Initially disable analytics collection until user consents
    setAnalyticsCollectionEnabled(analytics, false);
  }
} catch (error) {
  // Safely handle any initialization errors
  console.debug('Firebase Analytics initialization error:', error);
}

/**
 * Initialize Firebase Analytics based on user cookie preferences
 */
export const initializeAnalytics = (preferences: CookiePreferences): void => {
  if (!analytics) return;
  
  // Only enable analytics if the user has consented
  setAnalyticsCollectionEnabled(analytics, preferences.analytics);
};

/**
 * Log an analytics event
 */
export const logAnalyticsEvent = (eventName: string, eventParams?: Record<string, any>): void => {
  if (!analytics) return;
  
  try {
    logEvent(analytics, eventName, eventParams);
  } catch (error) {
    // Safely handle errors in production
    if (process.env.NODE_ENV !== 'production') {
      console.debug('Analytics event logging error:', error);
    }
  }
};

/**
 * Set user ID for analytics
 */
export const setAnalyticsUserId = (userId: string): void => {
  if (!analytics) return;
  
  try {
    setUserId(analytics, userId);
  } catch (error) {
    // Safely handle errors in production
    if (process.env.NODE_ENV !== 'production') {
      console.debug('Analytics user ID setting error:', error);
    }
  }
};

/**
 * Set user properties for analytics
 */
export const setAnalyticsUserProperties = (properties: Record<string, any>): void => {
  if (!analytics) return;
  
  try {
    setUserProperties(analytics, properties);
  } catch (error) {
    // Safely handle errors in production
    if (process.env.NODE_ENV !== 'production') {
      console.debug('Analytics user properties setting error:', error);
    }
  }
};

export default app; 