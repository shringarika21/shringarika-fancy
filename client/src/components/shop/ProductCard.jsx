import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star, Tag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';
import OptimizedImage from '../common/OptimizedImage';

const ProductCard = ({
  product,
  variant = 'default',
  showQuickView = true,
  onQuickView,
  className = '',
}) => {
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = React.useState(false);

  const images = product.images?.length ? product.images : ['/images/product-placeholder.jpg'];
  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const originalPrice = product.discountPrice > 0 ? product.price : null;
  const discountPercent = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`, {
      icon: '🛍️',
      duration: 3000,
    });
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!', {
      icon: isWishlisted ? '💔' : '💖',
    });
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  const variants = {
    default: 'group aspect-square',
    horizontal: 'group flex flex-col sm:flex-row aspect-auto',
    compact: 'group aspect-[3/4]',
  };

  const cardClass = `${variants[variant]} card card-hover overflow-hidden ${className}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      className={cardClass}
    >
      {/* Product Image */}
      <Link
        to={`/product/${product._id || product.slug}`}
        className={`relative block overflow-hidden ${variant === 'horizontal' ? 'w-full sm:w-64 sm:min-w-[256px] flex-shrink-0' : ''}`}
        aria-label={`View ${product.name}`}
      >
        <OptimizedImage
          src={images[0]}
          alt={`${product.name} - Main image`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          priority={false}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-1.5">
          {product.isNewArrival && <span className="badge-new">New</span>}
          {product.isBestSeller && <span className="badge-gold">Best Seller</span>}
          {product.isFeatured && <span className="badge-pink">Featured</span>}
          {discountPercent > 0 && (
            <span className="badge bg-accent text-white font-semibold">-{discountPercent}%</span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft transition-all duration-200 ${
            isWishlisted ? 'text-accent fill-current' : 'text-text hover:text-accent'
          } group-hover:opacity-100 opacity-0`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isWishlisted}
        >
          <Heart className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Quick View Button */}
        {showQuickView && onQuickView && (
          <button
            onClick={handleQuickView}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 opacity-0 translate-y-2"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="w-5 h-5 text-text" aria-hidden="true" />
          </button>
        )}

        {/* Add to Cart Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full btn-primary justify-center group-hover:scale-[1.02] transition-transform"
          >
            <ShoppingBag className="w-5 h-5 mr-2" aria-hidden="true" />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className={`p-4 ${variant === 'horizontal' ? 'flex-1 flex flex-col justify-between' : ''}`}>
        {/* Category */}
        <span className="text-xs text-muted uppercase tracking-wide block mb-1">
          {product.category?.name || product.category}
        </span>

        {/* Name */}
        <Link to={`/product/${product._id || product.slug}`} className="block">
          <h3 className="font-medium text-text line-clamp-2 mb-2 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center space-x-2 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(product.rating || 5) ? 'fill-current text-gold' : 'text-primary'}`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-xs text-muted">({product.numReviews || 0})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline space-x-2 flex-wrap">
          <span className="font-serif text-xl font-bold text-accent">₹{price}</span>
          {originalPrice && (
            <span className="text-sm text-muted line-through">₹{originalPrice}</span>
          )}
          {discountPercent > 0 && (
            <Tag className="w-3 h-3 text-green-600 fill-green-600" aria-hidden="true" />
          )}
        </div>

        {/* Horizontal variant - Add to cart button */}
        {variant === 'horizontal' && (
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="btn-primary justify-center mt-3 w-full sm:w-auto group-hover:scale-[1.02] transition-transform"
          >
            <ShoppingBag className="w-4 h-4 mr-1.5" aria-hidden="true" />
            Add to Cart
          </button>
        )}
      </div>
    </motion.article>
  );
};

export default ProductCard;
