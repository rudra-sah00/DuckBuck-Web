"use client";

import { useState, useEffect, ReactNode, memo } from "react";
import dynamic from "next/dynamic";

// Dynamically load InitialLoadingScreen with loading fallback
const InitialLoadingScreen = dynamic(
  () => import("./InitialLoadingScreen"),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 flex items-center justify-center bg-black">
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
    
    // Auto-fallback in case loading gets stuck
    const timeoutId = setTimeout(() => {
      setIsLoading(false);
    }, 5000); // 5-second safety timeout
    
    // Cleanup function to prevent memory leaks
    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const handleLoadComplete = () => {
    setIsLoading(false);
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