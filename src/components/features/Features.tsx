import React, { useState, useEffect } from 'react';
import { Radio, Mic, Users, Waves, MessageSquare, Lock } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FeatureModal from './FeatureModal';
import { AnimatePresence } from 'framer-motion';

const features = [
  {
    icon: <Radio className="h-10 w-10" />,
    title: "Instant Voice Connect",
    description: "Connect instantly with anyone, anywhere - just like a modern walkie-talkie over the internet",
    color: "text-cyan-400",
    gradient: "from-cyan-500/20 to-blue-500/20",
    details: {
      benefits: [
        "Zero latency voice transmission",
        "Global connectivity without borders",
        "Push-to-talk simplicity",
        "Crystal clear audio quality"
      ],
      howItWorks: "Simply press and hold to talk, release to listen. Our advanced voice codec ensures pristine audio quality while minimizing data usage. Connect with friends or join public channels to meet new people.",
      comingSoon: [
        "Voice effects and filters",
        "Channel categories and tags",
        "Custom push-to-talk shortcuts"
      ]
    }
  },
  {
    icon: <Waves className="h-10 w-10" />,
    title: "Live Voice Streaming",
    description: "Stream your voice in real-time to friends or discover new connections anonymously",
    color: "text-purple-400",
    gradient: "from-purple-500/20 to-pink-500/20",
    details: {
      benefits: [
        "Real-time voice broadcasting",
        "Anonymous mode for privacy",
        "Listener interaction features",
        "Custom stream rooms"
      ],
      howItWorks: "Create your own voice stream or join existing ones. Interact with listeners through reactions and text chat. Enable anonymous mode to protect your identity while still engaging with the community.",
      comingSoon: [
        "Stream scheduling",
        "Voice stream recordings",
        "Co-streaming with friends"
      ]
    }
  },
  {
    icon: <MessageSquare className="h-10 w-10" />,
    title: "Voice Notes",
    description: "Share voice messages that friends can listen to anytime, perfect for different time zones",
    color: "text-green-400",
    gradient: "from-green-500/20 to-emerald-500/20",
    details: {
      benefits: [
        "Asynchronous communication",
        "Message threading support",
        "Playback speed control",
        "Voice transcription"
      ],
      howItWorks: "Record and send voice notes that can be played at any time. Perfect for async communication across time zones. Includes features like playback speed control and optional text transcription.",
      comingSoon: [
        "Smart voice organization",
        "Collaborative voice threads",
        "Advanced audio editing"
      ]
    }
  },
  {
    icon: <Lock className="h-10 w-10" />,
    title: "Private & Secure",
    description: "End-to-end encrypted voice communication for complete privacy and security",
    color: "text-amber-400",
    gradient: "from-amber-500/20 to-orange-500/20",
    details: {
      benefits: [
        "End-to-end encryption",
        "Self-destructing messages",
        "Secure key exchange",
        "Privacy controls"
      ],
      howItWorks: "All voice communications are protected with state-of-the-art end-to-end encryption. Your privacy is our priority, with features like self-destructing messages and granular privacy controls.",
      comingSoon: [
        "Biometric authentication",
        "Encrypted cloud backup",
        "Security audit logs"
      ]
    }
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
  const [selectedFeature, setSelectedFeature] = useState<(typeof features)[0] | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.98]);

  // Handle feature selection with the card index
  const handleFeatureSelect = (feature: typeof features[0], index: number) => {
    setSelectedFeature(feature);
    setSelectedIndex(index);
  };
  
  // Reset selection when modal is closed
  const handleCloseModal = () => {
    setSelectedFeature(null);
    setSelectedIndex(null);
  };

  return (
    <section id="features" className="py-24 bg-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-black pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 bg-gradient-to-r from-cyan-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
            Next-Gen Voice Communication
          </h2>
          <p className="text-gray-400 text-xl md:text-2xl max-w-3xl mx-auto">
            Experience the future of voice messaging with our innovative walkie-talkie platform
          </p>
        </motion.div>

        <motion.div 
          style={{ y, scale }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className={`group cursor-pointer ${selectedIndex === index ? 'ring-2 ring-offset-2 ring-offset-black' : ''}`}
              variants={cardVariants}
              onClick={() => handleFeatureSelect(feature, index)}
              whileHover={{ 
                scale: 1.02,
                y: -8
              }}
              animate={selectedIndex === index ? {
                scale: [1, 1.05, 1],
                transition: { duration: 0.5 }
              } : {}}
            >
              <motion.div 
                className="relative h-full p-8 rounded-2xl border border-white/10 backdrop-blur-sm
                         transform-gpu transition-all duration-500 overflow-hidden bg-black"
                whileHover={{ scale: 1.02 }}
              >
                {/* Animated Background with improved gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Icon Container with Pulse Effect */}
                <div className="relative mb-6">
                  <div className={`relative w-20 h-20 rounded-xl bg-white/5 p-4
                                transform-gpu group-hover:scale-110 group-hover:rotate-6 
                                transition-transform duration-500 ${feature.color}
                                before:absolute before:inset-0 before:rounded-xl before:bg-current before:opacity-20 before:animate-pulse`}>
                    {feature.icon}
                    {/* Animated Ring */}
                    <div className="absolute -inset-1 rounded-xl border border-current opacity-0 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500" />
                  </div>
                </div>

                {/* Content with Gradient Text */}
                <h3 className={`text-2xl font-semibold mb-4 ${feature.color}`}>
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-lg mb-4 relative z-10">
                  {feature.description}
                </p>

                {/* Learn More Button with Enhanced Hover Effect */}
                <motion.div
                  className={`flex items-center text-base ${feature.color} opacity-60 hover:opacity-100
                           group/btn transition-all duration-300 relative z-10`}
                  whileHover={{ x: 5 }}
                >
                  Learn more 
                  <span className="ml-2 transform group-hover/btn:translate-x-1 transition-transform">
                    →
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Modal with animation tied to card */}
      <AnimatePresence mode="wait">
        {selectedFeature && (
          <FeatureModal
            isOpen={true}
            onClose={handleCloseModal}
            feature={selectedFeature}
          />
        )}
      </AnimatePresence>
    </section>
  );
}