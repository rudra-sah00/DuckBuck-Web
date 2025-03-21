import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Calendar, User } from 'lucide-react';

interface Review {
  id: string;
  userName: string;
  userPhoto: string;
  rating: number;
  review: string;
  timestamp: string;
}

// Hardcoded reviews data
const hardcodedReviews: Review[] = [
  {
    id: '1',
    userName: 'Sarah Johnson',
    userPhoto: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
    review: 'DuckBuck has transformed how I communicate with international clients. The real-time translation is flawless and the voice quality is exceptional. Highly recommend!',
    timestamp: '2025-02-15'
  },
  {
    id: '2',
    userName: 'Michael Chen',
    userPhoto: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5,
    review: 'As a language teacher, I\'ve tried many translation tools, but DuckBuck stands out for its accuracy and natural-sounding translations. My students love using it for practice!',
    timestamp: '2025-02-20'
  },
  {
    id: '3',
    userName: 'Priya Sharma',
    userPhoto: 'https://randomuser.me/api/portraits/women/63.jpg',
    rating: 4,
    review: 'The app works seamlessly for business calls. I can focus on the content of my meetings rather than struggling with language barriers. Game changer for global teams.',
    timestamp: '2025-02-25'
  },
  {
    id: '4',
    userName: 'James Wilson',
    userPhoto: 'https://randomuser.me/api/portraits/men/52.jpg',
    rating: 5,
    review: 'DuckBuck helped me reconnect with my grandmother who doesn\'t speak English. Now we can have real conversations without a translator present. Priceless!',
    timestamp: '2025-03-01'
  },
  {
    id: '5',
    userName: 'Elena Rodriguez',
    userPhoto: 'https://randomuser.me/api/portraits/women/28.jpg',
    rating: 5,
    review: 'The voice quality and natural intonation are impressive. It doesn\'t sound robotic like other translation services. Perfect for my international business calls.',
    timestamp: '2025-03-05'
  },
  {
    id: '6',
    userName: 'David Kim',
    userPhoto: 'https://randomuser.me/api/portraits/men/75.jpg',
    rating: 4,
    review: 'I travel frequently for work and DuckBuck has made communication so much easier. The offline mode is particularly useful when I\'m in areas with poor connectivity.',
    timestamp: '2025-03-10'
  }
];

export default function ReviewCarousel() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const ReviewCard = ({ review }: { review: Review }) => (
    <motion.div
      className="flex-shrink-0 w-[300px] sm:w-[350px] mx-3"
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      onHoverStart={() => setHoveredCard(review.id)}
      onHoverEnd={() => setHoveredCard(null)}
    >
      <div className="h-full glass border-border/50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/5 backdrop-blur-sm border border-white/10">
        <div className="flex items-center mb-4">
          <div className="relative">
            {review.userPhoto ? (
              <img
                src={review.userPhoto}
                alt={review.userName}
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
            )}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 to-transparent"></div>
          </div>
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
          <p className={`text-gray-300 ${hoveredCard === review.id ? '' : 'line-clamp-3'} transition-all duration-300`}>
            {review.review}
          </p>
          {hoveredCard !== review.id && (
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/50 to-transparent"></div>
          )}
        </div>
      </div>
    </motion.div>
  );

  // Duplicate reviews for continuous scrolling effect
  const duplicatedReviews = [...hardcodedReviews, ...hardcodedReviews, ...hardcodedReviews];

  return (
    <div className="relative w-full overflow-hidden py-12 min-h-[400px]" style={{ zIndex: 20 }}>
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400 bg-clip-text text-transparent">
          What Our Users Say
        </h2>
      </div>

      {/* Gradient overlays for smooth fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-black via-black/80 to-transparent z-10"></div>

      {/* Auto-scrolling carousel */}
      <div className="flex relative">
        <motion.div
          className="flex gap-6"
          animate={{
            x: [0, -1 * hardcodedReviews.length * 380],
          }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{
            willChange: "transform"
          }}
        >
          {duplicatedReviews.map((review, index) => (
            <ReviewCard key={`${review.id}-${index}`} review={review} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
