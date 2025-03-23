import React, { useEffect, useRef, ReactNode } from 'react';
import { Mic, Radio, Wifi, Server, Headphones, Smartphone } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Process steps for walkie-talkie over internet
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

// Arrow component for connecting process steps
const ConnectingArrow = ({ color, isAnimating }: { color: string; isAnimating: boolean }) => {
  const arrowRef = useRef<SVGSVGElement>(null);
  
  useEffect(() => {
    if (isAnimating && arrowRef.current) {
      // Animate the arrow
      gsap.fromTo(
        arrowRef.current.querySelector('.arrow-line'),
        { strokeDashoffset: 100 },
        { 
          strokeDashoffset: 0, 
          duration: 1.5, 
          ease: "power2.out"
        }
      );
      
      // Animate the arrow head
      gsap.fromTo(
        arrowRef.current.querySelector('.arrow-head'),
        { opacity: 0, scale: 0 },
        { 
          opacity: 1, 
          scale: 1,
          duration: 0.5,
          delay: 1.2,
          ease: "back.out(1.7)"
        }
      );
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
};

// Animated sound wave visualization
const SoundWave = ({ isAnimating, color }: { isAnimating: boolean; color: string }) => {
  const waveRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (isAnimating && waveRef.current) {
      const bars = waveRef.current.querySelectorAll('.wave-bar');
      
      bars.forEach((bar, index) => {
        gsap.to(bar, {
          height: () => Math.random() * 100 + '%',
          duration: 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.05
        });
      });
    }
  }, [isAnimating]);
  
  return (
    <div 
      ref={waveRef}
      className="flex items-center justify-center space-x-1 h-12 w-20"
    >
      {[...Array(5)].map((_, i) => (
        <div 
          key={i} 
          className={`wave-bar w-1 h-1/2 rounded-full ${color}`}
          style={{ height: '10%' }}
        ></div>
      ))}
    </div>
  );
};

// Connection line component to show the path between users
const ConnectionPath = ({ isAnimating }: { isAnimating: boolean }) => {
  const pathRef = useRef<SVGPathElement>(null);
  
  useEffect(() => {
    if (isAnimating && pathRef.current) {
      // Animate the path drawing
      gsap.fromTo(
        pathRef.current,
        { strokeDashoffset: 1000 },
        { 
          strokeDashoffset: 0, 
          duration: 3,
          ease: "power2.inOut"
        }
      );
    }
  }, [isAnimating]);
  
  return (
    <div className="absolute inset-0 z-0 overflow-visible">
      <svg width="100%" height="100%" viewBox="0 0 1000 300" className="overflow-visible">
        <path
          ref={pathRef}
          d="M100,150 C200,50 300,250 500,150 C700,50 800,250 900,150"
          stroke="url(#connectionGradient)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="1000"
          strokeDashoffset="1000"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default function HowItWorks() {
  // References for each animation section
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const processStepsRef = useRef<HTMLDivElement>(null);
  const connectionsRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const benefitCardsRef = useRef<HTMLDivElement[]>([]);

  // Track whether section is in view for initial animation
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });

  // Setup scroll-driven animations with scroll-stopping behavior
  useEffect(() => {
    if (!sectionRef.current) return;

    // Clear any existing ScrollTriggers
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());

    // Create individual timelines for each section
    const headerTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: headerRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
    
    const processTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: processStepsRef.current,
        start: "top 70%",
        toggleActions: "play none none none"
      }
    });
    
    const connectionsTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: connectionsRef.current,
        start: "top 70%",
        toggleActions: "play none none none"
      }
    });
    
    const benefitsTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: benefitsRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Main scroll-stopping timeline
    // This creates a master timeline that controls the entire section
    const masterTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=400%", // Make the scrolling distance 4x the height of the section
        pin: true,     // Pin the section while animating
        anticipatePin: 1,
        scrub: 1,      // Smooth scrubbing effect
        snap: {
          snapTo: [0, 0.2, 0.4, 0.6, 0.8, 1], // Snap points for each section
          duration: {min: 0.2, max: 0.5},     // Snap duration
          delay: 0.1,                        // Small delay before snapping
          ease: "power1.inOut"               // Easing for the snap
        }
      }
    });

    // Section 1: Header animation (0-20% of scroll)
    headerTimeline.fromTo(headerRef.current, 
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 0.5 }
    );
    
    masterTimeline.add(headerTimeline);

    // Section 2: Process steps (20-40% of scroll)
    // Desktop steps
    const desktopSteps = document.querySelectorAll('.desktop-step');
    const arrows = document.querySelectorAll('.step-arrow');
    
    if (desktopSteps.length) {
      processTimeline.fromTo(desktopSteps, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.3 },
        "processSteps"
      );
      
      if (arrows.length) {
        processTimeline.fromTo(arrows, 
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, stagger: 0.05, duration: 0.3 },
          "processSteps+=0.1"
        );
      }
    }

    // Mobile steps
    const mobileSteps = document.querySelectorAll('.mobile-step');
    if (mobileSteps.length) {
      processTimeline.fromTo(mobileSteps, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.3 },
        "processSteps"
      );
    }
    
    masterTimeline.add(processTimeline, 0.2);

    // Section 3: User Connections (40-60% of scroll)
    const userA = connectionsRef.current?.querySelector('.user-a');
    const connectionPath = connectionsRef.current?.querySelector('.connection-path');
    const userB = connectionsRef.current?.querySelector('.user-b');
    const pathDesc = connectionsRef.current?.querySelector('.connection-desc');

    if (userA && connectionPath && userB && pathDesc) {
      connectionsTimeline.fromTo(userA, 
        { opacity: 0, x: -50 }, 
        { opacity: 1, x: 0, duration: 0.2 },
        "connections"
      );
      
      connectionsTimeline.fromTo(connectionPath, 
        { opacity: 0, scale: 0.8 }, 
        { opacity: 1, scale: 1, duration: 0.2 },
        "connections+=0.1"
      );
      
      connectionsTimeline.fromTo(userB, 
        { opacity: 0, x: 50 }, 
        { opacity: 1, x: 0, duration: 0.2 },
        "connections+=0.2"
      );
      
      connectionsTimeline.fromTo(pathDesc, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.2 },
        "connections+=0.3"
      );
    }
    
    masterTimeline.add(connectionsTimeline, 0.4);

    // Section 4: Benefits (60-80% of scroll)
    const benefits = benefitsRef.current?.querySelectorAll('.benefit-card');
    if (benefits && benefits.length) {
      benefitsTimeline.fromTo(benefits, 
        { opacity: 0, y: 30, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          stagger: 0.1, 
          duration: 0.4,
          ease: "back.out(1.2)"
        },
        "benefits"
      );
    }
    
    masterTimeline.add(benefitsTimeline, 0.6);

    // Independent animation for benefit cards when they come into view
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    });

    // Add one more timeline segment to allow scrolling to continue after all animations
    masterTimeline.to({}, { duration: 0.2 });

    return () => {
      // Clean up all ScrollTriggers when component unmounts
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Callback ref to collect benefit card refs
  const addToBenefitCardsRef = (el: HTMLDivElement) => {
    if (el && !benefitCardsRef.current.includes(el)) {
      benefitCardsRef.current.push(el);
    }
  };

  return (
    <section 
      id="how-it-works" 
      className="py-24 bg-black/50 relative overflow-hidden" 
      ref={sectionRef}
    >
      {/* Background elements - simplified to avoid conflicts with site background */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <ConnectionPath isAnimating={isInView} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div 
          ref={headerRef}
          className="text-center mb-16 opacity-0"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            How Real-Time Voice Works
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Instant voice communication over the internet, just like a walkie-talkie but worldwide
          </p>
        </div>

        {/* Process flow visualization */}
        <div className="relative mb-12 sm:mb-20" ref={processStepsRef}>
          {/* Mobile view - vertical process */}
          <div className="block sm:hidden">
            <div className="grid grid-cols-1 gap-6">
              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className="mobile-step opacity-0"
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
          
          {/* Desktop view - single line process with animations */}
          <div className="hidden sm:block relative">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between">
                {processSteps.map((step, index) => (
                  <React.Fragment key={index}>
                    <div
                      className="desktop-step flex flex-col items-center opacity-0"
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
                      <div className="flex-shrink-0 w-4 sm:w-6 step-arrow opacity-0">
                        <ConnectingArrow 
                          color={`var(--${step.color.replace('text-', '')})`} 
                          isAnimating={isInView} 
                        />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Real-time connection visualization */}
        <div
          ref={connectionsRef}
          className="mb-16 relative"
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-4 text-center">Real-Time Connection Between Users</h3>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-6">
              {/* User 1 */}
              <div className="flex flex-col items-center user-a opacity-0">
                <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-2 border border-blue-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="text-white font-medium">User A</p>
                <div className="mt-2">
                  <SoundWave isAnimating={isInView} color="text-blue-400" />
                </div>
              </div>
              
              {/* Connection path */}
              <div className="relative flex-grow h-20 connection-path opacity-0">
                <svg width="100%" height="100%" viewBox="0 0 300 60">
                  <path
                    d="M0,30 C50,10 100,50 150,30 C200,10 250,50 300,30"
                    stroke="url(#userConnectionGradient)"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="8 4"
                  >
                    <animate 
                      attributeName="stroke-dashoffset" 
                      from="100" 
                      to="0" 
                      dur="4s" 
                      repeatCount="indefinite" 
                    />
                  </path>
                  <defs>
                    <linearGradient id="userConnectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
                
                {/* Animated data packets */}
                <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2">
                  <motion.div
                    className="w-3 h-3 rounded-full bg-blue-500"
                    animate={{
                      opacity: [0, 1, 0],
                      x: [0, 300],
                      y: [0, -20, 0, 20, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                </div>
                
                <div className="absolute top-1/2 left-3/4 transform -translate-y-1/2">
                  <motion.div
                    className="w-3 h-3 rounded-full bg-pink-500"
                    animate={{
                      opacity: [0, 1, 0],
                      x: [0, -300],
                      y: [0, 20, 0, -20, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 1
                    }}
                  />
                </div>
              </div>
              
              {/* User 2 */}
              <div className="flex flex-col items-center user-b opacity-0">
                <div className="w-16 h-16 rounded-full bg-pink-500/20 flex items-center justify-center mb-2 border border-pink-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="text-white font-medium">User B</p>
                <div className="mt-2">
                  <SoundWave isAnimating={isInView} color="text-pink-400" />
                </div>
              </div>
            </div>
            
            <p className="text-gray-400 text-center mt-4 connection-desc opacity-0">
              Voice data travels instantly between users through secure internet connections, 
              allowing for real-time communication regardless of distance
            </p>
          </div>
        </div>
        
        {/* Key benefits - enhanced with motion animation fallbacks */}
        <div
          ref={benefitsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {[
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
          ].map((benefit, index) => (
            <motion.div 
              key={index}
              ref={addToBenefitCardsRef}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10 benefit-card"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: {
                  type: "spring", 
                  stiffness: 100, 
                  damping: 15,
                  delay: index * 0.1
                }
              }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <div className={`w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-${benefit.color}-500/20 flex items-center justify-center mb-3 sm:mb-4`}>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 sm:h-6 w-5 sm:w-6 text-${benefit.color}-400`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={benefit.icon} />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{benefit.title}</h3>
              <p className="text-sm sm:text-base text-gray-400">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Small indicator to show users to scroll */}
        <div className="text-center mt-8 text-gray-400 text-sm animate-bounce">
          <p>Scroll to explore</p>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto mt-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
