'use client';

import { motion } from 'framer-motion';

export function ScrollMarquee() {
  const text = 'VIDEO EDITOR • STORYTELLER • CREATOR • MOTION DESIGNER';

  return (
    <div className="w-full py-12 md:py-16 overflow-hidden border-y border-[#2D2D2D]">
      <motion.div
        animate={{ x: ['0%', '-100%'] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="flex gap-8 whitespace-nowrap"
      >
        {[...Array(2)].map((_, i) => (
          <div key={i} className="text-4xl md:text-5xl font-bold text-white/40">
            {text}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
