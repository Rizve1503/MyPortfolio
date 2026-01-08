import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

export function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + 10;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  if (!isLoading) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-gradient-to-br from-[#F0F4F8] to-white"
      >
        <div className="text-center space-y-6">
          {/* Logo/Monogram */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-24 h-24 mx-auto rounded-full border-4 border-[#2D7A8C] flex items-center justify-center bg-white shadow-xl"
          >
            <span 
              className="text-[#2D7A8C]"
              style={{ fontSize: '36px', fontWeight: 'bold' }}
            >
              RA
            </span>
          </motion.div>

          {/* Loading text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#4F7C82]"
            style={{ fontSize: '16px', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase' }}
          >
            Loading Portfolio
          </motion.p>

          {/* Progress bar */}
          <div className="w-64 h-2 bg-[#B8E3E9]/30 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-gradient-to-r from-[#2D7A8C] to-[#4F7C82]"
            />
          </div>

          {/* Progress percentage */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="text-[#2D7A8C]"
            style={{ fontSize: '14px', fontWeight: '700' }}
          >
            {progress}%
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}