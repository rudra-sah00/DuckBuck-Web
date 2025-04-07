"use client";

import { useEffect, useState, useMemo, useCallback, memo } from 'react';
import Spline from '@splinetool/react-spline';
import { FlowingColorText, InteractiveLogo } from './InteractiveText';

// Memoized SVG components to prevent unnecessary re-renders
const DownloadIcon = memo(() => (
  <svg 
    className="h-4 w-4 sm:h-5 sm:w-5 mr-2" 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
));

const UserIcon = memo(() => (
  <svg 
    className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400 mb-1 sm:mb-2" 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
));

const GlobeIcon = memo(() => (
  <svg 
    className="h-6 w-6 sm:h-8 sm:w-8 text-green-400 mb-1 sm:mb-2" 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
));

// Loading spinner component
const LoadingSpinner = memo(({ isMobile = false }: { isMobile?: boolean }) => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div
      className={`${isMobile ? 'w-8 h-8 border-3' : 'w-12 h-12 border-4'} border-purple-500 border-t-transparent rounded-full animate-spin`}
    />
  </div>
));

// Memoized button component to prevent unnecessary re-renders
const DownloadButton = memo(({ platform, isSecondary = false }: { platform: string, isSecondary?: boolean }) => (
  <button
    className={`group w-full sm:w-auto bg-gradient-to-r ${
      isSecondary ? 'from-purple-600/40 to-pink-600/40' : 'from-purple-600 to-pink-600'
    } text-white px-5 sm:px-8 py-2.5 sm:py-3 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/${
      isSecondary ? '10' : '20'
    } border border-purple-500/20 text-sm sm:text-base transform hover:scale-105 active:scale-95`}
    aria-label={`Download for ${platform}`}
  >
    <DownloadIcon />
    Download for {platform}
    <span className="ml-2 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">Coming Soon</span>
  </button>
));

// Memoized stat component
const StatDisplay = memo(({ 
  icon, 
  value, 
  label 
}: { 
  icon: React.ReactNode, 
  value: number, 
  label: string 
}) => (
  <div 
    className="text-center flex flex-col items-center group transform transition-transform hover:scale-110 duration-300"
  >
    {icon}
    <div className="text-2xl sm:text-3xl font-bold text-white">{value}</div>
    <div className="text-xs sm:text-sm text-gray-400">{label}</div>
  </div>
));

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);
  const [isSmallMobile, setIsSmallMobile] = useState(false);
  const [splineLoading, setSplineLoading] = useState(true);
  
  // Improved resize handler with useCallback for better performance
  const checkSize = useCallback(() => {
    setIsMobile(window.innerWidth <= 700);
    setIsSmallMobile(window.innerWidth <= 380);
  }, []);
  
  useEffect(() => {
    // Execute once on mount with cleanup
    if (typeof window !== 'undefined') {
      checkSize();
      
      // Create throttled resize function first
      const throttledResize = () => {
        checkSize();
      };
      
      // Use more efficient resize observer when available
      if ('ResizeObserver' in window) {
        const resizeObserver = new ResizeObserver(throttledResize);
        resizeObserver.observe(document.body);
        return () => resizeObserver.disconnect();
      } else {
        // Fallback to traditional resize with throttle
        let resizeTimer: NodeJS.Timeout | undefined;
        const throttledResizeFallback = () => {
          if (!resizeTimer) {
            resizeTimer = setTimeout(() => {
              resizeTimer = undefined;
              checkSize();
            }, 100);
          }
        };

        (window as Window).addEventListener('resize', throttledResizeFallback);
        return () => (window as Window).removeEventListener('resize', throttledResizeFallback);
      }
    }
  }, [checkSize]);

  // Memoized SplineComponent to reduce rerenders
  const SplineComponent = useCallback(({ isMobileView = false }) => (
    <Spline
      scene="/welcome.splinecode"
      onLoad={() => setSplineLoading(false)}
      style={{ 
        width: '100%', 
        height: '100%',
        // Mobile-specific adjustments
        ...(isMobileView && {
          transform: 'scale(0.75) translateY(-15%)',
          transformOrigin: 'center center'
        })
      }}
    />
  ), []);

  // Memoize static content for mobile (smaller devices)
  const mobileContent = useMemo(() => (
    <div className="w-full">
      <div
        className="w-full max-w-[800px] h-[300px] relative z-20 flex justify-center items-center animate-fadeIn"
      >
        {/* Loading indicator */}
        {splineLoading && <LoadingSpinner isMobile={true} />}
        
        <SplineComponent isMobileView={true} />
      </div>
      
      <div
        className="w-full max-w-[800px] relative z-30 flex justify-center items-center mb-16 animate-fadeSlideUp"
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
      </div>
    </div>
  ), [isSmallMobile, splineLoading, SplineComponent]);

  // Memoize buttons section to prevent unnecessary rerenders
  const downloadButtons = useMemo(() => (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 opacity-0 animate-fadeIn animation-delay-400">
      <DownloadButton platform="iOS" />
      <DownloadButton platform="Android" isSecondary={true} />
    </div>
  ), []);

  // Memoize stats section to prevent unnecessary rerenders
  const statsSection = useMemo(() => (
    <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-8 opacity-0 animate-fadeIn animation-delay-600">
      <StatDisplay icon={<UserIcon />} value={0} label="Active Users" />
      <StatDisplay icon={<GlobeIcon />} value={0} label="Countries" />
    </div>
  ), []);

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-8 overflow-hidden bg-black">
      <div className="relative flex-1 flex flex-col items-center justify-start py-10" style={{ zIndex: 2 }}>
        {/* Show Spline model and Interactive Logo */}
        {!isMobile ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            {/* Adjusted layout to move content upwards */}
            <div className="flex flex-col items-center justify-between">
              {/* Spline Model - moved upwards */}
              <div
                className="w-full max-w-[800px] h-[300px] relative z-20 flex justify-center items-center animate-fadeIn mt-[-50px]"
              >
                {/* Loading indicator */}
                {splineLoading && <LoadingSpinner />}
                
                <SplineComponent />
              </div>
              
              {/* Interactive DuckBuck Text - moved up with less margin */}
              <div
                className="w-full max-w-[800px] relative z-30 flex justify-center items-center mb-8 animate-fadeSlideUp"
              >
                <InteractiveLogo />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            {mobileContent}
          </div>
        )}

        {/* Content - moved up */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 text-center pt-4">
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
          {downloadButtons}
          {statsSection}
        </div>
      </div>
    </section>
  );
} 