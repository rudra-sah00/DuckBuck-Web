import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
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

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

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

    return () => {
      unsubscribe();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (reviews.length > 0) {
      timeoutRef.current = setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
      }, 5000);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, reviews.length]);

  return (
    <section id="testimonials" className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What Our Users Say
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Join millions of satisfied users worldwide
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden">
            {reviews.length > 0 ? (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="w-full"
                >
                  <div className="max-w-3xl mx-auto">
                    <motion.div 
                      className="bg-purple-900/20 rounded-2xl p-8 backdrop-blur-sm border border-purple-900/20"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center mb-6">
                        <motion.img
                          src={reviews[currentIndex].userPhoto}
                          alt={reviews[currentIndex].userName}
                          className="w-12 h-12 rounded-full object-cover"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2 }}
                        />
                        <div className="ml-4">
                          <motion.div 
                            className="font-semibold text-white"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                          >
                            {reviews[currentIndex].userName}
                          </motion.div>
                        </div>
                        <div className="ml-auto flex">
                          {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.2 + i * 0.1 }}
                            >
                              <Star className="w-5 h-5 text-yellow-400 fill-current" />
                            </motion.div>
                          ))}
                        </div>
                      </div>
                      <motion.p 
                        className="text-gray-300 text-lg italic"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        "{reviews[currentIndex].review}"
                      </motion.p>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              <p className="text-center text-gray-400 text-lg">No reviews yet.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
