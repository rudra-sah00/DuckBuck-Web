import React from 'react';
import { Globe, Zap, Shield, Mic } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Globe className="h-8 w-8" />,
    title: "Global Reach",
    description: "Connect with users worldwide through instant voice messaging."
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: "Real-time Connection",
    description: "Experience lightning-fast message delivery with minimal latency."
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Secure Communication",
    description: "End-to-end encryption ensures your messages stay private."
  },
  {
    icon: <Mic className="h-8 w-8" />,
    title: "Crystal Clear Audio",
    description: "High-definition voice quality for perfect clarity."
  }
];

const fadeInVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why Choose DuckBuck?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Experience the future of voice messaging with our cutting-edge features
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-transparent border border-purple-900/20 backdrop-blur-sm"
              variants={fadeInVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="text-purple-500 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}