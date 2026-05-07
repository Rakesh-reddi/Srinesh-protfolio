'use client';

import { motion } from 'framer-motion';
import { ArrowUp, Instagram, Mail, MessageCircle, Play, Sparkles } from 'lucide-react';
import { contactEmail, whatsappProjectLink } from '@/lib/links';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const services = ['Short-form reels', 'YouTube edits', 'Brand films', 'Ad creatives'];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#2D2D2D] px-4 py-12 sm:px-6 md:px-8 md:py-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6A00]/70 to-transparent" />
      <div className="absolute left-1/2 top-0 -z-10 h-80 w-[56rem] -translate-x-1/2 bg-[#FF6A00]/10 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-10 md:mb-12 overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-2xl shadow-black/40"
        >
          <div className="grid gap-7 p-5 sm:p-6 md:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/30 bg-[#FF6A00]/10 px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#FFB27A]">
                <Sparkles size={14} />
                Available for projects
              </div>
              <h2 className="max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                Have footage? Let&apos;s turn it into something people actually watch.
              </h2>
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
                Send the brief, references, and raw clips. I&apos;ll shape the story, polish
                the visuals, and deliver platform-ready exports.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <motion.a
                href={whatsappProjectLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6A00] px-5 py-3.5 sm:px-6 sm:py-4 font-bold text-white neon-glow-sm"
              >
                <MessageCircle size={20} />
                Start a Project
              </motion.a>
              <motion.a
                href="#work"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3.5 sm:px-6 sm:py-4 font-bold text-white hover:border-[#FF6A00]/70 hover:bg-[#FF6A00]/10 transition-colors"
              >
                <Play size={20} />
                Watch Work
              </motion.a>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-8 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white">Srinesh Reddy</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-[#A1A1AA]">
              Video editor for creators, brands, and agencies who need cinematic edits,
              sharper storytelling, and content built for retention.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://instagram.com/srineshreddy"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
                aria-label="Instagram"
              >
                <Instagram size={19} />
              </a>
              <a
                href={`mailto:${contactEmail}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
                aria-label="Email"
              >
                <Mail size={19} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-4 font-bold text-white">Navigate</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[#A1A1AA] transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-4 font-bold text-white">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service} className="text-[#A1A1AA]">
                  {service}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-4 font-bold text-white">Contact</h4>
            <div className="space-y-3 text-[#A1A1AA]">
              <a href={`mailto:${contactEmail}`} className="block break-all transition-colors hover:text-white">
                {contactEmail}
              </a>
              <a
                href={whatsappProjectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors hover:text-white"
              >
                WhatsApp
              </a>
              <p>Remote projects worldwide</p>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center text-sm text-[#A1A1AA] md:flex-row md:text-left">
          <p>&copy; {new Date().getFullYear()} Srinesh Reddy. Built for cinematic stories.</p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-semibold text-white transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp size={17} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
