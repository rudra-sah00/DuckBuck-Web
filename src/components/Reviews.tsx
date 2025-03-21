import { motion } from 'framer-motion';

export default function Reviews() {
  const handleRedirect = () => {
    // Redirect to external review site
    window.open('https://g.page/r/CZrXWd-o-ADEEB0/review', '_blank');
  };

  return (
    <section id="reviews" className="py-24">
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
        >
          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-6"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ backgroundSize: "200% 100%" }}
          >
            Share Your Experience
          </motion.h2>
          <motion.p 
            className="text-gray-400 text-xl md:text-2xl max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Let us know what you think about DuckBuck
          </motion.p>
        </motion.div>

        {/* Redirect Button */}
        <div className="max-w-2xl mx-auto mb-12 relative z-50">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleRedirect}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white 
                     flex items-center justify-center space-x-3 transform-gpu transition-all duration-300
                     hover:shadow-lg hover:shadow-purple-500/25 relative group isolate"
            style={{ zIndex: 50 }}
          >
            <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity"></div>
            <span>Share Your Review</span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}