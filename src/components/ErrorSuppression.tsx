"use client";

import { useEffect } from 'react';

export default function ErrorSuppression() {
  useEffect(() => {
    // Only suppress errors in production
    if (process.env.NODE_ENV === 'production') {
      // Store original console methods
      const originalError = console.error;
      const originalWarn = console.warn;
      
      // Override console.error to filter out network errors
      console.error = (...args) => {
        const message = args.join(' ');
        // Suppress specific network error messages
        if (
          message.includes('400 (Bad Request)') ||
          message.includes('Failed to fetch') ||
          message.includes('NetworkError') ||
          message.includes('fetch')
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
          message.includes('React')
        ) {
          return;
        }
        originalWarn.apply(console, args);
      };
      
      // Cleanup on unmount
      return () => {
        console.error = originalError;
        console.warn = originalWarn;
      };
    }
  }, []);

  return null;
}
