"use client";

import React, { useEffect, useRef, useMemo, memo, useCallback, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ExternalLink, Wifi, Users, Lock, UserCheck } from 'lucide-react';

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

// Memoized benefit item component with optimal performance
const BenefitItem = memo(({ item }: { item: string }) => (
  <div className="flex items-start mb-3 benefit-item">
    <div className="p-1 rounded-full bg-green-400/20 mr-3 flex-shrink-0 mt-0.5">
      <Check className="w-3 h-3 text-green-400" />
    </div>
    <p className="text-gray-300 text-sm">{item}</p>
  </div>
));

BenefitItem.displayName = 'BenefitItem';

// Memoized coming soon item with optimal performance
const ComingSoonItem = memo(({ item }: { item: string }) => (
  <div className="flex items-start mb-3">
    <div className="p-1 rounded-full bg-blue-400/20 mr-3 flex-shrink-0 mt-0.5">
      <ExternalLink className="w-3 h-3 text-blue-400" />
    </div>
    <p className="text-gray-400 text-sm">{item}</p>
  </div>
));

ComingSoonItem.displayName = 'ComingSoonItem';

// Optimized modal animations - reduced complexity
const modalVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { 
      duration: 0.2 
    } 
  },
  exit: { 
    opacity: 0,
    transition: { 
      duration: 0.15
    } 
  }
};

// Simplified content animations with fewer properties
const contentVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      when: "beforeChildren"
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.15 }
  }
};

// Memoized connectivity section component
const ConnectivitySection = memo(() => (
  <motion.div variants={itemVariants} className="flex flex-wrap items-center text-sm text-gray-400 mb-6 gap-4">
    <div className="flex items-center">
      <Wifi className="w-4 h-4 mr-1 text-blue-400" />
      <span>Internet-based</span>
    </div>
    <div className="flex items-center">
      <Users className="w-4 h-4 mr-1 text-purple-400" />
      <span>Friends only</span>
    </div>
    <div className="flex items-center">
      <Lock className="w-4 h-4 mr-1 text-green-400" />
      <span>End-to-end encrypted</span>
    </div>
  </motion.div>
));

ConnectivitySection.displayName = 'ConnectivitySection';

