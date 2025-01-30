import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, AlertCircle, Loader, LogIn } from 'lucide-react';
import { auth, database } from '../service/firebase';
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  User 
} from 'firebase/auth';
import { 
  ref, 
  push, 
  serverTimestamp,
  query,
  orderByChild,
  equalTo,
  get,
  set
} from 'firebase/database';

interface ReviewFormData {
  rating: number;
  review: string;
}

export default function Reviews() {
  const [user, setUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<ReviewFormData>({
    rating: 0,
    review: ''
  });
  const [hover, setHover] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);
  
      if (currentUser) {
        try {
          // Directly check if the user already has a review
          const userReviewRef = ref(database, `reviews/${currentUser.uid}`);
          const snapshot = await get(userReviewRef);
  
          if (snapshot.exists()) {
            setHasReviewed(true);
            setFormData({
              rating: snapshot.val().rating,
              review: snapshot.val().review,
            });
          } else {
            setHasReviewed(false);
          }
        } catch (error) {
          console.error("Error checking review:", error);
        }
      } else {
        setHasReviewed(false);
      }
    });
  
    return () => unsubscribe();
  }, []);
  

  const handleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Error signing in:', error);
      setError('Failed to sign in. Please try again.');
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setFormData({ rating: 0, review: '' });
    } catch (error) {
      console.error('Error signing out:', error);
      setError('Failed to sign out. Please try again.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
  
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);
  
    try {
      if (formData.rating === 0) {
        throw new Error('Please select a rating');
      }
  
      if (!formData.review.trim()) {
        throw new Error('Please write a review');
      }
  
      const token = await user.getIdToken();
  
      const userReviewRef = ref(database, `reviews/${user.uid}`);
      const snapshot = await get(userReviewRef);
  
      if (snapshot.exists()) {
        throw new Error('You have already submitted a review.');
      }
  
      const reviewData = {
        userId: user.uid,
        userName: user.displayName,
        userPhoto: user.photoURL,
        rating: formData.rating,
        review: formData.review.trim(),
        timestamp: serverTimestamp(),
        token, 
      };
  
      await set(userReviewRef, reviewData); // Use set() instead of push() to prevent multiple reviews
  
      setFormData({ rating: 0, review: '' });
      setSuccess(true);
      setHasReviewed(true);
  
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (error) {
      console.error('Error submitting review:', error);
      setError(error instanceof Error ? error.message : 'Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };
  

  return (
    <section id="reviews" className="py-24 bg-black/50">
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
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Share Your Experience
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Let us know what you think about DuckBuck
          </p>
        </motion.div>

        {/* Authentication Section */}
        <div className="max-w-2xl mx-auto mb-12">
          {user ? (
            <motion.div 
              className="flex items-center justify-between bg-purple-900/20 p-4 rounded-lg backdrop-blur-sm"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center space-x-4">
                <motion.img
                  src={user.photoURL || ''}
                  alt={user.displayName || 'User'}
                  className="w-10 h-10 rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                />
                <span className="text-white">{user.displayName}</span>
              </div>
              <button
                onClick={handleSignOut}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Sign Out
              </button>
            </motion.div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSignIn}
              className="w-full bg-purple-600/80 hover:bg-purple-600 text-white px-8 py-4 rounded-lg flex items-center justify-center space-x-3 backdrop-blur-sm transition-all duration-200"
            >
              <LogIn className="w-5 h-5" />
              <span>Sign in with Google to Review</span>
            </motion.button>
          )}
        </div>

        {/* Review Form */}
        {user && !hasReviewed && (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto space-y-6"
          >
            <div className="flex justify-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                  key={star}
                  type="button"
                  className="focus:outline-none"
                  onClick={() => setFormData({ ...formData, rating: star })}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= (hover || formData.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-400'
                    }`}
                  />
                </motion.button>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <textarea
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-purple-900/20 border border-purple-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all duration-300"
                placeholder="Write your review here..."
                value={formData.review}
                onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                disabled={isSubmitting}
              />
            </motion.div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center space-x-2 text-red-400 bg-red-900/20 p-3 rounded-lg"
                >
                  <AlertCircle className="w-5 h-5" />
                  <span>{error}</span>
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-green-400 bg-green-900/20 p-3 rounded-lg text-center"
                >
                  Thank you for your review!
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? (
                <Loader className="w-5 h-5 animate-spin" />
              ) : (
                'Submit Review'
              )}
            </motion.button>
          </motion.form>
        )}

        {user && hasReviewed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto text-center p-6 bg-purple-900/20 rounded-lg"
          >
            <p className="text-white">Thank you for your review! 🎉</p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}