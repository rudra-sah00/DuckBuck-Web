'use client';

import { useState, useEffect } from 'react';

/**
 * Custom hook for responsive design
 * @param query - The media query to check
 * @param defaultState - Default state for SSR (default: false)
 * @returns boolean - Whether the media query matches
 */
export function useMediaQuery(query: string, defaultState = false): boolean {
  const [matches, setMatches] = useState(defaultState);

  useEffect(() => {
    // Check if window is available (client-side only)
    if (typeof window !== 'undefined') {
      const media = window.matchMedia(query);
      
      // Set initial value
      setMatches(media.matches);
      
      // Create handler function
      const listener = (e: MediaQueryListEvent) => {
        setMatches(e.matches);
      };
      
      // Add event listener
      if (media.addEventListener) {
        media.addEventListener('change', listener);
      } else {
        // Fallback for older browsers
        media.addListener(listener);
      }
      
      // Cleanup
      return () => {
        if (media.removeEventListener) {
          media.removeEventListener('change', listener);
        } else {
          // Fallback for older browsers
          media.removeListener(listener);
        }
      };
    }
  }, [query]);

  return matches;
} 