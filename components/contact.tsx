'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, Instagram, Send } from 'lucide-react';
import { contactEmail, whatsappProjectLink } from '@/lib/links';

const projectTypes = ['Reel', 'YouTube', 'Ad', 'Brand Video'];
const formSubmitEndpoint = `https://formsubmit.co/ajax/${contactEmail}`;

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    project: '',
    type: 'Reel',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitted(false);
    setError('');

    try {
      const response = await fetch(formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          project_type: formData.type,
          mobile: formData.mobile,
          message: formData.project,
          _subject: `New video project inquiry - ${formData.type}`,
          _template: 'basic',
          _captcha: 'false',
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to send message');
      }

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormData({ name: '', email: '', mobile: '', project: '', type: 'Reel' });
    } catch {
      setError('Something went wrong. Please try WhatsApp or email directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="contact" className="py-16 px-4 sm:px-6 md:py-24 md:px-8 border-t border-[#2D2D2D]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Let&apos;s Create Something Cinematic
          </h2>
          <p className="text-[#A1A1AA] text-base sm:text-lg">
            Ready to bring your vision to life? Get in touch today.
          </p>
        </motion.div>

        {/* Form & Social */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Form */}
          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="lg:col-span-2 glassmorphism p-5 sm:p-8 rounded-2xl"
          >
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm"
              >
                Message sent to {contactEmail}. I&apos;ll get back to you soon.
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-300 text-sm"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-3">Project Type</label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, type })}
                      className={`rounded-full border px-3 py-2 text-sm font-semibold transition-colors ${
                        formData.type === type
                          ? 'border-[#FF6A00] bg-[#FF6A00] text-white'
                          : 'border-white/10 bg-[#1F1F1F] text-[#A1A1AA] hover:border-[#FF6A00]/60 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-white font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#1F1F1F] border border-[#2D2D2D] rounded-lg px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#FF6A00] transition-colors duration-300"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-white font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#1F1F1F] border border-[#2D2D2D] rounded-lg px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#FF6A00] transition-colors duration-300"
                  placeholder="your@email.com"
                />
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-white font-medium mb-2">Mobile Number</label>
                <input
                  type="tel"
                  name="mobile"
                  required
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full bg-[#1F1F1F] border border-[#2D2D2D] rounded-lg px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#FF6A00] transition-colors duration-300"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Project Details */}
              <div>
                <label className="block text-white font-medium mb-2">Project Details</label>
                <textarea
                  required
                  name="message"
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  rows={5}
                  className="w-full bg-[#1F1F1F] border border-[#2D2D2D] rounded-lg px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#FF6A00] transition-colors duration-300 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={submitting}
                className="w-full px-6 py-3 bg-[#FF6A00] text-white font-bold rounded-lg neon-glow-sm hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Send size={20} />
                {submitting ? 'Sending...' : 'Send Message'}
              </motion.button>
            </div>
          </motion.form>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="grid gap-4 sm:grid-cols-3 lg:block lg:space-y-6"
          >
            {/* WhatsApp CTA */}
            <motion.a
              href={whatsappProjectLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="block glassmorphism p-5 sm:p-6 rounded-2xl text-center hover:border-green-500 border border-[#2D2D2D] transition-colors duration-300"
            >
              <MessageCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">WhatsApp</h4>
              <p className="text-[#A1A1AA] text-sm">Quick chat & support</p>
            </motion.a>

            {/* Email Link */}
            <motion.a
              href={`mailto:${contactEmail}`}
              whileHover={{ scale: 1.05 }}
              className="block glassmorphism p-5 sm:p-6 rounded-2xl text-center hover:border-blue-500 border border-[#2D2D2D] transition-colors duration-300"
            >
              <Mail className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">Email</h4>
              <p className="text-[#A1A1AA] text-sm break-all">{contactEmail}</p>
            </motion.a>

            {/* Instagram Link */}
            <motion.a
              href="https://instagram.com/srineshreddy"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="block glassmorphism p-5 sm:p-6 rounded-2xl text-center hover:border-pink-500 border border-[#2D2D2D] transition-colors duration-300"
            >
              <Instagram className="w-12 h-12 text-pink-400 mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">Instagram</h4>
              <p className="text-[#A1A1AA] text-sm">@srineshreddy</p>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating WhatsApp CTA */}
      <motion.a
        href={whatsappProjectLink}
        target="_blank"
        rel="noopener noreferrer"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-xl hover:shadow-2xl neon-glow transition-all duration-300 z-40"
      >
        <MessageCircle className="h-6 w-6 sm:h-8 sm:w-8" />
      </motion.a>
    </section>
  );
}
