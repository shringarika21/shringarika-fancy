import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Truck, RotateCcw, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { icon: Truck, title: 'Free Delivery', desc: 'On orders above ₹999' },
  { icon: RotateCcw, title: 'Easy Returns', desc: '7-day hassle-free returns' },
  { icon: Shield, title: 'Authentic Products', desc: '100% genuine cosmetics' },
  { icon: Sparkles, title: 'Expert Advice', desc: 'Personalized recommendations' },
];

export default function HeroBanner() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden" aria-labelledby="hero-title">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1920&q=60&fm=webp&auto=format"
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-accent/90 via-accent/70 to-secondary/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-accent/30" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gold/20 rounded-full blur-3xl animate-pulse" aria-hidden="true" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" aria-hidden="true" />

      <div className="container-padding relative z-10 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-gold" aria-hidden="true" />
            <span className="text-white font-medium text-sm">New Collection Launched</span>
            <span className="w-1 h-1 bg-gold rounded-full" />
            <span className="text-white font-medium text-sm">Up to 30% Off</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-white leading-tight text-balance"
          >
            Your Beauty,{' '}
            <span className="text-gold">Your Style,</span>{' '}
            <br />
            <span className="font-medium">Your Shringarika.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-white/90 leading-relaxed max-w-xl"
          >
            Discover premium cosmetics, nourishing skincare, elegant jewellery & fancy accessories
            at Bhilai&apos;s most trusted beauty destination. Authentic products, personalized service.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/shop"
              className="btn-primary group w-full sm:w-auto justify-center text-lg px-8 py-4"
            >
              Shop Now
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              to="/shop?newArrival=true"
              className="btn bg-white/10 text-white border-2 border-white/30 hover:bg-white/20 w-full sm:w-auto justify-center text-lg px-8 py-4"
            >
              Explore Collection
            </Link>
          </motion.div>

          {/* Trust Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 gap-4 sm:gap-6"
            role="list"
            aria-label="Store features"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="flex items-start space-x-3 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/15 transition-all"
                role="listitem"
              >
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-white text-sm">{feature.title}</p>
                  <p className="text-white/70 text-xs mt-0.5">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
        aria-hidden="true"
      >
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
