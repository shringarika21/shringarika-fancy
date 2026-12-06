import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Truck, Shield, Heart, Star } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: '100% Authentic Products',
    description: 'We source directly from authorized distributors and brands. Every product is genuine and fresh.',
  },
  {
    icon: Heart,
    title: 'Personalized Beauty Advice',
    description: 'Our trained beauty consultants help you find the perfect products for your skin type and preferences.',
  },
  {
    icon: Sparkles,
    title: 'Curated Premium Selection',
    description: 'Handpicked collections from top Indian and international beauty brands you trust and love.',
  },
  {
    icon: Truck,
    title: 'Fast Local Delivery',
    description: 'Free delivery within Bhilai on orders above ₹999. Express shipping available across India.',
  },
  {
    icon: Star,
    title: 'Loyalty Rewards',
    description: 'Earn points on every purchase. Redeem for discounts on future orders. Exclusive member offers.',
  },
  {
    icon: Heart,
    title: 'Easy Returns & Exchange',
    description: '7-day hassle-free return policy. Not satisfied? We\'ll make it right with a smile.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-white" aria-labelledby="why-choose-title">
      <div className="container-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 id="why-choose-title" className="section-title font-serif text-3xl sm:text-4xl font-semibold text-accent">
            Why Choose Shringarika Fancy?
          </h2>
          <p className="mt-4 text-muted leading-relaxed text-lg">
            More than just a cosmetics store — we&apos;re your trusted beauty partner in Bhilai.
            Discover the difference of shopping with a local expert who truly cares.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 lg:p-8 rounded-2xl bg-background border border-primary/50 hover:border-secondary/30 hover:shadow-medium transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <feature.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-accent mb-3">
                {feature.title}
              </h3>
              <p className="text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
