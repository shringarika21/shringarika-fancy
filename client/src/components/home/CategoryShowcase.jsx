import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import OptimizedImage from '../common/OptimizedImage';

const categories = [
  {
    name: 'Makeup',
    slug: 'makeup',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=500&fit=crop',
    count: 45,
    gradient: 'from-pink-400 via-rose-400 to-red-500',
  },
  {
    name: 'Skincare',
    slug: 'skincare',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&h=500&fit=crop',
    count: 38,
    gradient: 'from-green-400 via-emerald-400 to-teal-500',
  },
  {
    name: 'Hair Care',
    slug: 'hair-care',
    image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=500&h=500&fit=crop',
    count: 25,
    gradient: 'from-amber-400 via-orange-400 to-red-500',
  },
  {
    name: 'Beauty Accessories',
    slug: 'beauty-accessories',
    image: 'https://images.unsplash.com/photo-1629022839877-61f0869e3a11?w=500&h=500&fit=crop',
    count: 30,
    gradient: 'from-purple-400 via-pink-400 to-rose-500',
  },
  {
    name: 'Jewellery & Fancy',
    slug: 'jewellery-fancy',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=500&fit=crop',
    count: 22,
    gradient: 'from-yellow-400 via-amber-400 to-orange-500',
  },
  {
    name: 'Personal Care',
    slug: 'personal-care',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&h=500&fit=crop',
    count: 28,
    gradient: 'from-blue-400 via-cyan-400 to-teal-500',
  },
];

export default function CategoryShowcase() {
  return (
    <section className="py-16 lg:py-24 bg-background" aria-labelledby="categories-title">
      <div className="container-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-16"
        >
          <h2 id="categories-title" className="section-title font-serif text-3xl sm:text-4xl font-semibold text-accent">
            Shop by Category
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Explore our curated collection of premium beauty products across all categories.
            Each category features handpicked items for your beauty needs.
          </p>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {categories.map((category, index) => (
            <motion.article
              key={category.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative aspect-square rounded-2xl overflow-hidden"
            >
              <Link
                to={`/shop?category=${category.slug}`}
                className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                aria-label={`Shop ${category.name} - ${category.count} products`}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <OptimizedImage
                    src={category.image}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 16vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-end p-4 lg:p-6">
                  <div className="text-white">
                    <h3 className="font-serif text-lg sm:text-xl font-semibold mb-1">
                      {category.name}
                    </h3>
                    <p className="text-white/80 text-sm sm:text-base">
                      {category.count} products
                    </p>
                  </div>

                  {/* Arrow Indicator */}
                  <div className="absolute bottom-4 lg:bottom-6 right-4 lg:right-6 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                      <ArrowRight className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </Link>

              {/* Sparkle overlay on hover */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute top-4 left-4">
                  <Sparkles className="w-6 h-6 text-gold animate-spin" />
                </div>
                <div className="absolute bottom-4 right-4">
                  <Sparkles className="w-6 h-6 text-gold animate-spin" style={{ animationDirection: 'reverse' }} />
                </div>
              </motion.div>
            </motion.article>
          ))}

          {/* View All Category Card */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: categories.length * 0.08 }}
            className="group relative aspect-square rounded-2xl bg-gradient-to-br from-primary via-secondary/30 to-accent/20 border-2 border-dashed border-secondary/30 flex items-center justify-center"
          >
            <Link
              to="/shop"
              className="text-center p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              aria-label="View all categories"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/50 backdrop-blur-sm flex items-center justify-center border border-primary/30"
              >
                <Sparkles className="w-8 h-8 text-accent" aria-hidden="true" />
              </motion.div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-accent mb-1">
                View All
              </h3>
              <p className="text-secondary text-sm">Explore complete collection</p>
            </Link>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
