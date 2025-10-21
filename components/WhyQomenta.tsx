'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    icon: '🧠',
    title: 'Understand Context',
    description: 'AI analyzes post tone and audience to craft perfect responses every time.',
  },
  {
    icon: '💬',
    title: 'Generate Comments That Click',
    description: 'Crafts meaningful, brand-aligned responses that drive real engagement.',
  },
  {
    icon: '📊',
    title: 'Measure What Works',
    description: 'Tracks engagement lift and sentiment score to optimize your strategy.',
  },
];

export default function WhyQomenta() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Your content deserves more engagement<br />
            <span className="gradient-text">— not more effort</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="glass-effect p-8 rounded-2xl border border-primary/20 hover-glow h-full">
                <div className="text-6xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">{feature.title}</h3>
                <p className="text-muted text-lg leading-relaxed">{feature.description}</p>
              </div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-magenta/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <button className="px-10 py-5 bg-primary rounded-lg text-lg font-bold hover-glow text-white shadow-lg">
            Start for Free
          </button>
        </motion.div>
      </div>
    </section>
  );
}
