import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Share2, Truck, RotateCcw, Star, Minus, Plus, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import { productService } from '../services/productService';
import { ProductDetailSkeleton } from '../components/common/LoadingSkeleton';
import { EmptyState } from '../components/common/EmptyState';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import OptimizedImage from '../components/common/OptimizedImage';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await productService.getProductById(id);
        setProduct(data.product);
        setRelatedProducts(data.relatedProducts || []);
      } catch (error) {
        console.error('Failed to fetch product:', error);
        toast.error('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <ProductDetailSkeleton />;
  if (!product) return <EmptyState type="default" />;

  const images = product.images?.length ? product.images : ['/images/product-placeholder.jpg'];
  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const originalPrice = product.discountPrice > 0 ? product.price : null;
  const discountPercent = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`, { icon: '🛍️' });
  };

  const handleWhatsAppOrder = () => {
    const message = `Hello! I'd like to order:\n\n${product.name}\nQuantity: ${quantity}\nPrice: ₹${price * quantity}\n\nPlease confirm availability and delivery.`;
    window.open(`https://wa.me/918962881014?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description.substring(0, 100) + '...',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <nav className="container-padding py-4 lg:py-6" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-sm text-muted">
          <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
          <li className="flex items-center"><ChevronRight className="w-4 h-4 mx-2" /><Link to="/shop" className="hover:text-accent transition-colors">Shop</Link></li>
          {product.category && (
            <li className="flex items-center"><ChevronRight className="w-4 h-4 mx-2" /><Link to={`/shop?category=${product.category.slug || product.category}`} className="hover:text-accent transition-colors">{product.category.name}</Link></li>
          )}
          <li className="flex items-center"><ChevronRight className="w-4 h-4 mx-2" /><span className="text-text truncate max-w-xs" aria-current="page">{product.name}</span></li>
        </ol>
      </nav>

      {/* Main Content */}
      <main className="container-padding pb-12 lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <motion.div
              className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-primary/30"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              <OptimizedImage
                src={images[selectedImage]}
                alt={`${product.name} - View ${selectedImage + 1}`}
                className="w-full h-full object-cover"
                priority={true}
                fill
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
                {product.isNewArrival && <span className="badge-new">New Arrival</span>}
                {product.isBestSeller && <span className="badge-gold">Best Seller</span>}
                {product.isFeatured && <span className="badge-pink">Featured</span>}
                {discountPercent > 0 && <span className="badge bg-accent text-white font-semibold">-{discountPercent}%</span>}
              </div>

              {/* Navigation Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImage((selectedImage - 1 + images.length) % images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft hover:bg-white transition-all"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5 text-text" />
                  </button>
                  <button
                    onClick={() => setSelectedImage((selectedImage + 1) % images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft hover:bg-white transition-all"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5 text-text" />
                  </button>
                </>
              )}

              {/* Wishlist & Share */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft transition-all ${
                    isWishlisted ? 'text-accent fill-current' : 'text-text hover:text-accent'
                  }`}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  aria-pressed={isWishlisted}
                >
                  <Heart className="w-5 h-5" />
                </button>
                <button
                  onClick={handleShare}
                  className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft hover:bg-white transition-all"
                  aria-label="Share product"
                >
                  <Share2 className="w-5 h-5 text-text" />
                </button>
              </div>
            </motion.div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === index ? 'border-accent scale-105' : 'border-transparent hover:border-secondary/50'
                    }`}
                    aria-label={`View image ${index + 1}`}
                    aria-current={selectedImage === index}
                  >
                    <OptimizedImage src={img} alt="" className="w-full h-full object-cover" fill />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Category & Title */}
            <div>
              <span className="text-sm text-muted uppercase tracking-wide">{product.category?.name || product.category}</span>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-accent mt-2">{product.name}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-6 h-6 ${i < Math.floor(product.rating || 5) ? 'fill-current text-gold' : 'text-primary'}`} />
                ))}
              </div>
              <span className="text-sm text-muted">({product.numReviews || 0} reviews)</span>
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary text-accent border border-secondary/30">
                {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left!` : 'Out of Stock'}
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline space-x-3 flex-wrap">
              <span className="font-serif text-4xl font-bold text-accent">₹{price}</span>
              {originalPrice && <span className="text-2xl text-muted line-through">₹{originalPrice}</span>}
              {discountPercent > 0 && <span className="badge bg-green-100 text-green-800 px-3 py-1">Save ₹{originalPrice - price} ({discountPercent}% off)</span>}
            </div>

            {/* Description */}
            <div className="border-t border-primary/30 pt-6">
              <h2 className="font-serif text-xl font-semibold text-text mb-3">Description</h2>
              <p className="text-muted leading-relaxed whitespace-pre-line">{product.description}</p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3 border-t border-primary/30 pt-6">
              <div className="flex items-center space-x-3 p-3 rounded-xl bg-primary/30">
                <Truck className="w-5 h-5 text-gold" />
                <div>
                  <p className="font-medium text-sm text-text">Free Delivery</p>
                  <p className="text-xs text-muted">On orders above ₹999</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-xl bg-primary/30">
                <RotateCcw className="w-5 h-5 text-gold" />
                <div>
                  <p className="font-medium text-sm text-text">Easy Returns</p>
                  <p className="text-xs text-muted">7-day return policy</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-xl bg-primary/30">
                <Star className="w-5 h-5 text-gold fill-current" />
                <div>
                  <p className="font-medium text-sm text-text">Authentic Products</p>
                  <p className="text-xs text-muted">100% genuine guarantee</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-xl bg-primary/30">
                <Heart className="w-5 h-5 text-gold" />
                <div>
                  <p className="font-medium text-sm text-text">Expert Advice</p>
                  <p className="text-xs text-muted">Personalized recommendations</p>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="border-t border-primary/30 pt-6">
              <label htmlFor="quantity" className="label">Quantity</label>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border-2 border-primary/50 rounded-xl overflow-hidden">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1} className="px-5 py-3 text-text hover:bg-primary transition-colors disabled:opacity-50" aria-label="Decrease quantity"><Minus className="w-5 h-5" /></button>
                  <input id="quantity" type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} min="1" max={product.stock} className="w-20 text-center border-none focus:outline-none bg-transparent text-text font-lg" />
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} disabled={quantity >= product.stock} className="px-5 py-3 text-text hover:bg-primary transition-colors disabled:opacity-50" aria-label="Increase quantity"><Plus className="w-5 h-5" /></button>
                </div>
                <span className="text-sm text-muted">Available: {product.stock}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 border-t border-primary/30 pt-6">
              <button onClick={handleAddToCart} disabled={product.stock === 0} className="btn-primary flex-1 justify-center group text-lg px-8 py-4">
                <ShoppingBag className="w-6 h-6 mr-2" /> {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button onClick={handleWhatsAppOrder} className="btn-secondary flex-1 justify-center text-lg px-8 py-4">
                <Share2 className="w-6 h-6 mr-2" /> Order via WhatsApp
              </button>
            </div>

            {/* Meta */}
            <div className="border-t border-primary/30 pt-6 space-y-3 text-sm text-muted">
              <p><strong className="text-text">SKU:</strong> {product._id?.slice(-8).toUpperCase()}</p>
              <p><strong className="text-text">Category:</strong> {product.category?.name || product.category}</p>
            </div>
          </div>
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="mt-16 lg:mt-24"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="section-title font-serif text-3xl font-semibold text-accent">You May Also Like</h2>
              <Link to="/shop" className="btn-outline">View All Products</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((related, index) => (
                <motion.div key={related._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                  <ProductCard product={related} variant="default" showQuickView={true} />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </main>
    </div>
  );
}

// Need to import ProductCard
import ProductCard from '../components/shop/ProductCard';
