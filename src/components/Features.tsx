import React from 'react';
import { Globe, Zap, Shield, Mic } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Globe className="h-8 w-8" />,
    title: "Global Reach",
    description: "Connect with users worldwide through instant voice messaging.",
    color: "text-blue-400"
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: "Real-time Connection",
    description: "Experience lightning-fast message delivery with minimal latency.",
    color: "text-yellow-400"
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Secure Communication",
    description: "End-to-end encryption ensures your messages stay private.",
    color: "text-green-400"
  },
  {
    icon: <Mic className="h-8 w-8" />,
    title: "Crystal Clear Audio",
    description: "High-definition voice quality for perfect clarity.",
    color: "text-purple-400"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0,
    y: 50,
    scale: 0.95
  },
  visible: { 
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12
    }
  }
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why Choose DuckBuck?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Experience the future of voice messaging with our cutting-edge features
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="group"
              variants={cardVariants}
            >
              <motion.div 
                className="relative h-full p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm
                         transform-gpu transition-all duration-500 hover:-translate-y-2"
                whileHover={{ scale: 1.02 }}
              >
                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 rounded-xl bg-white/5 p-4
                                transform-gpu group-hover:scale-110 group-hover:rotate-6 
                                transition-transform duration-500 ${feature.color}`}>
                    {feature.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className={`text-xl font-semibold mb-3 ${feature.color}`}>
                  {feature.title}
                </h3>
                <p className="text-gray-400 mb-4">
                  {feature.description}
                </p>

                {/* Learn More Button */}
                <motion.button
                  className={`flex items-center text-sm text-gray-400 hover:text-white 
                           group/btn transition-colors duration-300`}
                  whileHover={{ x: 5 }}
                >
                  Learn more 
                  <span className="ml-2 transform group-hover/btn:translate-x-1 transition-transform">
                    →
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}