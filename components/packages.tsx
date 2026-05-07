'use client';

import { motion } from 'framer-motion';
import { BadgeCheck, Clapperboard, Film, Sparkles, Video } from 'lucide-react';
import { whatsappProjectLink } from '@/lib/links';

const packages = [
  {
    icon: Video,
    title: 'Reels Pack',
    bestFor: 'Creators posting consistently',
    features: ['3 to 5 short-form edits', 'Captions and sound hits', 'Platform-ready exports'],
  },
  {
    icon: Clapperboard,
    title: 'YouTube Edit',
    bestFor: 'Long-form creators',
    features: ['Hook and story structure', 'B-roll, zooms, graphics', 'Thumbnail moments marked'],
    featured: true,
  },
  {
    icon: Film,
    title: 'Brand Film',
    bestFor: 'Ads, launches, and campaigns',
    features: ['Premium pacing and color', 'Sound design polish', 'Multiple export ratios'],
  },
];

export function Packages() {
  return (
    <section className="relative overflow-hidden border-t border-[#2D2D2D] px-4 py-16 sm:px-6 md:px-8 md:py-24">
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-[64rem] -translate-x-1/2 bg-[#FF6A00]/10 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-10 text-center md:mb-14"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/30 bg-[#FF6A00]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFB27A] sm:text-xs sm:tracking-[0.2em]">
            <Sparkles size={14} />
            Packages
          </div>
          <h2 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Choose the edit style that fits your goal.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Simple starting points for common projects. Every package can be adjusted
            based on footage, deadline, and final deliverables.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          {packages.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className={`relative overflow-hidden rounded-2xl border p-6 shadow-2xl shadow-black/35 ${
                item.featured
                  ? 'border-[#FF6A00]/60 bg-[#FF6A00]/10'
                  : 'border-white/10 bg-[#111111]'
              }`}
            >
              {item.featured && (
                <div className="absolute right-4 top-4 rounded-full bg-[#FF6A00] px-3 py-1 text-xs font-bold text-white">
                  Popular
                </div>
              )}
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF6A00] text-white">
                <item.icon size={26} />
              </div>
              <h3 className="text-2xl font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-[#A1A1AA]">{item.bestFor}</p>
              <p className="mt-6 text-3xl font-bold text-white">Custom</p>
              <p className="mt-1 text-sm text-[#A1A1AA]">Based on scope and deadline</p>
              <ul className="mt-6 space-y-3">
                {item.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-[#D4D4D8]">
                    <BadgeCheck size={18} className="mt-0.5 shrink-0 text-[#FF6A00]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappProjectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center rounded-full border border-white/15 px-5 py-3 font-bold text-white transition-colors hover:border-[#FF6A00] hover:bg-[#FF6A00]/15"
              >
                Ask for this
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
