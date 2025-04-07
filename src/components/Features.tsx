"use client";

import React, { useState, useMemo, memo, useCallback } from 'react';
import { motion, LazyMotion, domAnimation, m } from 'framer-motion';
import dynamic from 'next/dynamic';
import { Radio, Users, MessageSquare, Lock, Bell, Shield, ChevronDown } from 'lucide-react';

// Dynamically load FeatureModal to reduce initial bundle size with improved loading state
const FeatureModal = dynamic(() => import('./FeatureModal'), {
  ssr: false, // Only load client-side to reduce server bundle
  loading: () => <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
    <div className="animate-pulse text-white">Loading...</div>
  </div>
});

// Create memoized icon components to prevent unnecessary re-renders
const createIconComponent = (Icon: React.ElementType, className: string) => {
  const IconComponent = memo(() => <Icon className={className} />);
  IconComponent.displayName = 'IconComponent';
  return <IconComponent />;
};

// Define features array as a constant outside the component to prevent recreation
// Use a function to generate features to avoid re-renders of icon components
const getFeatures = () => [
  {
    icon: createIconComponent(Radio, "h-10 w-10"),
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
    icon: createIconComponent(Users, "h-10 w-10"),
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
    icon: createIconComponent(MessageSquare, "h-10 w-10"),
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
    icon: createIconComponent(Lock, "h-10 w-10"),
    title: "Private & Secure",
    description: "End-to-end encrypted voice communication with advanced privacy controls",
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
    icon: createIconComponent(Bell, "h-10 w-10"),
    title: "Smart Notifications",
    description: "Customizable alerts and do-not-disturb settings for walkie-talkie communications",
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
    icon: createIconComponent(Shield, "h-10 w-10"),
    title: "Advanced Privacy Controls",
    description: "Granular settings to control your data, connection preferences, and security",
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

// Feature Card Component with expandable details - optimized
const FeatureCard = memo(({ feature, index }: { feature: ReturnType<typeof getFeatures>[0], index: number }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  // Memoize animation values to prevent recalculations
  const animationProps = useMemo(() => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { delay: index * 0.1, duration: 0.5 }
  }), [index]);

  const hoverProps = useMemo(() => ({
    y: -5, 
    boxShadow: `0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)`,
    transition: { duration: 0.2 }
  }), []);

  return (
    <>
      <m.div
        {...animationProps}
        onClick={openModal}
        className="bg-black/30 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden cursor-pointer h-full flex flex-col"
        whileHover={hoverProps}
      >
        <div 
          className={`p-6 bg-gradient-to-br ${feature.gradient} transition-all duration-300 flex-grow`} 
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
      </m.div>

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

// Memoized heading component for better performance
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

// Main Features Component - optimized with LazyMotion
function Features() {
  // Load features only once with useMemo
  const features = useMemo(() => getFeatures(), []);
  
  // Memoized feature cards to prevent unnecessary re-renders
  const featureCards = useMemo(() => (
    features.map((feature, index) => (
      <FeatureCard key={`feature-${index}`} feature={feature} index={index} />
    ))
  ), [features]);

  return (
    <LazyMotion features={domAnimation}>
      <section className="py-24 bg-gradient-to-b from-black to-black/90">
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

// Apply memo to the entire component
export default memo(Features); 