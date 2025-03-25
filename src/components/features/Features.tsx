import React, { useState, useEffect, useRef } from 'react';
import { Radio, MessageSquare, Lock, Bell, Shield, Users, Headphones } from 'lucide-react';
import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from 'framer-motion';
import FeatureModal from './FeatureModal';
import { AnimatePresence } from 'framer-motion';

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

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0,
    y: 50,
    scale: 0.95
  },
  visible: { 
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12
    }
  }
};

export default function Features() {
  const [selectedFeature, setSelectedFeature] = useState<(typeof features)[0] | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });
  
  // Mouse tracking for hover effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  
  // Parallax and scale effects
  const y = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.02, 0.98]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 1]);
  
  // Handle mouse move for container
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Handle feature selection with the card index
  const handleFeatureSelect = (feature: typeof features[0], index: number) => {
    setSelectedFeature(feature);
    setSelectedIndex(index);
  };
  
  // Reset selection when modal is closed
  const handleCloseModal = () => {
    setSelectedFeature(null);
    setSelectedIndex(null);
  };

  // Title animation variants
  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };
  
  // Animated gradient for title
  const gradientTransform = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      'linear-gradient(90deg, rgba(56,189,248,1) 0%, rgba(168,85,247,1) 50%, rgba(251,113,133,1) 100%)',
      'linear-gradient(90deg, rgba(168,85,247,1) 0%, rgba(251,113,133,1) 50%, rgba(56,189,248,1) 100%)',
      'linear-gradient(90deg, rgba(251,113,133,1) 0%, rgba(56,189,248,1) 50%, rgba(168,85,247,1) 100%)'
    ]
  );

  return (
    <section id="features" className="py-24 bg-black relative overflow-hidden">
      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 bg-gradient-to-r from-cyan-400 via-purple-400 to-orange-400 bg-clip-text text-transparent"
            style={{
              backgroundImage: gradientTransform
            }}
          >
            Next-Gen Voice Communication
          </motion.h2>
          <motion.p 
            className="text-gray-400 text-xl md:text-2xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Private, secure, internet-based voice messaging with your trusted contacts
          </motion.p>
        </motion.div>

        <motion.div 
          style={{ y, scale }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className={`group cursor-pointer ${selectedIndex === index ? 'ring-2 ring-offset-2 ring-offset-black' : ''}`}
              variants={cardVariants}
              onClick={() => handleFeatureSelect(feature, index)}
              whileHover={{ 
                scale: 1.02,
                y: -8,
                transition: { type: "spring", stiffness: 400, damping: 10 }
              }}
              animate={selectedIndex === index ? {
                scale: [1, 1.05, 1],
                transition: { duration: 0.5 }
              } : {}}
            >
              <motion.div 
                className="relative h-full p-8 rounded-2xl border border-white/10 backdrop-blur-sm
                         transform-gpu transition-all duration-500 overflow-hidden bg-black"
                whileHover={{ boxShadow: `0 0 30px ${feature.color.replace('text-', 'rgb(var(--color-')})` }}
              >
                {/* Animated Background with improved gradient */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  animate={{
                    background: [
                      `linear-gradient(to bottom right, ${feature.gradient.replace('from-', 'var(--color-').replace('to-', 'var(--color-')})`,
                      `linear-gradient(to top left, ${feature.gradient.replace('from-', 'var(--color-').replace('to-', 'var(--color-')})`
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                />
                
                {/* Icon Container with Enhanced Effects */}
                <div className="relative mb-6 z-10">
                  <motion.div 
                    className={`relative w-20 h-20 rounded-xl bg-white/5 p-4
                                transform-gpu group-hover:scale-110 group-hover:rotate-6 
                                transition-transform duration-500 ${feature.color}
                                before:absolute before:inset-0 before:rounded-xl before:bg-current before:opacity-20`}
                    whileHover={{ 
                      rotate: [0, 5, -5, 0],
                      transition: { duration: 1.5, repeat: Infinity }
                    }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {feature.icon}
                    </motion.div>
                    
                    {/* Animated Ring */}
                    <motion.div 
                      className="absolute -inset-1 rounded-xl border border-current opacity-0 group-hover:opacity-20 transition-all duration-500"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </motion.div>
                </div>

                {/* Content with Gradient Text */}
                <motion.h3 
                  className={`text-2xl font-semibold mb-4 ${feature.color} relative z-10`}
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  {feature.title}
                </motion.h3>
                <p className="text-gray-400 text-lg mb-4 relative z-10">
                  {feature.description}
                </p>

                {/* Learn More Button with Enhanced Hover Effect */}
                <motion.div
                  className={`flex items-center text-base ${feature.color} opacity-60 group-hover:opacity-100
                           group/btn transition-all duration-300 relative z-10`}
                  whileHover={{ x: 5 }}
                >
                  Learn more 
                  <motion.span 
                    className="ml-2 transform"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    →
                  </motion.span>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Modal with animation tied to card */}
      <AnimatePresence mode="wait">
        {selectedFeature && (
          <FeatureModal
            isOpen={true}
            onClose={handleCloseModal}
            feature={selectedFeature}
          />
        )}
      </AnimatePresence>
    </section>
  );
}