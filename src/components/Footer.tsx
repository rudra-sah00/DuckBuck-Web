import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Instagram, Twitter, MapPin, CheckCircle, Mail, Heart, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';
import Spline from '@splinetool/react-spline';

export default function Footer() {
  const navigate = useNavigate();
  const [emailHovered, setEmailHovered] = useState(false);
  const [showEmailCopied, setShowEmailCopied] = useState(false);

  const socialLinks = [
    { 
      icon: <Instagram className="h-5 w-5" />, 
      href: "https://instagram.com/duckbuck.app",
      label: "Instagram",
      color: "hover:text-pink-500"
    },
    { 
      icon: <Twitter className="h-5 w-5" />, 
      href: "https://twitter.com/duckbuck_app",
      label: "Twitter",
      color: "hover:text-blue-400"
    },
    { 
      icon: <Linkedin className="h-5 w-5" />, 
      href: "https://www.linkedin.com/company/106418499",
      label: "LinkedIn",
      color: "hover:text-blue-600"
    }
  ];

  const handleEmailClick = async () => {
    await navigator.clipboard.writeText('hello@duckbuck.app');
    setShowEmailCopied(true);
    setTimeout(() => setShowEmailCopied(false), 2000);
  };

  return (
    <footer className="relative z-10 border-t border-white/10">
      {/* Spline Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <Spline
          scene="/footer.splinecode"
          style={{ 
            width: '100%', 
            height: '100%',
            opacity: 0.5, // Reduced opacity to ensure content visibility
            transform: 'scale(1.1)' // Slight scale to ensure full coverage
          }}
        />
      </div>

      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm pointer-events-none" />

      {/* Existing content with increased z-index */}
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
            <motion.div 
              className="flex items-center space-x-2 text-gray-400 cursor-pointer group"
              onClick={handleEmailClick}
              onHoverStart={() => setEmailHovered(true)}
              onHoverEnd={() => setEmailHovered(false)}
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
            <nav className="space-y-3">
              <motion.button
                whileHover={{ x: 5 }}
                onClick={() => navigate('/privacy')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </motion.button>
              <motion.button
                whileHover={{ x: 5 }}
                onClick={() => navigate('/terms')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Terms of Service
              </motion.button>
              <motion.button
                whileHover={{ x: 5 }}
                onClick={() => navigate('/contact-us')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Contact Us
              </motion.button>
            </nav>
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
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded-lg bg-white/5 ${social.color} transition-colors`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <MapPin className="h-4 w-4" />
              <span>Bangalore, India</span>
            </div>
          </motion.div>
        </div>

        {/* Copyright section with Meet Our Team button */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 pt-8 border-t border-white/10 text-center text-gray-400"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/developers')}
            className="mb-8 px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold 
                     hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 
                     shadow-lg hover:shadow-blue-500/25"
          >
            Meet Our Team 👨‍💻
          </motion.button>
          
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500" /> in India
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} DuckBuck. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
