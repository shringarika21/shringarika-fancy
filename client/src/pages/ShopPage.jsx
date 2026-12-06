import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/shop/ProductCard';
import FilterSidebar from '../components/shop/FilterSidebar';
import SearchSortBar from '../components/shop/SearchSortBar';
import { ProductGridSkeleton, CategoryGridSkeleton } from '../components/common/LoadingSkeleton';
import { EmptyState } from '../components/common/EmptyState';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';
import toast from 'react-hot-toast';

const initialFilters = {
  keyword: '',
  category: [],
  priceMin: '',
  priceMax: '',
  sortBy: 'newest',
  isFeatured: false,
  isNewArrival: false,
  isBestSeller: false,
  page: 1,
};

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Initialize filters from URL params
  useEffect(() => {
    const params = {};
    if (searchParams.get('search')) params.keyword = searchParams.get('search');
    if (searchParams.get('category')) params.category = [searchParams.get('category')];
    if (searchParams.get('sortBy')) params.sortBy = searchParams.get('sortBy');
    if (searchParams.get('page')) params.page = parseInt(searchParams.get('page'));
    if (searchParams.get('newArrival') === 'true') params.isNewArrival = true;
    if (searchParams.get('bestSeller') === 'true') params.isBestSeller = true;
    if (searchParams.get('featured') === 'true') params.isFeatured = true;

    setFilters(prev => ({ ...prev, ...params }));
  }, [searchParams]);

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      const data = await categoryService.getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  // Fetch products
  const fetchProducts = useCallback(async (currentFilters = filters) => {
    setLoading(true);
    try {
      const params = { ...currentFilters };
      // Remove empty values
      Object.keys(params).forEach(key => {
        if (params[key] === '' || params[key] === false || (Array.isArray(params[key]) && params[key].length === 0)) {
          delete params[key];
        }
      });

      const data = await productService.getProducts(params);
      setProducts(data.products || []);
      setPagination({
        page: data.page || 1,
        pages: data.pages || 1,
        total: data.total || 0,
      });
    } catch (error) {
      console.error('Failed to fetch products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Load data on mount and filter changes
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts(filters);
  }, [filters, fetchProducts]);

  // Update URL when filters change
  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => {
      const updated = { ...prev, ...newFilters, page: 1 };
      const params = new URLSearchParams();

      if (updated.keyword) params.set('search', updated.keyword);
      if (updated.category?.length) params.set('category', updated.category[0]);
      if (updated.sortBy && updated.sortBy !== 'newest') params.set('sortBy', updated.sortBy);
      if (updated.page && updated.page > 1) params.set('page', updated.page);
      if (updated.isNewArrival) params.set('newArrival', 'true');
      if (updated.isBestSeller) params.set('bestSeller', 'true');
      if (updated.isFeatured) params.set('featured', 'true');

      setSearchParams(params, { replace: true });
      return updated;
    });
  }, [setSearchParams]);

  const clearFilters = useCallback(() => {
    setFilters(initialFilters);
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const handlePageChange = (page) => {
    updateFilters({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasActiveFilters = Object.entries(filters).some(([key, value]) => {
    if (key === 'keyword') return value;
    if (key === 'category') return value?.length > 0;
    if (key === 'priceMin' || key === 'priceMax') return value !== '';
    if (key === 'page') return value > 1;
    return value === true;
  });

  const renderProducts = () => {
    if (loading) return <ProductGridSkeleton count={8} />;
    if (products.length === 0) return <EmptyState type="search" customAction={<button onClick={clearFilters} className="btn-outline">Clear Filters</button>} />;

    return (
      <motion.div
        key={viewMode}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={`grid gap-6 ${
          viewMode === 'grid'
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
            : 'grid-cols-1'
        }`}
      >
        {products.map((product, index) => (
          <motion.div
            key={product._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <ProductCard
              product={product}
              variant={viewMode}
              showQuickView={true}
              onQuickView={setQuickViewProduct}
            />
          </motion.div>
        ))}
      </motion.div>
    );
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
              Our Collection
            </h1>
            <p className="mt-3 text-muted leading-relaxed">
              Discover premium cosmetics, skincare, hair care, jewellery & fancy items.
              Filter by category, price, or search for your favorites.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container-padding py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <FilterSidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            categories={categories}
            filters={filters}
            onFilterChange={updateFilters}
            onClearFilters={clearFilters}
          />

          {/* Products Area */}
          <div className="flex-1 lg:ml-0">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden btn-outline w-full justify-center gap-2 mb-6 group"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18a1 1 0 011-1h6a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 bg-accent rounded-full ml-1" aria-hidden="true" />
              )}
            </button>

            {/* Search & Sort Bar */}
            <SearchSortBar
              filters={filters}
              onFilterChange={updateFilters}
              totalProducts={pagination.total}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />

            {/* Active Filters Tags */}
            {hasActiveFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-6 flex flex-wrap gap-2"
              >
                {filters.keyword && (
                  <span className="badge bg-primary text-accent border border-secondary/30 flex items-center gap-1">
                    Search: "{filters.keyword}"
                    <button onClick={() => updateFilters({ keyword: '' })} className="ml-1">×</button>
                  </span>
                )}
                {filters.category?.map((cat) => (
                  <span key={cat} className="badge bg-primary text-accent border border-secondary/30 flex items-center gap-1">
                    Category: {cat}
                    <button onClick={() => updateFilters({ category: filters.category.filter(c => c !== cat) })} className="ml-1">×</button>
                  </span>
                ))}
                {(filters.priceMin || filters.priceMax) && (
                  <span className="badge bg-primary text-accent border border-secondary/30 flex items-center gap-1">
                    Price: ₹{filters.priceMin || 0} - {filters.priceMax ? '₹' + filters.priceMax : '∞'}
                    <button onClick={() => updateFilters({ priceMin: '', priceMax: '' })} className="ml-1">×</button>
                  </span>
                )}
                {filters.isNewArrival && <span className="badge-new flex items-center gap-1">New Arrivals <button onClick={() => updateFilters({ isNewArrival: false })} className="ml-1">×</button></span>}
                {filters.isBestSeller && <span className="badge-gold flex items-center gap-1">Best Sellers <button onClick={() => updateFilters({ isBestSeller: false })} className="ml-1">×</button></span>}
                {filters.isFeatured && <span className="badge-pink flex items-center gap-1">Featured <button onClick={() => updateFilters({ isFeatured: false })} className="ml-1">×</button></span>}
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="badge border-primary/50 text-muted hover:text-accent hover:border-accent transition-colors">
                    Clear all
                  </button>
                )}
              </motion.div>
            )}

            {/* Product Grid */}
            {renderProducts()}

            {/* Pagination */}
            {pagination.pages > 1 && !loading && (
              <motion.nav
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-12 flex items-center justify-center gap-2"
                aria-label="Pagination"
              >
                <button
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                  className="btn-outline px-4"
                  aria-label="Previous page"
                >
                  Previous
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(pagination.pages, 5) }, (_, i) => {
                    let pageNum;
                    if (pagination.pages <= 5) {
                      pageNum = i + 1;
                    } else if (pagination.page <= 3) {
                      pageNum = i + 1;
                    } else if (pagination.page >= pagination.pages - 2) {
                      pageNum = pagination.pages - 4 + i;
                    } else {
                      pageNum = pagination.page - 2 + i;
                    }
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-10 h-10 rounded-xl font-medium transition-all ${
                          pagination.page === pageNum
                            ? 'bg-accent text-white'
                            : 'text-text hover:bg-primary'
                        }`}
                        aria-label={`Page ${pageNum}`}
                        aria-current={pagination.page === pageNum ? 'page' : undefined}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === pagination.pages}
                  className="btn-outline px-4"
                  aria-label="Next page"
                >
                  Next
                </button>
              </motion.nav>
            )}
          </div>
        </div>
      </main>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          isOpen={true}
          onClose={() => setQuickViewProduct(null)}
          product={quickViewProduct}
        />
      )}
    </div>
  );
}

// Quick View Modal Component
function QuickViewModal({ isOpen, onClose, product }) {
  // Inline modal to avoid circular import issues
  const [selectedImage, setSelectedImage] = React.useState(0);
  const [quantity, setQuantity] = React.useState(1);

  const images = product.images?.length ? product.images : ['/images/product-placeholder.jpg'];
  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const originalPrice = product.discountPrice > 0 ? product.price : null;
  const discountPercent = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="max-w-4xl w-full bg-white rounded-2xl shadow-elegant overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid lg:grid-cols-2">
          <div className="relative bg-primary/30 aspect-[4/5]">
            <img src={images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
            {images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 ${selectedImage === i ? 'border-accent' : 'border-transparent hover:border-secondary/50'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center" aria-label="Close">
              <svg className="w-5 h-5 text-text" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[80vh]">
            <span className="text-sm text-muted">{product.category?.name || product.category}</span>
            <h2 className="font-serif text-2xl font-semibold text-accent mt-1 mb-3">{product.name}</h2>
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-serif text-3xl font-bold text-accent">₹{price}</span>
              {originalPrice && <span className="text-xl text-muted line-through">₹{originalPrice}</span>}
              {discountPercent > 0 && <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">Save ₹{originalPrice - price}</span>}
            </div>
            <p className="text-muted mb-6">{product.description}</p>
            <div className="flex items-center gap-4 mb-6">
              <label className="font-medium">Qty:</label>
              <div className="flex items-center border-2 border-primary/50 rounded-xl">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2" disabled={quantity <= 1}>-</button>
                <input value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} className="w-16 text-center border-none focus:outline-none" />
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2" disabled={quantity >= product.stock}>+</button>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="btn-primary flex-1" onClick={() => { onClose(); toast.success('Added to cart!'); }}>Add to Cart</button>
              <button className="btn-secondary flex-1" onClick={() => { window.open(`https://wa.me/918962881014?text=${encodeURIComponent(`Order: ${product.name}, Qty: ${quantity}, Total: ₹${price * quantity}`)}`, '_blank'); onClose(); }}>Order via WhatsApp</button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
