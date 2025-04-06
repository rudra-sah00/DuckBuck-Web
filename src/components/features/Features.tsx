import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Radio, MessageSquare, Lock, Bell, Shield, Users, Headphones } from 'lucide-react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import FeatureModal from './FeatureModal';
import { AnimatePresence } from 'framer-motion';
import { Suspense } from 'react';

// Move features array outside component to prevent recreation on render
const features = [
  {
    icon: <Radio className="h-10 w-10" />,
    title: "Internet Walkie-Talkie",
    description: "Connect instantly with your friends through our internet-based walkie-talkie technology",
    color: "text-cyan-400",
    gradient: "from-cyan-500/20 to-blue-500/20",
    details: {
      benefits: [
        "Zero latency internet voice transmission",
        "Connect only with your approved contacts",
        "Push-to-talk simplicity over internet connection",
        "Crystal clear audio quality with optimized data usage"
      ],
      howItWorks: "DuckBuck uses your internet connection to transmit voice data instantly. When you push to talk, your voice is transmitted directly to your friend's device over the internet. Their device automatically joins the channel and their speaker activates for true walkie-talkie style communication.",
      comingSoon: [
        "Voice effects and filters",
        "Channel categories and tags",
        "Custom push-to-talk shortcuts"
      ]
    }
  },
  {
    icon: <Users className="h-10 w-10" />,
    title: "Friends-Only Connection",
    description: "Connect exclusively with approved contacts for maximum privacy and security",
    color: "text-purple-400",
    gradient: "from-purple-500/20 to-pink-500/20",
    details: {
      benefits: [
        "Connect only with trusted contacts",
        "Zero location sharing required",
        "Explicit approval required for all connections",
        "Complete control over your contact list"
      ],
      howItWorks: "DuckBuck prioritizes your privacy by only allowing connections between approved contacts. No stranger can connect to you, and no location data is collected or shared. You have complete control over who can contact you through our detailed privacy settings.",
      comingSoon: [
        "Temporary guest access",
        "Contact categories and groups",
        "Enhanced contact verification"
      ]
    }
  },
  {
    icon: <MessageSquare className="h-10 w-10" />,
    title: "Voice Notes",
    description: "Share voice messages that friends can listen to anytime over an encrypted internet connection",
    color: "text-green-400",
    gradient: "from-green-500/20 to-emerald-500/20",
    details: {
      benefits: [
        "Asynchronous communication over secure internet channels",
        "End-to-end encrypted voice messages",
        "Playback speed control with optimized streaming",
        "30-day automatic message expiration for privacy"
      ],
      howItWorks: "Record and send voice notes that can be played at any time. All voice data is transmitted exclusively over the internet using advanced encryption. After 30 days, messages are automatically deleted from our servers, providing enhanced privacy and data protection.",
      comingSoon: [
        "Smart voice organization",
        "Collaborative voice threads",
        "Advanced voice-to-text transcription"
      ]
    }
  },
  {
    icon: <Lock className="h-10 w-10" />,
    title: "Private & Secure",
    description: "End-to-end encrypted internet-based voice communication with advanced privacy controls",
    color: "text-amber-400",
    gradient: "from-amber-500/20 to-orange-500/20",
    details: {
      benefits: [
        "End-to-end encryption over internet connections",
        "No location data collection or sharing",
        "Data stored for only 30 days after account deletion",
        "Advanced international data transfer protections"
      ],
      howItWorks: "All voice communications transmit exclusively over the internet with state-of-the-art end-to-end encryption. Your data is protected with the highest security standards, including secure handling of international data transfers in compliance with global privacy regulations.",
      comingSoon: [
        "Biometric authentication",
        "Enhanced privacy control dashboard",
        "Security audit logs"
      ]
    }
  },
  {
    icon: <Bell className="h-10 w-10" />,
    title: "Smart Notifications",
    description: "Customizable alerts and do-not-disturb settings for internet walkie-talkie communications",
    color: "text-blue-400",
    gradient: "from-blue-500/20 to-indigo-500/20",
    details: {
      benefits: [
        "Custom notification sounds and vibration patterns",
        "Time-based do-not-disturb settings",
        "Priority alerts for selected contacts",
        "Quiet hours with emergency override options"
      ],
      howItWorks: "Configure exactly when and how you want to be notified about incoming communications. Set quiet hours, create contact-based notification rules, or enable emergency overrides. All notification data is processed securely using your internet connection.",
      comingSoon: [
        "AI-powered notification prioritization",
        "Custom notification schedules",
        "Smart notification grouping"
      ]
    }
  },
  {
    icon: <Shield className="h-10 w-10" />,
    title: "Advanced Privacy Controls",
    description: "Granular settings to control your data, connection preferences, and account security",
    color: "text-red-400",
    gradient: "from-red-500/20 to-rose-500/20",
    details: {
      benefits: [
        "No location data collection or sharing",
        "Customizable auto-connect permissions",
        "User-controlled data retention settings",
        "Comprehensive privacy dashboard"
      ],
      howItWorks: "Access a comprehensive privacy control center where you can manage every aspect of your data. Control who can auto-connect to you and manage your data retention preferences. All changes take effect immediately across our internet-based services.",
      comingSoon: [
        "Privacy health score",
        "Scheduled privacy mode activation",
        "Advanced data usage analytics"
      ]
    }
  }
];

