'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Clock, Eye, PlayCircle, Sparkles } from 'lucide-react';
import { whatsappProjectLink } from '@/lib/links';

const caseVideo =
  'https://res.cloudinary.com/dw5yhp2vz/video/upload/v1778129946/Project2_ocla4b.mp4';

const outcomes = [
  { icon: Eye, label: 'Format', value: 'Short-form ad' },
  { icon: Clock, label: 'Delivery', value: '48 hour turnaround' },
  { icon: BarChart3, label: 'Focus', value: 'Hook and retention' },
];

export function CaseStudy() {
  return (
    <section className="relative overflow-hidden border-t border-[#2D2D2D] px-4 py-16 sm:px-6 md:px-8 md:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/30 bg-[#FF6A00]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFB27A] sm:text-xs sm:tracking-[0.2em]">
              <Sparkles size={14} />
              Featured Case Study
            </div>

            <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              From raw clips to a scroll-stopping edit.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              This project was built around a fast hook, tighter pacing, cleaner transitions,
              and a more premium visual finish. The goal was simple: make every second feel
              intentional.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {outcomes.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <item.icon size={20} className="mb-4 text-[#FF6A00]" />
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFB27A]">
                    {item.label}
                  </p>
                  <p className="mt-2 font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>

            <a
              href={whatsappProjectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF6A00] px-6 py-3 font-bold text-white neon-glow-sm"
            >
              Plan a similar edit
              <ArrowUpRight size={19} />
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-2xl shadow-black/50"
          >
            <div className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
              <PlayCircle size={18} className="text-[#FF6A00]" />
              Campaign Preview
            </div>
            <video
              src={caseVideo}
              autoPlay
              muted
              loop
              playsInline
              className="aspect-[4/5] w-full object-cover sm:aspect-video lg:aspect-[4/5]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
