"use client";

import { useEffect, useState, useRef } from 'react';
import * as rive from '@rive-app/canvas';
import Header from './Header';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const riveInstanceRef = useRef<any>(null);
  const [isMobile, setIsMobile] = useState(false);
  
  // Set initial dimensions and handle resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const newIsMobile = width < 768; // Standard mobile breakpoint
        
        setDimensions({ width, height });
        setIsMobile(newIsMobile);
        
        // Trigger state machine input if the instance exists and not on mobile
        if (riveInstanceRef.current && !newIsMobile) {
          try {
            const inputs = riveInstanceRef.current.stateMachineInputs('Main');
            if (inputs && inputs.length > 0) {
              // Find the correct input for switching between desktop and mobile
              const screenInput = inputs.find((input: any) => input.name === 'Screen');
              if (screenInput) {
                screenInput.value = newIsMobile ? 1 : 0;
              }
            }
          } catch (error) {
            console.error('Error updating Rive state:', error);
          }
        }
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    return () => {
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  useEffect(() => {
    let riveInstance: any;
    
    if (canvasRef.current && dimensions.width > 0 && dimensions.height > 0) {
      riveInstance = new rive.Rive({
        src: "./duckbuck.riv",
        canvas: canvasRef.current,
        autoplay: true,
        stateMachines: "Main",
        layout: new rive.Layout({
          fit: rive.Fit.Cover,
          alignment: rive.Alignment.Center
        }),
        onLoad: () => {
          if (riveInstance) {
            riveInstance.resizeDrawingSurfaceToCanvas();
            
            // Set initial state based on screen size
            try {
              const inputs = riveInstance.stateMachineInputs('Main');
              if (inputs && inputs.length > 0) {
                const screenInput = inputs.find((input: any) => input.name === 'Screen');
                if (screenInput) {
                  screenInput.value = isMobile ? 1 : 0;
                }
              }
              
              // Ensure animation is playable but doesn't capture all touch events
              if (isMobile) {
                // Allow animation to play but don't let it capture all touch events
                riveInstance.play();
              }
            } catch (error) {
              console.error('Error setting initial Rive state:', error);
            }
          }
        },
      });
      
      riveInstanceRef.current = riveInstance;
    }
    
    // Clean up when component unmounts
    return () => {
      if (riveInstance) {
        riveInstance.cleanup();
        riveInstanceRef.current = null;
      }
    };
  }, [dimensions.width, dimensions.height]);
  
  return (
    <section className="relative min-h-screen bg-black">
      {/* Positioned header */}
      <div className="absolute top-0 left-0 w-full z-10">
        <Header />
      </div>
      
      <div 
        ref={containerRef} 
        className="w-full h-screen"
        style={{ 
          position: 'relative',
          pointerEvents: isMobile ? 'none' : 'auto', // Disable pointer events on mobile to allow scrolling
        }}
      >
        <canvas 
          ref={canvasRef} 
          width={dimensions.width}
          height={dimensions.height}
          className="w-full h-full"
        />
      </div>
    </section>
  );
}