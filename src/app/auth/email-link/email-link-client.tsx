'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

// Loading component to show while suspense is resolving
function EmailLinkLoading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-4">
      <img src="/app_logo.png" alt="DuckBuck Logo" className="w-20 h-20 mb-6" />
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Loading...</h1>
        <div className="relative h-2 w-64 bg-gray-700 rounded-full overflow-hidden">
          <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-purple-500 animate-pulse rounded-full w-full"></div>
        </div>
      </div>
    </div>
  );
}

// This component safely uses useSearchParams inside suspense boundary
function EmailLinkContent() {
  const searchParams = useSearchParams();
  const [redirecting, setRedirecting] = useState(false);
  const [redirectFailed, setRedirectFailed] = useState(false);

  useEffect(() => {
    // Extract the oobCode and any other parameters from the URL
    const oobCode = searchParams.get('oobCode');
    const mode = searchParams.get('mode');
    const apiKey = searchParams.get('apiKey');
    const continueUrl = searchParams.get('continueUrl');
    
    if (!oobCode) {
      setRedirectFailed(true);
      return;
    }

    // Construct the deep link URL
    let deepLink = `duckbuck://emailSignIn?oobCode=${oobCode}`;
    if (mode) deepLink += `&mode=${mode}`;
    if (apiKey) deepLink += `&apiKey=${apiKey}`;
    if (continueUrl) deepLink += `&continueUrl=${encodeURIComponent(continueUrl)}`;

    // Attempt to redirect to the app
    setRedirecting(true);
    
    // Create a timeout to detect if the redirect failed
    const redirectTimeout = setTimeout(() => {
      setRedirectFailed(true);
    }, 2000);
    
    // Attempt to redirect to the app
    window.location.href = deepLink;
    
    return () => {
      clearTimeout(redirectTimeout);
    };
  }, [searchParams]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-4">
      <img src="/app_logo.png" alt="DuckBuck Logo" className="w-20 h-20 mb-6" />
      
      {redirectFailed ? (
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Unable to Open App</h1>
          <p className="mb-6">It seems you don't have the DuckBuck app installed or the redirect failed.</p>
          
          <div className="space-y-4">
            <a 
              href="https://apps.apple.com/app/duckbuck"
              className="block w-full py-3 px-4 bg-white text-black rounded-lg text-center font-medium"
              target="_blank" 
              rel="noopener noreferrer"
            >
              Download on App Store
            </a>
            <a 
              href="https://play.google.com/store/apps/details?id=com.duckbuck.app"
              className="block w-full py-3 px-4 bg-white text-black rounded-lg text-center font-medium"
              target="_blank" 
              rel="noopener noreferrer"
            >
              Get on Google Play
            </a>
            
            <button
              onClick={() => window.location.href = 'duckbuck://'}
              className="block w-full py-3 px-4 bg-gray-700 text-white rounded-lg text-center font-medium mt-4"
            >
              Try Opening App Again
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Redirecting to DuckBuck...</h1>
          <div className="relative h-2 w-64 bg-gray-700 rounded-full overflow-hidden">
            <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-purple-500 animate-pulse rounded-full w-full"></div>
          </div>
          <p className="mt-6 text-gray-400">If you're not redirected automatically, click the button below:</p>
          <button
            onClick={() => window.location.href = 'duckbuck://'}
            className="mt-4 py-3 px-6 bg-white text-black rounded-lg font-medium"
          >
            Open DuckBuck App
          </button>
        </div>
      )}
    </div>
  );
}

// Main component that wraps the content in a suspense boundary
export default function EmailLinkHandlerClient() {
  return (
    <Suspense fallback={<EmailLinkLoading />}>
      <EmailLinkContent />
    </Suspense>
  );
}