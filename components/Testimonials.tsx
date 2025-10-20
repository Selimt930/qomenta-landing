'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Social Media Manager',
    company: 'TechFlow',
    avatar: '👩‍💼',
    content: 'Qomenta AI has completely transformed our engagement strategy. We went from spending 3 hours daily on commenting to just 20 minutes reviewing AI-generated suggestions.',
  },
  {
    name: 'Marcus Chen',
    role: 'Content Creator',
    company: 'Independent',
    avatar: '👨‍🎨',
    content: 'The context analysis is incredible. Comments actually feel natural and relevant to the video content. My engagement rate increased by 340% in just 2 weeks.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Agency Owner',
    company: 'Growth Labs',
    avatar: '👩‍💻',
    content: 'Managing 50+ client accounts used to be a nightmare. Now our team handles everything efficiently with the multi-platform dashboard and automation.',
  },
];

export default function Testimonials() {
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
            Loved by <span className="gradient-text">creators & agencies</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join thousands of social media professionals who trust Qomenta AI
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="glass-effect p-8 rounded-2xl hover:bg-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center mb-6">
                <div className="text-5xl mr-4">{testimonial.avatar}</div>
                <div>
                  <div className="font-bold text-lg">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">{testimonial.role}</div>
                  <div className="text-indigo-400 text-sm">{testimonial.company}</div>
                </div>
              </div>
              <p className="text-gray-300 italic">&ldquo;{testimonial.content}&rdquo;</p>
              <div className="mt-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
