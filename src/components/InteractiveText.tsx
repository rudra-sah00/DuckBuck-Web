import React, { useState, useEffect } from 'react';
import { motion, useAnimationFrame, useMotionValue, useTransform, useAnimation, AnimatePresence } from 'framer-motion';

// Production-optimized letter component with advanced hover effects
export const InteractiveLetter = ({ 
  letter, 
  index, 
  totalLetters,
  isHovered, 
  isTapped, 
  onHover, 
  onTap, 
  onHoverEnd
}: { 
  letter: string, 
  index: number, 
  totalLetters: number,
  isHovered: boolean, 
  isTapped: boolean,
  onHover: (index: number) => void, 
  onTap: (index: number) => void,
  onHoverEnd: () => void
}) => {
  const controls = useAnimation();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-20, 20], [5, -5]);
  const rotateY = useTransform(mouseX, [-20, 20], [-5, 5]);
  const translateZ = useTransform(
    mouseX, 
    [-20, 0, 20], 
    [20, 0, 20]
  );
  
  // Staggered wave effect (automatically returns to original position)
  useEffect(() => {
    if (isHovered) {
      const delay = index * 0.05;
      
      controls.start({
        y: [0, -15, 0],
        scale: [1, 1.1, 1],
        transition: { 
          duration: 0.5,
          delay,
          ease: "easeInOut"
        }
      });
    }
  }, [isHovered, index, controls]);
  
  const handleHover = () => {
    onHover(index);
    
    // Apply individual letter effects
    controls.start({
      scale: 1.2,
      y: -10,
      transition: { duration: 0.2 }
    });
  };
  
  const handleHoverEnd = () => {
    onHoverEnd();
    
    // Reset this specific letter
    controls.start({
      scale: 1,
      y: 0,
      transition: { duration: 0.2 }
    });
  };
  
  const handleTap = () => {
    onTap(index);
    
    // Enhanced popping animation with 3D effects
    controls.start({
      scale: [1, 1.5, 0.9, 1.2, 1],
      rotate: [0, -10, 10, -5, 0],
      y: [0, -20, 0],
      transition: { duration: 0.5, ease: "backOut" }
    });
  };
  
  // Advanced dynamic gradient based on position and state
  const getBackground = () => {
    const position = index / totalLetters;
    
    if (isTapped) {
      return `linear-gradient(135deg, 
        hsl(${290 + position * 40}, 100%, 65%) 0%, 
        hsl(${330 + position * 40}, 100%, 75%) 100%)`;
    }
    
    if (isHovered) {
      return `linear-gradient(135deg, 
        hsl(${260 + position * 40}, 100%, 65%) 0%, 
        hsl(${290 + position * 40}, 100%, 75%) 100%)`;
    }
    
    return `linear-gradient(135deg, 
      hsl(${230 + position * 20}, 90%, 60%) 0%, 
      hsl(${260 + position * 20}, 90%, 65%) 100%)`;
  };
  
  return (
    <motion.div
      animate={controls}
      onHoverStart={handleHover}
      onHoverEnd={handleHoverEnd}
      onTap={handleTap}
      style={{ 
        rotateX,
        rotateY,
        translateZ,
        cursor: 'pointer',
        position: 'relative',
        display: 'inline-block',
        perspective: '1000px',
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
        willChange: 'transform, opacity'
      }}
      onMouseMove={(e) => {
        const bounds = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - bounds.left - bounds.width / 2);
        mouseY.set(e.clientY - bounds.top - bounds.height / 2);
      }}
      whileHover={{ 
        scale: [1, 1.1],
        z: 20,
        transition: { 
          scale: { duration: 0.2, ease: "easeOut" },
          z: { duration: 0.2, ease: "easeOut" }
        }
      }}
    >
      <motion.span
        style={{
          display: 'inline-block',
          fontSize: '7vw',
          fontWeight: 800,
          fontFamily: '"Inter", sans-serif',
          letterSpacing: '-0.02em',
          backgroundImage: getBackground(),
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          WebkitTextFillColor: 'transparent',
          textShadow: isHovered ? '0 0 15px rgba(255,255,255,0.5)' : 'none',
          filter: isHovered ? 'drop-shadow(0 0 10px rgba(123, 31, 162, 0.5))' : 'none',
          transition: 'all 0.3s ease',
          willChange: 'filter, text-shadow'
        }}
      >
        {letter}
      </motion.span>
      
      {/* Enhanced particle effects on tap */}
      <AnimatePresence>
        {isTapped && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 1,
              willChange: 'transform, opacity'
            }}
          >
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: 0, 
                  y: 0, 
                  opacity: 1,
                  scale: 1
                }}
                animate={{ 
                  x: (Math.random() - 0.5) * 150, 
                  y: (Math.random() - 0.5) * 150,
                  rotate: Math.random() * 360,
                  opacity: 0,
                  scale: Math.random() * 2 + 0.5
                }}
                transition={{ 
                  duration: Math.random() * 0.8 + 0.5,
                  ease: "easeOut"
                }}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: `${Math.random() * 8 + 4}px`,
                  height: `${Math.random() * 8 + 4}px`,
                  borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                  background: `hsl(${Math.random() * 60 + 280}, 100%, 65%)`,
                  boxShadow: '0 0 10px rgba(123, 31, 162, 0.8)',
                  willChange: 'transform, opacity'
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Light glow effect when hovered */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.5, scale: 1.5 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '150%',
              height: '150%',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%)',
              pointerEvents: 'none',
              zIndex: -1,
              mixBlendMode: 'plus-lighter',
              willChange: 'transform, opacity'
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Optimized flowing color text component with fixed gradient
export const FlowingColorText = ({ text, className, colorScheme = "default" }: { 
  text: string, 
  className?: string,
  colorScheme?: "default" | "voice" 
}) => {
  // Use fixed gradients instead of animated ones for performance and stability
  const getGradient = () => {
    if (colorScheme === "voice") {
      return `linear-gradient(90deg, 
        hsl(190, 100%, 65%), 
        hsl(220, 100%, 65%), 
        hsl(250, 100%, 65%))`;
    }
    
    // Default connect/speak gradient
    return `linear-gradient(90deg, 
      hsl(270, 100%, 65%), 
      hsl(300, 100%, 65%), 
      hsl(330, 100%, 70%))`;
  };
  
  return (
    <span 
      className={`${className || ''} inline-block relative overflow-hidden`}
      style={{ 
        backgroundImage: getGradient(),
        backgroundSize: '300% 100%',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        WebkitTextFillColor: 'transparent',
        willChange: 'filter',
        filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.15))'
      }}
    >
      {text}
    </span>
  );
};

