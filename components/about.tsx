'use client';

import { motion } from 'framer-motion';
import { Award, Film, TrendingUp } from 'lucide-react';
import { skills } from '@/data/portfolio';

const highlights = [
  { icon: Film, label: '12+', text: 'Projects edited' },
  { icon: Award, label: '5+', text: 'Clients served' },
  { icon: TrendingUp, label: '100K+', text: 'Views generated' },
];

const timeline = [
  { year: '2018', event: 'Started editing and learning story structure' },
  { year: '2020', event: 'Worked with creators and social content teams' },
  { year: '2022', event: 'Expanded into agency and brand projects' },
  { year: '2024', event: 'Focused on premium retention-driven edits' },
];

const experience = [
  'Edited 12+ videos across creator, brand, and campaign work',
  'Built platform-ready versions for reels, ads, YouTube, and launches',
  'Improved pacing with hooks, captions, sound design, and motion details',
  'Handled color grading, cleanup, revision polish, and final exports',
];

export function About() {
  return (
    <section id="about" className="py-16 px-4 sm:px-6 md:py-24 md:px-8 border-t border-[#2D2D2D]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#FFB27A]">
              About
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Editing with taste, speed, and strategy.
            </h2>

            <p className="text-[#A1A1AA] text-base sm:text-lg mb-6 leading-relaxed">
              I&apos;m a video editor focused on turning raw footage into high-retention
              content for creators, brands, and agencies. My work combines clean storytelling,
              cinematic visuals, and platform-aware pacing.
            </p>

            <p className="text-[#A1A1AA] text-base sm:text-lg mb-8 leading-relaxed">
              Every project is handled with a simple goal: make the video feel premium,
              easy to watch, and aligned with the audience it is built for.
            </p>

            <div className="space-y-4">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="flex gap-4 items-center"
                >
                  <div className="w-3 h-3 rounded-full bg-[#FF6A00] flex-shrink-0 shadow-lg shadow-[#FF6A00]/40" />
                  <div>
                    <p className="text-[#FF6A00] font-bold">{item.year}</p>
                    <p className="text-white">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-5 sm:p-8 md:p-10 shadow-2xl shadow-black/40">
              <div className="mb-8 grid grid-cols-1 min-[420px]:grid-cols-3 gap-3">
                {highlights.map((item) => (
                  <div
                    key={item.text}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-center"
                  >
                    <item.icon size={20} className="mx-auto mb-3 text-[#FF6A00]" />
                    <p className="text-2xl font-bold text-white">{item.label}</p>
                    <p className="text-xs text-[#A1A1AA]">{item.text}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-white mb-6">Skills & Tools</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className="px-4 py-2 bg-[#FF6A00]/10 border border-[#FF6A00]/30 rounded-full text-[#FFB27A] font-semibold text-sm hover:neon-glow-sm transition-all duration-300"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 pt-10 border-t border-white/10">
                <h4 className="text-xl font-bold text-white mb-5">Experience</h4>
                <ul className="space-y-4 text-[#A1A1AA]">
                  {experience.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="text-[#FF6A00]">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
