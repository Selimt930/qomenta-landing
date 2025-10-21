'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Animated particles background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particle ${15 + Math.random() * 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Abstract lines */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#007BFF" />
              <stop offset="50%" stopColor="#E100FF" />
              <stop offset="100%" stopColor="#00E7FF" />
            </linearGradient>
          </defs>
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="url(#line-gradient)" strokeWidth="2" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="url(#line-gradient)" strokeWidth="2" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="gradient-text">Boost engagement</span>
            <br />
            with AI-powered creativity
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-muted mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Qomenta.ai helps creators and marketers generate context-aware comments, content ideas, and AI videos that grow your audience — not your workload.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button className="px-10 py-5 bg-primary rounded-lg text-lg font-bold hover-glow text-white shadow-lg">
              Start for Free
            </button>
            <button className="px-10 py-5 border border-muted/30 rounded-lg text-lg font-semibold hover:border-primary transition-all duration-300">
              Watch Demo
            </button>
          </motion.div>

          {/* Mockup placeholder */}
          <motion.div
            className="mt-20 relative"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <div className="glass-effect rounded-2xl p-8 border border-primary/20 neon-glow">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Comment Queue Mock */}
                <div className="space-y-3">
                  <div className="text-sm font-bold text-muted mb-4">Comment Queue</div>
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-background/50 p-3 rounded-lg border border-primary/10">
                      <div className="h-2 bg-gradient-to-r from-primary to-magenta rounded w-3/4 mb-2"></div>
                      <div className="h-2 bg-muted/20 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>

                {/* Analytics Mock */}
                <div className="space-y-3">
                  <div className="text-sm font-bold text-muted mb-4">Engagement Analytics</div>
                  <div className="bg-background/50 p-4 rounded-lg border border-magenta/10">
                    <div className="text-3xl font-bold gradient-text">+340%</div>
                    <div className="text-sm text-muted">Engagement Rate</div>
                  </div>
                  <div className="bg-background/50 p-4 rounded-lg border border-cyan/10">
                    <div className="text-3xl font-bold gradient-text">2.4K</div>
                    <div className="text-sm text-muted">Comments Generated</div>
                  </div>
                </div>

                {/* AI Ideas Mock */}
                <div className="space-y-3">
                  <div className="text-sm font-bold text-muted mb-4">AI Content Ideas</div>
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-background/50 p-3 rounded-lg border border-cyan/10">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded bg-gradient-to-br from-primary to-magenta"></div>
                        <div className="h-2 bg-foreground/80 rounded w-20"></div>
                      </div>
                      <div className="h-2 bg-muted/20 rounded w-full"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-muted/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
