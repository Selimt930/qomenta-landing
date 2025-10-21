'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Analytics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 px-4 bg-gradient-to-b from-transparent via-magenta/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            See what engagement
            <br />
            <span className="gradient-text">really looks like</span>
          </h2>
        </motion.div>

        <motion.div
          className="glass-effect rounded-3xl p-8 md:p-12 border border-primary/20 neon-glow"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* KPI Cards */}
            <div className="bg-background/50 rounded-2xl p-6 border border-primary/10">
              <div className="text-5xl font-black gradient-text mb-2">+340%</div>
              <div className="text-muted">Engagement Rate</div>
              <div className="mt-4 h-2 bg-muted/10 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-gradient-to-r from-primary to-magenta rounded-full"></div>
              </div>
            </div>

            <div className="bg-background/50 rounded-2xl p-6 border border-magenta/10">
              <div className="text-5xl font-black gradient-text mb-2">2.4K</div>
              <div className="text-muted">Comments Generated</div>
              <div className="mt-4 h-2 bg-muted/10 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-magenta to-cyan rounded-full"></div>
              </div>
            </div>

            <div className="bg-background/50 rounded-2xl p-6 border border-cyan/10">
              <div className="text-5xl font-black gradient-text mb-2">18.5h</div>
              <div className="text-muted">Time Saved This Month</div>
              <div className="mt-4 h-2 bg-muted/10 rounded-full overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-cyan to-primary rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Chart Visualization */}
          <div className="bg-background/30 rounded-2xl p-8 border border-primary/5">
            <div className="flex items-end justify-between h-48 gap-4">
              {[40, 65, 45, 80, 70, 95, 85].map((height, index) => (
                <motion.div
                  key={index}
                  className="flex-1 bg-gradient-to-t from-primary to-magenta rounded-t-lg relative group"
                  initial={{ height: 0 }}
                  animate={isInView ? { height: `${height}%` } : {}}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-foreground text-background text-xs px-2 py-1 rounded font-bold">
                      {height}%
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-muted">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <div key={day} className="flex-1 text-center">{day}</div>
              ))}
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-xl text-muted italic">
              Real engagement, powered by real intelligence.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
