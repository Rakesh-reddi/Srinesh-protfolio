'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + Math.random() * 30;
      });
    }, 200);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[9999] bg-[#0B0B0B] flex flex-col items-center justify-center gap-8"
    >
      {/* Text Animation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
          Rendering Experience
        </h1>
        <p className="text-[#A1A1AA]">Please wait...</p>
      </motion.div>

      {/* Progress Bar */}
      <div className="w-64 h-1 bg-[#1F1F1F] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-gradient-to-r from-[#FF6A00] to-orange-400 rounded-full"
          transition={{ ease: 'easeOut' }}
        />
      </div>

      {/* Percentage */}
      <p className="text-[#A1A1AA] text-sm font-medium">{Math.round(progress)}%</p>

      {/* Animated Line Elements */}
      <div className="flex gap-2 mt-4">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            animate={{ height: [20, 40, 20] }}
            transition={{
              repeat: Infinity,
              duration: 0.8,
              delay: i * 0.1,
            }}
            className="w-1 bg-[#FF6A00] rounded-full"
          />
        ))}
      </div>
    </motion.div>
  );
}
