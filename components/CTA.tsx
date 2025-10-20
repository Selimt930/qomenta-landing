'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 px-4">
      <motion.div
        className="max-w-5xl mx-auto glass-effect p-12 md:p-16 rounded-3xl text-center relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 animate-pulse" />

        <div className="relative z-10">
          <motion.h2
            className="text-4xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Ready to <span className="gradient-text">10x</span> your engagement?
          </motion.h2>

          <motion.p
            className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Join thousands of creators and agencies using Qomenta AI to automate their
            social media engagement and grow faster.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button className="px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full text-lg font-semibold hover:scale-105 transition-transform duration-200 shadow-lg shadow-indigo-500/50">
              Start Free Trial - No Credit Card
            </button>
            <button className="px-10 py-5 glass-effect rounded-full text-lg font-semibold hover:bg-white/10 transition-colors duration-200">
              Schedule Demo
            </button>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-gray-400"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="flex items-center gap-2">
              <span className="text-green-400">✓</span> 14-day free trial
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400">✓</span> No credit card required
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400">✓</span> Cancel anytime
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
