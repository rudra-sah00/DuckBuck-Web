import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserCheck, Bell, Search, ArrowUp,
  Database, Eye, Key, Globe, Server, Clock, 
  ChevronDown, Smartphone
} from 'lucide-react';
import { useInView } from 'react-intersection-observer';

// At the top of the file, add:
import privacyData from '../data/privacy_policy.json';

// Replace the existing sections constant with:
const sections = privacyData.sections;

export default function PrivacyPolicy() {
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

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <>
      <Helmet>
        <title>Privacy Policy - DuckBuck</title>
        <meta
          name="description"
          content="Read DuckBuck's Privacy Policy to learn how we protect your personal information and ensure your privacy."
        />
        <meta name="keywords" content="DuckBuck, Privacy Policy, personal information, data protection" />
        <meta property="og:title" content="Privacy Policy - DuckBuck" />
        <meta
          property="og:description"
          content="Learn about how DuckBuck handles your data, your rights, and the measures we take to protect your privacy."
        />
        <meta property="og:url" content="https://www.duckbuck.app/privacy-policy" />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-black pt-24 pb-16 relative overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-1/2 left-1/2 w-[1000px] h-[1000px] bg-purple-500/10 rounded-full 
                       blur-3xl transform -translate-x-1/2 animate-pulse"></div>
          <div className="absolute top-1/4 right-1/4 w-[800px] h-[800px] bg-blue-500/10 rounded-full 
                       blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Progress bar */}
        <motion.div 
          className="fixed top-0 left-0 w-full h-1 bg-black/50 z-50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 background-animate"
            style={{ width: `${scrollProgress}%` }}
          />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl font-bold text-center mb-8"
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Privacy Policy
            </span>
          </motion.h1>

          {/* Search bar */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 
                             group-hover:text-purple-300 transition-colors" />
              <input
                type="text"
                placeholder="Search privacy policy..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 rounded-xl border border-white/10 
                         text-white placeholder-gray-400 focus:outline-none focus:ring-2 
                         focus:ring-purple-500/50 transition-all duration-300
                         backdrop-blur-sm hover:bg-white/10"
              />
            </div>
          </motion.div>

          {/* Content sections */}
          <div ref={ref} className="max-w-4xl mx-auto space-y-6">
            {filteredSections.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <motion.div
                  className="bg-white/5 rounded-xl border border-white/10 overflow-hidden 
                           backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
                  whileHover={{ scale: 1.01 }}
                >
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg 
                                  text-purple-400 group-hover:text-purple-300 transition-colors">
                        {section.icon}
                      </div>
                      <h2 className="text-xl font-semibold text-white group-hover:text-purple-300 
                                 transition-colors">
                        {section.title}
                      </h2>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedSection === section.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 text-purple-400 group-hover:text-purple-300" />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {expandedSection === section.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-white/10"
                      >
                        <div className="px-6 py-4 text-gray-300 leading-relaxed whitespace-pre-line">
                          {section.content}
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
                className="fixed bottom-8 right-8 p-3 rounded-full shadow-lg
                         bg-gradient-to-r from-purple-500 to-pink-500 
                         hover:shadow-purple-500/25 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ArrowUp className="w-6 h-6 text-white" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}