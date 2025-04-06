import React, { useEffect, useRef, useMemo, memo, useState } from 'react';
import { Mic, Radio, Wifi, Server, Headphones, Smartphone } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Process steps for walkie-talkie over internet - moved outside for better performance
const processSteps = [
  {
    icon: <Mic className="h-8 w-8" />,
    title: "Voice Capture",
    description: "Your voice is captured and digitized in real-time",
    color: "text-blue-400"
  },
  {
    icon: <Smartphone className="h-8 w-8" />,
    title: "Data Compression",
    description: "Audio is compressed for efficient transmission",
    color: "text-indigo-400"
  },
  {
    icon: <Wifi className="h-8 w-8" />,
    title: "Internet Transmission",
    description: "Data packets are sent over the internet",
    color: "text-purple-400"
  },
  {
    icon: <Server className="h-8 w-8" />,
    title: "Server Relay",
    description: "Central server routes your voice to recipients",
    color: "text-pink-500"
  },
  {
    icon: <Radio className="h-8 w-8" />,
    title: "Recipient Connection",
    description: "Voice data reaches all connected devices",
    color: "text-red-400"
  },
  {
    icon: <Headphones className="h-8 w-8" />,
    title: "Instant Playback",
    description: "Recipients hear your voice in real-time",
    color: "text-orange-400"
  }
];

// Optimized arrow component for connecting process steps
const ConnectingArrow = memo(({ color, isAnimating }: { color: string; isAnimating: boolean }) => {
  const arrowRef = useRef<SVGSVGElement>(null);
  
  useEffect(() => {
    if (isAnimating && arrowRef.current) {
      // Batch animations for better performance
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".arrow-line",
          { strokeDashoffset: 100 },
          { 
            strokeDashoffset: 0, 
            duration: 1.2, 
            ease: "power2.out",
            overwrite: true
          }
        );
        
        gsap.fromTo(
          ".arrow-head",
          { opacity: 0, scale: 0 },
          { 
            opacity: 1, 
            scale: 1,
            duration: 0.5,
            delay: 1,
            ease: "back.out(1.7)",
            overwrite: true
          }
        );
      }, arrowRef);
      
      return () => ctx.revert();
    }
  }, [isAnimating]);
  
  return (
    <div className="flex-grow flex items-center justify-center h-10 mx-2 md:mx-4">
      <svg 
        ref={arrowRef}
        width="100%" 
        height="24" 
        viewBox="0 0 100 24" 
        className="overflow-visible"
      >
        <line 
          x1="0" 
          y1="12" 
          x2="90" 
          y2="12" 
          stroke={color} 
          strokeWidth="2" 
          strokeDasharray="100" 
          strokeDashoffset="100"
          className="arrow-line"
        />
        <polygon 
          points="90,6 100,12 90,18" 
          fill={color}
          className="arrow-head"
          opacity="0"
          transform="scale(0)"
          transform-origin="90px 12px"
        />
      </svg>
    </div>
  );
});

ConnectingArrow.displayName = 'ConnectingArrow';

// Optimized sound wave with CSS animations for better performance
const SoundWave = memo(({ isAnimating, color }: { isAnimating: boolean; color: string }) => {
  const waveRef = useRef<HTMLDivElement>(null);
  
  // Use CSS custom properties for animation instead of GSAP
  return (
    <div 
      ref={waveRef}
      className={`flex items-center justify-center space-x-1 h-12 w-20 ${isAnimating ? 'is-animating' : ''}`}
    >
      {[...Array(5)].map((_, i) => (
        <div 
          key={i} 
          className={`wave-bar w-1 rounded-full ${color}`}
          style={{ 
            '--delay': `${i * 0.1}s`,
            '--height': `${Math.max(10, Math.min(80, Math.random() * 60 + 20))}%`
          } as React.CSSProperties}
        ></div>
      ))}
    </div>
  );
});

SoundWave.displayName = 'SoundWave';

