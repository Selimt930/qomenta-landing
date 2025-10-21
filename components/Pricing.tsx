'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for trying out Qomenta',
    features: [
      '10 AI comments per month',
      '5 content ideas',
      'Basic analytics',
      'Chrome extension',
      'Community support',
    ],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Creator',
    price: '$29',
    description: 'For serious content creators',
    features: [
      'Unlimited AI comments',
      'Unlimited content ideas',
      'Advanced analytics',
      'All platforms (IG, TikTok, YT)',
      'Priority support',
      'Custom brand voice',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Agency',
    price: '$99',
    description: 'For teams and agencies',
    features: [
      'Everything in Creator',
      'Multi-account management',
      'Team collaboration',
      'White-label reports',
      'API access',
      'Dedicated account manager',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function Pricing() {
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
            Simple plans built for
            <br />
            <span className="gradient-text">engagement</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-primary to-magenta px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                </div>
              )}

              <div className={`glass-effect p-8 rounded-2xl border h-full ${
                plan.popular
                  ? 'border-primary neon-glow'
                  : 'border-primary/20 hover-glow'
              }`}>
                {/* Plan header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted text-sm">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline">
                    <span className="text-5xl font-black gradient-text">{plan.price}</span>
                    <span className="text-muted ml-2">/month</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-muted">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button className={`w-full py-4 rounded-lg font-bold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-primary text-white hover-glow shadow-lg'
                    : 'border border-primary/30 hover:border-primary'
                }`}>
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
