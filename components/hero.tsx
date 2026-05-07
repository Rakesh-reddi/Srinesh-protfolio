'use client';

import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Play, ArrowRight, CheckCircle2 } from 'lucide-react';
import { whatsappProjectLink } from '@/lib/links';

const heroReel =
  'https://res.cloudinary.com/dw5yhp2vz/video/upload/v1778129977/Project1_lkakgq.mp4';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden pt-28 pb-14 px-4 sm:px-6 md:px-8 flex items-center"
    >
      <div className="absolute inset-0 -z-10">
        <video
          src={heroReel}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.12),transparent_42%),linear-gradient(180deg,rgba(11,11,11,0.5),#0B0B0B_92%)]" />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto w-full text-center"
      >
        <motion.div
          variants={itemVariants}
          className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFB27A] backdrop-blur-md sm:text-xs sm:tracking-[0.2em]"
        >
          <span className="h-2 w-2 rounded-full bg-[#FF6A00]" />
          Video Editor for Brands and Creators
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
        >
          I Turn Ideas Into{' '}
          <span className="text-gradient">Cinematic Stories</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl text-[#A1A1AA] mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          Professional video editing for creators, brands, and agencies - designed to
          capture attention, hold retention, and drive results.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8"
        >
          <motion.button
            onClick={scrollToWork}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 106, 0, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 bg-[#FF6A00] text-white font-bold rounded-full flex items-center justify-center gap-2 neon-glow transition-all duration-300 group"
          >
            <Play size={20} />
            View My Work
          </motion.button>

          <motion.a
            href={whatsappProjectLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 border border-[#FF6A00]/50 text-white font-bold rounded-full flex items-center justify-center gap-2 hover:bg-[#FF6A00]/10 transition-all duration-300 group"
          >
            Hire Me
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </motion.a>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm text-white/80"
        >
          {['Fast turnaround', 'Clean storytelling', 'Social-ready exports'].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-2 sm:px-4 backdrop-blur-md"
            >
              <CheckCircle2 size={16} className="text-[#FF6A00]" />
              {item}
            </span>
          ))}
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          variants={itemVariants}
          className="mt-14 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
        >
          {[
            { label: 'Projects', value: '12+' },
            { label: 'Clients', value: '5+' },
            { label: 'Views', value: '100K+' },
            { label: 'Retention', value: '75%' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="glassmorphism p-3 sm:p-4 rounded-xl"
            >
              <p className="text-[#FF6A00] font-bold text-xl">{stat.value}</p>
              <p className="text-[#A1A1AA] text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
