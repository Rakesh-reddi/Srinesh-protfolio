'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { ScrollProgress } from '@/components/scroll-progress';
import { LoadingScreen } from '@/components/loading-screen';
import { Hero } from '@/components/hero';
import { ScrollMarquee } from '@/components/scroll-marquee';
import { BestEdits } from '@/components/best-edits';
import { BeforeAfterSlider } from '@/components/before-after-slider';
import { CaseStudy } from '@/components/case-study';
import { Services } from '@/components/services';
import { Packages } from '@/components/packages';
import { Stats } from '@/components/stats';
import { About } from '@/components/about';
import { Process } from '@/components/process';
import { Testimonials } from '@/components/testimonials';
import { FAQ } from '@/components/faq';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {!loading && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-[#0B0B0B] text-white overflow-x-hidden film-grain"
        >
          <ScrollProgress />
          <Navbar />
          <Hero />
          <ScrollMarquee />
          <BestEdits />
          <CaseStudy />
          <BeforeAfterSlider />
          <Services />
          <Packages />
          <Stats />
          <About />
          <Process />
          <Testimonials />
          <FAQ />
          <Contact />
          <Footer />
        </motion.main>
      )}
    </>
  );
}
