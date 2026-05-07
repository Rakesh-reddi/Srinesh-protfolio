'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '@/data/portfolio';

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoplay]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
    setAutoplay(false);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setAutoplay(false);
  };

  return (
    <section id="testimonials" className="py-24 px-4 md:px-8 border-t border-[#2D2D2D]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            What Clients Say
          </h2>
          <p className="text-[#A1A1AA] text-lg">
            Real feedback from real projects
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glassmorphism p-8 md:p-12 rounded-2xl"
            >
              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-[#FF6A00] mb-6" />

              {/* Content */}
              <p className="text-lg md:text-xl text-white mb-8 leading-relaxed">
                &quot;{testimonials[current].content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={testimonials[current].avatar}
                    alt={testimonials[current].name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-white font-bold">{testimonials[current].name}</p>
                  <p className="text-[#A1A1AA] text-sm">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-[#2D2D2D] flex items-center justify-center text-[#A1A1AA] hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors duration-300"
            >
              <ChevronLeft size={24} />
            </motion.button>

            {/* Indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => {
                    setCurrent(i);
                    setAutoplay(false);
                  }}
                  animate={{
                    backgroundColor: i === current ? '#FF6A00' : 'rgba(255, 106, 0, 0.2)',
                    width: i === current ? 32 : 8,
                  }}
                  transition={{ duration: 0.3 }}
                  className="h-2 rounded-full"
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-[#2D2D2D] flex items-center justify-center text-[#A1A1AA] hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors duration-300"
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>

          {/* Resume Autoplay Button */}
          {!autoplay && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setAutoplay(true)}
              className="mt-6 w-full py-2 text-[#A1A1AA] text-sm hover:text-white transition-colors"
            >
              Resume autoplay
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}
