import React, { useEffect, useState, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Download, Globe, Users } from 'lucide-react';
import Spline from '@splinetool/react-spline';
import { FlowingColorText, InteractiveLogo } from './InteractiveText';
import CookieConsent from './CookieConsent';
import { CookiePreferences, initCookieManager } from '../utils/cookieManager';

// Optimized wave background with reduced elements for better performance
const WaveBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [clicked, setClicked] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  
  // Check for mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    // Initial check
    checkMobile();
    
    // Listen for resize
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  // Throttle mouse move for better performance
  useEffect(() => {
    // Skip mouse event listeners on mobile
    if (isMobile) return;
    
    let lastUpdate = 0;
    const throttleDelay = 50; // Increased throttle delay for better performance
    
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastUpdate > throttleDelay) {
        setMousePosition({ x: e.clientX, y: e.clientY });
        lastUpdate = now;
      }
    };
    
    const handleClick = () => {
      setClicked(true);
      setTimeout(() => setClicked(false), 800);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, [isMobile]);

  // Further reduced number of elements for better performance
  const waveRows = isMobile ? 3 : 5; // Even fewer rows on mobile
  const wavesPerRow = isMobile ? 10 : 20; // Even fewer waves on mobile
  
  // Memoize wave rows to prevent unnecessary re-renders
  const waveRowElements = useMemo(() => {
    return Array.from({ length: waveRows }).map((_, rowIndex) => {
      const yPosition = (100 / (waveRows + 1)) * (rowIndex + 1);
      
      return (
        <div 
          key={`wave-row-${rowIndex}`} 
          className="absolute left-0 right-0 flex justify-between"
          style={{ top: `${yPosition}%` }}
        >
          {Array.from({ length: wavesPerRow }).map((_, waveIndex) => {
            // Base height calculation
            const baseHeight = 1 + (rowIndex % 3);
            
            return (
              <div
                key={`wave-${rowIndex}-${waveIndex}`}
                className="bg-gradient-to-b from-purple-500/20 to-pink-500/20"
                style={{
                  width: '2px',
                  height: `${baseHeight}px`,
                  marginTop: '-0.5px',
                  borderRadius: '1px',
                  opacity: 0.2 + (rowIndex % 3) * 0.1
                }}
              />
            );
          })}
        </div>
      );
    });
  }, [waveRows, wavesPerRow]);
  
  // Only render interactive elements near the mouse if not on mobile
  const interactiveElements = useMemo(() => {
    // Skip interactive elements on mobile
    if (isMobile || !containerRef.current) return null;
    
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = mousePosition.x - rect.left;
    const mouseY = mousePosition.y - rect.top;
    
    // Only render if mouse is inside container
    if (mouseX < 0 || mouseX > rect.width || mouseY < 0 || mouseY > rect.height) {
      return null;
    }
    
    // Calculate row and wave index near mouse
    const rowIndex = Math.floor((mouseY / rect.height) * waveRows);
    const waveIndex = Math.floor((mouseX / rect.width) * wavesPerRow);
    
    // Only render waves in a small area around the mouse
    const radius = 2; // How many waves to render around mouse
    const interactiveWaves = [];
    
    for (let r = Math.max(0, rowIndex - radius); r <= Math.min(waveRows - 1, rowIndex + radius); r++) {
      const yPosition = (100 / (waveRows + 1)) * (r + 1);
      
      for (let w = Math.max(0, waveIndex - radius); w <= Math.min(wavesPerRow - 1, waveIndex + radius); w++) {
        // Calculate distance from mouse
        const waveX = rect.width * (w + 0.5) / wavesPerRow;
        const waveY = rect.height * yPosition / 100;
        
        const dx = mouseX - waveX;
        const dy = mouseY - waveY;
        const distance = Math.abs(dx) + Math.abs(dy);
        
        if (distance < 150) {
          const factor = 1 - (distance / 150);
          const baseHeight = 1 + (r % 3);
          const height = baseHeight + (factor * 15);
          
          interactiveWaves.push(
            <motion.div
              key={`interactive-wave-${r}-${w}`}
              className="absolute bg-gradient-to-b from-purple-500/20 to-pink-500/20"
              style={{
                width: '2px',
                left: `${(w / wavesPerRow) * 100}%`,
                top: `${yPosition}%`,
                height: `${height}px`,
                marginTop: '-0.5px',
                borderRadius: '1px',
              }}
              animate={{
                height,
                opacity: 0.8,
                backgroundColor: 'rgba(236, 72, 153, 0.4)',
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          );
        }
      }
    }
    
    return interactiveWaves;
  }, [mousePosition, waveRows, wavesPerRow, isMobile]);
  
  return (
    <div 
      className="fixed inset-0 overflow-hidden bg-black" 
      style={{ zIndex: 1 }} 
      ref={containerRef}
    >
      {/* Static wave rows */}
      {waveRowElements}
      
      {/* Interactive elements - only rendered near mouse and only on desktop */}
      {interactiveElements}
      
      {/* Click ripple effect - only render when needed and not on mobile */}
      {clicked && !isMobile && (
        <motion.div
          className="absolute rounded-full border-2 border-pink-500/30 pointer-events-none"
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
            translateX: '-50%',
            translateY: '-50%',
            willChange: 'width, height, opacity'
          }}
          initial={{ width: 0, height: 0, opacity: 1 }}
          animate={{ width: 300, height: 300, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      )}
      
      {/* Optimized cursor glow - only render when mouse moves and not on mobile */}
      {!isMobile && (
        <motion.div
          className="absolute w-[100px] h-[100px] rounded-full bg-gradient-radial from-pink-500/10 to-transparent pointer-events-none"
          style={{
            mixBlendMode: 'plus-lighter',
            left: mousePosition.x - 50,
            top: mousePosition.y - 50,
          }}
        />
      )}
    </div>
  );
};

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);
  const [isSmallMobile, setIsSmallMobile] = useState(false);
  const [splineLoading, setSplineLoading] = useState(true);
  
  // Initialize cookie manager on component mount
  useEffect(() => {
    initCookieManager();
  }, []);
  
  // Handle analytics setup based on cookie consent
  const handleCookieAccept = (preferences: CookiePreferences) => {
    // The cookieManager utility handles all the consent management
    // No need for additional implementation here as it's handled by the utility
    console.log('Cookie preferences updated:', preferences);
  };

  useEffect(() => {
    // Safe client-side initialization
    const checkSize = () => {
      setIsMobile(window.innerWidth <= 700);
      setIsSmallMobile(window.innerWidth <= 380);
    };
    
    checkSize();
    
    // Throttle resize events
    let resizeTimer: NodeJS.Timeout;
    const throttledResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(checkSize, 100);
    };

    window.addEventListener('resize', throttledResize);

    return () => {
      window.removeEventListener('resize', throttledResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  // Memoize static content for mobile (smaller devices)
  const mobileContent = useMemo(() => (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full max-w-[800px] h-[300px] relative z-20 flex justify-center items-center"
      >
        {/* Loading indicator */}
        {splineLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-3 border-purple-500 border-t-transparent rounded-full"
            />
          </div>
        )}
        
        <Spline
          scene="/welcome.splinecode"
          onLoad={() => setSplineLoading(false)}
          style={{ 
            width: '100%', 
            height: '100%',
            // Mobile-specific adjustments
            transform: 'scale(0.75) translateY(-15%)',
            transformOrigin: 'center center'
          }}
        />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="w-full max-w-[800px] relative z-30 flex justify-center items-center mb-28"
      >
        {isSmallMobile ? (
          <div className="text-center">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              DUCK BUCK
            </div>
          </div>
        ) : (
          <InteractiveLogo />
        )}
      </motion.div>
    </div>
  ), [isSmallMobile, splineLoading]);

  return (
    <section className="relative min-h-[150vh] flex flex-col justify-between pt-16 overflow-hidden bg-black">
      <WaveBackground />
      <div className="relative flex-1 flex flex-col items-center justify-start py-10" style={{ zIndex: 2 }}>
        {/* Show Spline model and Interactive Logo */}
        {!isMobile ? (
          <div className="flex flex-col items-center justify-center min-h-[100vh]">
            {/* Adjusted layout to fit in single screen without scrolling */}
            <div className="flex flex-col items-center justify-between h-full">
              {/* Spline Model - reduced height */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="w-full max-w-[800px] h-[300px] relative z-20 flex justify-center items-center"
              >
                {/* Loading indicator */}
                {splineLoading && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full"
                    />
                  </div>
                )}
                
                <Spline
                  scene="/welcome.splinecode"
                  onLoad={() => setSplineLoading(false)}
                  style={{ width: '100%', height: '100%' }}
                />
              </motion.div>
              
              {/* Interactive DuckBuck Text - moved up with less margin */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="w-full max-w-[800px] relative z-30 flex justify-center items-center mb-16"
              >
                <InteractiveLogo />
              </motion.div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[100vh]">
            {mobileContent}
          </div>
        )}

        {/* Content appears after scrolling - made more responsive */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 text-center mt-[20vh] pt-20">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 opacity-0 animate-fadeIn">
            <FlowingColorText text="Connect Instantly," />
            <br />
            <FlowingColorText text="Speak Globally" />
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto opacity-0 animate-fadeIn animation-delay-300">
            <FlowingColorText 
              text="Experience real-time Voice Messaging that keeps you connected. Talk to anyone, anytime, instantly." 
              colorScheme="voice"
            />
          </p>
        </div>
      </div>

      <div className="relative z-30 py-6 sm:py-8" style={{ zIndex: 2 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 opacity-0 animate-fadeIn animation-delay-400">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 sm:px-8 py-2.5 sm:py-3 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/20 border border-purple-500/20 text-sm sm:text-base"
            >
              <Download className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              Download for iOS
              <span className="ml-2 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">Coming Soon</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-gradient-to-r from-purple-600/40 to-pink-600/40 text-white px-5 sm:px-8 py-2.5 sm:py-3 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/10 border border-purple-500/20 text-sm sm:text-base"
            >
              <Download className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              Download for Android
              <span className="ml-2 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">Coming Soon</span>
            </motion.button>
          </div>
          
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-8 opacity-0 animate-fadeIn animation-delay-600">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="text-center flex flex-col items-center"
            >
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400 mb-1 sm:mb-2" />
              <div className="text-2xl sm:text-3xl font-bold text-white">0</div>
              <div className="text-xs sm:text-sm text-gray-400">Active Users</div>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="text-center flex flex-col items-center"
            >
              <Globe className="h-6 w-6 sm:h-8 sm:w-8 text-green-400 mb-1 sm:mb-2" />
              <div className="text-2xl sm:text-3xl font-bold text-white">0</div>
              <div className="text-xs sm:text-sm text-gray-400">Countries</div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Add Cookie Consent Banner */}
      <CookieConsent onAccept={handleCookieAccept} />
    </section>
  );
}