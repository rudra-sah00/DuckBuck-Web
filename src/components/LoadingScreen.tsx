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
    }, 8000);

    const fallbackTimer = setTimeout(() => {
      if (!isSplineLoaded) {
        setSplineError(true);
      }
    }, 10000);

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
        transition={{ duration: 0.8 }}
        className="fixed inset-0 z-50 bg-black"
      >
        {!splineError && (
          <Spline
            scene="/scene.splinecode"
            onLoad={() => setIsSplineLoaded(true)}
            onError={() => setSplineError(true)}
            style={{ width: '100vw', height: '100vh' }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
