import React, { useState, useEffect, useRef, useCallback, memo, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Loader, CheckCircle, XCircle, Facebook, Twitter, Instagram, Linkedin, ArrowUp, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

// Production-ready API endpoint
const API_ENDPOINT = 'https://duckbuck-backend.onrender.com/api/messages';

// Lazy load the map component to improve initial load time
const MapEmbed = lazy(() => Promise.resolve({
  default: memo(({ city, country }: { city: string, country: string }) => (
    <div className="h-48 rounded-xl overflow-hidden bg-white/5">
      <iframe
        src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5960965552337!2d77.591299!3d12.971599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15986765d7d9%3A0xdb7fc83f17402ed8!2s${city}%2C%20${country}!5e0!3m2!1sen!2sin!4v1641234567890!5m2!1sen!2sin`}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Office location"
      />
    </div>
  ))
}));

// Memoized social icons to prevent re-renders
const SocialIcons = memo(() => (
  <div className="flex space-x-4">
    {[
      { icon: Facebook, href: '#' },
      { icon: Twitter, href: '#' },
      { icon: Instagram, href: '#' },
      { icon: Linkedin, href: '#' }
    ].map((social, index) => (
      <a
        key={index}
        href={social.href}
        className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:-translate-y-1 transition-all"
      >
        <social.icon className="w-5 h-5 text-white" />
      </a>
    ))}
  </div>
));
SocialIcons.displayName = 'SocialIcons';

// Form input component props interface
interface FormInputProps {
  id: string;
  type?: 'text' | 'email' | 'textarea';
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onFocus: () => void;
  onBlur: () => void;
  error: string;
  label: string;
  focused: boolean;
  disabled: boolean;
}

// Form input component to reduce re-renders
const FormInput = memo(({ 
  id, 
  type = 'text', 
  value, 
  onChange, 
  onFocus, 
  onBlur, 
  error, 
  label, 
  focused, 
  disabled 
}: FormInputProps) => (
  <div className="relative">
    <label 
      htmlFor={id} 
      className={`absolute left-4 transition-all duration-200 ${
        focused || value
          ? '-top-2 text-sm text-purple-400'
          : 'top-4 text-gray-400'
      }`}
    >
      {label}
    </label>
    {type === 'textarea' ? (
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        rows={4}
        className={`w-full px-4 py-3 bg-white/5 border ${
          error ? 'border-red-500' : 'border-white/10'
        } rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 
        focus:ring-purple-500 transition-colors resize-none`}
        required
        disabled={disabled}
      />
    ) : (
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        className={`w-full px-4 py-3 bg-white/5 border ${
          error ? 'border-red-500' : 'border-white/10'
        } rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 
        focus:ring-purple-500 transition-colors`}
        required
        disabled={disabled}
      />
    )}
    {error && (
      <div className="absolute -bottom-6 left-0 flex items-center text-red-400 text-sm">
        <AlertCircle className="w-4 h-4 mr-1" />
        {error}
      </div>
    )}
    {id === 'message' && (
      <div className="absolute bottom-2 right-2 text-xs text-gray-400">
        {value.length}/500
      </div>
    )}
  </div>
));
FormInput.displayName = 'FormInput';

// Memoized contact info section
const ContactInfo = memo(() => (
  <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
    <div className="flex items-center space-x-4 group">
      <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
        <Mail className="w-6 h-6 text-purple-400" />
      </div>
      <div>
        <h3 className="font-semibold text-white">Email</h3>
        <a href="mailto:contact@duckbuck.app" className="text-gray-400 hover:text-white transition-colors">
          contact@duckbuck.app
        </a>
      </div>
    </div>

    <div className="flex items-center space-x-4 mt-6 group">
      <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
        <MapPin className="w-6 h-6 text-purple-400" />
      </div>
      <div>
        <h3 className="font-semibold text-white">Location</h3>
        <p className="text-gray-400">Bangalore, India</p>
      </div>
    </div>

    {/* Map Integration */}
    <div className="mt-6">
      <Suspense fallback={<div className="h-48 rounded-xl bg-white/5 flex items-center justify-center"><Loader className="w-6 h-6 animate-spin text-purple-400" /></div>}>
        <MapEmbed city="Bangalore" country="Karnataka" />
      </Suspense>
    </div>

    {/* Social Media Links */}
    <div className="mt-8 pt-6 border-t border-white/10">
      <h3 className="font-semibold text-white mb-4">Follow Us</h3>
      <SocialIcons />
    </div>
  </div>
));
ContactInfo.displayName = 'ContactInfo';

export default function ContactUs() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Use refs to track previous state and avoid unnecessary renders
  const containerRef = useRef<HTMLDivElement>(null);
  const previousFormState = useRef(formState);
  const scrollListenerRef = useRef<(() => void) | null>(null);
  const isScrolling = useRef(false);

  // Memoize handlers to prevent recreation on each render
  const handleFieldFocus = useCallback((field: string) => {
    setFocusedField(field);
  }, []);

  const handleFieldBlur = useCallback(() => {
    setFocusedField(null);
  }, []);

  const handleFormChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormState(prev => {
      const newState = { ...prev, [id]: value };
      previousFormState.current = newState;
      return newState;
    });
  }, []);

  // Optimize scroll handler with requestAnimationFrame and debounce
  useEffect(() => {
    if (scrollListenerRef.current) {
      window.removeEventListener('scroll', scrollListenerRef.current);
    }

    const handleScroll = () => {
      if (!isScrolling.current) {
        isScrolling.current = true;
        requestAnimationFrame(() => {
          setShowScrollTop(window.scrollY > 300);
          isScrolling.current = false;
        });
      }
    };

    scrollListenerRef.current = handleScroll;
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      if (scrollListenerRef.current) {
        window.removeEventListener('scroll', scrollListenerRef.current);
      }
    };
  }, []);

  const validateForm = useCallback(() => {
    const errors = {
      name: '',
      email: '',
      message: ''
    };

    if (!formState.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formState.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      errors.email = 'Invalid email format';
    }

    if (!formState.message.trim()) {
      errors.message = 'Message is required';
    } else if (formState.message.length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }

    setFormErrors(errors);
    return !Object.values(errors).some(error => error !== '');
  }, [formState]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);
    
    // Track submission attempts
    let attempts = 0;
    const maxAttempts = 2;
    
    const attemptSubmission = async (): Promise<boolean> => {
      try {
        // Submit data to backend API
        const response = await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formState.name,
            email: formState.email,
            message: formState.message
          }),
        });
        
        // Handle response
        if (response.ok) {
          return true;
        }
        
        // Handle specific error codes
        if (response.status === 429) {
          // Rate limiting - wait longer between retries
          await new Promise(resolve => setTimeout(resolve, 2000));
          return false;
        }
        
        if (response.status >= 500) {
          // Server error - might be temporary
          await new Promise(resolve => setTimeout(resolve, 1000));
          return false;
        }
        
        // Other client errors - don't retry
        return false;
      } catch (error) {
        // Network errors - retry
        await new Promise(resolve => setTimeout(resolve, 1000));
        return false;
      }
    };
    
    // Try to submit with retries
    while (attempts < maxAttempts) {
      attempts++;
      const success = await attemptSubmission();
      
      if (success) {
        // Show success UI and celebrate!
        setSubmitStatus('success');
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        
        // Reset form after success
        setTimeout(() => {
          setSubmitStatus(null);
          setFormState({ name: '', email: '', message: '' });
        }, 3000);
        
        setIsSubmitting(false);
        return;
      }
      
      // Last attempt failed
      if (attempts >= maxAttempts) {
        setSubmitStatus('error');
        setIsSubmitting(false);
      }
    }
  }, [formState, validateForm]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Simplified animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.4 }
    }
  };

  // Memoized status message component
  const StatusMessage = memo(() => {
    if (!submitStatus) return null;
    
    return (
      <div
        className={`flex items-center space-x-2 p-4 rounded-xl ${
          submitStatus === 'success' 
            ? 'bg-green-500/20 text-green-400' 
            : 'bg-red-500/20 text-red-400'
        }`}
      >
        {submitStatus === 'success' ? (
          <>
            <CheckCircle className="w-5 h-5" />
            <span>Message sent successfully!</span>
          </>
        ) : (
          <>
            <XCircle className="w-5 h-5" />
            <span>Error sending message. Please try again.</span>
          </>
        )}
      </div>
    );
  });
  StatusMessage.displayName = 'StatusMessage';

  return (
    <div
      ref={containerRef}
      className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden"
    >
      {/* Static background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 left-1/2 w-[1000px] h-[1000px] bg-purple-500/10 rounded-full blur-3xl transform -translate-x-1/2" />
        <div className="absolute top-1/2 right-1/4 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Get in Touch
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <ContactInfo />
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <form 
              onSubmit={handleSubmit} 
              className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 space-y-6"
            >
              <FormInput
                id="name"
                type="text"
                value={formState.name}
                onChange={handleFormChange}
                onFocus={() => handleFieldFocus('name')}
                onBlur={handleFieldBlur}
                error={formErrors.name}
                label="Name"
                focused={focusedField === 'name'}
                disabled={isSubmitting}
              />

              <FormInput
                id="email"
                type="email"
                value={formState.email}
                onChange={handleFormChange}
                onFocus={() => handleFieldFocus('email')}
                onBlur={handleFieldBlur}
                error={formErrors.email}
                label="Email"
                focused={focusedField === 'email'}
                disabled={isSubmitting}
              />

              <FormInput
                id="message"
                type="textarea"
                value={formState.message}
                onChange={handleFormChange}
                onFocus={() => handleFieldFocus('message')}
                onBlur={handleFieldBlur}
                error={formErrors.message}
                label="Message"
                focused={focusedField === 'message'}
                disabled={isSubmitting}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold 
                        py-3 px-6 rounded-xl transition-all duration-300
                        hover:from-purple-600 hover:to-pink-600 
                        disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="flex items-center justify-center space-x-2">
                  {isSubmitting ? (
                    <Loader className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </span>
              </button>

              <StatusMessage />
            </form>
          </motion.div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 rounded-full bg-purple-500 text-white shadow-lg
                   hover:bg-purple-600 transition-colors z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}