'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { whatsappProjectLink } from '@/lib/links';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Work', 'About', 'Testimonials', 'Contact'];

  return (
    <>
      {/* Desktop Navbar */}
      <nav
        className={`hidden md:flex fixed top-0 left-0 right-0 z-50 items-center justify-between px-8 py-6 transition-all duration-300 ${
          scrolled ? 'glassmorphism mx-4 mt-4 rounded-full' : ''
        }`}
      >
        {/* Logo */}
        <Link href="/" className="text-white font-bold text-xl tracking-tight">
          Srinesh Reddy
        </Link>

        {/* Center Menu */}
        <div className="hidden lg:flex gap-12">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <motion.a
          href={whatsappProjectLink}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 bg-[#FF6A00] text-white text-sm font-semibold rounded-full neon-glow-sm hover:shadow-lg transition-all duration-300"
        >
          Hire Me
        </motion.a>
      </nav>

      {/* Mobile Navbar */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-50 glassmorphism mx-4 mt-4 rounded-full px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-white font-bold text-lg">
          Srinesh
        </Link>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-white p-2"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: mobileOpen ? 1 : 0, y: mobileOpen ? 0 : -20 }}
        transition={{ duration: 0.3 }}
        className={`fixed top-20 left-4 right-4 glassmorphism rounded-2xl p-6 z-40 md:hidden ${
          mobileOpen ? 'block' : 'hidden pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-white/80 font-medium hover:text-white transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </a>
          ))}
          <motion.a
            href={whatsappProjectLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            className="mt-4 w-full px-4 py-2 bg-[#FF6A00] text-white font-semibold rounded-full neon-glow-sm"
          >
            Hire Me
          </motion.a>
        </div>
      </motion.div>
    </>
  );
}
