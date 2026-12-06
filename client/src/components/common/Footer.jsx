import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageSquare, MapPin, Phone, Mail, Clock, ArrowRight, Sparkles } from 'lucide-react';

const storeInfo = {
  name: 'Shringarika Fancy',
  tagline: 'Your Beauty, Your Style, Your Shringarika.',
  address: 'Dakshin Gangotri Circus Ground Road, Supela, Bhilai, Chhattisgarh – 490023, India',
  phone: '+91 8962881014',
  whatsapp: '918962881014',
  email: 'info@shringarika.com',
  googleMaps: 'https://maps.app.goo.gl/rbbR8oHPeq6LPoZK8',
  workingHours: 'Mon - Sat: 10:00 AM - 8:00 PM\nSun: 11:00 AM - 6:00 PM',
};

const footerLinks = {
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Shop All', href: '/shop' },
    { label: 'New Arrivals', href: '/shop?newArrival=true' },
    { label: 'Best Sellers', href: '/shop?bestSeller=true' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ],
  categories: [
    { label: 'Makeup', href: '/shop?category=makeup' },
    { label: 'Skincare', href: '/shop?category=skincare' },
    { label: 'Hair Care', href: '/shop?category=hair-care' },
    { label: 'Beauty Accessories', href: '/shop?category=beauty-accessories' },
    { label: 'Jewellery & Fancy', href: '/shop?category=jewellery-fancy' },
    { label: 'Personal Care', href: '/shop?category=personal-care' },
  ],
  support: [
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Returns & Exchange', href: '/returns' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'FAQs', href: '/faqs' },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text text-background relative overflow-hidden" role="contentinfo">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-secondary to-accent" />

      {/* Main Footer Content */}
      <div className="container-padding py-16 lg:py-24 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center space-x-2 font-serif text-3xl font-semibold text-white" aria-label="Shringarika Fancy - Home">
              <span>Shringarika</span>
              <span className="text-gold font-medium text-xl">Fancy</span>
            </Link>
            

            <p className="text-primary/70 text-base leading-relaxed max-w-xs">
              {storeInfo.tagline} Discover authentic cosmetics, premium skincare, elegant jewellery, and fancy accessories at your trusted local beauty destination in Bhilai.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 pt-2 border-t border-white/10">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
                <address className="not-italic text-primary/70 text-sm leading-relaxed">
                  {storeInfo.address}
                </address>
              </div>

              <a
                href={`tel:${storeInfo.phone}`}
                className="flex items-center space-x-3 text-primary/70 hover:text-gold transition-colors"
              >
                <Phone className="w-5 h-5 text-gold flex-shrink-0" aria-hidden="true" />
                <span>{storeInfo.phone}</span>
              </a>

              <a
                href={`mailto:${storeInfo.email}`}
                className="flex items-center space-x-3 text-primary/70 hover:text-gold transition-colors"
              >
                <Mail className="w-5 h-5 text-gold flex-shrink-0" aria-hidden="true" />
                <span>{storeInfo.email}</span>
              </a>

              <div className="flex items-center space-x-3 text-primary/70">
                <Clock className="w-5 h-5 text-gold flex-shrink-0" aria-hidden="true" />
                <span className="text-sm whitespace-pre-line">{storeInfo.workingHours}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4 pt-2">
              <a
                href={`https://wa.me/${storeInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center hover:bg-green-600 transition-all duration-300 hover:scale-110 shadow-lg shadow-green-500/25"
                aria-label="Chat with us on WhatsApp"
              >
                <MessageSquare className="w-5 h-5 text-white" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center hover:opacity-90 transition-all duration-300 hover:scale-110"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5 text-white" aria-hidden="true" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition-all duration-300 hover:scale-110"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5 text-white" aria-hidden="true" />
              </a>
              <a
                href={storeInfo.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center hover:bg-accent-light transition-all duration-300 hover:scale-110"
                aria-label="Find us on Google Maps"
              >
                <MapPin className="w-5 h-5 text-white" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick links">
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary/70 hover:text-gold transition-colors text-sm flex items-center space-x-2 group"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-200" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-label="Product categories">
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Categories</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.categories.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary/70 hover:text-gold transition-colors text-sm flex items-center space-x-2 group"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-200" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Customer support">
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary/70 hover:text-gold transition-colors text-sm flex items-center space-x-2 group"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-200" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" role="separator" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start space-x-4 sm:space-x-6 text-center sm:text-left">
            <p className="text-primary/50 text-sm">
              © {currentYear} Shringarika Fancy. All rights reserved.
            </p>
            <p className="text-primary/50 text-sm hidden sm:block">
              Crafted with <span className="text-accent" aria-hidden="true">♥</span> for beauty lovers in Bhilai
            </p>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center space-x-6 text-sm text-primary/60">
            <span className="flex items-center space-x-1">
              <Sparkles className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>100% Authentic Products</span>
            </span>
            <span className="flex items-center space-x-1">
              <Sparkles className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>Secure Payments</span>
            </span>
            <span className="flex items-center space-x-1">
              <Sparkles className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>Easy Returns</span>
            </span>
            <span className="flex items-center space-x-1">
              <Sparkles className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>Local Store Support</span>
            </span>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
    </footer>
  );
}
