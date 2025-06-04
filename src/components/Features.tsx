"use client";

import React, { useState, useMemo, memo, useCallback, useRef } from 'react';
import { motion, LazyMotion, domAnimation, m, useInView } from 'framer-motion';
import dynamic from 'next/dynamic';
import { Radio, Users, MessageSquare, Lock, Bell, Shield, ChevronDown } from 'lucide-react';
import { useMotionValue, useMotionTemplate } from "motion/react";

// Dynamically load CanvasRevealEffect to avoid Three.js conflicts
const CanvasRevealEffect = dynamic(() => import("@/components/ui/canvas-reveal-effect").then(mod => ({ default: mod.CanvasRevealEffect })), {
  ssr: false,
  loading: () => <div className="absolute inset-0 opacity-0" />
});

// Dynamically load FeatureModal with prefetch to reduce initial load but improve UX
const FeatureModal = dynamic(() => import('./FeatureModal'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
    <div className="animate-pulse text-white">Loading...</div>
  </div>
});

// Create memoized icon components to prevent unnecessary re-renders
const createIconComponent = (Icon: React.ComponentType<{ className?: string }>, className: string) => {
  // Properly type the component before memoizing it
  const IconComponent = memo(function IconWrapper() {
    return <Icon className={className} />;
  });
  IconComponent.displayName = `${Icon.name}Icon`;
  return <IconComponent />;
};

