import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Timer, Check, ArrowUp, GitBranch, X, ChevronRight, Calendar, Code } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring, useScroll } from 'framer-motion';
import versionData from '../versions.json';

interface VersionDetails {
  name: string;
  status: string;
  progress: number;
  startDate: string;
  completionDate?: string;
  changes: string[];
  details?: {
    features: string[];
    bugFixes: string[];
    improvements: string[];
  };
}

const formatDate = (dateString: string) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(dateString));
};

const ProgressIndicator: React.FC<{ progress: number }> = ({ progress }) => (
  <motion.div 
    className="relative h-full w-1.5 bg-gray-800 rounded-full overflow-hidden"
    initial={{ height: 0 }}
    animate={{ height: '100%' }}
    transition={{ duration: 0.5, delay: 0.2 }}
  >
    <motion.div
      className="absolute bottom-0 w-full bg-gradient-to-t from-[#3366FF] to-[#00D4FF]
                 after:absolute after:inset-0 after:bg-gradient-to-t 
                 after:from-transparent after:via-white/20 after:to-transparent"
      initial={{ height: 0 }}
      animate={{ height: `${progress}%` }}
      transition={{ duration: 1, delay: 0.5 }}
      whileInView={{ 
        filter: [
          'brightness(1)',
          'brightness(1.5)',
          'brightness(1)'
        ]
      }}
      viewport={{ once: false }}
      transition={{
        opacity: { duration: 0.8 },
        filter: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
    />
  </motion.div>
);

const StatusBadge: React.FC<{ status: string }> = ({ status }) => (
  <motion.div 
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ type: "spring", stiffness: 200, damping: 15 }}
    className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm
                ${status === 'completed' 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-blue-500/20 text-[#00D4FF]'}`}
  >
    {status === 'completed' ? 
      <Check className="w-4 h-4" /> : 
      <motion.div
        animate={{ 
          rotate: [0, 360],
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <Timer className="w-4 h-4" />
      </motion.div>
    }
    <span>{status === 'completed' ? 'Completed' : 'In Progress'}</span>
  </motion.div>
);

const VersionDetailsModal: React.FC<{ version: VersionDetails; onClose: () => void }> = ({ version, onClose }) => {
  // Mouse movement effect for modal background
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 200 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!modalRef.current) return;
      const rect = modalRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    // Prevent scrolling when modal is open
    document.body.style.overflow = 'hidden';
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      // Re-enable scrolling when modal is closed
      document.body.style.overflow = 'auto';
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        ref={modalRef}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-gray-900/80 rounded-2xl max-w-2xl w-full p-6 border border-[#3366FF]/30
                  backdrop-blur-sm shadow-xl relative overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Animated Background Gradient */}
        <motion.div 
          className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden"
          style={{
            background: `radial-gradient(circle at ${x.get()}px ${y.get()}px, rgba(51, 102, 255, 0.8) 0%, rgba(0, 212, 255, 0.4) 40%, transparent 70%)`,
          }}
        />

        {/* Close button - Improved visibility */}
        <motion.button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-800/80 border border-[#3366FF]/30 
                     hover:bg-[#3366FF]/20 transition-colors z-20 flex items-center justify-center"
          whileHover={{ rotate: 90, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          <X className="w-5 h-5 text-white" />
        </motion.button>

        {/* Version header */}
        <div className="mb-6 relative z-10">
          <motion.h3 
            className="text-2xl font-bold text-white mb-2 bg-gradient-to-r from-[#3366FF] to-[#00D4FF] 
                       bg-clip-text text-transparent"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            {version.name}
          </motion.h3>
          <div className="flex items-center gap-4">
            <StatusBadge status={version.status} />
            <div className="flex items-center gap-2 text-gray-400">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(version.startDate)}</span>
            </div>
          </div>
        </div>

        {/* Version details - add max height and scrolling to modal content if needed */}
        <div className="space-y-6 relative z-10 max-h-[60vh] overflow-y-auto pr-2">
          {version.details?.features && (
            <div>
              <h4 className="text-lg font-semibold text-[#00D4FF] mb-3">New Features</h4>
              <div className="space-y-2">
                {version.details.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5, backgroundColor: "rgba(51, 102, 255, 0.1)" }}
                    className="flex items-start gap-3 text-gray-300 p-2 rounded-lg transition-colors"
                  >
                    <Code className="w-4 h-4 mt-1 text-[#3366FF]" />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {version.details?.improvements && (
            <div>
              <h4 className="text-lg font-semibold text-[#00D4FF] mb-3">Improvements</h4>
              <div className="space-y-2">
                {version.details.improvements.map((improvement, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5, backgroundColor: "rgba(51, 102, 255, 0.1)" }}
                    className="flex items-start gap-3 text-gray-300 p-2 rounded-lg transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 mt-1 text-[#3366FF]" />
                    <span>{improvement}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {version.details?.bugFixes && (
            <div>
              <h4 className="text-lg font-semibold text-[#00D4FF] mb-3">Bug Fixes</h4>
              <div className="space-y-2">
                {version.details.bugFixes.map((fix, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5, backgroundColor: "rgba(0, 171, 85, 0.1)" }}
                    className="flex items-start gap-3 text-gray-300 p-2 rounded-lg transition-colors"
                  >
                    <Check className="w-4 h-4 mt-1 text-green-400" />
                    <span>{fix}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const VersionCard: React.FC<{ version: VersionDetails; isFirst: boolean; index: number }> = ({ version, isFirst, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Animation variants for staggered reveals
  const cardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: (i: number) => ({ 
      opacity: 1, 
      x: 0,
      transition: { 
        delay: i * 0.2,
        duration: 0.5,
        type: "spring",
        stiffness: 100
      }
    })
  };

  return (
    <>
      <div className="flex gap-6 relative">
        {/* Progress bar */}
        <div className="absolute left-[15px] top-0 bottom-0 w-1.5">
          <ProgressIndicator progress={version.progress} />
        </div>
        
        {/* Version content */}
        <div className="relative z-10">
          <motion.div
            whileHover={{ scale: 1.2, rotate: isFirst ? 360 : 0 }}
            transition={{ 
              type: "spring",
              stiffness: 260,
              damping: 20
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center
                      ${isFirst ? 'bg-gradient-to-r from-[#3366FF] to-[#00D4FF]' : 'bg-gray-800'}
                      shadow-lg ${isFirst ? 'shadow-[#3366FF]/20' : ''} transition-all duration-300`}
          >
            <GitBranch className={`w-4 h-4 ${isFirst ? 'text-white' : 'text-gray-400'}`} />
          </motion.div>
        </div>
        
        <motion.div 
          className="flex-1 mb-10"
          custom={index}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={cardVariants}
        >
          <motion.button
            onClick={() => setIsOpen(true)}
            className="w-full text-left"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <motion.div 
              className="group p-6 rounded-xl bg-gray-800/50 backdrop-blur-sm
                         border border-[#3366FF]/20
                         transition-all duration-300
                         hover:shadow-lg hover:shadow-[#3366FF]/20
                         hover:bg-gray-800/70
                         hover:border-[#3366FF]/30 relative overflow-hidden"
              whileHover="hover"
            >
              {/* Hover effect glow */}
              <motion.div 
                className="absolute inset-0 opacity-0 bg-gradient-to-r from-[#3366FF]/5 to-[#00D4FF]/5"
                variants={{
                  hover: { 
                    opacity: 0.5,
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                  }
                }}
                transition={{
                  backgroundPosition: {
                    duration: 3,
                    ease: "easeInOut",
                    repeat: Infinity
                  }
                }}
              />

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white group-hover:text-[#00D4FF]
                           transition-colors duration-300">
                  {version.name}
                </h3>
                <StatusBadge status={version.status} />
              </div>
              
              <p className="text-gray-400 mb-4">
                {version.status === 'completed' 
                  ? `Completed on ${formatDate(version.completionDate!)}`
                  : `Started on ${formatDate(version.startDate)}`}
              </p>
              
              <div className="space-y-2">
                {version.changes.map((change, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-gray-300 group"
                  >
                    <motion.div 
                      className="w-1 h-1 rounded-full bg-[#00D4FF]"
                      variants={{
                        hover: { scale: [1, 1.5, 1], backgroundColor: ['#00D4FF', '#3366FF', '#00D4FF'] }
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <span className="group-hover:text-white transition-colors">{change}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.button>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <VersionDetailsModal 
            version={version} 
            onClose={() => setIsOpen(false)} 
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default function Version() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  return (
    <>
      <Helmet>
        <title>Development Timeline - DuckBuck</title>
        <meta
          name="description"
          content="Explore the development timeline of DuckBuck, with updates on new versions, features, and progress."
        />
      </Helmet>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-black pt-20 pb-16 relative overflow-hidden"
      >
        {/* Scroll Progress Bar */}
        <motion.div 
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3366FF] to-[#00D4FF] z-50"
          style={{ scaleX, transformOrigin: "0%" }}
        />

        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            className="absolute -top-1/2 left-1/2 w-[1000px] h-[1000px] bg-[#3366FF]/5 rounded-full 
                       blur-3xl transform -translate-x-1/2"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ 
              duration: 10, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-1/4 right-1/4 w-[800px] h-[800px] bg-[#00D4FF]/5 rounded-full 
                       blur-3xl"
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ 
              duration: 8, 
              delay: 1,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-[#3366FF]/5 rounded-full 
                       blur-3xl"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ 
              duration: 12, 
              delay: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="max-w-3xl mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div 
            className="text-center mb-12"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1 
              className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#3366FF] to-[#00D4FF] 
                         bg-clip-text text-transparent relative inline-block"
              animate={{ 
                backgroundPosition: ['0% center', '100% center', '0% center'],
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Development Timeline
              <motion.span 
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#3366FF] to-[#00D4FF]"
                animate={{ 
                  scaleX: [0, 1, 0],
                  opacity: [0, 1, 0],
                  left: ['0%', '0%', '100%'],
                }}
                transition={{ 
                  duration: 8, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.h1>
            <motion.div 
              className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-[#3366FF]/10 
                        border border-[#3366FF]/20"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(51, 102, 255, 0.4)' }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                }}
                transition={{ 
                  duration: 8, 
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Timer className="w-5 h-5 text-[#00D4FF]" />
              </motion.div>
              <motion.span 
                className="text-[#00D4FF]"
                animate={{ 
                  color: ['#00D4FF', '#3366FF', '#00D4FF']
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Development Status: {versionData.currentStatus.phase}
              </motion.span>
              <span className="text-sm text-gray-400">
                (Updated: {formatDate(versionData.currentStatus.lastUpdated)})
              </span>
            </motion.div>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {versionData.versions.map((version, index) => (
              <VersionCard 
                key={version.name} 
                version={version as VersionDetails} 
                isFirst={index === 0}
                index={index}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
}
