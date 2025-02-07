import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUp, Search, ChevronDown, Shield, Lock, Book, AlertCircle, 
  Users, MessageSquare, Bell, Clock, Ban, Heart, Globe
} from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const sections = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Terms of Use",
    content: `Welcome to DuckBuck! These Terms of Service govern your access to and use of DuckBuck's voice messaging application, website, and services. By accessing or using our services, you agree to be bound by these terms. If you disagree with any part of these terms, you may not access our services.

    Age Restriction: DuckBuck's services are not intended for users under 13 years of age. By using our services, you represent that you are at least 13 years old. If we discover that a person under 13 has created an account, we will immediately terminate that account.`
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "User Accounts & Privacy",
    content: `Account Creation: To use DuckBuck, you must create an account using valid credentials. You are responsible for:
    • Maintaining the security of your account credentials
    • All activities that occur under your account
    • Immediately notifying us of any unauthorized access
    • Ensuring your account information is accurate and up-to-date

    Privacy: We take your privacy seriously. All voice messages and personal data are handled according to our Privacy Policy. You agree that:
    • Voice messages are encrypted during transmission
    • We do not store messages longer than necessary
    • You will not attempt to breach other users' privacy`
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Voice Messaging Rules",
    content: `Content Guidelines: When using DuckBuck's voice messaging features, you agree not to:
    • Send harmful, offensive, or inappropriate content
    • Harass, bully, or intimidate other users
    • Impersonate others or provide false information
    • Share content that violates intellectual property rights
    • Distribute spam or malicious content
    
    Message Retention: Voice messages are temporarily stored for delivery purposes only. Users should:
    • Not rely on our service for permanent message storage
    • Download important messages when necessary
    • Understand that messages may be automatically deleted after delivery`
  },
  {
    icon: <Bell className="w-6 h-6" />,
    title: "Notifications & Communication",
    content: `You agree to receive communications from DuckBuck including:
    • Service updates and announcements
    • Security alerts and warnings
    • Account-related notifications
    • Feature updates and changes
    
    You can manage notification preferences through your account settings.`
  },
  {
    icon: <Ban className="w-6 h-6" />,
    title: "Prohibited Activities",
    content: `Users are strictly prohibited from:
    • Using the service for any illegal purposes
    • Attempting to breach our security measures
    • Reverse engineering our application
    • Selling or transferring account access
    • Creating multiple accounts for malicious purposes
    • Uploading malware or harmful code
    • Interfering with other users' experience
    
    Violation of these terms may result in immediate account termination.`
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "International Use",
    content: `DuckBuck is available globally, but users must comply with:
    • Local laws and regulations
    • Data protection requirements
    • Age restrictions in their jurisdiction
    • Export control laws
    
    We reserve the right to restrict service access in certain regions.`
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Service Availability",
    content: `While we strive for 24/7 availability:
    • We do not guarantee uninterrupted service
    • Maintenance windows may affect availability
    • Force majeure events may disrupt service
    • We reserve the right to modify or terminate services
    
    Users will be notified of significant changes or planned maintenance.`
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Community Guidelines",
    content: `To maintain a positive community, users should:
    • Respect other users' privacy and rights
    • Report inappropriate content
    • Use appropriate language
    • Avoid sharing sensitive personal information
    • Help maintain a safe environment for all users
    
    We reserve the right to suspend accounts that violate these guidelines.`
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
            Terms of Service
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
              placeholder="Search terms..."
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
              key={section.title}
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
                  onClick={() => toggleSection(section.title)}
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
  );
}