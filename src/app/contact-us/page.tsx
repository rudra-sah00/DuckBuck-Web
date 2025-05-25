"use client";

import React, { useState, useEffect, useRef, useCallback, memo, Suspense, lazy, createContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, Loader, CheckCircle, XCircle, Instagram, Linkedin, ArrowUp, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useRouter } from 'next/navigation';
import { ErrorBoundary } from 'react-error-boundary';
import { sendContactForm, API_ENDPOINTS, API_KEY } from '@/lib/api';

// Define form state types
interface FormState {
  name: string;
  email: string;
  message: string;
}

// Define form errors type
interface FormErrors {
  name: string;
  email: string;
  message: string;
}

// Define form context type
interface FormContextType {
  touchedFields: Record<keyof FormState, boolean>;
  formSubmitAttempted: boolean;
}

// Create form context
const FormContext = createContext<FormContextType>({
  touchedFields: {
    name: false,
    email: false,
    message: false
  },
  formSubmitAttempted: false
});

// Lazy load the map component to improve initial load time
const MapEmbed = lazy(() => import('@/components/MapEmbed').then(mod => ({ default: mod.default })));

// Error fallback component
const ErrorFallback = ({ error, resetErrorBoundary }: { error: Error, resetErrorBoundary: () => void }) => (
  <div className="rounded-xl bg-red-950/20 border border-red-500/50 p-4 text-center" role="alert">
    <XCircle className="h-8 w-8 text-red-500 mx-auto mb-2" />
    <h3 className="text-lg font-semibold text-white mb-1">Something went wrong</h3>
    <p className="text-gray-300 text-sm mb-3">We couldn't load this component</p>
    <button 
      onClick={resetErrorBoundary}
      className="px-4 py-2 bg-red-600/30 hover:bg-red-600/50 rounded-lg text-white transition-colors"
      data-testid="reset-error-btn"
    >
      Try again
    </button>
  </div>
);

// Memoized social icons to prevent re-renders
const SocialIcons = memo(() => (
  <div className="flex space-x-4">
    {[
      { icon: Instagram, href: 'https://www.instagram.com/duckbuck_studios?igsh=Nzk5MjV6NjIwMTU3', label: 'Instagram' },
      { icon: Linkedin, href: 'https://www.linkedin.com/company/duckbuck-studios/', label: 'LinkedIn' }
    ].map((social, index) => (
      <a
        key={index}
        href={social.href}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:-translate-y-1 transition-all"
        aria-label={social.label}
        data-testid={`social-icon-${social.label.toLowerCase()}`}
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
  required?: boolean;
  maxLength?: number;
  'aria-describedby'?: string;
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
  disabled,
  required = true,
  maxLength,
  'aria-describedby': ariaDescribedby
}: FormInputProps) => {
  const errorId = error ? `${id}-error` : undefined;
  const descriptionId = ariaDescribedby || errorId;
  
  // Get the form context
  const { touchedFields, formSubmitAttempted } = React.useContext(FormContext);
  
  // Only show error if field has been touched or form submission was attempted
  const showError = error && (touchedFields[id as keyof FormState] || formSubmitAttempted);
  
  return (
    <div className="relative mb-8">
      <label 
        htmlFor={id} 
        className={`absolute left-4 transition-all duration-200 ${
          focused || value
            ? '-top-2 text-sm text-purple-400'
            : 'top-4 text-gray-400'
        }`}
      >
        {label}{required && <span className="text-red-400 ml-1">*</span>}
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
            showError ? 'border-red-500' : 'border-white/10'
          } rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 
          focus:ring-purple-500 transition-colors resize-none`}
          required={required}
          disabled={disabled}
          maxLength={maxLength}
          aria-invalid={!!showError}
          aria-describedby={descriptionId}
          data-testid={`input-${id}`}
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
            showError ? 'border-red-500' : 'border-white/10'
          } rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 
          focus:ring-purple-500 transition-colors`}
          required={required}
          disabled={disabled}
          maxLength={maxLength}
          aria-invalid={!!showError}
          aria-describedby={descriptionId}
          data-testid={`input-${id}`}
        />
      )}
      {showError && (
        <div id={errorId} className="absolute -bottom-6 left-0 flex items-center text-red-400 text-sm" role="alert">
          <AlertCircle className="w-4 h-4 mr-1" />
          {error}
        </div>
      )}
      {id === 'message' && maxLength && (
        <div className="absolute bottom-2 right-2 text-xs text-gray-400">
          {value.length}/{maxLength}
        </div>
      )}
    </div>
  );
});
FormInput.displayName = 'FormInput';