// Define features array as a constant outside the component to prevent recreation
const getFeatures = () => [
  {
    icon: createIconComponent(Radio, "h-10 w-10"),
    title: "Internet Walkie-Talkie",
    description: "Connect instantly with your friends through our internet-based walkie-talkie technology",
    color: "text-cyan-400",
    gradient: "from-cyan-500/20 to-blue-500/20",
    canvasColor: [[0, 200, 255], [59, 130, 246]], // Light blue to blue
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
    icon: createIconComponent(Users, "h-10 w-10"),
    title: "Friends-Only Connection",
    description: "Connect exclusively with approved contacts for maximum privacy and security",
    color: "text-purple-400",
    gradient: "from-purple-500/20 to-pink-500/20",
    canvasColor: [[139, 92, 246], [236, 72, 153]], // Purple to pink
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
    icon: createIconComponent(MessageSquare, "h-10 w-10"),
    title: "Voice Notes",
    description: "Share voice messages that friends can listen to anytime over an encrypted internet connection",
    color: "text-green-400",
    gradient: "from-green-500/20 to-emerald-500/20",
    canvasColor: [[34, 197, 94], [16, 185, 129]], // Green to emerald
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
    icon: createIconComponent(Lock, "h-10 w-10"),
    title: "Private & Secure",
    description: "End-to-end encrypted voice communication with advanced privacy controls",
    color: "text-amber-400",
    gradient: "from-amber-500/20 to-orange-500/20",
    canvasColor: [[245, 158, 11], [249, 115, 22]], // Amber to orange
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
    icon: createIconComponent(Bell, "h-10 w-10"),
    title: "Smart Notifications",
    description: "Customizable alerts and do-not-disturb settings for walkie-talkie communications",
    color: "text-blue-400",
    gradient: "from-blue-500/20 to-indigo-500/20",
    canvasColor: [[59, 130, 246], [99, 102, 241]], // Blue to indigo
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
    icon: createIconComponent(Shield, "h-10 w-10"),
    title: "Advanced Privacy Controls",
    description: "Granular settings to control your data, connection preferences, and security",
    color: "text-red-400",
    gradient: "from-red-500/20 to-rose-500/20",
    canvasColor: [[239, 68, 68], [244, 63, 94]], // Red to rose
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

// Precomputed features to avoid recreation on each render
const FEATURES = getFeatures();

// Feature Card Component with optimized canvas reveal effect
const FeatureCard = memo(({ feature, index }: { feature: typeof FEATURES[0], index: number }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Use inView to only trigger animations when visible for performance
  const isInView = useInView(cardRef, { once: true, amount: 0.1 });

  // Open and close modal with useCallback for stability
  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  // Mouse handling without throttling for immediate response
  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const { left, top } = cardRef.current.getBoundingClientRect();
      mouseX.set(event.clientX - left);
      mouseY.set(event.clientY - top);
    }
  }, [mouseX, mouseY]);

  // Immediate hover state changes for faster response
  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  // Only compute animation props once per index
  const animationProps = useMemo(() => ({
    initial: { opacity: 0, y: 20 },
    animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: { delay: index * 0.08, duration: 0.4 }
  }), [index, isInView]);

  // Reduced hover motion for better performance
  const hoverProps = useMemo(() => ({
    y: -5, 
    transition: { duration: 0.15, ease: 'easeOut' } // Faster transition
  }), []);

  // Pre-render the canvas effect to avoid initialization delay
  const canvasEffect = useMemo(() => (
    <CanvasRevealEffect
      animationSpeed={2.0} // Increased animation speed for faster response
      containerClassName="bg-transparent absolute inset-0 pointer-events-none rounded-2xl overflow-hidden"
      colors={feature.canvasColor}
      dotSize={3}
      showGradient={false}
    />
  ), [feature.canvasColor]);

  // Memoized spotlight style for better performance
  const spotlightStyle = useMotionTemplate`
    radial-gradient(
      220px circle at ${mouseX}px ${mouseY}px,
      rgba(255, 255, 255, 0.15),
      transparent 80%
    )
  `;

  return (
    <>
      <motion.div
        ref={cardRef}
        {...animationProps}
        onClick={openModal}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="bg-black/30 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden cursor-pointer h-full flex flex-col relative"
        whileHover={hoverProps}
      >
        {/* Canvas reveal effect - Always render but toggle visibility for instant response */}
        <motion.div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: spotlightStyle,
            opacity: isHovering ? 1 : 0,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovering ? 1 : 0 }}
          transition={{ duration: 0.1 }} // Very fast transition
        >
          {isInView && canvasEffect}
        </motion.div>
        
        <div 
          className={`p-6 bg-gradient-to-br ${feature.gradient} transition-all duration-200 flex-grow relative z-10`} 
        >
          <div className="flex items-start h-full">
            <div className={`${feature.color} mr-4 flex-shrink-0`}>
              {feature.icon}
            </div>
            <div className="flex-grow">
              <h3 className={`text-xl font-bold mb-2 ${feature.color}`}>{feature.title}</h3>
              <p className="text-gray-300 text-sm">{feature.description}</p>
            </div>
            <div className="ml-4 mt-1 flex-shrink-0">
              <ChevronDown className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Only render modal when it's open */}
      {isModalOpen && (
        <FeatureModal 
          isOpen={isModalOpen}
          onClose={closeModal}
          feature={feature}
        />
      )}
    </>
  );
});

FeatureCard.displayName = 'FeatureCard';

// Optimized heading component
const SectionHeading = memo(() => (
  <m.div 
    className="text-center mb-16"
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
      Amazing Features
    </h2>
    <p className="text-gray-400 text-lg max-w-3xl mx-auto">
      Discover all the powerful features that make DuckBuck the ultimate voice communication app
    </p>
  </m.div>
));

SectionHeading.displayName = 'SectionHeading';

// Main Features Component with LazyMotion for dynamic imports
function Features() {
  // Use section ref to optimize rendering
  const sectionRef = useRef<HTMLElement>(null);
  
  // Memoized feature cards to prevent unnecessary re-renders
  const featureCards = useMemo(() => (
    FEATURES.map((feature, index) => (
      <FeatureCard key={`feature-${index}`} feature={feature} index={index} />
    ))
  ), []);

  return (
    <LazyMotion features={domAnimation}>
      <section 
        ref={sectionRef}
        className="py-24 bg-gradient-to-b from-black to-black/90"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureCards}
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}

// Export memoized component to prevent unnecessary re-renders
export default memo(Features);