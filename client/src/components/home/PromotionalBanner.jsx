import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Gift, Truck } from 'lucide-react';

const promos = [
  {
    id: 1,
    title: 'Welcome Offer',
    subtitle: 'First Order Special',
    description: 'Get 15% off on your first purchase. Use code WELCOME15 at checkout.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc5469b?w=800&h=400&fit=crop',
    cta: 'Shop Now',
    href: '/shop',
    gradient: 'from-rose-500 via-pink-500 to-fuchsia-500',
    icon: Gift,
  },
  {
    id: 2,
    title: 'Skincare Essentials',
    subtitle: 'Build Your Routine',
    description: 'Curated skincare sets for every skin type. Save up to 25% on bundles.',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&h=400&fit=crop',
    cta: 'Explore Sets',
    href: '/shop?category=skincare',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    icon: Sparkles,
  },
  {
    id: 3,
    title: 'Bridal Collection',
    subtitle: 'For Your Special Day',
    description: 'Exclusive bridal makeup & jewellery collections. Book a consultation today.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=400&fit=crop',
    cta: 'View Collection',
    href: '/shop?category=jewellery-fancy',
    gradient: 'from-amber-500 via-yellow-500 to-orange-500',
    icon: Truck,
  },
];

export default function PromotionalBanner() {
  return (
    <section className="py-16 lg:py-24 bg-background" aria-labelledby="promo-title">
      <div className="container-padding">
        <h2 id="promo-title" className="sr-only">Special Offers</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {promos.map((promo, index) => (
            <motion.article
              key={promo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group rounded-2xl overflow-hidden"
            >
              <Link
                to={promo.href}
                className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                aria-label={`${promo.title} - ${promo.description}`}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={promo.image}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${promo.gradient} opacity-90`} />
                  <div className="absolute inset-0 bg-gradient-to-l from-black/30 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="relative z-10 h-full p-6 lg:p-8 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4">
                      <promo.icon className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <span className="text-white/80 text-sm font-medium uppercase tracking-wider mb-2 block">
                      {promo.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-white mb-3">
                      {promo.title}
                    </h3>
                    <p className="text-white/90 leading-relaxed mb-6">
                      {promo.description}
                    </p>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-between">
                    <span className="btn bg-white text-accent font-medium px-6 py-3 group-hover:bg-gold group-hover:text-accent transition-all duration-300">
                      {promo.cta}
                      <motion.span
                        whileHover={{ x: 4 }}
                        className="inline-block ml-2"
                      >
                        →
                      </motion.span>
                    </span>

                    {/* Decorative sparkles */}
                    <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {[1, 2, 3].map((i) => (
                        <motion.span
                          key={i}
                          initial={{ scale: 0, rotate: -45 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
                          className="w-2 h-2 bg-gold rounded-full"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Link>

              {/* Hover shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
