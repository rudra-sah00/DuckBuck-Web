"use client";

import { useState, useEffect, ReactNode, memo } from "react";
import dynamic from "next/dynamic";

// Dynamically load InitialLoadingScreen with loading fallback
const InitialLoadingScreen = dynamic(
  () => import("./InitialLoadingScreen"),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 flex items-center justify-center bg-black z-50">
        <div className="w-12 h-12 border-4 border-gray-800 border-t-blue-500 rounded-full animate-spin" />
      </div>
    )
  }
);

interface ClientInitialLoaderProps {
  children: ReactNode;
}

function ClientInitialLoader({ children }: ClientInitialLoaderProps) {
  // Add hasMounted state to create a proper client/server boundary
  const [hasMounted, setHasMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // Initialize as false for server render

  // Only set loading state after component has mounted on client
  useEffect(() => {
    setHasMounted(true);
    setIsLoading(true);
    
    // Prevent scrolling when loading starts
    document.body.style.overflow = 'hidden';
    
    // Auto-fallback in case loading gets stuck
    const timeoutId = setTimeout(() => {
      setIsLoading(false);
      // Enable scrolling after timeout
      document.body.style.overflow = '';
    }, 5000); // 5-second safety timeout
    
    // Cleanup function to prevent memory leaks
    return () => {
      clearTimeout(timeoutId);
      // Ensure scrolling is restored if component unmounts
      document.body.style.overflow = '';
    };
  }, []);

  const handleLoadComplete = () => {
    setIsLoading(false);
    // Enable scrolling when load is complete
    setTimeout(() => {
      document.body.style.overflow = '';
    }, 300); // Small delay to ensure animations complete
  };

  // Return just children on server, full implementation on client
  // This ensures consistent rendering between server and client
  if (!hasMounted) {
    return <>{children}</>;
  }

  return (
    <>
      {isLoading && (
        <InitialLoadingScreen onLoadComplete={handleLoadComplete} />
      )}
      <div 
        style={{ 
          visibility: isLoading ? 'hidden' : 'visible',
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.3s ease-in-out'
        }}
      >
        {children}
      </div>
    </>
  );
}

export default memo(ClientInitialLoader);