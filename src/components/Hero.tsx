import React, { useEffect, useState } from 'react';
import Spline from '@splinetool/react-spline';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 700);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 700);
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const gradient = scrollY > 50 ? 'from-blue-300 to-white' : 'from-blue-500 to-gray-200';

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-16 overflow-hidden bg-black">
      <div className="relative flex-1 flex flex-col items-center justify-between py-10">
        {!isMobile ? (
          <div className="w-full max-w-[800px] h-[300px] relative z-20">
            <Spline scene="https://prod.spline.design/ezPlegSH30Yq07Lo/scene.splinecode" />
            <div className="absolute bottom-4 right-4 w-36 h-12 bg-black/100 rounded-lg"></div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-[800px] h-[300px] relative z-20 flex justify-center items-center"
          >
            <div className={`text-[27vw] font-bold text-transparent bg-clip-text bg-gradient-to-r ${gradient} mt-20`}>
              DUCK
            </div>
          </motion.div>
        )}

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 text-center my-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 opacity-0 animate-fadeIn">
            Connect Instantly,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              Speak Globally
            </span>
          </h1>

          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto opacity-0 animate-fadeIn animation-delay-200">
          Experience real-time voice messaging that keeps you connected. 
          Talk to anyone, anytime, instantly.
          </p>
        </div>

        {!isMobile ? (
          <div className="w-full max-w-[800px] h-[300px] relative z-20 -mt-5">
            <Spline scene="https://prod.spline.design/lK7Ka4ac6wJh2fY3/scene.splinecode" />
            <div className="absolute bottom-4 right-4 w-36 h-12 bg-black/100 rounded-lg"></div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-[800px] h-[300px] relative z-20 -mt-5 flex justify-center items-center"
          >
            <div className={`text-[27vw] font-bold text-transparent bg-clip-text bg-gradient-to-r ${gradient}`}>
              BUCK
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}