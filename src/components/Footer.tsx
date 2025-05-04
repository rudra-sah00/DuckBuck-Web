"use client";

import React, { useState, useEffect, useMemo, memo, useCallback } from 'react';
import Link from 'next/link';
import { Instagram, MapPin, CheckCircle, Mail, Heart, Linkedin } from 'lucide-react';
import { motion, LazyMotion, domAnimation, m, AnimatePresence } from 'framer-motion';
import Spline from '@splinetool/react-spline';
import { useRouter } from 'next/navigation';

// Page transition variants
const pageTransitionVariants = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: "easeIn"
    }
  }
};

// Memoized social links to prevent recreation
const socialLinks = [
  { 
    icon: <Instagram className="h-5 w-5" />, 
    href: "https://www.instagram.com/duckbuck_studios?igsh=Nzk5MjV6NjIwMTU3",
    label: "Instagram",
    color: "hover:text-pink-500"
  },
  { 
    icon: <Linkedin className="h-5 w-5" />, 
    href: "https://www.linkedin.com/company/duckbuck-studios/",
    label: "LinkedIn",
    color: "hover:text-blue-600"
  }
];

// Memoized quick links
const quickLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/contact-us", label: "Contact Us" }
];

// Memoized social link component
const SocialLink = memo(({ social }: { social: typeof socialLinks[0] }) => (
  <motion.a
    href={social.href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1, y: -2 }}
    whileTap={{ scale: 0.95 }}
    className={`p-2 rounded-lg bg-white/5 ${social.color} transition-colors`}
  >
    {social.icon}
  </motion.a>
));

SocialLink.displayName = 'SocialLink';

