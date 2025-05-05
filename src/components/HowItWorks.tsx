"use client";

import React, { useRef, useMemo, useCallback, memo } from 'react';
import { Mic, Radio, Wifi, Server, Headphones, Smartphone } from 'lucide-react';
import { motion, useInView, useAnimationControls } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { CardSpotlight } from "@/components/ui/card-spotlight";

// Move static data outside component to prevent recreation on each render
const processSteps = [
  {
    icon: Mic,
    title: "Voice Capture",
    description: "Your voice is captured and digitized in real-time",
    color: "text-blue-400",
    bgColor: "bg-blue-500/20",
    shadowColor: "rgba(96, 165, 250, 0.4)"
  },
  {
    icon: Smartphone,
    title: "Data Compression",
    description: "Audio is compressed for efficient transmission",
    color: "text-indigo-400",
    bgColor: "bg-indigo-500/20", 
    shadowColor: "rgba(129, 140, 248, 0.4)"
  },
  {
    icon: Wifi,
    title: "Internet Transmission",
    description: "Data packets are sent over the internet",
    color: "text-purple-400",
    bgColor: "bg-purple-500/20",
    shadowColor: "rgba(192, 132, 252, 0.4)"
  },
  {
    icon: Server,
    title: "Server Relay",
    description: "Central server routes your voice to recipients",
    color: "text-pink-500",
    bgColor: "bg-pink-500/20",
    shadowColor: "rgba(236, 72, 153, 0.4)"
  },
  {
    icon: Radio,
    title: "Recipient Connection",
    description: "Voice data reaches all connected devices",
    color: "text-red-400",
    bgColor: "bg-red-500/20",
    shadowColor: "rgba(248, 113, 113, 0.4)"
  },
  {
    icon: Headphones,
    title: "Instant Playback",
    description: "Recipients hear your voice in real-time",
    color: "text-orange-400",
    bgColor: "bg-orange-500/20",
    shadowColor: "rgba(251, 146, 60, 0.4)"
  }
];

const benefits = [
  {
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
    title: "Instant Communication",
    description: "Voice travels in real-time with minimal latency for immediate responses",
    color: "blue"
  },
  {
    icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h.5A2.5 2.5 0 0020 5.5v-1.65",
    title: "Global Reach",
    description: "Connect with anyone, anywhere in the world with an internet connection",
    color: "purple"
  },
  {
    icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
    title: "Secure Transmission",
    description: "End-to-end encryption ensures your conversations remain private and secure",
    color: "pink"
  }
];

// Cache color values with useMemo
const colorCache = {
  textColors: {
    blue: "#60a5fa",
    purple: "#c084fc",
    pink: "#ec4899"
  },
  bgColors: {
    blue: "rgba(96, 165, 250, 0.2)",
    purple: "rgba(192, 132, 252, 0.2)",
    pink: "rgba(236, 72, 153, 0.2)"
  }
};

// Optimized color utility functions 
const getTextColor = (color: string): string => 
  colorCache.textColors[color as keyof typeof colorCache.textColors] || colorCache.textColors.blue;

const getBgColor = (color: string): string => 
  colorCache.bgColors[color as keyof typeof colorCache.bgColors] || colorCache.bgColors.blue;

// Custom hook for media queries
function useIsDesktop() {
  return useMediaQuery('(min-width: 1024px)', true);
}

// Memoized process step component
const ProcessStep = memo(({ step, index, isLast, isInView }: { 
  step: typeof processSteps[0], 
  index: number, 
  isLast: boolean, 
  isInView: boolean 
}) => {
  const controls = useAnimationControls();
  
  React.useEffect(() => {
    if (isInView) {
      controls.start({ 
        opacity: 1, 
        y: 0,
        transition: { 
          delay: index * 0.1,
          duration: 0.5,
          ease: "easeOut"
        }
      });
    }
  }, [isInView, controls, index]);

  return (
    <motion.div
      className="relative flex flex-col items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
    >
      <div className="relative">
        <div 
          className={`w-14 h-14 rounded-full flex items-center justify-center ${step.bgColor} mb-2 border border-white/10`}
          style={{ boxShadow: `0 0 15px ${step.shadowColor}` }}
        >
          <step.icon className={`h-6 w-6 ${step.color}`} />
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-black border border-white/20 flex items-center justify-center text-xs font-bold">
            {index + 1}
          </div>
        </div>
        {!isLast && (
          <div className="absolute top-1/2 -right-16 lg:-right-24 w-12 lg:w-20 h-0.5 bg-gradient-to-r from-gray-500/80 to-transparent" />
        )}
      </div>
      <h3 className={`text-base font-semibold ${step.color} text-center`}>{step.title}</h3>
      <p className="text-xs text-gray-400 text-center max-w-[120px] mt-1">{step.description}</p>
    </motion.div>
  );
});

ProcessStep.displayName = 'ProcessStep';

