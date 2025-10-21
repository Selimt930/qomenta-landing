'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const ideas = [
  {
    type: 'Video Script',
    title: '5 AI Tools That Will Change Your Workflow',
    engagement: 'High viral potential',
    color: 'from-primary to-cyan',
  },
  {
    type: 'Comment Hook',
    title: 'This is exactly what I needed to hear today',
    engagement: 'Authentic and relatable',
    color: 'from-magenta to-primary',
  },
  {
    type: 'Content Idea',
    title: 'Behind the scenes: How we hit 100K followers',
    engagement: 'Story-driven',
    color: 'from-cyan to-magenta',
  },
  {
    type: 'Engagement Question',
    title: 'What is your biggest content creation struggle?',
    engagement: 'Community builder',
    color: 'from-primary to-magenta',
  },
];

export default function IdeaGeneration() {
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
            Never run out of ideas
            <br />
            <span className="gradient-text">— again</span>
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            AI-generated content ideas, titles, and scripts tailored to your brand
          </p>
        </motion.div>

        <div className="overflow-x-auto pb-8 scrollbar-hide">
          <div className="flex gap-6 min-w-max px-4">
            {ideas.map((idea, index) => (
              <motion.div
                key={index}
                className="w-80 flex-shrink-0"
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="glass-effect p-6 rounded-2xl border border-primary/20 hover-glow h-full group">
                  <div className={`inline-block px-4 py-2 rounded-full text-xs font-bold mb-4 bg-gradient-to-r ${idea.color}`}>
                    {idea.type}
                  </div>

                  <h3 className="text-xl font-bold mb-4 text-foreground leading-snug">
                    {idea.title}
                  </h3>

                  <div className="flex items-center gap-2 text-sm text-muted">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    {idea.engagement}
                  </div>

                  <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-sm text-primary font-semibold flex items-center gap-2">
                      Generate More →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button className="px-10 py-5 bg-primary rounded-lg text-lg font-bold hover-glow text-white shadow-lg">
            Generate Ideas Free
          </button>
        </motion.div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
