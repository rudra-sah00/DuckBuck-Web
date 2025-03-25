import { useState, useRef, useEffect } from 'react';
import { motion, useAnimation, useInView, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { Star, Calendar, User, Quote, MessageCircle } from 'lucide-react';

interface Review {
  id: string;
  userName: string;
  userPhoto: string;
  rating: number;
  review: string;
  timestamp: string;
}

// Hardcoded reviews data
const topRowReviews: Review[] = [
  {
    id: '1',
    userName: 'Sarah Johnson',
    userPhoto: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
    review: 'DuckBuck has transformed how I communicate with my friends. The voice quality is exceptional and the privacy features are exactly what I needed. Highly recommend!',
    timestamp: '2025-02-15'
  },
  {
    id: '2',
    userName: 'Michael Chen',
    userPhoto: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5,
    review: 'As someone who values privacy, DuckBuck is perfect. I can talk to my friends without worrying about strangers connecting to me. The audio quality is crystal clear!',
    timestamp: '2025-02-20'
  },
  {
    id: '3',
    userName: 'Priya Sharma',
    userPhoto: 'https://randomuser.me/api/portraits/women/63.jpg',
    rating: 4,
    review: 'The app works seamlessly for quick chats with friends. I love that I can control exactly who can connect with me. The walkie-talkie style makes communication fun!',
    timestamp: '2025-02-25'
  },
  {
    id: '4',
    userName: 'James Wilson',
    userPhoto: 'https://randomuser.me/api/portraits/men/52.jpg',
    rating: 5,
    review: 'DuckBuck helped me stay connected with my gaming group during raids. The push-to-talk feature is super intuitive and there\'s zero lag. Game changer!',
    timestamp: '2025-03-01'
  }
];

const bottomRowReviews: Review[] = [
  {
    id: '5',
    userName: 'Elena Rodriguez',
    userPhoto: 'https://randomuser.me/api/portraits/women/28.jpg',
    rating: 5,
    review: 'The voice quality and end-to-end encryption make this app stand out. I feel secure knowing my conversations are private and only with people I choose to connect with.',
    timestamp: '2025-03-05'
  },
  {
    id: '6',
    userName: 'David Kim',
    userPhoto: 'https://randomuser.me/api/portraits/men/75.jpg',
    rating: 4,
    review: 'I use DuckBuck daily to stay in touch with my close friends. The voice notes feature is particularly useful when we\'re in different time zones.',
    timestamp: '2025-03-10'
  },
  {
    id: '7',
    userName: 'Olivia Taylor',
    userPhoto: 'https://randomuser.me/api/portraits/women/17.jpg',
    rating: 5,
    review: 'The smart notifications are a game-changer! I can customize exactly when and how I get alerts from different friends. Perfect balance of connectivity and focus time.',
    timestamp: '2025-03-15'
  },
  {
    id: '8',
    userName: 'Marcus Johnson',
    userPhoto: 'https://randomuser.me/api/portraits/men/22.jpg',
    rating: 5,
    review: 'Finally an app that takes privacy seriously! No location tracking, friends-only connections, and encrypted messages. This is how communication apps should be built.',
    timestamp: '2025-03-20'
  }
];

export default function ReviewCarousel() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });
  const controls = useAnimation();
  
  // Mouse tracking for container
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  
  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isInView, controls]);

  const ReviewCard = ({ review, index, isTopRow }: { review: Review; index: number; isTopRow: boolean }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    
    const handleHoverStart = () => {
      setHoveredCard(review.id);
    };
    
    const handleHoverEnd = () => {
      setHoveredCard(null);
    };
    
    return (
      <motion.div
        ref={cardRef}
        className="flex-shrink-0 w-[300px] sm:w-[350px] mx-3"
        initial={{ opacity: 1 }}
        whileHover={{ 
          scale: 1.0, // Don't scale up on hover
          transition: { duration: 0.2 }
        }}
        onHoverStart={handleHoverStart}
        onHoverEnd={handleHoverEnd}
      >
        <div className="h-full glass rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/5 backdrop-blur-sm border border-white/10 relative overflow-hidden group">
          {/* Background gradient */}
          <motion.div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
            style={{
              background: `radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.15), transparent 70%)`
            }}
          />
          
          {/* Quote icon */}
          <motion.div 
            className="absolute -top-2 -right-2 text-purple-500/10 opacity-30 group-hover:opacity-60 transition-opacity"
            animate={{ rotate: [0, 5, 0, -5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <Quote className="w-16 h-16" />
          </motion.div>
          
          <div className="flex items-center mb-4">
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 500, damping: 15 }}
            >
              {review.userPhoto ? (
                <div className="relative">
                  <img
                    src={review.userPhoto}
                    alt={review.userName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-purple-500/30"
                  />
                  <motion.div 
                    className="absolute inset-0 rounded-full"
                    animate={{ 
                      boxShadow: ['0 0 0 0 rgba(139, 92, 246, 0)', '0 0 0 4px rgba(139, 92, 246, 0.3)', '0 0 0 0 rgba(139, 92, 246, 0)'] 
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
              )}
            </motion.div>
            <div className="ml-3 flex-1">
              <h3 className="font-semibold truncate text-white">{review.userName}</h3>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>{review.timestamp}</span>
              </div>
            </div>
            <div className="flex -space-x-1">
              {[...Array(review.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-yellow-400 fill-current"
                />
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 text-purple-500/20">
              <MessageCircle className="w-8 h-8" />
            </div>
            <p 
              className={`text-gray-300 pl-6 transition-all duration-300 ${hoveredCard === review.id ? 'line-clamp-none' : 'line-clamp-3'}`}
            >
              {review.review}
            </p>
            {hoveredCard !== review.id && (
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/70 to-transparent"></div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  // Duplicate reviews for continuous scrolling effect
  const duplicatedTopRow = [...topRowReviews, ...topRowReviews, ...topRowReviews];
  const duplicatedBottomRow = [...bottomRowReviews, ...bottomRowReviews, ...bottomRowReviews];

  // Title animation variants
  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden py-16 bg-black" style={{ zIndex: 20 }}>
      {/* Section Title */}
      <motion.div 
        className="text-center mb-12"
        variants={titleVariants}
        initial="hidden"
        animate={controls}
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400 bg-clip-text text-transparent mb-4">
          What Our Users Say
        </h2>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
          Join thousands of privacy-conscious users enjoying secure voice communication
        </p>
      </motion.div>

      {/* Moving particle background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-purple-500/10"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
            }}
            animate={{
              y: [0, Math.random() * 50 - 25],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, Math.random() + 0.5, 1]
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Gradient overlays for smooth fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black via-black/80 to-transparent z-10"></div>

      {/* Top row - moving right to left */}
      <div className="mb-8 relative">
        <motion.div
          className="flex gap-6 relative"
          animate={{
            x: [-380, -1 * topRowReviews.length * 380]
          }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop"
          }}
        >
          {duplicatedTopRow.map((review, index) => (
            <ReviewCard key={`top-${review.id}-${index}`} review={review} index={index} isTopRow={true} />
          ))}
        </motion.div>
      </div>

      {/* Bottom row - moving left to right */}
      <div className="relative">
        <motion.div
          className="flex gap-6 relative"
          animate={{
            x: [-1 * bottomRowReviews.length * 380, -380]
          }}
          transition={{
            duration: 45,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop"
          }}
        >
          {duplicatedBottomRow.map((review, index) => (
            <ReviewCard key={`bottom-${review.id}-${index}`} review={review} index={index} isTopRow={false} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
