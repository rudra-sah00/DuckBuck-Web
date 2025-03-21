import { useEffect, useState } from 'react';
import Spline from '@splinetool/react-spline';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onLoadComplete: () => void;
}

export default function LoadingScreen({ onLoadComplete }: LoadingScreenProps) {
  const [isSplineLoaded, setIsSplineLoaded] = useState(false);
  const [splineError, setSplineError] = useState(false);

  useEffect(() => {
    const minLoadingTime = setTimeout(() => {
      if (isSplineLoaded || splineError) {
        onLoadComplete();
      }
    }, 2000);

    const fallbackTimer = setTimeout(() => {
      if (!isSplineLoaded) {
        setSplineError(true);
      }
    }, 5000);

    return () => {
      clearTimeout(minLoadingTime);
      clearTimeout(fallbackTimer);
    };
  }, [isSplineLoaded, splineError, onLoadComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black flex items-center justify-center"
      >
        <div className="w-full h-full max-w-3xl max-h-[80vh] relative">
          {!splineError && (
            <Spline
              scene="/scene.splinecode"
              onLoad={() => setIsSplineLoaded(true)}
              onError={() => setSplineError(true)}
            />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
