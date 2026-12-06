import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../shop/ProductCard';
import { useCart } from '../../context/CartContext';

const mockProducts = [
  {
    _id: '1',
    name: 'Velvet Matte Lipstick - Ruby Red',
    slug: 'velvet-matte-lipstick-ruby-red',
    price: 499,
    discountPrice: 399,
    images: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=500&fit=crop'],
    category: { name: 'Makeup' },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    numReviews: 124,
    stock: 50,
  },
  {
    _id: '2',
    name: 'Glow Foundation SPF 30 - Natural Beige',
    slug: 'glow-foundation-spf-30-natural-beige',
    price: 899,
    discountPrice: 749,
    images: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=500&fit=crop'],
    category: { name: 'Makeup' },
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.8,
    numReviews: 89,
    stock: 30,
  },
  {
    _id: '3',
    name: 'Eyeshadow Palette - Rose Gold Dreams',
    slug: 'eyeshadow-palette-rose-gold-dreams',
    price: 1299,
    discountPrice: 999,
    images: ['https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&h=500&fit=crop'],
    category: { name: 'Makeup' },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    numReviews: 156,
    stock: 25,
  },
  {
    _id: '4',
    name: 'Vitamin C Brightening Serum',
    slug: 'vitamin-c-brightening-serum',
    price: 1499,
    discountPrice: 1199,
    images: ['https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&h=500&fit=crop'],
    category: { name: 'Skincare' },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    numReviews: 203,
    stock: 35,
  },
  {
    _id: '5',
    name: 'Hyaluronic Acid Moisturizer',
    slug: 'hyaluronic-acid-moisturizer',
    price: 899,
    discountPrice: 749,
    images: ['https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&h=500&fit=crop'],
    category: { name: 'Skincare' },
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.8,
    numReviews: 67,
    stock: 45,
  },
  {
    _id: '6',
    name: 'Argan Oil Hair Serum',
    slug: 'argan-oil-hair-serum',
    price: 649,
    discountPrice: 549,
    images: ['https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=500&h=500&fit=crop'],
    category: { name: 'Hair Care' },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.8,
    numReviews: 91,
    stock: 40,
  },
  {
    _id: '7',
    name: 'Professional Makeup Brush Set - 12 Pcs',
    slug: 'professional-makeup-brush-set-12-pcs',
    price: 1499,
    discountPrice: 1199,
    images: ['https://images.unsplash.com/photo-1629022839877-61f0869e3a11?w=500&h=500&fit=crop'],
    category: { name: 'Beauty Accessories' },
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: false,
    rating: 4.8,
    numReviews: 78,
    stock: 20,
  },
  {
    _id: '8',
    name: 'Pearl Drop Earrings - Gold Plated',
    slug: 'pearl-drop-earrings-gold-plated',
    price: 1299,
    discountPrice: 999,
    images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=500&fit=crop'],
    category: { name: 'Jewellery & Fancy Items' },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.8,
    numReviews: 45,
    stock: 25,
  },
];

export default function FeaturedProducts({ title = 'Best Sellers', filter = 'bestSeller', showViewAll = true, onViewAll, className = '' }) {
  const { addToCart } = useCart();

  const filteredProducts = mockProducts.filter(p => p[filter]).slice(0, 8);

  return (
    <section className={`py-16 lg:py-24 bg-white ${className}`} aria-labelledby={`featured-${filter}-title`}>
      <div className="container-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
        >
          <div>
            <h2 id={`featured-${filter}-title`} className="section-title font-serif text-3xl sm:text-4xl font-semibold text-accent">
              {title}
            </h2>
            <p className="mt-2 text-muted">
              {filter === 'bestSeller' ? 'Our most loved products by beauty enthusiasts' :
               filter === 'isNewArrival' ? 'Fresh arrivals just for you' :
               'Handpicked favorites from our collection'}
            </p>
          </div>
          {showViewAll && (
            <button
              onClick={onViewAll}
              className="btn-outline mt-4 sm:mt-0 flex-shrink-0 group"
            >
              View All
              <motion.span
                whileHover={{ x: 4 }}
                className="inline-block"
              >
                →
              </motion.span>
            </button>
          )}
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <ProductCard
                product={product}
                variant="default"
                showQuickView={true}
                onQuickView={null} // Will be handled by parent
              />
            </motion.div>
          ))}

          {/* If less than 8 products, show skeleton placeholders */}
          {filteredProducts.length < 8 && Array.from({ length: 8 - filteredProducts.length }).map((_, i) => (
            <div key={`skeleton-${i}`} className="card card-hover">
              <div className="aspect-square skeleton bg-gradient-to-r from-primary/30 via-primary/50 to-primary/30" />
              <div className="p-4 space-y-3">
                <div className="h-4 w-3/4 skeleton rounded" />
                <div className="h-3 w-1/2 skeleton rounded" />
                <div className="h-5 w-1/4 skeleton rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