// Memoized contact info section
const ContactInfo = memo(() => (
  <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
    <h2 className="sr-only">Contact Information</h2>
    
    <div className="flex items-center space-x-4 group">
      <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
        <Mail className="w-6 h-6 text-purple-400" aria-hidden="true" />
      </div>
      <div>
        <h3 className="font-semibold text-white">Email</h3>
        <a 
          href="mailto:contact@duckbuck.app" 
          className="text-gray-400 hover:text-white transition-colors"
          data-testid="contact-email"
        >
          contact@duckbuck.app
        </a>
      </div>
    </div>

    <div className="flex items-center space-x-4 mt-6 group">
      <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
        <MapPin className="w-6 h-6 text-purple-400" aria-hidden="true" />
      </div>
      <div>
        <h3 className="font-semibold text-white">Location</h3>
        <p className="text-gray-400">Odisha, India</p>
      </div>
    </div>

    {/* Map Integration */}
    <div className="mt-6">
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Suspense fallback={
          <div className="h-48 rounded-xl bg-white/5 flex items-center justify-center" aria-label="Loading map">
            <Loader className="w-6 h-6 animate-spin text-purple-400" />
          </div>
        }>
          <MapEmbed city="Bhubaneswar" country="Odisha" />
        </Suspense>
      </ErrorBoundary>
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
  const router = useRouter();
  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({
    name: false,
    email: false,
    message: false
  });
  const [formSubmitAttempted, setFormSubmitAttempted] = useState(false);
  
  // Use refs to track previous state and avoid unnecessary renders
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const previousFormState = useRef(formState);
  const scrollListenerRef = useRef<(() => void) | null>(null);
  const isScrolling = useRef(false);
  const submitButtonRef = useRef<HTMLButtonElement>(null);

  // Memoize handlers to prevent recreation on each render
  const handleFieldFocus = useCallback((field: string) => {
    setFocusedField(field);
  }, []);

  // Validate single field
  const validateField = useCallback((fieldName: keyof FormState) => {
    const value = formState[fieldName];
    let error = '';
    
    switch(fieldName) {
      case 'name':
        if (!value.trim()) {
          error = 'Name is required';
        } else if (value.trim().length < 2) {
          error = 'Name must be at least 2 characters';
        }
        break;
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) {
          error = 'Email is required';
        } else if (!emailRegex.test(value)) {
          error = 'Please enter a valid email address';
        }
        break;
      case 'message':
        if (!value.trim()) {
          error = 'Message is required';
        } else if (value.trim().length < 10) {
          error = 'Message must be at least 10 characters';
        }
        break;
    }
    
    setFormErrors(prev => ({
      ...prev,
      [fieldName]: error
    }));
    
    return !error;
  }, [formState]);

  const handleFieldBlur = useCallback(() => {
    const field = focusedField as keyof FormState;
    setFocusedField(null);
    
    if (field) {
      // Mark field as touched
      setTouchedFields(prev => ({
        ...prev,
        [field]: true
      }));
      
      // Only validate this specific field if it's been touched
      validateField(field);
    }
  }, [focusedField, validateField]);

  const handleFormChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    const fieldName = id as keyof FormState;
    
    setFormState(prev => {
      const newState = { ...prev, [fieldName]: value };
      previousFormState.current = newState;
      return newState;
    });
    
    // If the field was previously touched or form was submitted, validate on change
    if (touchedFields[fieldName] || formSubmitAttempted) {
      validateField(fieldName);
    }
  }, [touchedFields, formSubmitAttempted, validateField]);

  // Optimize scroll handler with requestAnimationFrame and debounce
  useEffect(() => {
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

  // Validate form function
  const validateForm = useCallback(() => {
    // Mark all fields as touched when validating the entire form
    setTouchedFields({
      name: true,
      email: true,
      message: true
    });
    
    // Validate each field and return whether all are valid
    const nameValid = validateField('name');
    const emailValid = validateField('email');
    const messageValid = validateField('message');
    
    return nameValid && emailValid && messageValid;
  }, [validateField]);

  // Form submission with proper error handling
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark that a submission attempt was made
    setFormSubmitAttempted(true);
    
    // Validate form before submission
    if (!validateForm()) {
      // Focus on the first field with an error
      if (formErrors.name) {
        document.getElementById('name')?.focus();
      } else if (formErrors.email) {
        document.getElementById('email')?.focus();
      } else if (formErrors.message) {
        document.getElementById('message')?.focus();
      }
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const response = await sendContactForm(formState);
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to send message');
      }
      
      // Successful submission
      setSubmitStatus('success');
      
      // Trigger confetti animation on success
      if (typeof window !== 'undefined') {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
      
      // Reset form
      setFormState({
        name: '',
        email: '',
        message: ''
      });
      
      // Reset form state
      setFormSubmitAttempted(false);
      setTouchedFields({
        name: false,
        email: false,
        message: false
      });
      
      // Scroll to top of form
      containerRef.current?.scrollIntoView({ behavior: 'smooth' });
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Form submit message component
  const SubmitMessage = () => {
    if (submitStatus === 'success') {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 rounded-xl bg-green-950/20 border border-green-500/50 p-4 flex items-center"
          role="alert"
          data-testid="success-message"
        >
          <CheckCircle className="h-6 w-6 text-green-500 mr-3" />
          <div>
            <p className="text-white font-medium">Message sent successfully!</p>
            <p className="text-gray-300 text-sm">We'll get back to you as soon as possible.</p>
          </div>
        </motion.div>
      );
    }
    
    if (submitStatus === 'error') {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 rounded-xl bg-red-950/20 border border-red-500/50 p-4 flex items-center"
          role="alert"
          data-testid="error-message"
        >
          <XCircle className="h-6 w-6 text-red-500 mr-3" />
          <div>
            <p className="text-white font-medium">Failed to send message</p>
            <p className="text-gray-300 text-sm">Please try again later or contact us directly at contact@duckbuck.app</p>
          </div>
        </motion.div>
      );
    }
    
    return null;
  };

  return (
    <div ref={containerRef} className="pt-24 pb-16 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Get in Touch
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Have questions, feedback, or just want to say hello? We'd love to hear from you.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <SubmitMessage />
            
            <FormContext.Provider value={{ touchedFields, formSubmitAttempted }}>
              <form 
                ref={formRef}
                onSubmit={handleSubmit} 
                className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10"
                noValidate
                aria-label="Contact form"
                data-testid="contact-form"
              >
                <FormInput 
                  id="name"
                  label="Name"
                  value={formState.name}
                  onChange={handleFormChange}
                  onFocus={() => handleFieldFocus('name')}
                  onBlur={handleFieldBlur}
                  error={formErrors.name}
                  focused={focusedField === 'name'}
                  disabled={isSubmitting}
                  maxLength={50}
                  aria-describedby="name-hint"
                />
                
                <FormInput 
                  id="email"
                  type="email"
                  label="Email"
                  value={formState.email}
                  onChange={handleFormChange}
                  onFocus={() => handleFieldFocus('email')}
                  onBlur={handleFieldBlur}
                  error={formErrors.email}
                  focused={focusedField === 'email'}
                  disabled={isSubmitting}
                  maxLength={100}
                  aria-describedby="email-hint"
                />
                
                <FormInput 
                  id="message"
                  type="textarea"
                  label="Message"
                  value={formState.message}
                  onChange={handleFormChange}
                  onFocus={() => handleFieldFocus('message')}
                  onBlur={handleFieldBlur}
                  error={formErrors.message}
                  focused={focusedField === 'message'}
                  disabled={isSubmitting}
                  maxLength={500}
                  aria-describedby="message-hint"
                />
                
                <motion.button
                  ref={submitButtonRef}
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-3 rounded-xl text-white font-medium flex items-center justify-center gap-2 hover:from-purple-500 hover:to-pink-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-purple-600 disabled:hover:to-pink-600"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-testid="submit-button"
                >
                  {isSubmitting ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </FormContext.Provider>
          </ErrorBoundary>
        </motion.div>
        
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <ContactInfo />
          </ErrorBoundary>
        </motion.div>
      </div>
      
      {/* Scroll to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-8 right-8 p-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg shadow-purple-500/20 text-white"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            data-testid="scroll-top-button"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}