// Scroll Down Indicator
const ScrollDownIndicator = () => {
  return (
    <motion.div 
      className="mt-8 flex flex-col items-center"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.5 }}
    >
      <p className="text-white/70 text-sm mb-2">Scroll to explore</p>
      <motion.div
        className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        initial={{ y: 0 }}
      >
        <motion.div
          className="w-1.5 h-1.5 bg-white/80 rounded-full mt-2"
          animate={{ 
            y: [0, 16, 0],
            opacity: [0.5, 1, 0.5] 
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 1.5, 
            ease: "easeInOut" 
          }}
        />
      </motion.div>
    </motion.div>
  );
};

// Enhanced Interactive DuckBuck logo component
export const InteractiveLogo = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tappedIndices, setTappedIndices] = useState<number[]>([]);
  const letters = "DUCKBUCK".split('');
  const totalLetters = letters.length;
  
  const handleHover = (index: number) => {
    setHoveredIndex(index);
  };
  
  const handleHoverEnd = () => {
    setHoveredIndex(null);
  };
  
  const handleTap = (index: number) => {
    setTappedIndices(prev => [...prev, index]);
    
    // Clear tapped state after animation
    setTimeout(() => {
      setTappedIndices(prev => prev.filter(i => i !== index));
    }, 500);
  };
  
  const containerVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };
  
  const wrapperVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };
  
  const letterVariants = {
    initial: { 
      y: 20, 
      opacity: 0,
      rotateX: 90
    },
    animate: { 
      y: 0, 
      opacity: 1,
      rotateX: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.215, 0.61, 0.355, 1]
      }
    }
  };
  
  return (
    <motion.div 
      className="py-8 text-center"
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      <motion.div 
        className="flex justify-center items-center space-x-2 md:space-x-4"
        variants={wrapperVariants}
      >
        {letters.map((letter, index) => (
          <motion.div key={index} variants={letterVariants}>
            <InteractiveLetter
              letter={letter}
              index={index}
              totalLetters={totalLetters}
              isHovered={hoveredIndex === index}
              isTapped={tappedIndices.includes(index)}
              onHover={handleHover}
              onHoverEnd={handleHoverEnd}
              onTap={handleTap}
            />
          </motion.div>
        ))}
      </motion.div>
      
      {/* Replace hint text with scroll indicator */}
      <ScrollDownIndicator />
    </motion.div>
  );
}; 