"use client";

import { useEffect, useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface LoadingScreenProps {
  onLoadComplete: () => void;
}

// Memoize the component to prevent unnecessary re-renders
const InitialLoadingScreen = memo(({ onLoadComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [blurAmount, setBlurAmount] = useState(0);
  
  useEffect(() => {
    // Prevent scrolling during loading
    document.body.style.overflow = 'hidden';
    
    // Progress animation with optimized interval timing (33ms is ~30fps)
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Increase by larger steps to reduce setState calls and make it faster
        return Math.min(prev + 5, 100);
      });
    }, 25);
    
    // Start exit animation after progress completes
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
      
      // Create blur animation effect during exit
      const blurInterval = setInterval(() => {
        setBlurAmount(prev => {
          if (prev >= 20) {
            clearInterval(blurInterval);
            return 20;
          }
          return prev + 1;
        });
      }, 30);
      
      // Clean up blur interval after animation completes
      setTimeout(() => {
        clearInterval(blurInterval);
      }, 600);
      
    }, 1200); // Reduced from 2000ms
    
    // Complete loading after exit animation
    const loadingTimer = setTimeout(() => {
      // Enable scrolling once loading is complete
      document.body.style.overflow = '';
      onLoadComplete();
    }, 1700); // Reduced from 2700ms

    return () => {
      clearTimeout(loadingTimer);
      clearTimeout(exitTimer);
      clearInterval(progressInterval);
      // Ensure scrolling is restored if component unmounts early
      document.body.style.overflow = '';
    };
  }, [onLoadComplete]);

  // Optimized animation variants with enhanced blur effects
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2  
      }
    },
    exit: {
      opacity: 0,
      scale: 1.2,
      filter: "blur(20px)",
      transition: {
        duration: 0.7,
        ease: "easeInOut"
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0, filter: "blur(5px)" },
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { 
        type: "spring", 
        stiffness: 300,
        filter: { duration: 0.3 }
      }
    },
    exit: {
      opacity: 0,
      y: -10,
      filter: "blur(10px)",
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  // Create a glow effect based on progress
  const glowIntensity = progress / 100;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden"
        style={{
          backdropFilter: `blur(${blurAmount}px)`,
          WebkitBackdropFilter: `blur(${blurAmount}px)`
        }}
      >
        {/* Background animated gradient */}
        <motion.div 
          className="absolute inset-0 opacity-30 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          exit={{ opacity: 0 }}
          style={{
            background: `radial-gradient(circle at center, rgba(255, 153, 0, ${glowIntensity * 0.2}) 0%, rgba(0, 0, 0, 0) 70%)`
          }}
        />
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isExiting ? "exit" : "visible"}
          className="flex flex-col items-center z-10"
          style={{ 
            filter: `blur(${isExiting ? blurAmount : 0}px)`,
            WebkitFilter: `blur(${isExiting ? blurAmount : 0}px)`
          }}
        >
          {/* Logo animation with enhanced effects */}
          <motion.div 
            className="mb-8 relative"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ 
              scale: [0.5, 1.1, 1],
              opacity: 1
            }}
            exit={{
              scale: 1.5,
              opacity: 0,
              filter: "blur(15px)"
            }}
            transition={{
              duration: 1.2,
              ease: "easeOut"
            }}
          >
            {/* Glow effect around logo */}
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{
                boxShadow: `0 0 ${20 * glowIntensity}px ${10 * glowIntensity}px rgba(255, 153, 0, ${glowIntensity * 0.5})`
              }}
              style={{
                width: "100%",
                height: "100%"
              }}
            />
            
            <Image 
              src="/app_logo.png" 
              alt="DuckBuck Logo" 
              className="w-32 h-32 object-contain relative z-10"
              priority
              width={128}
              height={128}
            />
          </motion.div>
          
          {/* DuckBuck text with shimmer effect */}
          <motion.h1
            variants={itemVariants}
            className="text-white text-4xl font-bold mb-8 relative"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-600">
              DuckBuck
            </span>
            
            {/* Subtle shimmer overlay */}
            <motion.span
              className="absolute inset-0 bg-clip-text text-transparent overflow-hidden pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
                backgroundSize: "200% 100%",
                WebkitBackgroundClip: "text",
                fontFamily: 'var(--font-sans)'
              }}
              animate={{
                backgroundPosition: ["200% 0", "-200% 0"]
              }}
              transition={{
                duration: 3,
                ease: "easeInOut",
                repeat: Infinity
              }}
            >
              DuckBuck
            </motion.span>
          </motion.h1>
          
          {/* Progress bar with glowing effect */}
          <motion.div 
            className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden"
            variants={itemVariants}
            style={{
              boxShadow: `0 0 ${5 * glowIntensity}px rgba(255, 153, 0, ${glowIntensity * 0.3})`
            }}
          >
            <motion.div 
              className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeInOut" }}
            />
          </motion.div>
          
          {/* Progress percentage */}
          <motion.p 
            variants={itemVariants}
            className="text-white mt-2 text-sm font-medium"
          >
            {progress}%
          </motion.p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
});

// Add display name for React DevTools
InitialLoadingScreen.displayName = 'InitialLoadingScreen';

export default InitialLoadingScreen;