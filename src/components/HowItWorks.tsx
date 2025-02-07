import React from 'react';
import { Mic, MessageSquare, Share2, Radio, Users, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: <Mic className="h-8 w-8" />,
    title: "Record Voice Notes",
    description: "Capture your thoughts with crystal-clear voice messages anytime, anywhere",
    color: "text-blue-400"
  },
  {
    icon: <Radio className="h-8 w-8" />,
    title: "Live Voice Chat",
    description: "Instantly talk to friends with real-time voice transmission - just tap and speak",
    color: "text-purple-400"
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Group Communication",
    description: "Create voice groups and stay connected with multiple friends simultaneously",
    color: "text-pink-400"
  },
  {
    icon: <Phone className="h-8 w-8" />,
    title: "Direct Voice Connect",
    description: "Instantly reach friends with push-to-talk voice communication",
    color: "text-green-400"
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

const itemVariants = {
  hidden: { 
    opacity: 0,
    y: 20,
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

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Experience Seamless Voice Communication
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Connect with friends and family through instant voice communication and messaging
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
              <div className="relative p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10
                            transform transition-all duration-500 hover:bg-white/10
                            hover:-translate-y-2">
                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 rounded-xl bg-white/5 p-4
                                  transform-gpu group-hover:scale-110 group-hover:rotate-6 
                                  transition-transform duration-500 ${step.color}`}>
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className={`text-xl font-semibold mb-3 ${step.color}`}>
                  {step.title}
                </h3>
                <p className="text-gray-400">
                  {step.description}
                </p>

                {/* Connection Lines */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 left-[60%] w-[80%] h-[2px]">
                    <div className="absolute inset-0 bg-white/10"></div>
                    <motion.div 
                      className="absolute inset-0 bg-white/20"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.3 }}
                      style={{ transformOrigin: 'left' }}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full bg-white/10 text-white font-semibold
                     hover:bg-white/20 transform transition-all duration-300
                     border border-white/10"
          >
            Start Communicating Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
