import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { X, Check, ExternalLink, Wifi, Users, Lock, UserCheck } from 'lucide-react';
import gsap from 'gsap';

interface FeatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: {
    icon: React.ReactNode;
    title: string;
    description: string;
    color: string;
    gradient: string;
    details?: {
      benefits: string[];
      howItWorks: string;
      comingSoon?: string[];
    };
  };
}

export default function FeatureModal({ isOpen, onClose, feature }: FeatureModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  
  // Mouse movement effect for modal
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 200 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);
  
  // Set up GSAP animations when modal opens
  useEffect(() => {
    if (!isOpen || !modalRef.current) return;
    
    const modal = modalRef.current;
    
    // Handle mouse move for interactive gradient
    const handleMouseMove = (e: MouseEvent) => {
      const rect = modal.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    // Create a staggered entrance animation for content elements
    gsap.fromTo(
      modal.querySelectorAll('.animate-in'),
      { 
        y: 20, 
        opacity: 0,
      },
      { 
        y: 0, 
        opacity: 1,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
        clearProps: "transform"
      }
    );
    
    // Create floating animations for the icon
    gsap.to(
      modal.querySelector('.feature-icon'),
      {
        y: -10,
        rotation: 5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      }
    );
    
    // Create a subtle hover effect for benefit items
    const benefitItems = modal.querySelectorAll('.benefit-item');
    benefitItems.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        gsap.to(item, {
          x: 5,
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          duration: 0.3
        });
      });
      
      item.addEventListener('mouseleave', () => {
        gsap.to(item, {
          x: 0,
          backgroundColor: 'transparent',
          duration: 0.3
        });
      });
    });
    
    // Animated ripple effect for the internet connectivity visualization
    const connIcon = modal.querySelector('.connectivity-icon');
    if (connIcon) {
      gsap.to(connIcon, {
        scale: 1.2,
        opacity: 0.7,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }
    
    return () => {
      // Clean up event listeners
      window.removeEventListener('mousemove', handleMouseMove);
      benefitItems.forEach((item) => {
        item.removeEventListener('mouseenter', () => {});
        item.removeEventListener('mouseleave', () => {});
      });
    };
  }, [isOpen]);
  
  // Convert color classes to actual CSS variables for gradients
  const getColorValue = (colorClass: string) => {
    return colorClass.replace('text-', 'var(--color-');
  };
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with improved blur effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
            onClick={onClose}
          />

          {/* Modal with 3D perspective effect */}
          <motion.div
            ref={modalRef}
            initial={{ scale: 0.8, opacity: 0, y: 50, rotateX: -25 }}
            animate={{
              scale: 1,
              opacity: 1,
              y: 0,
              rotateX: 0,
              transition: {
                type: "spring",
                damping: 25,
                stiffness: 350,
                mass: 1.5,
                duration: 0.8
              }
            }}
            exit={{
              scale: 0.9,
              opacity: 0,
              y: -50,
              rotateX: 25,
              transition: { 
                type: "spring",
                damping: 20,
                duration: 0.5 
              }
            }}
            style={{
              perspective: "1500px",
              transformStyle: "preserve-3d"
            }}
            className="fixed inset-0 flex items-center justify-center p-4 z-50 overflow-hidden"
          >
            <div className="relative overflow-hidden rounded-2xl bg-black/90 border border-white/10 p-5 shadow-2xl w-full max-w-lg mx-auto transform-gpu">
              {/* Enhanced Interactive background gradient that follows mouse */}
              <motion.div 
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at ${x.get()}px ${y.get()}px, ${getColorValue(feature.color)})} 0%, transparent 70%), 
                               linear-gradient(to bottom right, ${feature.gradient.replace('from-', 'var(--').replace('to-', 'var(--').replace('/20', '/10')})`,
                  filter: 'blur(30px)'
                }}
              />
              
              {/* Animated connectivity patterns */}
              <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-[300px] h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `-100px`,
                      rotate: `${Math.random() * 20 - 10}deg`,
                    }}
                    animate={{
                      x: ['-100%', '200%'],
                    }}
                    transition={{
                      duration: Math.random() * 5 + 8,
                      repeat: Infinity,
                      ease: "linear",
                      delay: Math.random() * 5
                    }}
                  />
                ))}
              </div>
              
              {/* More visible close button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors z-20 border border-white/20"
              >
                <X className="w-5 h-5 text-white" />
              </motion.button>

              {/* Header with floating icon effect */}
              <div className="flex items-center space-x-4 mb-5 animate-in">
                <motion.div
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className={`feature-icon p-3 rounded-xl ${feature.gradient} relative`}
                >
                  {feature.icon}
                  
                  {/* Animated ring pulse effect */}
                  <motion.div
                    className="absolute inset-0 rounded-xl border-2"
                    style={{ borderColor: getColorValue(feature.color) }}
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0, 0.5]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </motion.div>
                <div>
                  <h3 className={`text-xl font-bold ${feature.color}`}>{feature.title}</h3>
                  <div className="flex items-center text-xs text-gray-400">
                    <Wifi className="w-3 h-3 mr-1" /> Internet-based connectivity
                  </div>
                </div>
              </div>

              {/* Content with staggered animations and scrolling */}
              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 hide-scrollbar">
                <motion.p
                  className="text-gray-300 text-base animate-in"
                >
                  {feature.description}
                </motion.p>

                {/* Internet connectivity visualization with friends focus */}
                <motion.div 
                  className="animate-in bg-black/60 rounded-lg p-3 border border-[#3366FF]/20 relative overflow-hidden"
                >
                  <div className="flex items-center mb-2">
                    <UserCheck className="w-4 h-4 mr-2 text-[#3366FF]" />
                    <h4 className="text-sm font-semibold text-white">Friends-Only Communication</h4>
                  </div>
                  <div className="flex items-center justify-center py-3 relative">
                    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
                      <Users className="w-4 h-4 text-[#3366FF]" />
                    </div>
                    
                    {/* Animated connections */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div 
                        key={i}
                        className="connectivity-icon absolute w-8 h-8 rounded-full border border-[#3366FF]/30"
                        animate={{
                          scale: [1, 1.8],
                          opacity: [0.7, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.6,
                          ease: "linear"
                        }}
                      />
                    ))}
                    
                    <motion.div 
                      className="absolute left-[60%] w-24 h-[2px]"
                      style={{
                        background: "linear-gradient(to right, #3366FF, transparent)"
                      }}
                    />
                    
                    <div className="absolute right-[10%] w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        {feature.icon}
                      </motion.div>
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs">Connect only with approved contacts over secure internet channels</p>
                </motion.div>

                {feature.details && (
                  <>
                    {/* Benefits with improved styling */}
                    <motion.div className="animate-in">
                      <h4 className="text-lg font-semibold mb-2 text-white">Key Benefits</h4>
                      <ul className="space-y-1">
                        {feature.details.benefits.map((benefit, index) => (
                          <motion.li
                            key={index}
                            className="benefit-item flex items-center space-x-2 text-gray-300 p-1.5 rounded-lg transition-all duration-300 text-sm"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <Check className={`w-4 h-4 ${feature.color} flex-shrink-0`} />
                            <span>{benefit}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>

                    {/* How it works with improved styling */}
                    <motion.div className="animate-in">
                      <h4 className="text-lg font-semibold mb-2 text-white">How It Works</h4>
                      <p className="text-gray-300 text-sm bg-white/5 p-3 rounded-lg">{feature.details.howItWorks}</p>
                    </motion.div>

                    {/* Coming Soon Features with improved styling */}
                    {feature.details.comingSoon && (
                      <motion.div
                        className="bg-gradient-to-r from-black/60 to-black/40 backdrop-blur-sm rounded-lg p-3 border border-white/10 animate-in"
                      >
                        <h4 className="text-lg font-semibold mb-2 text-white flex items-center">
                          <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
                          Coming Soon
                        </h4>
                        <ul className="space-y-1">
                          {feature.details.comingSoon.map((feature, index) => (
                            <motion.li
                              key={index}
                              className="flex items-center space-x-2 text-gray-300 text-sm"
                              whileHover={{ x: 5 }}
                            >
                              <ExternalLink className="w-3 h-3 text-gray-400" />
                              <span>{feature}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </>
                )}
              </div>
              
              {/* Enhanced privacy notice */}
              <motion.div
                className="mt-4 pt-3 border-t border-white/10 text-xs text-gray-400 animate-in flex items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <Lock className="w-3 h-3 mr-1 text-[#3366FF]" />
                No location data collected. Communications occur only between trusted contacts over secure internet channels.
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}