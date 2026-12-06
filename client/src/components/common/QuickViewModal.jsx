import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Heart, Share2, Truck, RotateCcw, Star } from 'lucide-react';
import { Modal } from './Modal';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';

export function QuickViewModal({ isOpen, onClose, product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const images = product.images?.length ? product.images : ['/images/product-placeholder.jpg'];
  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const originalPrice = product.discountPrice > 0 ? product.price : null;
  const discountPercent = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`, {
      icon: '🛍️',
    });
    onClose();
  };

  const handleWhatsAppOrder = () => {
    const message = `Hello! I'd like to order:\n\n${product.name}\nQuantity: ${quantity}\nPrice: ₹${price * quantity}\n\nPlease confirm availability and delivery.`;
    const url = `https://wa.me/918962881014?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose();
  };

  if (!product) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      closeOnOverlayClick={true}
    >
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Image Gallery */}
        <div className="relative bg-primary/30">
          <motion.div
            className="aspect-[4/5] lg:aspect-[3/4] relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={images[selectedImage]}
              alt={`${product.name} - View ${selectedImage + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-3 p-4 justify-center">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                    selectedImage === index ? 'border-accent scale-105' : 'border-transparent hover:border-secondary/50'
                  }`}
                  aria-label={`View image ${index + 1}`}
                  aria-current={selectedImage === index}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2 justify-start">
            {product.isNewArrival && (
              <span className="badge-new">New Arrival</span>
            )}
            {product.isBestSeller && (
              <span className="badge-gold">Best Seller</span>
            )}
            {product.isFeatured && (
              <span className="badge-pink">Featured</span>
            )}
            {discountPercent > 0 && (
              <span className="badge bg-accent text-white">-{discountPercent}%</span>
            )}
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white shadow-soft transition-all"
            aria-label="Close quick view"
          >
            <X className="w-5 h-5 text-text" />
          </button>
        </div>

        {/* Product Details */}
        <div className="p-4 lg:p-6 overflow-y-auto max-h-[80vh]">
          <div className="space-y-5">
            {/* Category */}
            <span className="text-sm text-muted uppercase tracking-wide">
              {product.category?.name || product.category}
            </span>

            {/* Title */}
            <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-accent">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating || 5) ? 'fill-current text-gold' : 'text-primary'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-sm text-muted">
                {product.numReviews || 0} reviews
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline space-x-3 flex-wrap">
              <span className="font-serif text-3xl font-bold text-accent">₹{price}</span>
              {originalPrice && (
                <span className="text-xl text-muted line-through">₹{originalPrice}</span>
              )}
              {discountPercent > 0 && (
                <span className="badge bg-green-100 text-green-800 ml-2">
                  Save ₹{originalPrice - price}
                </span>
              )}
            </div>

            {/* Description */}
            <div className="border-t border-primary/30 pt-4">
              <h3 className="font-medium text-text mb-2">Description</h3>
              <p className="text-muted leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-primary/30">
              <Truck className="w-5 h-5 text-gold" aria-hidden="true" />
              <div>
                <p className="font-medium text-text">Availability</p>
                <p className="text-sm text-muted">
                  {product.stock > 10
                    ? 'In Stock - Ready to ship'
                    : product.stock > 0
                    ? `Only ${product.stock} left in stock!`
                    : 'Out of Stock'}
                </p>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="border-t border-primary/30 pt-4">
              <label htmlFor="quantity" className="label">
                Quantity
              </label>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border-2 border-primary/50 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="px-4 py-2 text-text hover:bg-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <input
                    id="quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                    max={product.stock}
                    className="w-16 text-center border-none focus:outline-none bg-transparent text-text font-medium"
                    aria-label="Quantity"
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    className="px-4 py-2 text-text hover:bg-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-sm text-muted">
                  Available: {product.stock}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-primary/30">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn-primary flex-1 group justify-center"
              >
                <ShoppingBag className="w-5 h-5 mr-2" aria-hidden="true" />
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button
                onClick={handleWhatsAppOrder}
                className="btn-secondary flex-1 justify-center"
              >
                <Share2 className="w-5 h-5 mr-2" aria-hidden="true" />
                Order via WhatsApp
              </button>
            </div>

            {/* Wishlist & Share */}
            <div className="flex items-center justify-between pt-4 border-t border-primary/30">
              <button
                className="p-3 rounded-xl border-2 border-primary/50 hover:border-secondary hover:bg-primary transition-all"
                aria-label="Add to wishlist"
              >
                <Heart className="w-5 h-5 text-text" />
              </button>
              <div className="flex items-center space-x-4 text-sm text-muted">
                <span className="flex items-center space-x-1">
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Easy Returns</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Truck className="w-4 h-4" aria-hidden="true" />
                  <span>Free Delivery ₹999+</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
