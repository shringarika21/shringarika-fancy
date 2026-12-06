import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Search, User, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { getCartCount } = useCart();
  const { user, isAdmin, logout } = useAuth();

  const cartCount = getCartCount();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-soft' : 'bg-transparent'
      }`}
    >
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Main Navigation */}
      <nav className="container-padding" aria-label="Main navigation">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 font-serif text-2xl font-semibold text-accent z-10"
            aria-label="Shringarika Fancy - Home"
          >
            <span className="relative">
              <span className="relative z-10">Shringarika</span>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
            </span>
            <span className="text-gold font-medium text-lg hidden sm:block">Fancy</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`relative font-medium text-sm transition-colors duration-200 hover:text-accent ${
                  location.pathname === link.href ? 'text-accent' : 'text-text'
                } after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:bg-gold after:origin-bottom-right after:scale-x-0 after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="relative p-2 text-text hover:text-accent transition-colors rounded-xl hover:bg-primary"
              aria-label="Search products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 text-text hover:text-accent transition-colors rounded-xl hover:bg-primary"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-text hover:text-accent transition-colors rounded-xl hover:bg-primary"
              aria-label={`Shopping cart${cartCount > 0 ? ` with ${cartCount} items` : ''}`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            {/* User/Admin */}
            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 text-text hover:text-accent transition-colors rounded-xl hover:bg-primary">
                  <User className="w-5 h-5" />
                  <span className="font-medium">{user.name}</span>
                </button>
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-elegant border border-primary/30 py-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200"
                  >
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="block px-4 py-2 text-sm text-text hover:bg-primary hover:text-accent transition-colors"
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 text-sm text-text hover:bg-primary hover:text-accent transition-colors"
                    >
                      Logout
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/admin/login"
                className="px-4 py-2 text-sm font-medium text-accent border-2 border-accent rounded-xl hover:bg-accent hover:text-white transition-all duration-200"
              >
                Admin Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-text hover:text-accent transition-colors rounded-xl hover:bg-primary z-10"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden bg-white border-t border-primary/30"
            >
              <div className="py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`block px-4 py-3 rounded-xl font-medium transition-colors ${
                      location.pathname === link.href
                        ? 'bg-primary text-accent'
                        : 'text-text hover:bg-primary hover:text-accent'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="pt-4 border-t border-primary/30 flex items-center justify-center space-x-4">
                  <button
                    onClick={() => setIsSearchOpen(true)}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 border-2 border-accent text-accent rounded-xl hover:bg-accent hover:text-white transition-all"
                  >
                    <Search className="w-5 h-5" />
                    <span>Search</span>
                  </button>
                </div>

                {user ? (
                  <div className="pt-4 space-y-2">
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="block px-4 py-3 text-center font-medium text-accent border-2 border-accent rounded-xl hover:bg-accent hover:text-white transition-all"
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={logout}
                      className="w-full px-4 py-3 text-center font-medium text-text border-2 border-primary rounded-xl hover:bg-primary hover:text-accent transition-all"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/admin/login"
                    className="block mt-4 px-4 py-3 text-center font-medium bg-accent text-white rounded-xl hover:bg-accent-light transition-all"
                  >
                    Admin Login
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-24 lg:pt-32 px-4"
            onClick={() => setIsSearchOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
          >
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-elegant overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search for products..."
                  className="w-full pl-12 pr-4 py-4 text-lg border-none focus:outline-none bg-primary/20"
                  autoFocus
                  aria-label="Search products"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-muted" />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-muted hover:text-text transition-colors rounded-lg hover:bg-primary"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 border-t border-primary/30">
                <p className="text-sm text-muted text-center">Press Enter to search or Esc to close</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function AnnouncementBar() {
  const [announcements, setAnnouncements] = useState([
    '🎉 Grand Opening Offer: 20% Off on All Makeup Products!',
    '🚚 Free Delivery within Bhilai on orders above ₹999',
    '💎 New Arrivals: Premium Skincare & Jewellery Collection',
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [announcements.length]);

  return (
    <motion.div
      className="bg-accent text-white py-2 text-center overflow-hidden"
      role="status"
      aria-live="polite"
    >
      <motion.p
        key={currentIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="text-sm font-medium animate-pulse"
      >
        {announcements[currentIndex]}
      </motion.p>
    </motion.div>
  );
}
