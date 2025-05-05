"use client";

import React, { useState, useEffect, useCallback, memo, useMemo } from 'react';
import { motion, AnimatePresence, LazyMotion, domAnimation } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import versionsData from '@/data/versions.json';
import { ChevronDown, Calendar, Check, Clock, AlertTriangle, ExternalLink } from 'lucide-react';
import { ErrorBoundary } from 'react-error-boundary';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';

// Define TypeScript interfaces for better type safety
interface VersionDetail {
  features: string[];
  improvements: string[];
  bugFixes: string[];
}

interface Version {
  name: string;
  status: 'completed' | 'in-progress' | 'planned';
  phase: string;
  changes: string[];
  startDate: string;
  completionDate?: string;
  estimatedCompletion?: string;
  progress: number;
  details?: VersionDetail;
}

interface CurrentStatus {
  phase: string;
  status: 'completed' | 'in-progress' | 'planned';
  lastUpdated: string;
}

interface VersionsData {
  currentStatus: CurrentStatus;
  versions: Version[];
}

// Type-safe JSON data
const typedVersionsData = versionsData as VersionsData;

// Format date from ISO string to readable format
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Error fallback component
const ErrorFallback = ({ error, resetErrorBoundary }: { 
  error: Error; 
  resetErrorBoundary: () => void 
}) => (
  <div className="rounded-xl bg-red-950/20 border border-red-500/50 p-6 text-center" role="alert">
    <div className="text-lg font-semibold text-white mb-2">Something went wrong</div>
    <p className="text-gray-300 text-sm mb-3">We couldn't load this component properly</p>
    <button 
      onClick={resetErrorBoundary}
      className="px-4 py-2 bg-red-600/30 hover:bg-red-600/50 rounded-lg text-white transition-colors"
      data-testid="reset-error-btn"
    >
      Try again
    </button>
  </div>
);

// Memoized status indicator component
const StatusIndicator = memo(({ status }: { status: string }) => {
  switch (status) {
    case 'completed':
      return (
        <div className="flex items-center text-green-400 text-sm gap-1" role="status" aria-label="Status: Completed">
          <Check size={14} aria-hidden="true" />
          <span>Completed</span>
        </div>
      );
    case 'in-progress':
      return (
        <div className="flex items-center text-blue-400 text-sm gap-1" role="status" aria-label="Status: In Progress">
          <Clock size={14} className="animate-pulse" aria-hidden="true" />
          <span>In Progress</span>
        </div>
      );
    default:
      return (
        <div className="flex items-center text-yellow-400 text-sm gap-1" role="status" aria-label="Status: Planned">
          <AlertTriangle size={14} aria-hidden="true" />
          <span>Planned</span>
        </div>
      );
  }
});

StatusIndicator.displayName = 'StatusIndicator';

// Memoized version details component
const VersionDetailSection = memo(({ title, icon, items }: { 
  title: string; 
  icon: React.ReactNode; 
  items: string[] 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="bg-white/5 rounded-lg p-4"
  >
    <h5 className="text-white font-medium mb-3 flex items-center gap-2">
      {icon}
      {title}
    </h5>
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={`${title}-item-${i}`} className="text-gray-400 text-sm">
          {item}
        </li>
      ))}
    </ul>
  </motion.div>
));

VersionDetailSection.displayName = 'VersionDetailSection';

// Page transition variants
const pageTransitionVariants = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: "easeIn"
    }
  }
};

