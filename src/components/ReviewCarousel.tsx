import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Star, Calendar } from 'lucide-react';
import { database } from '../service/firebase';
import { ref, onValue, query, orderByChild } from 'firebase/database';

interface Review {
  id: string;
  userName: string;
  userPhoto: string;
  rating: number;
  review: string;
  timestamp: number;
}

export default function ReviewCarousel() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const controls = useAnimation();

  useEffect(() => {
    const reviewsRef = ref(database, 'reviews');
    const reviewsQuery = query(reviewsRef, orderByChild('timestamp'));
    
    const unsubscribe = onValue(reviewsQuery, (snapshot) => {
      const reviewsData: Review[] = [];
      snapshot.forEach((childSnapshot) => {
        reviewsData.push({
          id: childSnapshot.key as string,
          ...childSnapshot.val()
        });
      });
      setReviews(reviewsData.reverse());
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!hoveredCard) {
      controls.start({
        x: "-50%",
        transition: {
          x: {
            duration: 20,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }
        }
      });
    } else {
      // This will pause the animation at its current position
      controls.stop();
    }
  }, [hoveredCard, controls]);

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
      <div className="h-full glass border-border/50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
        <div className="flex items-center mb-4">
          <div className="relative">
            <img
              src={review.userPhoto}
              alt={review.userName}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-transparent"></div>
          </div>
          <div className="ml-3 flex-1">
            <h3 className="font-semibold truncate">{review.userName}</h3>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{new Date(review.timestamp).toLocaleDateString()}</span>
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
          <p className="text-muted-foreground line-clamp-3 hover:line-clamp-none transition-all duration-300">
            {review.review}
          </p>
          {!hoveredCard && (
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background to-transparent"></div>
          )}
        </div>
      </div>
    </motion.div>
  );

  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <div className="relative overflow-hidden py-12">
      {/* Gradient Overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-background via-background/80 to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-background via-background/80 to-transparent z-10"></div>

      {/* Single Row Animation */}
      <motion.div
        className="flex select-none"
        animate={controls}
        style={{ x: "0%" }}
      >
        <div className="flex">
          {duplicatedReviews.map((review, index) => (
            <ReviewCard key={`${review.id}-${index}`} review={review} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}