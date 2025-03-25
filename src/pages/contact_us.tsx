import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Mail, MapPin, Send, Loader, CheckCircle, XCircle, Facebook, Twitter, Instagram, Linkedin, ArrowUp, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TypeAnimation } from 'react-type-animation';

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
  const containerRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Mouse movement effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 200 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const validateForm = () => {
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
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      
      setTimeout(() => {
        setSubmitStatus(null);
        setFormState({ name: '', email: '', message: '' });
      }, 3000);
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <motion.div
      ref={containerRef}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden"
    >
      {/* Enhanced 3D Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{
            x: useTransform(x, [0, window.innerWidth], [-100, 100]),
            y: useTransform(y, [0, window.innerHeight], [-100, 100])
          }}
          className="absolute -top-1/2 left-1/2 w-[1000px] h-[1000px] bg-purple-500/10 rounded-full blur-3xl transform -translate-x-1/2"
        />
        <motion.div
          style={{
            x: useTransform(x, [0, window.innerWidth], [100, -100]),
            y: useTransform(y, [0, window.innerHeight], [100, -100])
          }}
          className="absolute top-1/2 right-1/4 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.h1 
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          <TypeAnimation
            sequence={[
              'Get in Touch',
              1000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Enhanced Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
              <motion.div
                variants={itemVariants}
                className="flex items-center space-x-4 group"
                whileHover={{ x: 5, scale: 1.02 }}
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
                  <Mail className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Email</h3>
                  <a href="mailto:contact@duckbuck.app" className="text-gray-400 hover:text-white transition-colors">
                    contact@duckbuck.app
                  </a>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex items-center space-x-4 mt-6 group"
                whileHover={{ x: 5, scale: 1.02 }}
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
                  <MapPin className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Location</h3>
                  <p className="text-gray-400">Bangalore, India</p>
                </div>
              </motion.div>

              {/* Map Integration */}
              <div className="mt-6 h-48 rounded-xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5960965552337!2d77.591299!3d12.971599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15986765d7d9%3A0xdb7fc83f17402ed8!2sBangalore%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1641234567890!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Social Media Links */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <h3 className="font-semibold text-white mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  {[
                    { icon: Facebook, href: '#' },
                    { icon: Twitter, href: '#' },
                    { icon: Instagram, href: '#' },
                    { icon: Linkedin, href: '#' }
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <social.icon className="w-5 h-5 text-white" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Enhanced Contact Form */}
          <motion.div variants={itemVariants}>
            <motion.form 
              onSubmit={handleSubmit} 
              className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 space-y-6"
            >
              <motion.div variants={itemVariants} className="relative">
                <label 
                  htmlFor="name" 
                  className={`absolute left-4 transition-all duration-200 ${
                    focusedField === 'name' || formState.name
                      ? '-top-2 text-sm text-purple-400'
                      : 'top-4 text-gray-400'
                  }`}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formState.name}
                  onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-4 py-3 bg-white/5 border ${
                    formErrors.name ? 'border-red-500' : 'border-white/10'
                  } rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 
                  focus:ring-purple-500 transition-all duration-300`}
                  required
                  disabled={isSubmitting}
                />
                {formErrors.name && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-6 left-0 flex items-center text-red-400 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {formErrors.name}
                  </motion.div>
                )}
              </motion.div>

              <motion.div variants={itemVariants} className="relative">
                <label 
                  htmlFor="email" 
                  className={`absolute left-4 transition-all duration-200 ${
                    focusedField === 'email' || formState.email
                      ? '-top-2 text-sm text-purple-400'
                      : 'top-4 text-gray-400'
                  }`}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formState.email}
                  onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-4 py-3 bg-white/5 border ${
                    formErrors.email ? 'border-red-500' : 'border-white/10'
                  } rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 
                  focus:ring-purple-500 transition-all duration-300`}
                  required
                  disabled={isSubmitting}
                />
                {formErrors.email && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-6 left-0 flex items-center text-red-400 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {formErrors.email}
                  </motion.div>
                )}
              </motion.div>

              <motion.div variants={itemVariants} className="relative">
                <label 
                  htmlFor="message" 
                  className={`absolute left-4 transition-all duration-200 ${
                    focusedField === 'message' || formState.message
                      ? '-top-2 text-sm text-purple-400'
                      : 'top-4 text-gray-400'
                  }`}
                >
                  Message
                </label>
                <textarea
                  ref={messageRef}
                  id="message"
                  value={formState.message}
                  onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  className={`w-full px-4 py-3 bg-white/5 border ${
                    formErrors.message ? 'border-red-500' : 'border-white/10'
                  } rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 
                  focus:ring-purple-500 transition-all duration-300 resize-none`}
                  required
                  disabled={isSubmitting}
                />
                <div className="absolute bottom-2 right-2 text-xs text-gray-400">
                  {formState.message.length}/500
                </div>
                {formErrors.message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-6 left-0 flex items-center text-red-400 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {formErrors.message}
                  </motion.div>
                )}
              </motion.div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold 
                         py-3 px-6 rounded-xl transition-all duration-300 relative overflow-hidden
                         hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  {isSubmitting ? (
                    <Loader className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>

              <AnimatePresence mode="wait">
                {submitStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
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
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>
          </motion.div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-3 rounded-full bg-purple-500 text-white shadow-lg
                     hover:bg-purple-600 transition-colors z-50"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}