// Main component
export default function Versions() {
  const [expandedVersion, setExpandedVersion] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const router = useRouter();

  // Handle navigation with transition
  const handleNavigation = useCallback((e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setIsNavigating(true);
    router.push(path);
  }, [router]);

  // Memoized toggle function
  const toggleVersion = useCallback((versionName: string) => {
    setExpandedVersion(prev => prev === versionName ? null : versionName);
  }, []);

  // Set loaded state after mount
  useEffect(() => {
    // Using requestAnimationFrame to optimize animation timing
    requestAnimationFrame(() => {
      setIsLoaded(true);
    });
    
    // Expand the first version by default if it's in progress
    if (typedVersionsData.versions[0].status === 'in-progress') {
      setExpandedVersion(typedVersionsData.versions[0].name);
    }
  }, []);

  // Memoized version item component - moved inside the main component
  const VersionItem = memo(({ 
    version, 
    isExpanded, 
    index 
  }: { 
    version: Version; 
    isExpanded: boolean; 
    index: number;
  }) => {
    // Memoize formatDate calls to avoid recalculation
    const formattedStartDate = useMemo(() => formatDate(version.startDate), [version.startDate]);
    const formattedCompletionDate = useMemo(() => 
      version.completionDate ? formatDate(version.completionDate) : null
    , [version.completionDate]);
    const formattedEstimatedCompletion = useMemo(() => 
      version.estimatedCompletion ? formatDate(version.estimatedCompletion) : null
    , [version.estimatedCompletion]);

    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
        transition={{ duration: 0.4, delay: 0.1 + (index * 0.05) }}
        className={`border ${
          version.status === 'in-progress' 
            ? 'border-blue-500/30 bg-blue-900/10' 
            : 'border-gray-800 bg-gray-900/30'
        } rounded-xl overflow-hidden`}
      >
        <motion.button
          onClick={() => toggleVersion(version.name)}
          className="w-full p-5 flex flex-col md:flex-row md:items-center text-left"
          whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.03)" }}
          aria-expanded={isExpanded}
          aria-controls={`version-details-${version.name}`}
        >
          <div className="flex-grow">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold text-white">{version.name}</h3>
              <StatusIndicator status={version.status} />
            </div>
            <p className="text-gray-400 text-sm mt-1">Phase: {version.phase}</p>
          </div>
          
          <div className="mt-3 md:mt-0 flex flex-col md:items-end gap-2">
            <div className="text-gray-500 text-sm flex items-center gap-1">
              <Calendar size={14} aria-hidden="true" />
              <span>
                {version.status === 'completed' 
                  ? `Completed: ${formattedCompletionDate}` 
                  : `Started: ${formattedStartDate}`}
              </span>
            </div>
            
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="ml-2 text-gray-400"
              aria-hidden="true"
            >
              <ChevronDown />
            </motion.div>
          </div>
        </motion.button>
        
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={`version-details-${version.name}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 border-t border-gray-800 pt-4">
                {/* Main changes */}
                <div className="mb-4">
                  <h4 className="text-white font-medium mb-2">Changes</h4>
                  <ul className="space-y-1" aria-label={`Changes in ${version.name}`}>
                    {version.changes.map((change, i) => (
                      <li key={`change-${i}`} className="text-gray-400 text-sm flex items-start gap-2">
                        <span className="text-blue-400 text-lg leading-none" aria-hidden="true">•</span>
                        <span>{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Timeline */}
                <div className="flex items-center gap-4 mb-6" role="presentation">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs text-gray-500">Started</span>
                    <span className="text-sm text-white">{formattedStartDate}</span>
                  </div>
                  
                  <div className="flex-grow h-1 bg-gray-800 rounded-full overflow-hidden">
                    {version.progress && (
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${version.progress}%` }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                        className={`h-full ${
                          version.status === 'completed' 
                            ? 'bg-green-500' 
                            : 'bg-blue-500'
                        }`}
                        aria-label={`Progress: ${version.progress}%`}
                        role="progressbar"
                        aria-valuenow={version.progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      />
                    )}
                  </div>
                  
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs text-gray-500">
                      {version.status === 'completed' ? 'Completed' : 'Estimated'}
                    </span>
                    <span className="text-sm text-white">
                      {version.status === 'completed'
                        ? formattedCompletionDate
                        : formattedEstimatedCompletion}
                    </span>
                  </div>
                </div>
                
                {/* Details grid for features, improvements and bugfixes */}
                {version.details && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <VersionDetailSection
                      title="Features"
                      icon={<ExternalLink size={14} className="text-blue-400" aria-hidden="true" />}
                      items={version.details.features}
                    />
                    
                    <VersionDetailSection
                      title="Improvements"
                      icon={<Check size={14} className="text-green-400" aria-hidden="true" />}
                      items={version.details.improvements}
                    />
                    
                    <VersionDetailSection
                      title="Bug Fixes"
                      icon={<AlertTriangle size={14} className="text-yellow-400" aria-hidden="true" />}
                      items={version.details.bugFixes}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  });

  VersionItem.displayName = 'VersionItem';

  // Current Status Section Component
  const CurrentStatusSection = () => {
    const formattedLastUpdated = formatDate(typedVersionsData.currentStatus.lastUpdated);
    
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.95 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-2xl p-6 border border-white/10 mb-12"
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Development Status
        </h1>
        <p className="text-gray-400 mb-4">
          Current phase: <span className="text-white font-medium">{typedVersionsData.currentStatus.phase}</span>
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex items-center gap-4">
            <StatusIndicator status={typedVersionsData.currentStatus.status} />
            <div className="text-gray-500 text-sm flex items-center gap-1">
              <Calendar size={14} aria-hidden="true" />
              <span>Last updated: {formattedLastUpdated}</span>
            </div>
          </div>
          
          {/* Progress bar for the current in-progress version */}
          {typedVersionsData.versions[0].status === 'in-progress' && (
            <div className="w-full md:w-1/2">
              <div className="flex justify-between mb-1 text-xs">
                <span className="text-gray-400">Progress</span>
                <span className="text-white">{typedVersionsData.versions[0].progress}%</span>
              </div>
              <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${typedVersionsData.versions[0].progress}%` }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                  role="progressbar"
                  aria-valuenow={typedVersionsData.versions[0].progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Current version progress: ${typedVersionsData.versions[0].progress}%`}
                />
              </div>
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <LazyMotion features={domAnimation}>
      <motion.div
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageTransitionVariants}
        className="min-h-screen bg-black text-white"
      >
        <Header />
        
        <AnimatePresence mode="wait">
          {isNavigating && (
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </AnimatePresence>

        {/* Added pt-24 to ensure content starts below the fixed header */}
        <main className="container mx-auto px-4 py-8 pt-24 md:pt-28">
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            {/* Current Status Section */}
            <CurrentStatusSection />
            
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 10 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-2xl font-bold mb-6 text-white"
            >
              Version History
            </motion.h2>
            
            <div className="space-y-4">
              {typedVersionsData.versions.map((version, index) => (
                <VersionItem
                  key={version.name}
                  version={version}
                  isExpanded={expandedVersion === version.name}
                  index={index}
                />
              ))}
            </div>
          </ErrorBoundary>
        </main>
        
        <Footer />
      </motion.div>
    </LazyMotion>
  );
}