import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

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
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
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
            <div className={`relative overflow-hidden rounded-2xl bg-black/90 border border-white/10 p-6 shadow-2xl w-full max-w-2xl mx-auto transform-gpu`}>
              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* Header */}
              <div className="flex items-center space-x-4 mb-6">
                <motion.div
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className={`p-3 rounded-xl ${feature.gradient}`}
                >
                  {feature.icon}
                </motion.div>
                <h3 className={`text-2xl font-bold ${feature.color}`}>{feature.title}</h3>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-gray-300 text-lg"
                >
                  {feature.description}
                </motion.p>

                {feature.details && (
                  <>
                    {/* Benefits */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h4 className="text-xl font-semibold mb-3 text-white">Key Benefits</h4>
                      <ul className="space-y-2">
                        {feature.details.benefits.map((benefit, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + index * 0.1 }}
                            className="flex items-center space-x-2 text-gray-300"
                          >
                            <div className={`w-2 h-2 rounded-full ${feature.color}`} />
                            <span>{benefit}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>

                    {/* How it works */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <h4 className="text-xl font-semibold mb-3 text-white">How It Works</h4>
                      <p className="text-gray-300">{feature.details.howItWorks}</p>
                    </motion.div>

                    {/* Coming Soon Features */}
                    {feature.details.comingSoon && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="bg-white/5 rounded-xl p-4"
                      >
                        <h4 className="text-xl font-semibold mb-3 text-white">Coming Soon</h4>
                        <ul className="space-y-2">
                          {feature.details.comingSoon.map((feature, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.7 + index * 0.1 }}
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
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}