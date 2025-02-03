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
  const topRowControls = useAnimation();
  const bottomRowControls = useAnimation();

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
    const startAnimation = async () => {
      await Promise.all([
        topRowControls.start({
          x: ["0%", "-100%"],
          transition: {
            x: {
              duration: 30,
              ease: "linear",
              repeat: Infinity,
            }
          }
        }),
        bottomRowControls.start({
          x: ["-100%", "0%"],
          transition: {
            x: {
              duration: 30,
              ease: "linear",
              repeat: Infinity,
            }
          }
        })
      ]);
    };

    if (!hoveredCard) {
      startAnimation();
    }
  }, [hoveredCard, topRowControls, bottomRowControls]);

  const ReviewCard = ({ review }: { review: Review }) => (
    <motion.div
      className="flex-shrink-0 w-[300px] sm:w-[350px] mx-3"
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
      onHoverStart={() => {
        setHoveredCard(review.id);
        topRowControls.stop();
        bottomRowControls.stop();
      }}
      onHoverEnd={() => {
        setHoveredCard(null);
      }}
    >
      <div className="h-full bg-gradient-to-br from-purple-900/30 to-purple-900/10 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
        <div className="flex items-center mb-4">
          <div className="relative">
            <img
              src={review.userPhoto}
              alt={review.userName}
              className="w-12 h-12 rounded-full object-cover border-2 border-purple-500/30"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 to-transparent"></div>
          </div>
          <div className="ml-3 flex-1">
            <h3 className="font-semibold text-white truncate">{review.userName}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Calendar className="w-4 h-4" />
              <span>{new Date(review.timestamp).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="flex -space-x-1">
            {[...Array(review.rating)].map((_, i) => (
              <Star
                key={i}
                className="w-5 h-5 text-yellow-400 fill-current drop-shadow-glow"
              />
            ))}
          </div>
        </div>
        <div className="relative">
          <p className="text-gray-300 line-clamp-3 hover:line-clamp-none transition-all duration-300">
            {review.review}
          </p>
          {!hoveredCard && (
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-purple-900/30 to-transparent"></div>
          )}
        </div>
      </div>
    </motion.div>
  );

  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <div className="relative overflow-hidden py-12">
      {/* Gradient Overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10"></div>

      {/* Top Row - Left to Right */}
      <motion.div
        className="flex mb-8 select-none"
        animate={topRowControls}
      >
        <div className="flex">
          {duplicatedReviews.map((review, index) => (
            <ReviewCard key={`${review.id}-${index}`} review={review} />
          ))}
        </div>
      </motion.div>

      {/* Bottom Row - Right to Left */}
      <motion.div
        className="flex select-none"
        animate={bottomRowControls}
      >
        <div className="flex">
          {[...duplicatedReviews].reverse().map((review, index) => (
            <ReviewCard key={`${review.id}-${index}`} review={review} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}