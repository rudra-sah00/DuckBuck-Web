"use client";

import React, { useState, useEffect, useMemo, memo, useCallback } from 'react';
import Link from 'next/link';
import { Instagram, MapPin, CheckCircle, Mail, Heart, Linkedin } from 'lucide-react';
import { motion, LazyMotion, domAnimation, m, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { subscribeNewsletter } from '@/lib/api';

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

// --- Social Links ---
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

// --- Quick Links ---
const quickLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/contact-us", label: "Contact Us" }
];

// --- SocialLink Component ---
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

// --- QuickLink Component ---
const QuickLink = memo(({ link }: { link: typeof quickLinks[0] }) => {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname);
      const handleRouteChange = () => setCurrentPath(window.location.pathname);
      window.addEventListener('popstate', handleRouteChange);
      return () => window.removeEventListener('popstate', handleRouteChange);
    }
  }, []);
  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    if (currentPath === link.href) return;
    setIsNavigating(true);
    router.push(link.href);
    setTimeout(() => setIsNavigating(false), 500);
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
          className={`block transition-colors ${isActive ? 'text-purple-400 font-medium' : 'text-gray-400 hover:text-white'}`}
          style={{ display: 'inline-block', position: 'relative' }}
        >
          {link.label}
          {!isActive && (
            <motion.div
              className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-600"
              style={{ bottom: 0 }}
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: isHovered ? '100%' : 0, opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          )}
        </motion.div>
      </div>
    </motion.div>
  );
});
QuickLink.displayName = 'QuickLink';

// --- EmailSection Component ---
const EmailSection = memo(({ 
  emailHovered, showEmailCopied, onEmailClick, onHoverStart, onHoverEnd 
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
    <span className="group-hover:text-purple-400 transition-colors">hello@duckbuck.app</span>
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

// Lazy-load Spline only on the client to avoid multiple Three.js instances
const SplineWrapper = dynamic(() => import('./SplineWrapper'), { ssr: false });

// --- Footer Main Component ---
function Footer() {
  const [emailHovered, setEmailHovered] = useState(false);
  const [showEmailCopied, setShowEmailCopied] = useState(false);
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // --- Handlers ---
  const handleEmailClick = useCallback(async () => {
    await navigator.clipboard.writeText('admin@duckbuck.app');
    setShowEmailCopied(true);
    setTimeout(() => setShowEmailCopied(false), 2000);
  }, []);
  const handleHoverStart = useCallback(() => setEmailHovered(true), []);
  const handleHoverEnd = useCallback(() => setEmailHovered(false), []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // --- Memoized Sections ---
  const backgroundContent = useMemo(() => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {!isMobile && (
        <div className="absolute inset-0" style={{ opacity: splineLoaded ? 0.6 : 0, transition: 'opacity 1s ease-in-out' }}>
          <SplineWrapper scene="/footer.splinecode" onLoad={() => setSplineLoaded(true)} />
        </div>
      )}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-black to-purple-900/20 opacity-70"
        style={{ opacity: isMobile || !splineLoaded ? 0.7 : 0, transition: 'opacity 1s ease-in-out' }}
      />
    </div>
  ), [isMobile, splineLoaded]);

  const socialLinksSection = useMemo(() => (
    <div className="flex space-x-4">
      {socialLinks.map((social) => (
        <SocialLink key={social.label} social={social} />
      ))}
    </div>
  ), []);

  const quickLinksSection = useMemo(() => (
    <nav className="space-y-3">
      {quickLinks.map((link) => (
        <QuickLink key={link.href} link={link} />
      ))}
    </nav>
  ), []);

  // --- Render ---
  return (
    <LazyMotion features={domAnimation}>
      <footer className="relative z-10 border-t border-white/10">
        {backgroundContent}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm pointer-events-none" />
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
            {/* Social Links & Newsletter */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-4 flex flex-col items-end"
            >
              <h4 className="text-lg font-semibold text-white">Connect With Us</h4>
              {socialLinksSection}
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin className="h-4 w-4" />
                <span>Odisha, India</span>
              </div>
              {/* Newsletter Signup */}
              <form
                className="flex items-center gap-2 bg-white/5 rounded-lg p-2 w-full max-w-xs mt-4"
                style={{ minWidth: 0 }}
                onSubmit={async e => {
                  e.preventDefault();
                  setNewsletterLoading(true);
                  setNewsletterError('');
                  setNewsletterSuccess(false);
                  const form = e.currentTarget;
                  const email = form.newsletterEmail.value;
                  if (email && /^[^\s@]+@[^"\s]+\.[^\s@]+$/.test(email)) {
                    try {
                      const res = await subscribeNewsletter({ email });
                      setNewsletterLoading(false);
                      if (res && (res.success || res.status === 'success')) {
                        setNewsletterSuccess(true);
                        form.reset();
                      } else {
                        setNewsletterError('Please try again');
                      }
                    } catch (error) {
                      setNewsletterLoading(false);
                      setNewsletterError('Please try again');
                    }
                  } else {
                    setNewsletterLoading(false);
                    setNewsletterError('Please enter a valid email address.');
                  }
                }}
              >
                <input
                  type="email"
                  name="newsletterEmail"
                  required
                  placeholder="Email"
                  className="flex-1 px-3 py-1.5 rounded bg-transparent border-none text-white placeholder-gray-400 focus:outline-none text-sm min-w-0"
                  style={{ minWidth: 0 }}
                  disabled={newsletterLoading}
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-sm hover:from-purple-500 hover:to-pink-500 transition-colors flex items-center justify-center min-w-[40px]"
                  disabled={newsletterLoading}
                  style={{ minWidth: 40 }}
                >
                  {newsletterLoading ? (
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
                  ) : (
                    'Subscribe'
                  )}
                </button>
              </form>
              {newsletterError && (
                <span className="ml-3 text-xs text-red-400">{newsletterError}</span>
              )}
              {newsletterSuccess && (
                <span className="ml-3 text-xs text-green-400">Thank you for subscribing!</span>
              )}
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

export default memo(Footer);