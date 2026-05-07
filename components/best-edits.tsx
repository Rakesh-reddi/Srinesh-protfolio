'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { bestEdits } from '@/data/portfolio';
import { VideoModal } from './video-modal';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function BestEdits() {
  const [selectedVideo, setSelectedVideo] = useState<{
    url: string;
    title: string;
  } | null>(null);

  return (
    <section id="work" className="relative overflow-hidden py-16 px-4 sm:px-6 md:py-24 md:px-8 border-t border-[#2D2D2D] scroll-mt-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6A00]/70 to-transparent" />
      <div className="absolute left-1/2 top-0 -z-10 h-80 w-[70rem] -translate-x-1/2 bg-[#FF6A00]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5">
            Watch My Work
          </h2>
        </motion.div>

        {/* Best Edits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
        >
          {bestEdits.map((edit) => (
            <motion.div
              key={edit.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedVideo({ url: edit.videoUrl, title: edit.title })}
              className="group relative cursor-pointer"
            >
              {/* Card Container */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-2xl shadow-black/40 transition-colors duration-300 group-hover:border-[#FF6A00]/60">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/25 to-black/10" />
                <div className="absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[#FF6A00]/10" />

                {/* Video Preview */}
                <div className="relative w-full aspect-[4/5] min-[480px]:aspect-[9/16] overflow-hidden">
                  <video
                    src={edit.videoUrl}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onMouseEnter={(event) => event.currentTarget.play()}
                    onMouseLeave={(event) => {
                      event.currentTarget.pause();
                      event.currentTarget.currentTime = 0;
                    }}
                  />

                  {/* Play Button */}
                  <motion.button
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedVideo({ url: edit.videoUrl, title: edit.title });
                    }}
                    whileHover={{ scale: 1.1 }}
                    className="absolute inset-0 z-30 flex items-center justify-center bg-transparent border-none cursor-pointer"
                    aria-label={`Play ${edit.title}`}
                  >
                    <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/20 bg-[#FF6A00] text-white opacity-95 shadow-2xl shadow-[#FF6A00]/30 transition-all duration-300 group-hover:scale-110 group-hover:neon-glow">
                      <Play size={24} className="fill-white ml-1 sm:size-[26px]" />
                    </div>
                  </motion.button>

                  <div className="absolute top-4 right-4 z-30 rounded-full border border-white/10 bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {edit.duration}
                  </div>

                  {/* Glow Border on Hover */}
                  <motion.div
                    className="absolute inset-0 z-30 rounded-2xl border border-[#FF6A00]/50 opacity-0 group-hover:opacity-100 group-hover:neon-glow transition-all duration-300"
                    style={{ boxShadow: 'inset 0 0 20px rgba(255, 106, 0, 0.2)' }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <VideoModal
          isOpen={!!selectedVideo}
          onClose={() => setSelectedVideo(null)}
          videoUrl={selectedVideo.url}
          title={selectedVideo.title}
        />
      )}
    </section>
  );
}
