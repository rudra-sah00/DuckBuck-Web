
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Instagram, Twitter, MapPin, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Footer() {
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  const socialLinks = [
    { icon: <Instagram className="h-5 w-5" />, href: "https://instagram.com", label: "Instagram" },
    { icon: <Twitter className="h-5 w-5" />, href: "https://twitter.com", label: "Twitter" }
  ];

  const contactInfo = [
    { icon: <MapPin className="h-5 w-5" />, text: "Bangalore, India" }
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
        type: "spring",
        damping: 12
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
    <footer className="pt-16 pb-8 bg-black relative overflow-hidden">
      {/* Add glowing effect at the bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[150px] pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-70"></div>
        <div 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[40%] h-[100px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(168, 85, 247, 0.05) 40%, transparent 70%)',
            filter: 'blur(20px)'
          }}
        ></div>
        <motion.div 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50%] h-[80px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, rgba(236, 72, 153, 0.05) 40%, transparent 70%)',
            filter: 'blur(25px)'
          }}
          animate={{
            opacity: [0.7, 0.9, 0.7],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut'
          }}
        ></motion.div>
      </div>

      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => navigate('/')}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl 
                         flex items-center justify-center transform group-hover:rotate-6 transition-all duration-300
                         hover:shadow-lg hover:shadow-purple-500/25"
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%'],
                  transition: {
                    duration: 3,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'linear'
                  }
                }}
                style={{ backgroundSize: '200% 200%' }}
              >
                <span className="text-2xl font-bold text-white">D</span>
              </motion.div>
              <motion.span 
                className="text-2xl font-bold bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(to right, #9333EA, #EC4899, #3B82F6)',
                  backgroundSize: '200% auto'
                }}
                animate={{
                  backgroundPosition: ['0% center', '200% center', '0% center'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              >
                DuckBuck
              </motion.span>
            </motion.div>
            <p className="text-gray-400 leading-relaxed">
              Revolutionizing global communication through innovative voice messaging. 
              Connect instantly, speak globally with DuckBuck.
            </p>
            <motion.div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/5 rounded-lg hover:bg-white/10 group relative overflow-hidden"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                  />
                  {social.icon}
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 
                                 bg-white/10 text-white text-xs px-2 py-1 rounded opacity-0 
                                 group-hover:opacity-100 transition-opacity">
                    {social.label}
                  </span>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-xl font-semibold text-white relative inline-block">
              Contact Us
              <motion.div
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-center space-x-3 text-gray-400 group"
                  whileHover={{ x: 5 }}
                >
                  <motion.div 
                    className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors"
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {info.icon}
                  </motion.div>
                  <span className="group-hover:text-white transition-colors">{info.text}</span>
                </motion.li>
              ))}
              <li className="text-gray-400">
                <motion.a 
                  href="mailto:contact@duckbuck.in" 
                  className="hover:text-white transition-colors relative inline-block"
                  whileHover={{ x: 5 }}
                >
                  contact@duckbuck.in
                  <motion.div
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-white/20"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-xl font-semibold text-white relative inline-block">
              Newsletter
              <motion.div
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </h3>
            <p className="text-gray-400">Stay updated with our latest features and releases.</p>
            <form onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.querySelector('input[type="email"]') as HTMLInputElement;
              if (input.value) {
                setShowSuccess(true);
                input.value = '';
                setTimeout(() => setShowSuccess(false), 3000);
              }
            }} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white 
                           placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/20 
                           transition-all duration-300 hover:bg-white/10"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                >
                  →
                </button>
              </div>
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="flex items-center space-x-2 p-3 rounded-lg bg-green-500/20 text-green-400"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">Successfully subscribed!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          variants={itemVariants}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.p 
              className="text-gray-400 text-sm"
              whileHover={{ scale: 1.05 }}
            >
              © {new Date().getFullYear()} DuckBuck. All rights reserved.
            </motion.p>
            <motion.div className="flex space-x-6">
              {[
                { text: 'Privacy Policy', path: '/privacy' },
                { text: 'Terms of Service', path: '/terms' },
                { text: 'Contact Us', path: '/contact-us' }
              ].map((item) => (
                <motion.a
                  key={item.text}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                  }}
                  className="text-sm text-gray-400 hover:text-white transition-colors relative group"
                  whileHover={{ y: -2 }}
                >
                  <span>{item.text}</span>
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-white/20"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
