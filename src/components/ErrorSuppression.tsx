"use client";

import { useEffect } from 'react';

export default function ErrorSuppression() {
  useEffect(() => {
    // Only suppress errors in production
    if (process.env.NODE_ENV === 'production') {
      // Store original console methods
      const originalError = console.error;
      const originalWarn = console.warn;
      const originalLog = console.log;
      
      // Override console.error to filter out network errors and sensitive info
      console.error = (...args) => {
        const message = args.join(' ');
        // Suppress specific network error messages and API endpoint exposure
        if (
          message.includes('400 (Bad Request)') ||
          message.includes('404 (Not Found)') ||
          message.includes('500 (Internal Server Error)') ||
          message.includes('Failed to fetch') ||
          message.includes('NetworkError') ||
          message.includes('fetch') ||
          message.includes('POST https://') ||
          message.includes('GET https://') ||
          message.includes('PUT https://') ||
          message.includes('DELETE https://') ||
          message.includes('duckbuck-api') ||
          message.includes('.run.app') ||
          message.includes('cors') ||
          message.includes('CORS')
        ) {
          return;
        }
        originalError.apply(console, args);
      };
      
      // Override console.warn to filter out React warnings in production
      console.warn = (...args) => {
        const message = args.join(' ');
        if (
          message.includes('Warning:') ||
          message.includes('React') ||
          message.includes('fetch') ||
          message.includes('network')
        ) {
          return;
        }
        originalWarn.apply(console, args);
      };

      // Override console.log to filter out API-related logs
      console.log = (...args) => {
        const message = args.join(' ');
        if (
          message.includes('duckbuck-api') ||
          message.includes('.run.app') ||
          message.includes('API_') ||
          message.includes('fetch')
        ) {
          return;
        }
        originalLog.apply(console, args);
      };
      
      // Override window.fetch to suppress network tab logging (limited effectiveness)
      const originalFetch = window.fetch;
      window.fetch = async (...args) => {
        try {
          return await originalFetch(...args);
        } catch (error) {
          // Suppress network errors from being logged
          throw error;
        }
      };
      
      // Cleanup on unmount
      return () => {
        console.error = originalError;
        console.warn = originalWarn;
        console.log = originalLog;
        window.fetch = originalFetch;
      };
    }
  }, []);

  return null;
}
