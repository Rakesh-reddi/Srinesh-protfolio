'use client';

import { motion } from 'framer-motion';
import { BadgeCheck, Clapperboard, Megaphone, Smartphone, Timer, Wand2 } from 'lucide-react';

const services = [
  {
    icon: Smartphone,
    title: 'Short-Form Reels',
    description: 'Fast hooks, punchy pacing, captions, sound hits, and social-ready exports.',
    tags: ['Instagram', 'YouTube Shorts', 'TikTok'],
  },
  {
    icon: Clapperboard,
    title: 'YouTube Edits',
    description: 'Story structure, clean cuts, retention polish, B-roll, and engaging visual rhythm.',
    tags: ['Vlogs', 'Talking head', 'Documentary'],
  },
  {
    icon: Megaphone,
    title: 'Brand & Ad Films',
    description: 'Premium edits for launches, product videos, testimonials, and campaign creatives.',
    tags: ['Ads', 'Launches', 'Promos'],
  },
];

const promises = [
  { icon: Timer, text: 'Clear timelines and reliable delivery' },
  { icon: Wand2, text: 'Color, sound, motion, and pacing polish' },
  { icon: BadgeCheck, text: 'Exports optimized for every platform' },
];

export function Services() {
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 md:py-24 md:px-8 border-t border-[#2D2D2D]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6A00]/60 to-transparent" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-10 grid gap-6 md:mb-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-end"
        >
          <div>
            <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#FFB27A]">
              Services
            </p>
            <h2 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
              Built for creators who need edits that perform.
            </h2>
          </div>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#A1A1AA] lg:ml-auto">
            From a single reel to a full campaign, the edit is shaped around the goal:
            keep people watching, make the story clear, and make the final video feel premium.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-5 sm:p-6 shadow-2xl shadow-black/30"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[linear-gradient(135deg,rgba(255,106,0,0.14),transparent_55%)]" />
              <div className="relative">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF6A00] text-white shadow-lg shadow-[#FF6A00]/25">
                  <service.icon size={26} />
                </div>
                <h3 className="mb-3 text-2xl font-bold text-white">{service.title}</h3>
                <p className="mb-6 leading-relaxed text-[#A1A1AA]">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-8 grid gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {promises.map((item) => (
            <div key={item.text} className="flex items-center gap-3 px-2 py-3 text-white">
              <item.icon size={20} className="text-[#FF6A00]" />
              <span className="text-sm font-semibold">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
