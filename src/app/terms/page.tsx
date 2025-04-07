"use client";

import React, { useState, useRef, useEffect, useCallback, memo } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import termsData from '@/data/terms_of_service.json';
import { ErrorBoundary } from 'react-error-boundary';
import dynamic from 'next/dynamic';
import { ChevronUp, ChevronDown } from 'lucide-react';

// Define TypeScript interfaces for better type safety
interface TermsSection {
  id: string;
  title: string;
  icon: string;
  content: string;
}

interface TermsData {
  sections: TermsSection[];
}

// Type-safe JSON data
const typedTermsData = termsData as TermsData;

// Error fallback component
const ErrorFallback = ({ error, resetErrorBoundary }: { 
  error: Error; 
  resetErrorBoundary: () => void 
}) => (
  <div className="rounded-xl bg-red-950/20 border border-red-500/50 p-4 text-center" role="alert">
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

// Memoized content component for terms section
const TermsAccordionItem = memo(({ 
  section, 
  isExpanded, 
  toggleSection 
}: { 
  section: TermsSection;
  isExpanded: boolean;
  toggleSection: (id: string) => void;
}) => {
  return (
    <div
      id={`section-${section.id}`}
      className="bg-gray-900/40 backdrop-blur-sm rounded-xl border border-gray-800/50 overflow-hidden"
      data-testid={`accordion-item-${section.id}`}
    >
      <button
        onClick={() => toggleSection(section.id)}
        className={`w-full p-6 flex items-center justify-between text-left transition-colors ${
          isExpanded ? 'bg-indigo-900/30 border-b border-gray-800/80' : 'hover:bg-white/5'
        }`}
        aria-expanded={isExpanded}
        aria-controls={`content-${section.id}`}
      >
        <div className="flex items-center gap-4">
          <h2 className={`text-xl font-semibold ${isExpanded ? 'text-white' : 'text-gray-300'}`}>
            {section.title}
          </h2>
        </div>
        
        {isExpanded ? (
          <ChevronUp className={`w-6 h-6 text-indigo-300 transition-transform`} />
        ) : (
          <ChevronDown className={`w-6 h-6 text-gray-400 transition-transform`} />
        )}
      </button>
      
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={`content-${section.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-4 text-gray-300 prose prose-invert max-w-none">
              {section.content.split('\n\n').map((paragraph, i) => (
                <React.Fragment key={`${section.id}-p-${i}`}>
                  {paragraph.startsWith('•') ? (
                    <ul className="list-disc pl-5 space-y-1 my-3">
                      {paragraph.split('\n• ').filter(Boolean).map((item, j) => (
                        <li key={`${section.id}-li-${j}`}>{item.replace('• ', '')}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mb-3">{paragraph}</p>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

TermsAccordionItem.displayName = 'TermsAccordionItem';

// Dynamic import for the scroll to top button to reduce initial bundle size
const ScrollToTopButton = dynamic(() => Promise.resolve(({ show }: { show: boolean }) => (
  <motion.button
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
    exit={{ opacity: 0, y: 10 }}
    className="fixed bottom-8 right-8 p-3 rounded-full bg-indigo-500 text-white shadow-lg hover:bg-indigo-600 transition-colors z-50"
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    aria-label="Scroll to top"
    data-testid="scroll-top-button"
    style={{ display: show ? 'block' : 'none' }}
  >
    <ChevronUp size={20} />
  </motion.button>
)), { ssr: false });

export default function TermsOfService() {
  const [expandedSection, setExpandedSection] = useState<string | null>('introduction');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<{[key: string]: HTMLElement | null}>({});
  
  // Throttle scroll events for better performance
  const scrollThrottleRef = useRef<boolean>(false);
  
  // Check scroll position for showing the scroll-to-top button
  const handleScroll = useCallback(() => {
    if (scrollThrottleRef.current) return;
    
    scrollThrottleRef.current = true;
    
    // Use requestAnimationFrame for better performance
    requestAnimationFrame(() => {
      setShowScrollTop(window.scrollY > 300);
      scrollThrottleRef.current = false;
    });
  }, []);
  
  // Initialize section refs
  useEffect(() => {
    // Initialize refs after mount
    typedTermsData.sections.forEach(section => {
      sectionRefs.current[section.id] = document.getElementById(`section-${section.id}`);
    });
    
    // Add scroll event listener with passive flag for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Expand the first section by default and scroll to it
    if (expandedSection === 'introduction' && sectionRefs.current['introduction']) {
      const element = sectionRefs.current['introduction'];
      if (element) {
        // Using a small timeout to ensure the DOM is fully rendered
        setTimeout(() => {
          window.scrollTo({
            top: element.offsetTop - 100,
            behavior: 'auto'
          });
        }, 100);
      }
    }
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);
  
  // Scroll animation with framer-motion
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // Memoize the gradient transform for better performance
  const backgroundGradient = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(124, 58, 237, 0.1) 100%)",
      "linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)",
      "linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(79, 70, 229, 0.1) 100%)"
    ]
  );
  
  // Memoized toggle section function
  const toggleSection = useCallback((sectionId: string) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
    
    // Scroll to section with requestAnimationFrame for better performance
    requestAnimationFrame(() => {
      const element = sectionRefs.current[sectionId];
      if (element) {
        window.scrollTo({
          top: element.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    });
  }, [expandedSection]);

  return (
    <div 
      ref={containerRef} 
      className="min-h-screen pt-20 pb-24 bg-black relative"
      data-testid="terms-of-service-page"
    >
      {/* Gradient background */}
      <motion.div 
        className="fixed inset-0 z-0 pointer-events-none"
        style={{ background: backgroundGradient }}
        aria-hidden="true"
      />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            The rules and guidelines for using DuckBuck
          </p>
        </div>
        
        {/* Accordion style sections with error boundary */}
        <ErrorBoundary FallbackComponent={ErrorFallback}>
          <div className="space-y-4" role="region" aria-label="Terms of Service sections">
            {typedTermsData.sections.map((section) => (
              <TermsAccordionItem
                key={section.id}
                section={section}
                isExpanded={expandedSection === section.id}
                toggleSection={toggleSection}
              />
            ))}
          </div>
          
          <div className="mt-10 p-6 rounded-xl bg-indigo-900/20 border border-indigo-800/30 text-center">
            <p className="text-gray-300">
              By using DuckBuck, you confirm that you have read, understood, and agreed to these Terms of Service.
            </p>
            <p className="mt-2 text-gray-400 text-sm">
              Last updated: 7 April 2025 - For questions about our Terms, please <a 
                href="mailto:help@duckbuck.app" 
                className="text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                contact us
              </a>.
            </p>
          </div>
        </ErrorBoundary>
      </div>
      
      {/* Scroll to top button */}
      <ScrollToTopButton show={showScrollTop} />
    </div>
  );
} 