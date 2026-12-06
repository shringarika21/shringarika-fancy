import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Trash2, Minus, Plus, Heart, ArrowLeft, Truck, RotateCcw, Shield, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { EmptyState } from '../components/common/EmptyState';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { cartItems, getCartTotal, getCartCount, updateQuantity, removeFromCart, clearCart } = useCart();

  const subtotal = getCartTotal();
  const shipping = subtotal >= 999 ? 0 : 50;
  const total = subtotal + shipping;
  const itemCount = getCartCount();

  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) return;

    let message = `Hello! I'd like to place an order from Shringarika Fancy:\n\n`;
    cartItems.forEach((item, index) => {
      const price = item.discountPrice > 0 ? item.discountPrice : item.price;
      message += `${index + 1}. ${item.name}\n   Qty: ${item.quantity} × ₹${price} = ₹${price * item.quantity}\n`;
    });
    message += `\nSubtotal: ₹${subtotal}`;
    if (shipping > 0) message += `\nShipping: ₹${shipping}`;
    message += `\nTotal: ₹${total}`;
    message += `\n\nPlease confirm availability and delivery to Bhilai.`;

    window.open(`https://wa.me/918962881014?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart();
      toast.success('Cart cleared');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="py-12 lg:py-16 bg-white border-b border-primary/30">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-accent">
              Shopping Cart
            </h1>
            <p className="mt-3 text-muted leading-relaxed">
              {itemCount > 0
                ? `You have ${itemCount} item${itemCount !== 1 ? 's' : ''} in your cart`
                : 'Your cart is currently empty'}
            </p>
          </motion.div>
        </div>
      </section>

      <main className="container-padding py-8 lg:py-12">
        {cartItems.length === 0 ? (
          <EmptyState type="cart" />
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {cartItems.map((item, index) => (
                  <motion.article
                    key={item._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex flex-col sm:flex-row gap-4 p-4 bg-white rounded-2xl border border-primary/30 shadow-soft hover:shadow-medium transition-shadow"
                  >
                    {/* Product Image */}
                    <Link to={`/product/${item._id || item.slug}`} className="flex-shrink-0">
                      <div className="relative w-full sm:w-24 h-24 sm:h-24 rounded-xl overflow-hidden bg-primary/30">
                        <img
                          src={item.images?.[0] || '/images/product-placeholder.jpg'}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <Link to={`/product/${item._id || item.slug}`} className="block">
                          <h3 className="font-medium text-text hover:text-accent transition-colors line-clamp-2">
                            {item.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-muted mt-1">
                          {item.category?.name || item.category}
                        </p>
                      </div>

                      {/* Price & Quantity */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-3 pt-3 border-t border-primary/30">
                        <div className="flex items-center space-x-3">
                          <span className="font-semibold text-accent">
                            ₹{(item.discountPrice > 0 ? item.discountPrice : item.price) * item.quantity}
                          </span>
                          {item.discountPrice > 0 && (
                            <span className="text-sm text-muted line-through">
                              ₹{item.price * item.quantity}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center space-x-2">
                          <label htmlFor={`qty-${item._id}`} className="sr-only">Quantity</label>
                          <div className="flex items-center border-2 border-primary/50 rounded-xl overflow-hidden">
                            <button
                              onClick={() => updateQuantity(item._id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="px-3 py-2 text-text hover:bg-primary transition-colors disabled:opacity-50"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <input
                              id={`qty-${item._id}`}
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item._id, Math.max(1, parseInt(e.target.value) || 1))}
                              min="1"
                              max={item.stock}
                              className="w-12 text-center border-none focus:outline-none bg-transparent text-text font-medium"
                            />
                            <button
                              onClick={() => updateQuantity(item._id, item.quantity + 1)}
                              disabled={item.quantity >= item.stock}
                              className="px-3 py-2 text-text hover:bg-primary transition-colors disabled:opacity-50"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="p-2 text-muted hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}

                {/* Cart Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-primary/30"
                >
                  <div className="flex flex-wrap gap-2">
                    <button onClick={handleClearCart} className="btn-outline">
                      <Trash2 className="w-4 h-4 mr-2" /> Clear Cart
                    </button>
                    <Link to="/shop" className="btn-outline">
                      <ArrowLeft className="w-4 h-4 mr-2" /> Continue Shopping
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-accent" />
                    <span className="text-sm text-muted">Save for later - Wishlist coming soon</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.aside
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="sticky top-24"
              >
                <div className="bg-white rounded-2xl border border-primary/30 p-6 shadow-soft">
                  <h2 className="font-serif text-xl font-semibold text-accent mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Subtotal ({itemCount} items)</span>
                      <span className="font-medium text-text">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Shipping</span>
                      <span className="font-medium text-text">
                        {shipping === 0 ? (
                          <span className="text-green-600 flex items-center gap-1">
                            <Truck className="w-4 h-4" /> FREE
                          </span>
                        ) : (
                          `₹${shipping}`
                        )}
                      </span>
                    </div>
                    {shipping > 0 && (
                      <p className="text-xs text-muted text-center">
                        Add ₹{999 - subtotal} more for free delivery!
                      </p>
                    )}
                    <div className="h-px bg-primary/30" />
                    <div className="flex justify-between text-lg font-semibold">
                      <span className="text-text">Total</span>
                      <span className="text-accent">₹{total}</span>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-3 mb-6 p-4 rounded-xl bg-primary/30">
                    <div className="flex items-center space-x-3 text-sm">
                      <Truck className="w-5 h-5 text-gold" />
                      <span className="text-text">Free delivery over ₹999</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <RotateCcw className="w-5 h-5 text-gold" />
                      <span className="text-text">7-day easy returns</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <Shield className="w-5 h-5 text-gold" />
                      <span className="text-text">100% authentic products</span>
                    </div>
                  </div>

                  {/* Checkout Buttons */}
                  <div className="space-y-3">
                    <button
                      onClick={handleWhatsAppCheckout}
                      className="w-full btn bg-green-500 text-white hover:bg-green-600 py-4 text-lg group justify-center"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Checkout via WhatsApp
                      <span className="ml-2">→</span>
                    </button>
                    <button className="w-full btn-secondary py-3 justify-center">
                      Proceed to Payment
                    </button>
                  </div>

                  <p className="text-center text-xs text-muted mt-4">
                    By proceeding, you agree to our <Link to="/terms" className="underline hover:text-accent">Terms</Link> & <Link to="/privacy" className="underline hover:text-accent">Privacy Policy</Link>
                  </p>
                </div>
              </motion.aside>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
