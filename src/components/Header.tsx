import React, { useState, useEffect, memo } from 'react';
import { GitBranch } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Memoized GlowingText component to prevent unnecessary re-renders
const GlowingText = memo(({ children }: { children: React.ReactNode }) => (
  <motion.span
    className="relative inline-block"
    whileHover={{ scale: 1.05 }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }} // Reduced stiffness for better performance
  >
    <span className="relative z-10 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
      {children}
    </span>
    <motion.span
      className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-600 blur-lg opacity-50"
      animate={{
        opacity: [0.3, 0.5, 0.3], // Reduced animation range
      }}
      transition={{
        duration: 3, // Slower animation
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  </motion.span>
));

// Main Header component
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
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
    
    window.addEventListener('scroll', handleScroll, { passive: true }); // Added passive for better performance
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Memoized class string to prevent recalculation on every render
  const headerClass = `fixed top-4 left-1/2 transform -translate-x-1/2 w-4/5 max-w-5xl z-50 transition-all duration-300 rounded-full shadow-lg border backdrop-blur-lg 
    ${isScrolled ? 'border-purple-500/20 bg-black/50' : 'border-transparent bg-black/30'}`;

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={headerClass}
    >
      <div className="flex justify-between items-center px-6 py-3 relative">
        <Link 
          to="/" 
          className="text-2xl font-bold relative z-10 group"
        >
          <GlowingText>DuckBuck</GlowingText>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            to="/versions" 
            className="relative group"
          >
            <motion.span
              className="text-gray-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-600 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              Versions
            </motion.span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-600 group-hover:w-full transition-all duration-300" />
          </Link>
        </nav>

        <Link 
          to="/versions" 
          className="md:hidden relative group"
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="p-2 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20 transition-all duration-300"
          >
            <GitBranch className="h-6 w-6 text-white" />
          </motion.div>
        </Link>
      </div>
    </motion.header>
  );
};

// Export memoized component to prevent unnecessary re-renders
export default memo(Header);
