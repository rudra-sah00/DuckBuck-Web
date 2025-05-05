"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { joinWaitlist } from '@/lib/api';

interface WaitlistPopupProps {
  delayMs?: number; // Delay before showing the popup
}

export default function WaitlistPopup({ delayMs = 3000 }: WaitlistPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Show popup after delay and manage scroll lock
  useEffect(() => {
    // Check if the popup has been dismissed before or if user already subscribed
    const hasBeenDismissed = localStorage.getItem('waitlistPopupDismissed');
    const hasSubscribed = localStorage.getItem('waitlistSubscribed');
    const savedEmail = localStorage.getItem('waitlistUserEmail');
    
    // Don't show popup if user has dismissed it or already provided email
    if (!hasBeenDismissed && !hasSubscribed && !savedEmail) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        // Disable scrolling on body when popup shows
        if (typeof window !== 'undefined') {
          document.body.style.overflow = 'hidden';
        }
      }, delayMs);
      
      return () => clearTimeout(timer);
    }
  }, [delayMs]);

  // Handle dismiss
  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('waitlistPopupDismissed', 'true');
    // Re-enable scrolling when popup is dismissed
    if (typeof window !== 'undefined') {
      document.body.style.overflow = '';
    }
  };

  // Handle successful submission
  const handleSuccessfulSubmission = () => {
    setSubmitted(true);
    localStorage.setItem('waitlistSubscribed', 'true');
    localStorage.setItem('waitlistUserEmail', email); // Save the email to localStorage
    
    // Close popup after 3 seconds on success
    setTimeout(() => {
      setIsVisible(false);
      // Re-enable scrolling when popup is closed after submission
      if (typeof window !== 'undefined') {
        document.body.style.overflow = '';
      }
    }, 3000);
  };

  // Clean up effect to re-enable scrolling when component unmounts
  useEffect(() => {
    // Check if we have a saved email on component mount
    const savedEmail = localStorage.getItem('waitlistUserEmail');
    if (savedEmail) {
      setEmail(savedEmail);
    }
    
    return () => {
      if (typeof window !== 'undefined') {
        document.body.style.overflow = '';
      }
    };
  }, []);

  // Validate email
  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  };

  // Handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate email
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    
    if (!validateEmail(email)) {
      setError('Please enter a valid email');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      // Use the new API utility
      const result = await joinWaitlist(email);
      
      if (!result.success) {
        throw new Error(result.message || 'Failed to join waitlist');
      }

      // Success
      handleSuccessfulSubmission();
      
    } catch (error: any) {
      console.error('Waitlist submission error:', error);
      setError(error.message || 'Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={handleDismiss}
          />
          
          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11/12 max-w-md z-50 
              bg-gradient-to-br from-gray-900 to-black border border-purple-500/30 rounded-2xl shadow-xl 
              shadow-purple-500/20 overflow-hidden"
          >
            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20 
                transition-colors text-gray-400 hover:text-white"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            
            <div className="p-6">
              {/* Purple glow effect */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 
                bg-purple-500 rounded-full opacity-20 blur-3xl pointer-events-none" />
                
              {submitted ? (
                <div className="text-center py-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/10 
                    rounded-full mb-4">
                    <CheckCircle size={28} className="text-green-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">You're on the list!</h2>
                  <p className="text-gray-400">
                    Thanks for joining. We'll be in touch soon with updates.
                  </p>
                </div>
              ) : (
                <>
                  {/* Content */}
                  <div className="relative z-10">
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r 
                        from-purple-400 to-pink-600 mb-2">
                        Join the Waitlist
                      </h2>
                      <p className="text-gray-400 text-sm">
                        Be the first to know when DuckBuck launches
                      </p>
                    </div>
              
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="relative">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (error) setError('');
                          }}
                          placeholder="Your email address"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl 
                            text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                            focus:ring-purple-500 transition-colors"
                          disabled={isSubmitting}
                        />
                        {error && (
                          <div className="absolute -bottom-6 left-0 flex items-center text-red-400 text-sm" role="alert">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {error}
                          </div>
                        )}
                      </div>
              
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full mt-2 bg-gradient-to-r from-purple-600 to-pink-600 py-3 
                          rounded-xl text-white font-medium flex items-center justify-center gap-2 
                          hover:from-purple-500 hover:to-pink-500 transition-colors disabled:opacity-50 
                          disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader className="w-4 h-4 animate-spin" />
                            Joining...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Join Waitlist
                          </>
                        )}
                      </button>
                    </form>
              
                    <p className="text-gray-600 text-xs text-center mt-4">
                      We respect your privacy and will never share your email
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}