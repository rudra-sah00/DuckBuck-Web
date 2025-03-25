import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowUp, Search, ChevronDown, Shield, Lock, Book, AlertCircle, 
  Users, MessageSquare, Bell, Clock, Ban, Heart, Globe, Link,
  Radio, Wifi, FileText, User, Award, RefreshCw, XCircle, AlertTriangle
} from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { Helmet } from 'react-helmet-async';

// Import the terms of service data
import termsData from '../data/terms_of_service.json';

// Map icon strings to actual components
const iconComponents: Record<string, JSX.Element> = {
  Radio: <Radio />,
  AlertCircle: <AlertCircle />,
  Link: <Link />,
  Wifi: <Wifi />,
  Lock: <Lock />,
  Users: <Users />,
  Shield: <Shield />,
  FileText: <FileText />,
  User: <User />,
  Award: <Award />,
  AlertTriangle: <AlertTriangle />,
  XCircle: <XCircle />,
  RefreshCw: <RefreshCw />
};

// Process sections to include the icon components
const sections = termsData.sections.map(section => ({
  ...section,
  icon: iconComponents[section.icon] || <FileText />
}));

export default function TermsOfService() {
  const [searchTerm, setSearchTerm] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [activeHighlight, setActiveHighlight] = useState<string | null>(null);
  const [showTableOfContents, setShowTableOfContents] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ 
    target: containerRef,
    offset: ["start start", "end end"] 
  });
  
  const sectionRefs = useRef<{[key: string]: HTMLElement | null}>({});

  const titleOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.3]);
  const titleScale = useTransform(scrollYProgress, [0, 0.1], [1, 0.9]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(currentProgress);
      setShowBackToTop(window.scrollY > 300);
      
      // Find the section currently in view for table of contents highlighting
      const currentSectionId = Object.entries(sectionRefs.current).find(([id, ref]) => {
        if (!ref) return false;
        const rect = ref.getBoundingClientRect();
        return rect.top <= 150 && rect.bottom >= 150;
      })?.[0];
      
      if (currentSectionId) {
        setActiveHighlight(currentSectionId);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const scrollToSection = (id: string) => {
    const element = sectionRefs.current[id];
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setTimeout(() => setExpandedSection(id), 500);
    }
  };

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  const filteredSections = sections.filter(section =>
    section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    section.content.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const highlightText = (text: string, searchTerm: string) => {
    if (!searchTerm.trim()) return text;
    const parts = text.split(new RegExp(`(${searchTerm})`, 'gi'));
    return parts.map((part, i) => 
      part.toLowerCase() === searchTerm.toLowerCase() 
        ? <mark key={i} className="bg-purple-500/30 text-white rounded px-1">{part}</mark> 
        : part
    );
  };

  return (
    <>
      <Helmet>
        <title>Terms of Service - DuckBuck</title>
        <meta
          name="description"
          content="Read DuckBuck's Terms of Service to understand the rules and guidelines for using our walkie-talkie application."
        />
        <meta name="keywords" content="DuckBuck, Terms of Service, walkie-talkie app, auto-connect, user guidelines, voice streaming" />
        <meta property="og:title" content="Terms of Service - DuckBuck" />
        <meta
          property="og:description"
          content="Learn about DuckBuck's Terms of Service, your rights and responsibilities when using our auto-connecting walkie-talkie service."
        />
        <meta property="og:url" content="https://www.duckbuck.app/terms-of-service" />
      </Helmet>

      <motion.div
        ref={containerRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-black pt-24 pb-16 relative overflow-hidden"
      >
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.15, 0.1]
            }}
            transition={{ 
              duration: 15, 
              repeat: Infinity, 
              repeatType: "reverse" 
            }}
            className="absolute -top-1/2 left-1/2 w-[1000px] h-[1000px] bg-purple-500/10 rounded-full 
                     blur-3xl transform -translate-x-1/2"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ 
              duration: 10, 
              repeat: Infinity, 
              repeatType: "reverse",
              delay: 2
            }}
            className="absolute top-1/4 right-1/4 w-[800px] h-[800px] bg-blue-500/10 rounded-full 
                     blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.05, 0.15, 0.05]
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              repeatType: "reverse",
              delay: 5
            }}
            className="absolute bottom-1/4 left-1/4 w-[700px] h-[700px] bg-pink-500/10 rounded-full 
                     blur-3xl"
          />
        </div>

        {/* Improved Progress bar */}
        <motion.div 
          className="fixed top-0 left-0 w-full h-1.5 bg-black/50 z-50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600"
            style={{ width: `${scrollProgress}%`, backgroundSize: "200% 100%" }}
            animate={{ backgroundPosition: ["0% 0%", "100% 0%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1
            style={{ opacity: titleOpacity, scale: titleScale }}
            className="text-5xl md:text-6xl font-bold text-center mb-4"
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Terms of Service
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 0.8 }}
            className="text-center text-gray-400 mb-12 max-w-3xl mx-auto"
          >
            Please read these terms carefully. They outline your rights and responsibilities when using our DuckBuck walkie-talkie service.
          </motion.p>

          {/* Enhanced Search bar */}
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
                placeholder="Search terms of service..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/5 rounded-xl border border-white/10 
                         text-white placeholder-gray-400 focus:outline-none focus:ring-2 
                         focus:ring-purple-500/50 transition-all duration-300
                         backdrop-blur-sm hover:bg-white/10"
              />
              {searchTerm && (
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <button
                    onClick={() => setSearchTerm('')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
            {searchTerm && (
              <div className="mt-2 text-sm text-gray-400">
                Found {filteredSections.length} {filteredSections.length === 1 ? 'result' : 'results'} for "{searchTerm}"
              </div>
            )}
          </motion.div>

          {/* Table of Contents Toggle */}
          <div className="mb-6 flex justify-center">
            <motion.button
              onClick={() => setShowTableOfContents(!showTableOfContents)}
              className="flex items-center space-x-2 text-sm text-purple-400 hover:text-purple-300 
                       transition-colors rounded-lg px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{showTableOfContents ? 'Hide' : 'Show'} Table of Contents</span>
              <motion.div
                animate={{ rotate: showTableOfContents ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </motion.button>
          </div>

          {/* Table of Contents */}
          <AnimatePresence>
            {showTableOfContents && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl mx-auto mb-12 bg-white/5 border border-white/10 rounded-xl 
                         backdrop-blur-sm p-6 overflow-hidden"
              >
                <h2 className="text-xl font-semibold text-white mb-4">Table of Contents</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <button
                        onClick={() => scrollToSection(section.id)}
                        className={`text-left w-full px-3 py-2 rounded-lg flex items-center hover:bg-white/10 
                                 transition-colors ${activeHighlight === section.id ? 'bg-purple-500/20 text-purple-300' : 'text-gray-300'}`}
                      >
                        <span className="mr-2 text-purple-400">{section.icon}</span>
                        <span>{section.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Content sections with enhanced animations */}
          <div className="max-w-4xl mx-auto space-y-8">
            {filteredSections.map((section, index) => {
              const { ref, inView } = useInView({
                threshold: 0.1,
                triggerOnce: true
              });
              
              return (
                <motion.div
                  key={section.id}
                  ref={(el) => {
                    sectionRefs.current[section.id] = el;
                    ref(el);
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <motion.div
                    className={`bg-white/5 rounded-xl border ${activeHighlight === section.id ? 'border-purple-500/50' : 'border-white/10'} 
                              overflow-hidden backdrop-blur-sm hover:bg-white/10 transition-all duration-300`}
                    whileHover={{ scale: 1.01, boxShadow: "0 0 15px rgba(147, 51, 234, 0.2)" }}
                  >
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg 
                                    text-purple-400 group-hover:text-purple-300 transition-colors">
                          {section.icon}
                        </div>
                        <h2 className="text-xl font-semibold text-white group-hover:text-purple-300 
                                   transition-colors">
                          {highlightText(section.title, searchTerm)}
                        </h2>
                      </div>
                      <motion.div
                        animate={{ rotate: expandedSection === section.id ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="p-1 bg-white/10 rounded-full"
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
                          <div className="px-6 py-5 text-gray-300 leading-relaxed whitespace-pre-line">
                            {searchTerm ? 
                              highlightText(section.content, searchTerm) : 
                              section.content.split('\n\n').map((paragraph, i) => (
                                <p key={i} className={i > 0 ? "mt-4" : ""}>{paragraph}</p>
                              ))
                            }
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Updated effective date */}
          <div className="mt-12 text-center text-gray-400 text-sm">
            <p>These Terms of Service were last updated on June 15, 2023.</p>
            <p className="mt-2">If you have any questions about our Terms, please contact us at <a href="mailto:legal@duckbuck.app" className="text-purple-400 hover:text-purple-300 transition-colors">legal@duckbuck.app</a></p>
          </div>

          {/* Enhanced Back to top button */}
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                onClick={scrollToTop}
                className="fixed bottom-8 right-8 p-4 rounded-full shadow-lg z-50
                         bg-gradient-to-r from-purple-500 to-pink-500 
                         hover:shadow-purple-500/25 transition-all duration-300"
                whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(147, 51, 234, 0.3)" }}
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