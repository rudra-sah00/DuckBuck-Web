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
    <div className="w-full h-[100px]">
      <header 
        className={`
          fixed top-6 left-1/2 -translate-x-1/2 w-4/5 max-w-5xl z-50 
          rounded-full shadow-lg border backdrop-blur-lg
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
            <Link 
              href="/versions" 
              className="relative group"
              onClick={(e) => handleNavigation(e, '/versions')}
            >
              <span className="text-gray-300 transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-600">
                Versions
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </nav>

          <Link 
            href="/versions" 
            className="md:hidden relative group"
            onClick={(e) => handleNavigation(e, '/versions')}
          >
            <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20 transition-all duration-300">
              <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="6" y1="3" x2="6" y2="15"></line>
                <circle cx="18" cy="6" r="3"></circle>
                <circle cx="6" cy="18" r="3"></circle>
                <path d="M18 9a9 9 0 0 1-9 9"></path>
              </svg>
            </div>
          </Link>
        </div>
      </header>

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
    </div>
  );
}

export default Header; 