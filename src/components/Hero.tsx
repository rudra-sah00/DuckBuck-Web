"use client";

import { useState, useEffect } from 'react';
import Header from './Header';
import { TextHoverEffect } from './ui/text-hover-effect';

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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

  return (
    <section className="relative min-h-screen bg-black">
      {/* Positioned header */}
      <div className="absolute top-0 left-0 w-full z-10">
        <Header />
      </div>
      
      <div className="flex flex-col items-center justify-center h-screen w-full">
        <div className="max-w-6xl w-full px-4 md:px-0 text-center">
          {/* DUCKBUCK text effect */}
          {isMounted && (
            <div className="h-32 sm:h-40 md:h-48 mb-4">
              <TextHoverEffect 
                text="DUCKBUCK"
                duration={0.2} 
              />
            </div>
          )}
          
          {/* STUDIOS text effect */}
          {isMounted && (
            <div className="h-32 sm:h-40 md:h-48">
              <TextHoverEffect 
                text="STUDIOS"
                duration={0.2} 
              />
            </div>
          )}
          
          <p className="text-white mt-8 text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Creating immersive experiences that blend technology and storytelling
          </p>
        </div>
      </div>
    </section>
  );
}