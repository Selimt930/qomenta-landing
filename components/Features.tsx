'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    icon: '🧠',
    title: 'Intelligent Content Analysis',
    description: 'Analyzes both visual and audio content using BLIP and Whisper AI to understand what\'s actually happening in videos.',
  },
  {
    icon: '⚡',
    title: 'Time-Saving Automation',
    description: 'Automatically detects viral content across platforms and generates multiple comment options instantly.',
  },
  {
    icon: '🎯',
    title: 'Brand Voice Preservation',
    description: 'Customizable tone and messaging that maintains your authentic brand voice across all comments.',
  },
  {
    icon: '🌐',
    title: 'Multi-Platform Support',
    description: 'Seamless integration with Instagram, TikTok, and YouTube with browser extension and mobile apps.',
  },
  {
    icon: '📈',
    title: 'Viral Content Discovery',
    description: 'Real-time monitoring of influencer accounts with automated trending content detection and engagement-based filtering.',
  },
  {
    icon: '🤖',
    title: 'AI-Powered Intelligence',
    description: 'GPT-4 comment generation with multi-language support (90+ languages) and semantic search capabilities.',
  },
];

export default function Features() {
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
            Everything you need to
            <br />
            <span className="gradient-text">dominate social engagement</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Spend less time commenting, more time growing. Let AI handle the context
            analysis while you focus on strategy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="glass-effect p-8 rounded-2xl hover:bg-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
