import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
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
  
  // Set up GSAP animations when modal opens
  useEffect(() => {
    if (!isOpen || !modalRef.current) return;
    
    const modal = modalRef.current;
    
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
    
    return () => {
      // Clean up event listeners
      benefitItems.forEach((item) => {
        item.removeEventListener('mouseenter', () => {});
        item.removeEventListener('mouseleave', () => {});
      });
    };
  }, [isOpen]);
  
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
            className="fixed inset-0 flex items-center justify-center p-4 z-50"
          >
            <div className="relative overflow-hidden rounded-2xl bg-black/90 border border-white/10 p-6 shadow-2xl w-full max-w-2xl mx-auto transform-gpu">
              {/* Animated background gradient */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${feature.color.replace('text-', 'var(--')})}, transparent 70%)`,
                  filter: 'blur(40px)'
                }}
              />
              
              {/* Close button with improved animation */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* Header with floating icon effect */}
              <div className="flex items-center space-x-4 mb-6 animate-in">
                <motion.div
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className={`feature-icon p-3 rounded-xl ${feature.gradient}`}
                >
                  {feature.icon}
                </motion.div>
                <h3 className={`text-2xl font-bold ${feature.color}`}>{feature.title}</h3>
              </div>

              {/* Content with staggered animations */}
              <div className="space-y-6">
                <motion.p
                  className="text-gray-300 text-lg animate-in"
                >
                  {feature.description}
                </motion.p>

                {feature.details && (
                  <>
                    {/* Benefits with improved styling */}
                    <motion.div className="animate-in">
                      <h4 className="text-xl font-semibold mb-3 text-white">Key Benefits</h4>
                      <ul className="space-y-2">
                        {feature.details.benefits.map((benefit, index) => (
                          <motion.li
                            key={index}
                            className="benefit-item flex items-center space-x-2 text-gray-300 p-2 rounded-lg transition-all duration-300"
                          >
                            <div className={`w-2 h-2 rounded-full ${feature.color} flex-shrink-0`} />
                            <span>{benefit}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>

                    {/* How it works with improved styling */}
                    <motion.div className="animate-in">
                      <h4 className="text-xl font-semibold mb-3 text-white">How It Works</h4>
                      <p className="text-gray-300 bg-white/5 p-4 rounded-lg">{feature.details.howItWorks}</p>
                    </motion.div>

                    {/* Coming Soon Features with improved styling */}
                    {feature.details.comingSoon && (
                      <motion.div
                        className="bg-gradient-to-r from-black/60 to-black/40 backdrop-blur-sm rounded-xl p-4 border border-white/10 animate-in"
                      >
                        <h4 className="text-xl font-semibold mb-3 text-white flex items-center">
                          <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
                          Coming Soon
                        </h4>
                        <ul className="space-y-2">
                          {feature.details.comingSoon.map((feature, index) => (
                            <motion.li
                              key={index}
                              className="flex items-center space-x-2 text-gray-300"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
                              <span>{feature}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </>
                )}
                
                {/* Call to action button */}
                <motion.div className="mt-6 text-center animate-in">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-6 py-2 rounded-full bg-gradient-to-r ${feature.gradient.replace('bg-', '')} text-white font-medium
                              shadow-lg border border-white/10`}
                  >
                    Try This Feature
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}