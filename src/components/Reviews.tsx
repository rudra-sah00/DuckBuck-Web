"use client";

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import * as rive from '@rive-app/canvas';

export default function Reviews() {
  const riveCanvasRef = useRef<HTMLCanvasElement>(null);
  const riveInstanceRef = useRef<any>(null);

  // Initialize Rive animation
  useEffect(() => {
    if (!riveCanvasRef.current) return;

    const riveInstance = new rive.Rive({
      src: "/showcase.riv", // Use absolute path for public assets
      canvas: riveCanvasRef.current,
      autoplay: true,
      stateMachines: "Card_Hover",
      onLoad: () => {
        if (riveInstance) {
          riveInstance.resizeDrawingSurfaceToCanvas();
        }
      },
    });

    riveInstanceRef.current = riveInstance;

    return () => {
      if (riveInstance) {
        riveInstance.cleanup();
      }
    };
  }, []);

  // Handle hover events for the Rive animation
  const handleHoverStart = () => {
    if (riveInstanceRef.current) {
      try {
        const inputs = riveInstanceRef.current.stateMachineInputs("Card_Hover");
        const hoverInput = inputs.find((input: any) => input.name === "Hover");
        if (hoverInput) {
          hoverInput.value = true;
        }
      } catch (error) {
        console.error("Error handling hover:", error);
      }
    }
  };

  const handleHoverEnd = () => {
    if (riveInstanceRef.current) {
      try {
        const inputs = riveInstanceRef.current.stateMachineInputs("Card_Hover");
        const hoverInput = inputs.find((input: any) => input.name === "Hover");
        if (hoverInput) {
          hoverInput.value = false;
        }
      } catch (error) {
        console.error("Error handling hover end:", error);
      }
    }
  };

  // Redirect to Play Store review page
  const handleRedirect = () => {
    window.open('https://play.google.com/store/apps/details?id=com.duckbuck.app', '_blank');
  };

  return (
    <section id="reviews" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          {/* Rive animation card - centered with flex container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10 flex justify-center items-center"
          >
            <div 
              className="w-full max-w-[600px] h-[380px] rounded-xl overflow-hidden cursor-pointer"
              onMouseEnter={handleHoverStart}
              onMouseLeave={handleHoverEnd}
            >
              <canvas 
                ref={riveCanvasRef} 
                width="400" 
                height="280" 
                className="w-full h-full"
              />
            </div>
          </motion.div>

          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Share Your Review
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 flex justify-center"
          >
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 25px rgba(79, 70, 229, 0.6)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRedirect}
              className="px-12 py-5 w-full max-w-md rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 text-white 
                       font-medium text-lg flex items-center justify-center space-x-3"
            >
              <span>Write a Review</span>
              <ExternalLink className="h-5 w-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}