// Memoized benefit card for better performance
const BenefitCard = memo(({ 
  benefit, 
  index,
  isVisible 
}: { 
  benefit: { 
    icon: string, 
    title: string, 
    description: string, 
    color: string 
  }, 
  index: number,
  isVisible: boolean
}) => {
  return (
    <div className={`benefit-card bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10 opacity-0 transform translate-y-4 ${isVisible ? 'animate-benefit-in' : ''}`}
         style={{ '--delay': `${index * 0.1}s` } as React.CSSProperties}>
      <div className={`w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-${benefit.color}-500/20 flex items-center justify-center mb-3 sm:mb-4`}>
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 sm:h-6 w-5 sm:w-6 text-${benefit.color}-400`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={benefit.icon} />
        </svg>
      </div>
      <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{benefit.title}</h3>
      <p className="text-sm sm:text-base text-gray-400">{benefit.description}</p>
    </div>
  );
});

BenefitCard.displayName = 'BenefitCard';

// Mobile step component with clean animations
const MobileProcessStep = memo(({ 
  step, 
  index, 
  isInView 
}: { 
  step: typeof processSteps[0], 
  index: number, 
  isInView: boolean 
}) => {
  // Map color class to actual CSS color
  const getColorFromClass = (colorClass: string) => {
    switch (colorClass) {
      case 'text-blue-400': return '#60a5fa';
      case 'text-indigo-400': return '#818cf8';
      case 'text-purple-400': return '#c084fc';
      case 'text-pink-500': return '#ec4899';
      case 'text-red-400': return '#f87171';
      case 'text-orange-400': return '#fb923c';
      default: return '#60a5fa';
    }
  };

  const iconColor = getColorFromClass(step.color);
  
  return (
    <motion.div
      className="mobile-step"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="flex items-center bg-black/30 rounded-xl p-4 border border-white/10">
        <div className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center bg-black/50 border border-white/10 relative" 
             style={{ boxShadow: `0 0 10px ${iconColor}30` }}>
          <div className="relative z-10" style={{ color: iconColor }}>
            {step.icon}
          </div>
          {/* Step number */}
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-black border border-white/20 flex items-center justify-center text-xs font-bold">
            {index + 1}
          </div>
        </div>
        <div className="ml-4 flex-grow">
          <h3 className="text-base font-semibold" style={{ color: iconColor }}>{step.title}</h3>
          <p className="text-xs text-gray-400">{step.description}</p>
        </div>
        {index < processSteps.length - 1 && (
          <div className="flex-shrink-0 ml-2">
            <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        )}
      </div>
    </motion.div>
  );
});

MobileProcessStep.displayName = 'MobileProcessStep';

// Main component with optimized animations
export default function HowItWorks() {
  // References for each animation section
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const processStepsRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      // More aggressive mobile detection
      const isMobileDevice = window.innerWidth < 992; // Increased from 768 to catch more devices
      console.log("Screen width:", window.innerWidth, "Setting mobile mode:", isMobileDevice);
      setIsMobile(isMobileDevice);
    };
    
    // Run on mount
    checkMobile();
    
    // Add both resize and orientation change listeners
    window.addEventListener('resize', checkMobile);
    window.addEventListener('orientationchange', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('orientationchange', checkMobile);
    };
  }, []);

  // Set up array for step refs
  useEffect(() => {
    stepRefs.current = Array(processSteps.length).fill(null);
  }, []);

  // Track whether section is in view for initial animation
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.5 });
  const isProcessInView = useInView(processStepsRef, { once: false, amount: 0.2 });
  const isBenefitsInView = useInView(benefitsRef, { once: false, amount: 0.1 });
  
  // Memoize benefits data to prevent recreation on each render
  const benefitsData = useMemo(() => [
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
  ], []);

  // Setup optimized scroll-driven animations - desktop only
  useEffect(() => {
    if (!sectionRef.current || isMobile) return;

    // Clear any existing ScrollTriggers for safety
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    
    // Create a context for better organization and cleanup
    const ctx = gsap.context(() => {
      // Main scroll-stopping timeline with optimized settings - desktop only
      const masterTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=80%", // Further reduced to minimize gap
          pin: true,     // Keep the pin for the scroll-stop effect on desktop
          anticipatePin: 1,
          scrub: 0.8,    // Slightly faster scrub for smoother animation
          snap: {
            snapTo: [0, 0.5, 1], // Simplified snap points
            duration: {min: 0.1, max: 0.2}, // Faster snap duration
            ease: "power1.inOut"
          },
          fastScrollEnd: true, // Optimize for fast scrolling
          onUpdate: self => {
            // Use requestAnimationFrame for smoother updates
            window.requestAnimationFrame(() => {
              // Header section - Always visible
              if (headerRef.current) {
                gsap.to(headerRef.current, {
                  opacity: 1,
                  y: 0,
                  duration: 0.1,
                  overwrite: "auto"
                });
              }
              
              // Process steps - appear earlier
              if (processStepsRef.current) {
                gsap.to(processStepsRef.current, {
                  opacity: self.progress > 0.02 ? 1 : self.progress * 50,
                  y: self.progress > 0.02 ? 0 : 30 * (1 - self.progress * 50),
                  duration: 0.1,
                  overwrite: "auto"
                });
              }
              
              // Animate each step sequentially but faster
              if (stepRefs.current.length > 0) {
                const stepCount = stepRefs.current.length;
                const progressPerStep = 0.3 / stepCount; // Compressed timeline
                
                stepRefs.current.forEach((stepRef, index) => {
                  if (!stepRef) return;
                  
                  // Calculate when this step should appear - earlier in the timeline
                  const stepStartProgress = 0.05 + (index * progressPerStep);
                  const normalizedStepProgress = Math.min(1, Math.max(0, (self.progress - stepStartProgress) / progressPerStep));
                  
                  gsap.to(stepRef, {
                    opacity: normalizedStepProgress,
                    scale: 0.9 + (normalizedStepProgress * 0.1), // Less scaling for smoother effect
                    duration: 0.1,
                    overwrite: "auto"
                  });
                });
              }
              
              // Benefits section - Appear earlier in the scroll sequence
              if (benefitsRef.current) {
                if (self.progress >= 0.35) { // Show benefits earlier
                  gsap.to(benefitsRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.1,
                    overwrite: "auto"
                  });
                } else {
                  const normalizedProgress = Math.max(0, (self.progress - 0.2) * 7); // Accelerate appearance
                  gsap.to(benefitsRef.current, {
                    opacity: normalizedProgress,
                    y: 30 * (1 - normalizedProgress),
                    duration: 0.1,
                    overwrite: "auto"
                  });
                }
              }
            });
          }
        }
      });

      // Initial animations once (not tied to scroll)
      if (headerRef.current) {
        gsap.fromTo(headerRef.current, 
          { opacity: 0, y: -30 },
          { opacity: 1, y: 0, duration: 0.5 }
        );
      }
      
      if (processStepsRef.current) {
        gsap.set(processStepsRef.current, { opacity: 0, y: 30 });
      }
      
      if (benefitsRef.current) {
        gsap.set(benefitsRef.current, { opacity: 0, y: 30 });
      }
      
      // Hide all steps initially
      stepRefs.current.forEach(ref => {
        if (ref) gsap.set(ref, { opacity: 0, scale: 0.8 });
      });
    }, sectionRef);

    return () => {
      // Clean up all animations and scroll triggers
      ctx.revert();
    };
  }, [isMobile]);

  return (
    <section 
      id="how-it-works" 
      className={`${isMobile ? 'py-16 pb-8' : 'py-16'} bg-black/50 relative overflow-hidden ${isMobile ? '' : 'min-h-[90vh] -mb-16'}`} 
      ref={sectionRef}
      style={{ position: 'relative' }}  /* Ensure non-static position for GSAP */
    >
      {/* Debug indicator removed */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        {isMobile ? (
          <motion.div
            ref={headerRef}
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              How Real-Time Voice Works
            </h2>
            <p className="text-gray-400 text-base max-w-3xl mx-auto">
              Instant voice communication over the internet, just like a walkie-talkie but worldwide
            </p>
          </motion.div>
        ) : (
          <div 
            ref={headerRef}
            className="text-center mb-16 opacity-0 transform -translate-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              How Real-Time Voice Works
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Instant voice communication over the internet, just like a walkie-talkie but worldwide
            </p>
          </div>
        )}

        {/* Process flow visualization */}
        {isMobile ? (
          <motion.div 
            className="relative mb-8 p-2 rounded-lg"
            ref={processStepsRef}
            initial={{ opacity: 1 }} // Force visible
            animate={{ opacity: 1 }}  // Always visible
            transition={{ duration: 0.5 }}
            style={{ 
              background: 'rgba(0,0,0,0.2)', 
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              minHeight: '50px', // Ensure visibility even if empty
              visibility: 'visible', // Force visibility
              display: 'block' // Force block display
            }}
          >
            <div className="block">
              <div className="grid grid-cols-1 gap-4">
                {processSteps.map((step, index) => (
                  <MobileProcessStep 
                    key={index} 
                    step={step} 
                    index={index} 
                    isInView={true} // Force always visible
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="relative mb-12 sm:mb-20 opacity-0 transform translate-y-4" ref={processStepsRef}>
            {/* Mobile view - vertical process */}
            <div className="block sm:hidden">
              <div className="grid grid-cols-1 gap-6">
                {processSteps.map((step, index) => (
                  <div
                    key={index}
                    className="mobile-step"
                    ref={el => stepRefs.current[index] = el}
                  >
                    <div className="flex items-center bg-black/30 rounded-xl p-4 border border-white/10">
                      <div className={`flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center ${step.color} bg-black/50 border border-white/10 relative`}>
                        <div className="relative z-10">
                          {step.icon}
                        </div>
                        {/* Step number */}
                        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-black border border-white/20 flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <div className="ml-4 flex-grow">
                        <h3 className={`text-base font-semibold ${step.color}`}>{step.title}</h3>
                        <p className="text-xs text-gray-400">{step.description}</p>
                      </div>
                      {index < processSteps.length - 1 && (
                        <div className="flex-shrink-0 ml-2">
                          <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Desktop view - optimized but still visually rich */}
            <div className="hidden sm:block relative">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between">
                  {processSteps.map((step, index) => (
                    <React.Fragment key={index}>
                      <div
                        ref={el => stepRefs.current[index] = el}
                        className="desktop-step flex flex-col items-center"
                        style={{ width: '90px' }}
                      >
                        <div 
                          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${step.color} bg-black/50 border border-white/10 mb-2 relative transform transition-transform duration-300 hover:scale-110`}
                        >
                          {/* Icon */}
                          <div className="relative z-10">
                            {React.cloneElement(step.icon as React.ReactElement, {
                              className: `h-4 w-4 sm:h-5 sm:w-5 ${step.color}`
                            })}
                          </div>
                          
                          {/* Step number */}
                          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-black border border-white/20 flex items-center justify-center text-[10px] font-bold">
                            {index + 1}
                          </div>
                          
                          {/* Sound wave animation for first and last steps */}
                          {(index === 0 || index === processSteps.length - 1) && (
                            <div className="absolute -bottom-4">
                              <SoundWave isAnimating={isInView} color={step.color} />
                            </div>
                          )}
                        </div>
                        <h3 className={`text-xs sm:text-sm font-semibold ${step.color} text-center mb-1 whitespace-nowrap`}>{step.title}</h3>
                        <p className="text-[9px] sm:text-[10px] text-gray-400 text-center max-w-[80px] leading-tight">{step.description}</p>
                      </div>
                      
                      {/* Connecting arrows between steps */}
                      {index < processSteps.length - 1 && (
                        <div className="flex-shrink-0 w-4 sm:w-6">
                          <ConnectingArrow 
                            color={`var(--${step.color.replace('text-', '')})`} 
                            isAnimating={isInView && stepRefs.current[index]?.style.opacity > 0.5} 
                          />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Benefits section - optimized for both mobile and desktop */}
        {isMobile ? (
          <motion.div
            ref={benefitsRef}
            className="grid grid-cols-1 gap-5 mt-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isBenefitsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5 }}
          >
            {benefitsData.map((benefit, index) => {
              // Map color class to actual CSS color
              const getBgColorFromName = (colorName: string) => {
                switch (colorName) {
                  case 'blue': return 'rgba(96, 165, 250, 0.2)';
                  case 'purple': return 'rgba(192, 132, 252, 0.2)';
                  case 'pink': return 'rgba(236, 72, 153, 0.2)';
                  default: return 'rgba(96, 165, 250, 0.2)';
                }
              };
              
              const getTextColorFromName = (colorName: string) => {
                switch (colorName) {
                  case 'blue': return '#60a5fa';
                  case 'purple': return '#c084fc';
                  case 'pink': return '#ec4899';
                  default: return '#60a5fa';
                }
              };
              
              const bgColor = getBgColorFromName(benefit.color);
              const textColor = getTextColorFromName(benefit.color);
              
              return (
                <div 
                  key={index} 
                  className="benefit-card bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
                  style={{
                    visibility: 'visible',
                    opacity: 1
                  }}
                >
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
                      style={{ backgroundColor: bgColor }}
                    >
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        className="h-5 w-5" 
                        style={{ color: textColor }}
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={benefit.icon} />
                      </svg>
                    </div>
                    <h3 className="text-base font-semibold text-white mb-1">{benefit.title}</h3>
                    <p className="text-sm text-gray-400">{benefit.description}</p>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        ) : (
          <div
            ref={benefitsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 opacity-0 transform translate-y-4"
          >
            {benefitsData.map((benefit, index) => (
              <BenefitCard 
                key={index} 
                benefit={benefit} 
                index={index} 
                isVisible={isInView}
              />
            ))}
          </div>
        )}

        {/* Small indicator to show users to scroll - only on desktop */}
        {!isMobile && (
          <div className="text-center mt-8 text-gray-400 text-sm animate-pulse">
            <p>Scroll to explore</p>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto mt-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        )}
      </div>

      {/* CSS animations for performance - fixing JSX and global attributes */}
      <style dangerouslySetInnerHTML={{__html: `
        /* Sound wave animation */
        .is-animating .wave-bar {
          animation: soundWave 0.5s ease-in-out infinite alternate;
          animation-delay: var(--delay, 0s);
          height: 10%;
        }
        
        @keyframes soundWave {
          0% { height: 10%; }
          100% { height: var(--height, 80%); }
        }
        
        /* Benefit card animation */
        .animate-benefit-in {
          animation: benefitIn 0.6s forwards;
          animation-delay: var(--delay, 0s);
        }
        
        @keyframes benefitIn {
          0% { opacity: 0; transform: translateY(16px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}} />
    </section>
  );
}
