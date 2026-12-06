import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Heart, Sparkles, Award } from 'lucide-react';
import OptimizedImage from '../common/OptimizedImage';

const storyStats = [
  { value: '500+', label: 'Premium Products' },
  { value: '100+', label: 'Trusted Brands' },
  { value: '5K+', label: 'Happy Customers' },
  { value: '8+', label: 'Years of Service' },
];

const values = [
  {
    icon: Heart,
    title: 'Authenticity Guaranteed',
    desc: 'Every product sourced from authorized distributors. No compromises on quality.',
  },
  {
    icon: Sparkles,
    title: 'Expert Curation',
    desc: 'Handpicked by beauty experts who understand Indian skin tones and preferences.',
  },
  {
    icon: Award,
    title: 'Local Trust',
    desc: 'Serving Bhilai community for years. We know our customers by name.',
  },
  {
    icon: MapPin,
    title: 'Personal Touch',
    desc: 'Walk into our store for personalized consultations and product trials.',
  },
];

export default function StoreStory() {
  return (
    <section className="py-16 lg:py-24 bg-background" aria-labelledby="story-title">
      <div className="container-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <OptimizedImage
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=1000&fit=crop"
                alt="Shringarika Fancy store interior - elegant cosmetics display"
                className="w-full h-full object-cover"
                fill
                priority={true}
              />
            </div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -left-6 lg:-left-8 bg-white rounded-2xl shadow-elegant p-6 border border-primary/30"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-serif text-xl font-bold text-accent">Visit Our Store</p>
                  <p className="text-sm text-muted">Dakshin Gangotri, Supela, Bhilai</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold/20 rounded-full blur-2xl" aria-hidden="true" />
            <div className="absolute bottom-4 left-4 w-16 h-16 bg-accent/10 rounded-full blur-2xl" aria-hidden="true" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-8">
              {/* Header */}
              <div>
                <span className="badge-gold mb-4 inline-block">Our Story</span>
                <h2 id="story-title" className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-accent leading-tight">
                  Your Trusted Beauty Destination in Bhilai
                </h2>
              </div>

              {/* Story Text */}
              <div className="space-y-4 text-muted leading-relaxed">
                <p className="text-lg">
                  Founded with a passion for beauty and a commitment to authenticity,
                  <strong className="text-text">Shringarika Fancy</strong> has been the go-to cosmetics destination
                  for beauty enthusiasts in Bhilai and surrounding areas.
                </p>
                <p>
                  Located at <strong className="text-text">Dakshin Gangotri Circus Ground Road, Supela</strong>,
                  our store brings you a carefully curated collection of premium makeup, skincare, hair care,
                  beauty accessories, elegant jewellery, and fancy items — all under one roof.
                </p>
                <p>
                  We believe that beauty is personal. That&apos;s why our trained beauty consultants take the time
                  to understand your unique needs, skin type, and style preferences before recommending products.
                  Whether you&apos;re looking for your perfect foundation shade, a bridal jewellery set, or daily
                  skincare essentials — we&apos;re here to help you shine.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 lg:gap-6 pt-4">
                {storyStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="p-4 rounded-2xl bg-white border border-primary/30"
                  >
                    <p className="font-serif text-2xl lg:text-3xl font-bold text-accent">{stat.value}</p>
                    <p className="text-sm text-muted mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Values */}
              <div className="space-y-4 pt-4">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.8 + index * 0.08 }}
                    className="flex items-start space-x-4 p-4 rounded-xl bg-white border border-primary/30 hover:border-secondary/30 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-5 h-5 text-accent" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-medium text-text">{value.title}</h4>
                      <p className="text-sm text-muted mt-1">{value.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <Link to="/contact" className="btn-primary justify-center group">
                  Visit Our Store
                  <MapPin className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link to="/shop" className="btn-secondary justify-center">
                  Shop Online
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
