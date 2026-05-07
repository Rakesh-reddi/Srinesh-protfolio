'use client';

import { motion } from 'framer-motion';
import { process as processSteps } from '@/data/portfolio';
import { ArrowRight } from 'lucide-react';
import { whatsappProjectLink } from '@/lib/links';

export function Process() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-24 px-4 md:px-8 border-t border-[#2D2D2D]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            My Workflow
          </h2>
          <p className="text-[#A1A1AA] text-lg md:text-xl">
            A proven process that delivers exceptional results
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Horizontal Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#FF6A00]/20 via-[#FF6A00]/40 to-[#FF6A00]/20 transform -translate-y-1/2" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {processSteps.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                {/* Card */}
                <div className="glassmorphism p-8 rounded-2xl relative z-10">
                  {/* Step Number */}
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-[#FF6A00] rounded-full flex items-center justify-center text-white font-bold text-xl neon-glow">
                    {item.step}
                  </div>

                  {/* Content */}
                  <div className="pt-6">
                    <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-[#A1A1AA] leading-relaxed">{item.description}</p>
                  </div>

                  {/* Arrow */}
                  {i < processSteps.length - 1 && (
                    <motion.div
                      animate={{ x: [0, 8, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="hidden lg:block absolute -right-12 top-1/2 transform -translate-y-1/2 text-[#FF6A00]"
                    >
                      <ArrowRight size={24} />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 glassmorphism p-8 rounded-2xl text-center"
        >
          <p className="text-[#A1A1AA] text-lg">
            From concept to delivery, I ensure every project is handled with precision and
            creativity. Ready to turn your vision into reality?
          </p>
          <motion.a
            href={whatsappProjectLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 px-8 py-3 bg-[#FF6A00] text-white font-bold rounded-full neon-glow-sm hover:shadow-lg transition-all duration-300"
          >
            Get Started Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
