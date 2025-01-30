import React, { useState, useEffect } from 'react';
import { GitBranch } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 w-4/5 max-w-5xl z-50 transition-all duration-300 rounded-full shadow-md border backdrop-blur-lg 
        ${isScrolled ? 'border-neon animate-glow bg-black/50' : 'border-transparent bg-black/30'}`}
    >
      <div className="flex justify-between items-center px-6 py-3 relative">
        {/* DuckBuck Logo (Button) */}
        <Link to="/" className="text-2xl font-bold text-white relative z-10">
          DuckBuck
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/versions" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center">
            Versions
          </Link>
        </nav>

        {/* Mobile Version Icon */}
        <Link to="/versions" className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors duration-200">
          <GitBranch className="h-6 w-6" />
        </Link>
      </div>
    </motion.header>
  );
}
