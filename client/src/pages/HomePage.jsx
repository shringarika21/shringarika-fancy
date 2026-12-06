import React from 'react';
import { motion } from 'framer-motion';
import HeroBanner from '../components/home/HeroBanner';
import CategoryShowcase from '../components/home/CategoryShowcase';
import FeaturedProducts from '../components/home/FeaturedProducts';
import PromotionalBanner from '../components/home/PromotionalBanner';
import WhyChooseUs from '../components/home/WhyChooseUs';
import StoreStory from '../components/home/StoreStory';
import Testimonials from '../components/home/Testimonials';
import LocationContact from '../components/home/LocationContact';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      <HeroBanner />
      <CategoryShowcase />
      <FeaturedProducts title="Best Sellers" filter="isBestSeller" onViewAll={() => {}} />
      <PromotionalBanner />
      <FeaturedProducts title="New Arrivals" filter="isNewArrival" onViewAll={() => {}} />
      <WhyChooseUs />
      <StoreStory />
      <Testimonials />
      <LocationContact />
    </motion.div>
  );
}
