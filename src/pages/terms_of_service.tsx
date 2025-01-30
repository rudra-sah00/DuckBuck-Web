import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Search, ChevronDown, ChevronUp, Shield, Lock, Book, AlertCircle } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const sections = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Terms of Use",
    content: `By accessing and using DuckBuck's services, you agree to comply with and be bound by these Terms of Service. Please read these terms carefully before using our platform. If you do not agree with any part of these terms, you must not use our services.`
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "User Accounts",
    content: "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account or any other security breach."
  },
  {
    icon: <Book className="w-6 h-6" />,
    title: "Service Usage",
    content: "Our voice messaging service is provided 'as is' and must be used in accordance with applicable laws and regulations. You agree not to use our service for any unlawful purpose or in violation of these terms."
  },
  {
    icon: <AlertCircle className="w-6 h-6" />,
    title: "Intellectual Property",
    content: "All content, features, and functionality of DuckBuck are owned by us and are protected by international copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our express permission."
  }
];

export default function TermsOfService() {
  const [searchTerm, setSearchTerm] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(currentProgress);
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredSections = sections.filter(section =>
    section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    section.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSection = (title: string) => {
    setExpandedSection(expandedSection === title ? null : title);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-b from-black to-purple-950/30 pt-24 pb-16"
    >
      {/* Progress bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-black z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-purple-600 to-violet-600"
          style={{ width: `${scrollProgress}%` }}
          initial={{ width: "0%" }}
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl font-bold text-center bg-gradient-to-r from-purple-400 to-violet-600 bg-clip-text text-transparent mb-8"
        >
          Terms of Service
        </motion.h1>

        {/* Search bar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400" />
            <input
              type="text"
              placeholder="Search terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-purple-900/20 rounded-lg border border-purple-500/20 text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-300"
            />
          </div>
        </motion.div>

        {/* Content sections */}
        <div ref={ref} className="max-w-4xl mx-auto space-y-6">
          {filteredSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <motion.div
                className="bg-purple-900/20 rounded-xl border border-purple-500/20 overflow-hidden backdrop-blur-sm hover:border-purple-500/40 transition-all duration-300"
                whileHover={{ scale: 1.01 }}
              >
                <button
                  onClick={() => toggleSection(section.title)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400 group-hover:text-purple-300 transition-colors">
                      {section.icon}
                    </div>
                    <h2 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors">
                      {section.title}
                    </h2>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedSection === section.title ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-purple-400 group-hover:text-purple-300" />
                  </motion.div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSection === section.title && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-4">
                        <p className="text-gray-300 leading-relaxed">
                          {section.content}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Back to top button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={scrollToTop}
              className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-violet-600 p-3 rounded-full shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowUp className="w-6 h-6 text-white" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}