// Memoized mobile step component
const MobileStep = memo(({ step, index }: { step: typeof processSteps[0], index: number }) => (
  <motion.div
    className="flex items-center p-4 bg-black/30 rounded-xl border border-white/10 mb-3"
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
  >
    <div 
      className={`w-12 h-12 rounded-full flex items-center justify-center ${step.bgColor} border border-white/10 relative flex-shrink-0`}
      style={{ boxShadow: `0 0 10px ${step.shadowColor}` }}
    >
      <step.icon className={`h-5 w-5 ${step.color}`} />
      <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-black border border-white/20 flex items-center justify-center text-[10px] font-bold">
        {index + 1}
      </div>
    </div>
    <div className="ml-4">
      <h3 className={`text-sm font-semibold ${step.color}`}>{step.title}</h3>
      <p className="text-xs text-gray-400">{step.description}</p>
    </div>
  </motion.div>
));

MobileStep.displayName = 'MobileStep';

// Memoized benefit card component using CardSpotlight
const BenefitCard = memo(({ benefit, index }: { benefit: typeof benefits[0], index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <CardSpotlight className="h-full w-full p-6">
        <div className="relative z-20">
          <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" 
               style={{ 
                 backgroundColor: getBgColor(benefit.color),
                 boxShadow: `0 0 15px ${getBgColor(benefit.color)}`
               }}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              style={{ color: getTextColor(benefit.color) }}
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={benefit.icon} />
            </svg>
          </div>
          <p className="text-xl font-bold relative z-20 mt-2 text-white">
            {benefit.title}
          </p>
          <div className="text-neutral-200 mt-4 relative z-20">
            {benefit.description}
          </div>
        </div>
      </CardSpotlight>
    </motion.div>
  );
});

BenefitCard.displayName = 'BenefitCard';

// CheckIcon component
const CheckIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 text-blue-500 mt-1 shrink-0"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path
        d="M12 2c-.218 0 -.432 .002 -.642 .005l-.616 .017l-.299 .013l-.579 .034l-.553 .046c-4.785 .464 -6.732 2.411 -7.196 7.196l-.046 .553l-.034 .579c-.005 .098 -.01 .198 -.013 .299l-.017 .616l-.004 .318l-.001 .324c0 .218 .002 .432 .005 .642l.017 .616l.013 .299l.034 .579l.046 .553c.464 4.785 2.411 6.732 7.196 7.196l.553 .046l.579 .034c.098 .005 .198 .01 .299 .013l.616 .017l.642 .005l.642 -.005l.616 -.017l.299 -.013l.579 -.034l.553 -.046c4.785 -.464 6.732 -2.411 7.196 -7.196l.046 -.553l.034 -.579c.005 -.098 .01 -.198 .013 -.299l.017 -.616l.005 -.642l-.005 -.642l-.017 -.616l-.013 -.299l-.034 -.579l-.046 -.553c-.464 -4.785 -2.411 -6.732 -7.196 -7.196l-.553 -.046l-.579 -.034a28.058 28.058 0 0 0 -.299 -.013l-.616 -.017l-.318 -.004l-.324 -.001zm2.293 7.293a1 1 0 0 1 1.497 1.32l-.083 .094l-4 4a1 1 0 0 1 -1.32 .083l-.094 -.083l-2 -2a1 1 0 0 1 1.32 -1.497l.094 .083l1.293 1.292l3.293 -3.292z"
        fill="currentColor"
        strokeWidth="0"
      />
    </svg>
  );
};

// Optimized scroll indicator component
const ScrollIndicator = memo(() => (
  <motion.div 
    className="text-center mt-12 text-gray-400 text-sm"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1.5 }}
  >
    <p>Scroll to explore more</p>
    <svg className="w-5 h-5 mx-auto mt-2 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
  </motion.div>
));

ScrollIndicator.displayName = 'ScrollIndicator';

// Optimized Header component
const SectionHeader = memo(() => (
  <motion.div 
    className="text-center mb-16"
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
      How Real-Time Voice Works
    </h2>
    <p className="text-gray-400 text-lg max-w-3xl mx-auto">
      Instant voice communication over the internet, just like a walkie-talkie but worldwide
    </p>
  </motion.div>
));

SectionHeader.displayName = 'SectionHeader';

// Main Component - optimized
export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });
  const isDesktop = useIsDesktop();

  // Memoize process steps rendering to prevent unnecessary re-renders
  const processStepsDesktop = useMemo(() => (
    <div className="hidden lg:flex justify-between items-start mb-20">
      {processSteps.map((step, index) => (
        <ProcessStep 
          key={index}
          step={step}
          index={index}
          isLast={index === processSteps.length - 1}
          isInView={isInView}
        />
      ))}
    </div>
  ), [isInView]);

  const processStepsMobile = useMemo(() => (
    <div className="lg:hidden mb-12">
      {processSteps.map((step, index) => (
        <MobileStep key={index} step={step} index={index} />
      ))}
    </div>
  ), []);

  // Memoize benefits section
  const benefitsSection = useMemo(() => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {benefits.map((benefit, index) => (
        <BenefitCard key={index} benefit={benefit} index={index} />
      ))}
    </div>
  ), []);

  return (
    <section 
      id="how-it-works" 
      ref={sectionRef}
      className="py-16 bg-gradient-to-b from-black/90 to-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <SectionHeader />

        {/* Process Flow Visualization - conditionally render based on viewport */}
        {isDesktop ? processStepsDesktop : processStepsMobile}

        {/* Benefits Section */}
        {benefitsSection}

        {/* Scroll Indicator - Desktop Only */}
        {isDesktop && <ScrollIndicator />}
      </div>
    </section>
  );
}