import { useEffect, useState } from 'react';
import Spline from '@splinetool/react-spline';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onLoadComplete: () => void;
}

export default function LoadingScreen({ onLoadComplete }: LoadingScreenProps) {
  const [isSplineLoaded, setIsSplineLoaded] = useState(false);

  useEffect(() => {
    // Simulate minimum loading time
    const minLoadingTime = setTimeout(() => {
      if (isSplineLoaded) {
        onLoadComplete();
      }
    }, 2000); // Minimum 2 seconds of loading screen

    return () => clearTimeout(minLoadingTime);
  }, [isSplineLoaded, onLoadComplete]);

  function onSplineLoad() {
    setIsSplineLoaded(true);
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black flex items-center justify-center"
      >
        <div className="w-full h-full max-w-3xl max-h-[80vh] relative">
          <Spline
            scene="/assets/scene.splinecode"
            onLoad={onSplineLoad}
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="text-white text-xl font-medium">Loading DuckBuck</div>
              <div className="flex gap-2">
                <motion.div
                  className="w-3 h-3 rounded-full bg-purple-500"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: 0,
                  }}
                />
                <motion.div
                  className="w-3 h-3 rounded-full bg-purple-500"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: 0.2,
                  }}
                />
                <motion.div
                  className="w-3 h-3 rounded-full bg-purple-500"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: 0.4,
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
