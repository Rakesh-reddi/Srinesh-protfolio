'use client';

import { useState, useRef, useEffect } from 'react';
import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, Layers, Sparkles, Wand2 } from 'lucide-react';

const showcaseVideo =
  'https://res.cloudinary.com/dw5yhp2vz/video/upload/v1778129818/Project4_qdpab7.mp4';

const showcasePoster =
  'https://res.cloudinary.com/dw5yhp2vz/video/upload/so_1,w_1200/v1778129818/Project4_qdpab7.jpg';

const editDetails = [
  { icon: Clapperboard, label: 'Hook', value: 'First 3 seconds tightened' },
  { icon: Wand2, label: 'Color', value: 'Cinematic contrast and warmth' },
  { icon: Layers, label: 'Pacing', value: 'Cleaner cuts with stronger rhythm' },
];

export function BeforeAfterSlider() {
  const [isSliding, setIsSliding] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);

  const updateSliderPosition = (clientX: number) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const newPos = Math.max(8, Math.min(92, (x / rect.width) * 100));
    setSliderPos(newPos);
  };

  const handleMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    setIsSliding(true);
    updateSliderPosition(e.clientX);
  };

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    setIsSliding(true);
    updateSliderPosition(e.touches[0].clientX);
  };

  const handleMouseUp = () => {
    setIsSliding(false);
  };

  useEffect(() => {
    if (!isSliding) return;

    const handleMouseMove = (e: MouseEvent) => {
      updateSliderPosition(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      updateSliderPosition(e.touches[0].clientX);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isSliding]);

  return (
    <section className="relative overflow-hidden py-16 px-4 sm:px-6 md:py-24 md:px-8 border-t border-[#2D2D2D]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="absolute right-0 top-24 -z-10 h-72 w-72 bg-[#FF6A00]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/30 bg-[#FF6A00]/10 px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#FFB27A]">
            <Sparkles size={14} />
            Edit Breakdown
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Before Meets After
          </h2>
          <p className="text-[#A1A1AA] text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            A simple look at how raw footage becomes a sharper, cleaner, more watchable edit.
          </p>
        </motion.div>

        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.4fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-xl">
              <p className="mb-3 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#FFB27A]">
                What gets improved
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                More energy without losing the story.
              </h3>
              <p className="mt-4 leading-relaxed text-[#A1A1AA]">
                This section shows the editing treatment: raw footage on one side,
                polished color, contrast, pacing, and finishing on the other.
              </p>
            </div>

            <div className="grid gap-3">
              {editDetails.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#111111] p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF6A00]/15 text-[#FF6A00]">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-white">{item.label}</p>
                    <p className="text-sm text-[#A1A1AA]">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Before/After Slider */}
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-2xl shadow-black/50 cursor-col-resize select-none touch-none"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            {/* Before Video */}
            <div className="relative w-full aspect-video bg-[#1F1F1F]">
              <video
                className="h-full w-full object-cover grayscale opacity-70"
                src={showcaseVideo}
                poster={showcasePoster}
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* After Video Overlay */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ right: `${100 - sliderPos}%` }}
            >
              <video
                className="h-full w-full object-cover"
                src={showcaseVideo}
                poster={showcasePoster}
                autoPlay
                loop
                muted
                playsInline
                style={{ filter: 'brightness(1.1) contrast(1.18) saturate(1.35)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6A00]/10 via-transparent to-white/5" />
            </div>

            {/* Slider Handle */}
            <motion.div
              animate={{ left: `${sliderPos}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute top-0 bottom-0 z-20 w-1 bg-[#FF6A00] shadow-lg"
              style={{ boxShadow: `0 0 24px rgba(255, 106, 0, 0.7)` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF6A00] text-white neon-glow">
                <Layers size={22} />
              </div>
            </motion.div>

            {/* Labels */}
            <div className="absolute top-3 left-3 z-30 sm:top-4 sm:left-4">
              <p className="rounded-full bg-black/70 px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-bold text-white backdrop-blur-md">
                Raw Footage
              </p>
            </div>
            <div className="absolute top-3 right-3 z-30 sm:top-4 sm:right-4">
              <p className="rounded-full bg-[#FF6A00] px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-bold text-white neon-glow-sm">
                Final Edit
              </p>
            </div>
            <div className="absolute bottom-3 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/65 px-3 py-1.5 text-xs sm:bottom-4 sm:px-4 sm:py-2 sm:text-sm font-semibold text-white backdrop-blur-md">
              Drag left or right
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
