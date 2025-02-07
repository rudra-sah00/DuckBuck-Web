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
    <section id="reviews" className="py-24">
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
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
            Share Your Experience
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Let us know what you think about DuckBuck
          </p>
        </motion.div>

        {/* Authentication Section */}
        <div className="max-w-2xl mx-auto mb-12">
          {user ? (
            <motion.div 
              className="relative p-6 rounded-2xl backdrop-blur-sm transform-gpu hover:scale-[1.02] transition-all duration-300"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              style={{
                background: "linear-gradient(rgba(124, 58, 237, 0.1), rgba(139, 92, 246, 0.05))",
                boxShadow: "0 0 20px rgba(124, 58, 237, 0.1)"
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <motion.div className="relative"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-md opacity-50"></div>
                    <img
                      src={user.photoURL || ''}
                      alt={user.displayName || 'User'}
                      className="w-12 h-12 rounded-full relative z-10 ring-2 ring-white/20"
                    />
                  </motion.div>
                  <span className="text-white font-medium">{user.displayName}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSignOut}
                  className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all duration-300 border border-white/10"
                >
                  Sign Out
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSignIn}
              className="w-full p-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white 
                         flex items-center justify-center space-x-3 transform-gpu transition-all duration-300
                         hover:shadow-lg hover:shadow-purple-500/25 relative group"
            >
              <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity"></div>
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
            className="max-w-2xl mx-auto space-y-8 perspective-1000"
          >
            {/* Rating Stars */}
            <motion.div 
              className="flex justify-center space-x-4"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                  key={star}
                  type="button"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setFormData({ ...formData, rating: star })}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  className="transform-gpu transition-transform duration-200"
                >
                  <Star
                    className={`w-10 h-10 ${
                      star <= (hover || formData.rating)
                        ? 'text-yellow-400 fill-current filter drop-shadow-lg'
                        : 'text-gray-600'
                    }`}
                  />
                </motion.button>
              ))}
            </motion.div>

            {/* Review Textarea */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative group"
            >
              <textarea
                rows={4}
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white 
                           placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 
                           transition-all duration-300 backdrop-blur-sm
                           group-hover:bg-white/10"
                placeholder="Write your review here..."
                value={formData.review}
                onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                disabled={isSubmitting}
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 
                            group-hover:opacity-10 transition-opacity pointer-events-none"></div>
            </motion.div>

            {/* Error and Success Messages */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center space-x-2 text-red-400 bg-red-500/10 p-4 rounded-xl backdrop-blur-sm"
                >
                  <AlertCircle className="w-5 h-5" />
                  <span>{error}</span>
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="text-green-400 bg-green-500/10 p-4 rounded-xl backdrop-blur-sm text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  >
                    🎉 Thank you for your review! 🎉
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-2xl font-semibold transition-all duration-300 
                         transform-gpu relative group ${
                isSubmitting 
                  ? 'opacity-75 cursor-not-allowed' 
                  : 'hover:shadow-lg hover:shadow-purple-500/25'
              }`}
              style={{
                background: "linear-gradient(135deg, #9333EA 0%, #E11D48 100%)"
              }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <span className="relative z-10 flex items-center justify-center space-x-2 text-white">
                {isSubmitting ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  'Submit Review'
                )}
              </span>
            </motion.button>
          </motion.form>
        )}

        {/* Thank You Message */}
        {user && hasReviewed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto p-8 rounded-2xl text-center relative overflow-hidden"
            style={{
              background: "linear-gradient(rgba(124, 58, 237, 0.1), rgba(139, 92, 246, 0.05))",
              boxShadow: "0 0 30px rgba(124, 58, 237, 0.2)"
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 animate-pulse"></div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="relative z-10"
            >
              <h3 className="text-2xl font-bold text-white mb-2">Thank You! 🎉</h3>
              <p className="text-gray-300">Your feedback helps us improve DuckBuck for everyone.</p>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}