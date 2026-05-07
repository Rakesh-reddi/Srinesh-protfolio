'use client';

import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How fast can you deliver an edit?',
    answer:
      'Short-form edits can usually be delivered quickly depending on footage length and complexity. Larger YouTube or brand projects are scheduled with a clear timeline before work starts.',
  },
  {
    question: 'Do you add captions, sound effects, and motion graphics?',
    answer:
      'Yes. Captions, sound design, zooms, motion graphics, color polish, and platform-ready exports can all be included based on the project style.',
  },
  {
    question: 'Can you edit both reels and long-form videos?',
    answer:
      'Yes. The workflow supports short-form reels, YouTube videos, brand films, ads, launch videos, and repurposed content from longer footage.',
  },
  {
    question: 'How do revisions work?',
    answer:
      'After the first delivery, you can share notes and timestamps. Revisions are handled clearly so the final version matches your brand, pacing, and creative direction.',
  },
];

export function FAQ() {
  return (
    <section className="border-t border-[#2D2D2D] px-4 py-16 sm:px-6 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#FFB27A] sm:text-sm sm:tracking-[0.22em]">
            FAQ
          </p>
          <h2 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Questions clients usually ask.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Quick answers so it is easier to understand the process before starting a project.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-6"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`} className="border-white/10">
                <AccordionTrigger className="text-left text-base font-bold text-white hover:text-[#FFB27A] sm:text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#A1A1AA] leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
