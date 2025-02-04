import React, { useEffect, useState } from 'react';
import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';
import { Download, Globe, MessageCircle, Users } from 'lucide-react';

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

      {/* Bottom Content */}
      <div className="relative z-30 w-full bg-black/40 backdrop-blur-xl border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fadeIn animation-delay-400">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-purple-600/80 hover:bg-purple-600 text-white px-8 py-3 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/20 border border-purple-500/20"
            >
              <Download className="h-5 w-5 mr-2" />
              Download for iOS
              <span className="ml-2 bg-pink-500 text-white text-xs px-2 py-1 rounded">Coming Soon</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:shadow-lg hover:shadow-white/10 border border-white/10"
            >
              <Download className="h-5 w-5 mr-2" />
              Download for Android
              <span className="ml-2 bg-green-500 text-white text-xs px-2 py-1 rounded">Coming Soon</span>
            </motion.button>
          </div>
          
          <div className="mt-8 flex flex-wrap items-center justify-center gap-8 opacity-0 animate-fadeIn animation-delay-600">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="text-center flex flex-col items-center"
            >
              <Users className="h-8 w-8 text-blue-400 mb-2" />
              <div className="text-3xl font-bold text-white">0</div>
              <div className="text-gray-400">Active Users</div>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="text-center flex flex-col items-center"
            >
              <Globe className="h-8 w-8 text-green-400 mb-2" />
              <div className="text-3xl font-bold text-white">0</div>
              <div className="text-gray-400">Countries</div>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="text-center flex flex-col items-center"
            >
              <MessageCircle className="h-8 w-8 text-purple-400 mb-2" />
              <div className="text-3xl font-bold text-white">0</div>
              <div className="text-gray-400">Messages Sent</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}