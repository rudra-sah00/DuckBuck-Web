import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { logAnalyticsEvent } from '../config/firebase';

/**
 * Component that tracks page views and app usage
 * Include this component in your App.tsx to automatically track page views
 */
const FirebaseAnalytics: React.FC = () => {
  const location = useLocation();
  
  // Track page views
  useEffect(() => {
    // Only track if the path changes
    const currentPath = location.pathname + location.search;
    
    // Log page_view event
    logAnalyticsEvent('page_view', {
      page_path: currentPath,
      page_title: document.title,
      page_location: window.location.href
    });
    
  }, [location]);
  
  // This component doesn't render anything
  return null;
};

/**
 * Utility functions for tracking common events
 */

// Track when a user clicks on a specific element
export const trackClick = (elementName: string, elementType: string = 'button'): void => {
  logAnalyticsEvent('select_content', {
    content_type: elementType,
    item_id: elementName
  });
};

// Track form submissions
export const trackFormSubmit = (formName: string, formData?: Record<string, unknown>): void => {
  logAnalyticsEvent('form_submit', {
    form_name: formName,
    ...formData
  });
};

// Track when content is shared
export const trackShare = (contentType: string, itemId: string, method: string): void => {
  logAnalyticsEvent('share', {
    content_type: contentType,
    item_id: itemId,
    method
  });
};

// Track app errors
export const trackError = (errorCode: string, errorMessage: string): void => {
  logAnalyticsEvent('app_exception', {
    error_code: errorCode,
    error_message: errorMessage,
    fatal: false
  });
};

export default FirebaseAnalytics; 