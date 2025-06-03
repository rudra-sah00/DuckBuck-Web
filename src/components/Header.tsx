"use client";

import Link from 'next/link';
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  
  useEffect(() => {
    // Set loaded state after a short delay
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    
    // Throttled scroll handler for better performance
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const handleNavigation = useCallback((e: React.MouseEvent, path: string) => {
    e.preventDefault();
    // Only trigger transition if we're navigating to a different page
    if (path !== pathname) {
      setIsNavigating(true);
      router.push(path);
    }
  }, [router, pathname]);

  return (
    <header 
      className={`
        fixed top-6 left-1/2 -translate-x-1/2 w-4/5 max-w-5xl z-50 
        rounded-full shadow-lg border backdrop-blur-lg pointer-events-auto
        transition-all duration-300 ease-in-out
        ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}
        ${isScrolled ? 'border-purple-500/20 bg-black/50' : 'border-transparent bg-black/30'}
      `}
    >
      <div className="flex justify-between items-center px-6 py-3 relative">
        <Link 
          href="/" 
          className="text-2xl font-bold relative z-10 group"
          onClick={(e) => handleNavigation(e, '/')}
        >
          <span className="relative">
            <span className="relative z-10 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text
              transition-all duration-300 group-hover:scale-105 inline-block">
              DuckBuck
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-600 blur-lg opacity-50 animate-pulse"></span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          {/* Versions link removed */}
        </nav>

        {/* Mobile versions link removed */}
      </div>

      <AnimatePresence mode="wait">
        {isNavigating && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;