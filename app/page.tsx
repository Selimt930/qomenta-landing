'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Hero from '@/components/Hero';
import WhyQomenta from '@/components/WhyQomenta';
import CommentFlow from '@/components/CommentFlow';
import IdeaGeneration from '@/components/IdeaGeneration';
import Analytics from '@/components/Analytics';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1, 0.8, 0.5, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.1]);

  return (
    <div ref={containerRef} className="relative">
      {/* Animated Background */}
      <motion.div
        className="fixed top-0 left-0 w-full h-screen z-0"
        style={{ opacity, scale }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      </motion.div>

      {/* Gradient mesh overlay */}
      <div className="fixed inset-0 z-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-magenta rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-cyan rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Hero />
        <WhyQomenta />
        <CommentFlow />
        <IdeaGeneration />
        <Analytics />
        <Testimonials />
        <Pricing />
        <CTA />
        <Footer />
      </div>
    </div>
  );
}