// Memoized modal content component to reduce re-renders
const ModalContent = memo(({ feature, onClose }: { 
  feature: FeatureModalProps['feature'], 
  onClose: () => void 
}) => {
  // Memoized benefits section
  const benefitsSection = useMemo(() => (
    feature.details?.benefits ? (
      <motion.div variants={itemVariants} className="mb-6">
        <h4 className="text-white text-sm font-semibold mb-3">Key Benefits</h4>
        <div>
          {feature.details.benefits.map((benefit, idx) => (
            <BenefitItem key={`benefit-${idx}`} item={benefit} />
          ))}
        </div>
      </motion.div>
    ) : null
  ), [feature.details?.benefits]);

  // Memoized coming soon section
  const comingSoonSection = useMemo(() => (
    feature.details?.comingSoon ? (
      <motion.div variants={itemVariants}>
        <h4 className="text-white text-sm font-semibold mb-3">Coming Soon</h4>
        <div>
          {feature.details.comingSoon.map((item, idx) => (
            <ComingSoonItem key={`soon-${idx}`} item={item} />
          ))}
        </div>
      </motion.div>
    ) : null
  ), [feature.details?.comingSoon]);

  return (
    <motion.div
      variants={contentVariants}
      initial="hidden"
      animate="visible"
      className="relative z-10"
    >
      {/* Header */}
      <motion.div 
        variants={itemVariants}
        className="flex items-center space-x-4 mb-5"
      >
        <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.gradient} relative feature-icon flex-shrink-0`}>
          {feature.icon}
        </div>
        <div>
          <h3 className={`text-xl font-bold ${feature.color}`}>{feature.title}</h3>
          <div className="flex items-center text-xs text-gray-400">
            <Wifi className="w-3 h-3 mr-1" aria-hidden="true" /> 
            Internet-based connectivity
          </div>
        </div>
      </motion.div>

      {/* Description */}
      <motion.p variants={itemVariants} className="text-gray-300 mb-6">
        {feature.description}
      </motion.p>
      
      {/* Connectivity indicators */}
      <ConnectivitySection />
      
      {/* Content columns for better layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Column 1 */}
        <motion.div variants={itemVariants}>
          {/* How it works section */}
          {feature.details?.howItWorks && (
            <div className="mb-6">
              <h4 className="text-white text-sm font-semibold mb-3">How It Works</h4>
              <p className="text-gray-300 text-sm bg-white/5 p-4 rounded-xl border border-white/5">
                {feature.details.howItWorks}
              </p>
            </div>
          )}
          
          {/* Coming Soon */}
          {feature.details?.comingSoon && (
            <div>
              <h4 className="text-white text-sm font-semibold mb-3">Coming Soon</h4>
              <div>
                {feature.details.comingSoon.map((item, idx) => (
                  <ComingSoonItem key={`soon-${idx}`} item={item} />
                ))}
              </div>
            </div>
          )}
        </motion.div>
        
        {/* Column 2 */}
        <motion.div variants={itemVariants}>
          {/* Benefits */}
          {feature.details?.benefits && (
            <div className="mb-6">
              <h4 className="text-white text-sm font-semibold mb-3">Key Benefits</h4>
              <div>
                {feature.details.benefits.map((benefit, idx) => (
                  <BenefitItem key={`benefit-${idx}`} item={benefit} />
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
      
      {/* Footer */}
      <motion.div 
        variants={itemVariants}
        className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center"
      >
        <div className="flex items-center text-gray-400 text-sm">
          <UserCheck className="w-4 h-4 mr-2" aria-hidden="true" />
          <span>Available on launch</span>
        </div>
        <motion.button 
          onClick={onClose}
          whileTap={{ scale: 0.95 }}
          className={`px-4 py-2 rounded-lg bg-gradient-to-r ${feature.gradient} text-white font-medium will-change-transform`}
        >
          Close
        </motion.button>
      </motion.div>
    </motion.div>
  );
});

ModalContent.displayName = 'ModalContent';

function FeatureModal({ isOpen, onClose, feature }: FeatureModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  
  // Prevent scrolling when modal is open - optimized with cleanup
  useEffect(() => {
    if (!isOpen) return;
    
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [isOpen]);
  
  // Handle escape key press with useCallback for better performance
  useEffect(() => {
    if (!isOpen) return;
    
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, [isOpen, onClose]);
  
  // Handle outside click with useCallback for better performance
  const handleBackdropClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }, [onClose]);

  // Early return if not open to avoid unnecessary rendering
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with optimized animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
            onClick={handleBackdropClick}
            data-testid="modal-backdrop"
          />

          {/* Modal container with optimized animation */}
          <motion.div
            ref={modalRef}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 flex items-center justify-center p-4 z-[101] sm:p-6 will-change-transform"
            data-testid="feature-modal"
          >
            <div className="relative rounded-2xl bg-black/90 border border-white/10 p-6 sm:p-8 shadow-2xl w-full max-w-4xl mx-auto will-change-transform">
              {/* Simplified background gradient */}
              <div 
                className="absolute inset-0 opacity-30 pointer-events-none rounded-2xl"
                style={{
                  background: `linear-gradient(to bottom right, ${feature.gradient.split('from-')[1].split('/')[0]}/10, ${feature.gradient.split('to-')[1].split('/')[0]}/10)`,
                  filter: 'blur(30px)'
                }}
                aria-hidden="true"
              />
              
              {/* Close button - accessible */}
              <motion.button
                onClick={onClose}
                whileTap={{ scale: 0.95 }}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors z-20 border border-white/20"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-white" />
              </motion.button>

              {/* Content with staggered animation */}
              <ModalContent feature={feature} onClose={onClose} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Use React.memo for the entire component
export default memo(FeatureModal);