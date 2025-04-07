"use client";

import React, { useState, useRef, useEffect, useCallback, memo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import privacyData from '@/data/privacy_policy.json';
import { ErrorBoundary } from 'react-error-boundary';
import dynamic from 'next/dynamic';
import { ChevronUp } from 'lucide-react';

// Define TypeScript interfaces for better type safety
interface PrivacySection {
  id: string;
  title: string;
  icon: string;
  content: string;
}

interface PrivacyData {
  sections: PrivacySection[];
}

// Type-safe JSON data
const typedPrivacyData = privacyData as PrivacyData;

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

// Memoized sidebar component to prevent unnecessary re-renders
const Sidebar = memo(({ 
  sections, 
  activeSection, 
  scrollToSection 
}: { 
  sections: PrivacySection[];
  activeSection: string;
  scrollToSection: (id: string) => void;
}) => (
  <div className="hidden lg:block sticky top-24 w-56 pr-6">
    <nav aria-label="Privacy Policy Navigation">
      <h2 className="text-indigo-400 font-semibold mb-4 text-sm uppercase tracking-wider">
        On this page
      </h2>
      <ul className="space-y-2">
        {sections.map((section) => (
          <li key={section.id}>
            <button
              onClick={() => scrollToSection(section.id)}
              className={`text-left w-full rounded py-2 px-3 text-sm transition-colors ${
                activeSection === section.id
                  ? 'bg-indigo-500/20 text-indigo-300 font-medium'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
              }`}
              aria-current={activeSection === section.id ? 'true' : 'false'}
            >
              {section.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  </div>
));

Sidebar.displayName = 'Sidebar';

// Memoized content section component
const ContentSection = memo(({ section }: { section: PrivacySection }) => (
  <section
    id={section.id}
    className="mb-10 pb-10 border-b border-gray-800/50 last:border-0"
    data-testid={`section-${section.id}`}
  >
    <h2 className="text-2xl font-bold text-white mb-4">
      {section.title}
    </h2>
    <div className="text-gray-300 space-y-4">
      {section.content.split('\n\n').map((paragraph, i) => (
        <React.Fragment key={`${section.id}-p-${i}`}>
          {paragraph.startsWith('•') ? (
            <ul className="list-disc pl-5 space-y-1 my-3">
              {paragraph.split('\n• ').filter(Boolean).map((item, j) => (
                <li key={`${section.id}-li-${j}`}>
                  {item.replace('• ', '')}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mb-3">
              {paragraph}
            </p>
          )}
        </React.Fragment>
      ))}
    </div>
  </section>
));

ContentSection.displayName = 'ContentSection';

// Dynamic import for the scroll to top button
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

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState<string>('introduction');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<{[key: string]: HTMLElement | null}>({});
  
  // Throttle scroll events for better performance
  const scrollThrottleRef = useRef<boolean>(false);
  
  // Memoize scroll handler for performance
  const highlightActiveSection = useCallback(() => {
    if (scrollThrottleRef.current) return;
    
    scrollThrottleRef.current = true;
    
    // Use requestAnimationFrame for better performance
    requestAnimationFrame(() => {
      const scrollPosition = window.scrollY + 150; // Offset for header
      
      // Check if we should show the scroll-to-top button
      setShowScrollTop(window.scrollY > 300);

      // Find the current active section
      for (const section of typedPrivacyData.sections) {
        const element = sectionRefs.current[section.id];
        
        if (!element) continue;
        
        const offsetTop = element.offsetTop;
        const offsetBottom = offsetTop + element.offsetHeight;
        
        if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
          setActiveSection(section.id);
          break;
        }
      }
      
      scrollThrottleRef.current = false;
    });
  }, []);
  
  // Initialize section refs and set up scroll listener
  useEffect(() => {
    // Initialize refs after mount
    typedPrivacyData.sections.forEach(section => {
      sectionRefs.current[section.id] = document.getElementById(section.id);
    });
    
    // Initial check for active section
    highlightActiveSection();
    
    // Add scroll event listener with passive flag for better performance
    window.addEventListener('scroll', highlightActiveSection, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', highlightActiveSection);
    };
  }, [highlightActiveSection]);
  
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
  
  // Memoized scroll to section function
  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const element = sectionRefs.current[sectionId];
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="min-h-screen pt-20 pb-24 bg-black relative"
      data-testid="privacy-policy-page"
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
            Privacy Policy
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            How we collect, use, and protect your information
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar with error boundary */}
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Sidebar 
              sections={typedPrivacyData.sections} 
              activeSection={activeSection} 
              scrollToSection={scrollToSection} 
            />
          </ErrorBoundary>
          
          {/* Main content with error boundary */}
          <div className="flex-1">
            <ErrorBoundary FallbackComponent={ErrorFallback}>
              {typedPrivacyData.sections.map((section) => (
                <ContentSection key={section.id} section={section} />
              ))}
              
              <div className="mt-10 p-6 rounded-xl bg-indigo-900/20 border border-indigo-800/30 text-center">
                <p className="text-gray-300">
                  By using DuckBuck, you agree to the collection and use of information in accordance with this Privacy Policy.
                </p>
                <p className="mt-2 text-gray-400 text-sm">
                  If you have any questions about our Privacy Policy, please <a 
                    href="mailto:help@duckbuck.app" 
                    className="text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    contact us
                  </a>.
                </p>
              </div>
            </ErrorBoundary>
          </div>
        </div>
      </div>
      
      {/* Scroll to top button */}
      <ScrollToTopButton show={showScrollTop} />
    </div>
  );
} 