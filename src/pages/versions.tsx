import React, { useState } from 'react';
<<<<<<< HEAD
import { Helmet } from 'react-helmet-async';
=======
import { Helmet } from 'react-helmet';
>>>>>>> origin/main
import { Timer, Check, ArrowUp, GitBranch, X, ChevronRight, Calendar, Code } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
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
                 after:from-transparent after:via-white/20 after:to-transparent
                 after:animate-pulse"
      initial={{ height: 0 }}
      animate={{ height: `${progress}%` }}
      transition={{ duration: 1, delay: 0.5 }}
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
                  : 'bg-blue-500/20 text-[#00D4FF] animate-pulse'}`}
  >
    {status === 'completed' ? <Check className="w-4 h-4" /> : <Timer className="w-4 h-4" />}
    <span>{status === 'completed' ? 'Completed' : 'In Progress'}</span>
  </motion.div>
);

const VersionDetailsModal: React.FC<{ version: VersionDetails; onClose: () => void }> = ({ version, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      className="bg-gray-900/90 rounded-2xl max-w-2xl w-full p-6 border border-[#3366FF]/20
                backdrop-blur-sm shadow-xl relative"
      onClick={e => e.stopPropagation()}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/5 transition-colors"
      >
        <X className="w-5 h-5 text-gray-400" />
      </button>

      {/* Version header */}
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-2 bg-gradient-to-r from-[#3366FF] to-[#00D4FF] 
                     bg-clip-text text-transparent">
          {version.name}
        </h3>
        <div className="flex items-center gap-4">
          <StatusBadge status={version.status} />
          <div className="flex items-center gap-2 text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(version.startDate)}</span>
          </div>
        </div>
      </div>

      {/* Version details */}
      <div className="space-y-6">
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
                  className="flex items-start gap-3 text-gray-300"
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
                  className="flex items-start gap-3 text-gray-300"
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
                  className="flex items-start gap-3 text-gray-300"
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

const VersionCard: React.FC<{ version: VersionDetails; isFirst: boolean }> = ({ version, isFirst }) => {
  const [isOpen, setIsOpen] = useState(false);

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
            whileHover={{ scale: 1.1 }}
            className={`w-8 h-8 rounded-full flex items-center justify-center
                      ${isFirst ? 'bg-[#3366FF]' : 'bg-gray-800'}
                      transition-all duration-300`}
          >
            <GitBranch className={`w-4 h-4 ${isFirst ? 'text-white' : 'text-gray-400'}`} />
          </motion.div>
        </div>
        
        <motion.div 
          className="flex-1 mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.button
            onClick={() => setIsOpen(true)}
            className="w-full text-left"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <div className="group p-6 rounded-xl bg-gray-800/50 backdrop-blur-sm
                         border border-[#3366FF]/10
                         transition-all duration-300
                         hover:shadow-lg hover:shadow-[#3366FF]/10
                         hover:bg-gray-800/70
                         hover:border-[#3366FF]/20">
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
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <div className="w-1 h-1 rounded-full bg-[#00D4FF]" />
                    <span>{change}</span>
                  </motion.div>
                ))}
              </div>
            </div>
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
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-1/2 left-1/2 w-[1000px] h-[1000px] bg-[#3366FF]/5 rounded-full 
                       blur-3xl transform -translate-x-1/2 animate-pulse"></div>
          <div className="absolute top-1/4 right-1/4 w-[800px] h-[800px] bg-[#00D4FF]/5 rounded-full 
                       blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-3xl mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div 
            className="text-center mb-12"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#3366FF] to-[#00D4FF] 
                         bg-clip-text text-transparent">
              Development Timeline
            </h1>
            <motion.div 
              className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-[#3366FF]/10 
                        border border-[#3366FF]/20"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Timer className="w-5 h-5 text-[#00D4FF] animate-pulse" />
              <span className="text-[#00D4FF]">
                Development Status: {versionData.currentStatus.phase}
              </span>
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
              />
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
}