// Simplified animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0,
    y: 30,
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      duration: 0.4
    }
  }
};

// Feature card component for better memoization
const FeatureCard = React.memo(({ feature, index, onClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="relative group"
      onClick={() => onClick(feature, index)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "tween", duration: 0.2 }}
    >
      <div className={`h-full rounded-2xl p-6 bg-gradient-to-br ${feature.gradient} cursor-pointer border border-white/5`}>
        <div className="flex items-center mb-3">
          <div className={`mr-3 ${feature.color}`}>
            {feature.icon}
          </div>
          <h3 className={`text-xl font-bold ${feature.color}`}>{feature.title}</h3>
        </div>
        <p className="text-gray-300 text-sm">{feature.description}</p>
      </div>
    </motion.div>
  );
});

FeatureCard.displayName = 'FeatureCard';

export default function Features() {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  // Using useInView with a higher threshold to delay loading animations
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });
  
  // Use transform only for the title to reduce GPU load
  const gradientTransform = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      'linear-gradient(90deg, rgba(56,189,248,1) 0%, rgba(168,85,247,1) 50%, rgba(251,113,133,1) 100%)',
      'linear-gradient(90deg, rgba(168,85,247,1) 0%, rgba(251,113,133,1) 50%, rgba(56,189,248,1) 100%)',
      'linear-gradient(90deg, rgba(251,113,133,1) 0%, rgba(56,189,248,1) 50%, rgba(168,85,247,1) 100%)'
    ]
  );

  // Handle feature selection with the card index, memoized to prevent recreating on render
  const handleFeatureSelect = useCallback((feature, index) => {
    setSelectedFeature(feature);
    setSelectedIndex(index);
  }, []);
  
  // Reset selection when modal is closed, memoized to prevent recreating on render
  const handleCloseModal = useCallback(() => {
    setSelectedFeature(null);
    setSelectedIndex(null);
  }, []);

  // Title animation variants - simplified
  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  // Memoize the grid to prevent unnecessary re-renders
  const featureGrid = useMemo(() => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {features.map((feature, index) => (
        <FeatureCard
          key={index}
          feature={feature}
          index={index}
          onClick={handleFeatureSelect}
        />
      ))}
    </div>
  ), [handleFeatureSelect]);
  
  return (
    <section id="features" className="py-12 md:py-16 pt-0 -mt-20 bg-black relative overflow-hidden">
      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4">
        <motion.div 
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-orange-400 bg-clip-text text-transparent"
            style={{
              backgroundImage: gradientTransform
            }}
          >
            Next-Gen Voice Communication
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A modern internet-based platform that respects your privacy while providing seamless communication options
          </p>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {featureGrid}
        </motion.div>
      </div>
      
      <Suspense fallback={null}>
        <AnimatePresence>
          {selectedFeature && (
            <FeatureModal
              isOpen={!!selectedFeature}
              onClose={handleCloseModal}
              feature={selectedFeature}
            />
          )}
        </AnimatePresence>
      </Suspense>
    </section>
  );
}