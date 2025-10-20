'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    number: '01',
    title: 'Connect Your Platforms',
    description: 'Link your Instagram, TikTok, and YouTube accounts in seconds. Set your brand voice and preferences.',
  },
  {
    number: '02',
    title: 'AI Discovers Viral Content',
    description: 'Our AI monitors influencers and automatically detects trending posts based on engagement metrics.',
  },
  {
    number: '03',
    title: 'Deep Content Analysis',
    description: 'Videos are analyzed using visual (BLIP) and audio (Whisper) AI to understand the full context.',
  },
  {
    number: '04',
    title: 'Generate Smart Comments',
    description: 'GPT-4 creates contextual, brand-aligned comments that sound authentic and drive engagement.',
  },
  {
    number: '05',
    title: 'Review & Post',
    description: 'Approve comments from your dashboard, browser extension, or mobile app. Post with one click.',
  },
];

export default function HowItWorks() {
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
            How <span className="gradient-text">Qomenta AI</span> Works
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From discovery to posting in under 2 minutes
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 transform -translate-x-1/2" />

          <div className="space-y-20">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="flex-1 glass-effect p-8 rounded-2xl">
                  <div className="text-6xl font-bold gradient-text mb-4">{step.number}</div>
                  <h3 className="text-3xl font-bold mb-4">{step.title}</h3>
                  <p className="text-gray-400 text-lg">{step.description}</p>
                </div>

                {/* Center circle indicator */}
                <div className="hidden lg:block w-16 h-16 glass-effect rounded-full border-4 border-indigo-500 flex items-center justify-center flex-shrink-0">
                  <div className="w-4 h-4 bg-indigo-500 rounded-full" />
                </div>

                <div className="flex-1 lg:block hidden" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
