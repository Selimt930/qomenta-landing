'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Content Creator',
    handle: '@sarahcreates',
    avatar: '👩‍💼',
    content: 'Went from 2K to 50K followers in 3 months. Qomenta helped me stay consistent with engagement.',
    result: '+2,400% growth',
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Social Media Manager',
    handle: '@marketingpro',
    avatar: '👨‍💻',
    content: 'Managing 20+ client accounts used to be impossible. Now I do it in half the time with better results.',
    result: '18h saved/week',
  },
  {
    name: 'Emily Thompson',
    role: 'Agency Owner',
    handle: '@growthagency',
    avatar: '👩‍🎨',
    content: 'The ROI is insane. Clients love seeing their engagement metrics skyrocket month over month.',
    result: '+340% engagement',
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
            Creators and brands
            <br />
            <span className="gradient-text">love Qomenta</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="glass-effect p-8 rounded-2xl border border-primary/20 hover-glow h-full">
                {/* Result badge */}
                <div className="inline-block px-4 py-2 rounded-full text-xs font-bold mb-6 bg-gradient-to-r from-primary to-magenta">
                  {testimonial.result}
                </div>

                {/* Quote */}
                <p className="text-foreground mb-6 text-lg leading-relaxed italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-muted/10">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <div className="font-bold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted">{testimonial.role}</div>
                    <div className="text-sm text-primary">{testimonial.handle}</div>
                  </div>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-magenta/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
