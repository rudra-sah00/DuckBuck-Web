"use client";

import React, { useEffect, useRef, useState } from 'react';
import Spline from '@splinetool/react-spline';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Home } from 'lucide-react';

export default function NotFound() {
  const [isLoading, setIsLoading] = useState(true);
  const [splineLoaded, setSplineLoaded] = useState(false);
  const splineContainerRef = useRef<HTMLDivElement>(null);

  // Update loading state after component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Handle Spline load event
  const handleSplineLoad = () => {
    setSplineLoaded(true);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-between relative overflow-hidden">
      {/* Loading state - shown during initial load */}
      <AnimatePresence>
        {(isLoading || !splineLoaded) && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center bg-black z-20"
          >
            <div className="w-16 h-16 border-4 border-gray-700 border-t-yellow-500 rounded-full animate-spin" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Spline Animation - optimized with proper loading state management */}
      <div 
        ref={splineContainerRef}
        className="absolute inset-0 flex items-center justify-center"
        style={{ 
          opacity: splineLoaded ? 1 : 0, 
          transition: 'opacity 0.5s ease-in-out',
          willChange: 'opacity'
        }}
      >
        {!isLoading && (
          <Spline 
            scene="/404.splinecode" 
            onLoad={handleSplineLoad}
          />
        )}
      </div>
      
      {/* Empty div to push content apart */}
      <div className="flex-1"></div>

      {/* Only the home button at the bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="relative z-10 mb-8"
      >
        <Link href="/">
          <motion.button
            className="px-8 py-3 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-medium flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Home size={20} />
            Return Home
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
} 