// Memoized quick link component with page transition
const QuickLink = memo(({ link }: { link: typeof quickLinks[0] }) => {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  
  // Get current path
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname);
      
      // Listen for route changes
      const handleRouteChange = () => {
        setCurrentPath(window.location.pathname);
      };
      
      window.addEventListener('popstate', handleRouteChange);
      return () => window.removeEventListener('popstate', handleRouteChange);
    }
  }, []);

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    
    // Don't navigate if already on this page
    if (currentPath === link.href) {
      return;
    }
    
    setIsNavigating(true);
    
    // Use router for client-side navigation
    router.push(link.href);
    
    // Reset isNavigating after transition completes
    setTimeout(() => {
      setIsNavigating(false);
    }, 500);
  }, [currentPath, link.href, router]);

  const isActive = currentPath === link.href;

  return (
    <motion.div 
      onHoverStart={() => !isActive && setIsHovered(true)}
      onHoverEnd={() => !isActive && setIsHovered(false)}
      onClick={handleClick}
      className={isActive ? 'cursor-default' : 'cursor-pointer'}
    >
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
      
      <div className="relative">
        <motion.div
          className={`block transition-colors ${
            isActive 
              ? 'text-purple-400 font-medium' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          {link.label}
        </motion.div>
        
        {!isActive && (
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-600"
            initial={{ width: 0, opacity: 0 }}
            animate={{ 
              width: isHovered ? '100%' : 0,
              opacity: isHovered ? 1 : 0
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        )}
      </div>
    </motion.div>
  );
});

QuickLink.displayName = 'QuickLink';

// Memoized email component
const EmailSection = memo(({ 
  emailHovered, 
  showEmailCopied, 
  onEmailClick, 
  onHoverStart, 
  onHoverEnd 
}: { 
  emailHovered: boolean;
  showEmailCopied: boolean;
  onEmailClick: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) => (
  <motion.div 
    className="flex items-center space-x-2 text-gray-400 cursor-pointer group"
    onClick={onEmailClick}
    onHoverStart={onHoverStart}
    onHoverEnd={onHoverEnd}
  >
    <Mail className="h-4 w-4 group-hover:text-purple-400 transition-colors" />
    <span className="group-hover:text-purple-400 transition-colors">admin@duckbuck.app</span>
    {showEmailCopied && (
      <motion.span
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0 }}
        className="text-green-500 flex items-center"
      >
        <CheckCircle className="h-4 w-4 mr-1" /> Copied!
      </motion.span>
    )}
  </motion.div>
));

EmailSection.displayName = 'EmailSection';

// Memoized team button component with page transition
const TeamButton = memo(() => {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const [currentPath, setCurrentPath] = useState('');

  // Get the current path to check if we're already on the developers page
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname);
      
      // Listen for route changes to update path
      const handleRouteChange = () => {
        setCurrentPath(window.location.pathname);
      };
      
      window.addEventListener('popstate', handleRouteChange);
      return () => window.removeEventListener('popstate', handleRouteChange);
    }
  }, []);

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    
    // Don't navigate if already on developers page
    if (currentPath === '/developers') {
      return;
    }
    
    setIsNavigating(true);
    
    // Use Next.js router for client-side navigation without reload
    router.push('/developers');
    
    // Reset isNavigating after transition completes
    setTimeout(() => {
      setIsNavigating(false);
    }, 500);
  }, [currentPath, router]);

  return (
    <motion.div>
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
      
      <motion.button
        onClick={handleClick}
        whileHover={currentPath !== '/developers' ? { scale: 1.05 } : {}}
        whileTap={currentPath !== '/developers' ? { scale: 0.95 } : {}}
        className={`mb-8 px-8 py-3 rounded-full bg-gradient-to-r 
                  ${currentPath === '/developers' 
                    ? 'from-blue-500/70 to-indigo-500/70'
                    : 'from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500'} 
                  text-white font-semibold transition-all duration-300 
                  shadow-lg hover:shadow-blue-500/25 ${currentPath === '/developers' ? 'cursor-default' : 'cursor-pointer'}`}
      >
        Meet Our Team 👨‍💻
      </motion.button>
    </motion.div>
  );
});

TeamButton.displayName = 'TeamButton';

// Remove the TeamButton component (lines 137-196)

// Main Footer Component
function Footer() {
  const [emailHovered, setEmailHovered] = useState(false);
  const [showEmailCopied, setShowEmailCopied] = useState(false);
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Memoize event handlers
  const handleEmailClick = useCallback(async () => {
    await navigator.clipboard.writeText('admin@duckbuck.app');
    setShowEmailCopied(true);
    setTimeout(() => setShowEmailCopied(false), 2000);
  }, []);

  const handleHoverStart = useCallback(() => setEmailHovered(true), []);
  const handleHoverEnd = useCallback(() => setEmailHovered(false), []);

  // Handle mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Memoize background components
  const backgroundContent = useMemo(() => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {!isMobile && (
        <div className="absolute inset-0" style={{ opacity: splineLoaded ? 0.6 : 0, transition: 'opacity 1s ease-in-out' }}>
          <Spline 
            scene="/footer.splinecode" 
            onLoad={() => setSplineLoaded(true)}
          />
        </div>
      )}
      
      <div 
        className="absolute inset-0 bg-gradient-to-b from-black to-purple-900/20 opacity-70"
        style={{ opacity: isMobile || !splineLoaded ? 0.7 : 0, transition: 'opacity 1s ease-in-out' }}
      />
    </div>
  ), [isMobile, splineLoaded]);

  // Memoize social links section
  const socialLinksSection = useMemo(() => (
    <div className="flex space-x-4">
      {socialLinks.map((social) => (
        <SocialLink key={social.label} social={social} />
      ))}
    </div>
  ), []);

  // Memoize quick links section
  const quickLinksSection = useMemo(() => (
    <nav className="space-y-3">
      {quickLinks.map((link) => (
        <QuickLink key={link.href} link={link} />
      ))}
    </nav>
  ), []);

  return (
    <LazyMotion features={domAnimation}>
      <footer className="relative z-10 border-t border-white/10">
        {/* Background */}
        {backgroundContent}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm pointer-events-none" />

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Brand Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                DuckBuck
              </h3>
              <p className="text-gray-400">
                Live walkie-talkie communication over the internet, anytime, anywhere.
              </p>
              <EmailSection 
                emailHovered={emailHovered}
                showEmailCopied={showEmailCopied}
                onEmailClick={handleEmailClick}
                onHoverStart={handleHoverStart}
                onHoverEnd={handleHoverEnd}
              />
            </motion.div>

            {/* Quick Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
              {quickLinksSection}
            </motion.div>

            {/* Social Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <h4 className="text-lg font-semibold text-white">Connect With Us</h4>
              {socialLinksSection}
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin className="h-4 w-4" />
                <span>Bangalore, India</span>
              </div>
            </motion.div>
          </div>

          {/* Copyright section */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-12 pt-8 border-t border-white/10 text-center text-gray-400"
          >
            {/* Remove TeamButton component here */}
            
            <p className="flex items-center justify-center gap-1">
              Made with <Heart className="h-4 w-4 text-red-500" /> in India
            </p>
            <p className="mt-2">
              © {new Date().getFullYear()} DuckBuck. All rights reserved.
            </p>
          </motion.div>
        </div>
      </footer>
    </LazyMotion>
  );
}

// Apply memo to the entire component
export default memo(Footer);