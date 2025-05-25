"use client";

import { useState, useEffect } from 'react';
import Header from './Header';
import { TextHoverEffect } from './ui/text-effect';

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check if we're on mobile and handle resize
  useEffect(() => {
    const updateDimensions = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768); // Standard mobile breakpoint
    };

    // Set mounted state to true
    setIsMounted(true);
    // Initialize dimensions
    updateDimensions();
    
    // Add event listener for window resize
    window.addEventListener('resize', updateDimensions);
    
    // Clean up
    return () => {
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  // Handle scroll locking during page load
  useEffect(() => {
    // Lock scroll while loading
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      
      // Listen for when resources are loaded
      const handleLoad = () => {
        // Add a small delay to ensure animations and transitions complete
        setTimeout(() => {
          setIsLoading(false);
          document.body.style.overflow = '';
        }, 800);
      };
      
      // If document is already loaded, call handleLoad immediately
      if (document.readyState === 'complete') {
        handleLoad();
      } else {
        window.addEventListener('load', handleLoad);
        
        // Fallback loader in case load event doesn't fire
        const fallbackTimeout = setTimeout(() => {
          setIsLoading(false);
          document.body.style.overflow = '';
        }, 3000);
        
        return () => {
          window.removeEventListener('load', handleLoad);
          clearTimeout(fallbackTimeout);
        };
      }
    }
    
    // Cleanup when component unmounts
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  return (
    <section className="relative min-h-screen bg-black overflow-hidden">
      {/* Loading overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 border-t-4 border-b-4 border-purple-500 rounded-full animate-spin"></div>
            <p className="mt-4 text-white text-lg">Loading experience...</p>
          </div>
        </div>
      )}
      
      {/* Positioned header */}
      <div className="absolute top-0 left-0 w-full z-10">
        <Header />
      </div>
      
      <div className="flex flex-col items-center justify-center h-screen w-full px-4 sm:px-6">
        {/* Increased max width and padding to ensure text fits properly */}
        <div className="w-full max-w-4xl sm:max-w-5xl md:max-w-6xl lg:max-w-7xl text-center px-2 md:px-4">
          {/* DUCKBUCK text effect with vibrant color gradient */}
          {isMounted && (
            <div className="h-28 xs:h-32 sm:h-40 md:h-48 lg:h-56 mb-4 md:mb-8 select-none" style={{ userSelect: 'none', WebkitUserSelect: 'none', MozUserSelect: 'none', msUserSelect: 'none' }}>
              <TextHoverEffect 
                text="DUCKBUCK"
                gradientColors={{
                  start: "#FF9500",   // Vibrant orange
                  middle1: "#FF2D55", // Pink
                  middle2: "#AF52DE", // Purple
                  middle3: "#5AC8FA", // Light blue
                  end: "#FFCC00"      // Golden yellow
                }}
              />
            </div>
          )}
          
          {/* STUDIOS text effect with cool blues and purples */}
          {isMounted && (
            <div className="h-28 xs:h-32 sm:h-40 md:h-48 lg:h-56 select-none" style={{ userSelect: 'none', WebkitUserSelect: 'none', MozUserSelect: 'none', msUserSelect: 'none' }}>
              <TextHoverEffect 
                text="STUDIOS"
                gradientColors={{
                  start: "#00E5FF",   // Cyan
                  middle1: "#2979FF", // Blue
                  middle2: "#651FFF", // Deep purple
                  middle3: "#D500F9", // Magenta
                  end: "#00B0FF"      // Light blue
                }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}