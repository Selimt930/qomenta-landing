'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    number: '01',
    title: 'Fetch a post',
    description: 'Via browser extension or link',
    icon: '🔗',
  },
  {
    number: '02',
    title: 'AI analyzes',
    description: 'Tone, topic & audience context',
    icon: '🔍',
  },
  {
    number: '03',
    title: 'Generate perfect comment',
    description: 'Brand-aligned & contextual',
    icon: '✨',
  },
  {
    number: '04',
    title: 'Publish or save',
    description: 'One-click posting to queue',
    icon: '🚀',
  },
];

export default function CommentFlow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 px-4 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            From post to powerful reply
            <br />
            <span className="gradient-text">— in seconds</span>
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Our AI-powered workflow makes engagement effortless
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="glass-effect p-8 rounded-2xl border border-primary/20 hover-glow h-full">
                {/* Step number */}
                <div className="text-6xl font-black gradient-text mb-4">{step.number}</div>

                {/* Icon */}
                <div className="text-5xl mb-4">{step.icon}</div>

                {/* Title and description */}
                <h3 className="text-xl font-bold mb-2 text-foreground">{step.title}</h3>
                <p className="text-muted">{step.description}</p>
              </div>

              {/* Arrow connector (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="url(#arrow-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <defs>
                      <linearGradient id="arrow-gradient" x1="5" y1="12" x2="19" y2="12">
                        <stop offset="0%" stopColor="#007BFF" />
                        <stop offset="100%" stopColor="#E100FF" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <button className="px-10 py-5 border border-primary rounded-lg text-lg font-semibold hover-glow">
            Try the Extension →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
