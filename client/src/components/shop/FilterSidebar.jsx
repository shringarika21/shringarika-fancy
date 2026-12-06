import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';

const priceRanges = [
  { label: 'Under ₹299', min: 0, max: 299 },
  { label: '₹299 - ₹599', min: 299, max: 599 },
  { label: '₹599 - ₹999', min: 599, max: 999 },
  { label: '₹999 - ₹1,999', min: 999, max: 1999 },
  { label: '₹1,999 - ₹3,999', min: 1999, max: 3999 },
  { label: 'Above ₹3,999', min: 3999, max: Infinity },
];

const sortOptions = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'best_selling', label: 'Best Selling' },
];

export default function FilterSidebar({ isOpen, onClose, categories, filters, onFilterChange, onClearFilters }) {
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    availability: true,
    tags: true,
  });
  const [searchTerm, setSearchTerm] = useState(filters.keyword || '');
  const debouncedSearch = useDebounce(searchTerm, 300);

  useEffect(() => {
    if (debouncedSearch !== filters.keyword) {
      onFilterChange({ keyword: debouncedSearch });
    }
  }, [debouncedSearch, filters.keyword, onFilterChange]);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleCategoryChange = (categoryId) => {
    const newCategories = filters.category?.includes(categoryId)
      ? filters.category.filter(c => c !== categoryId)
      : [...(filters.category || []), categoryId];
    onFilterChange({ category: newCategories });
  };

  const handlePriceChange = (range) => {
    onFilterChange({ priceMin: range.min, priceMax: range.max === Infinity ? '' : range.max });
  };

  const handleSortChange = (value) => {
    onFilterChange({ sortBy: value });
  };

  const handleAvailabilityChange = (key) => {
    onFilterChange({ [key]: !filters[key] });
  };

  const hasActiveFilters = Object.entries(filters).some(([key, value]) => {
    if (key === 'keyword') return value;
    if (key === 'category') return value?.length > 0;
    if (key === 'priceMin' || key === 'priceMax') return value !== '';
    return value === true;
  });

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-0 left-0 z-50 w-full max-w-xs h-full bg-white border-r border-primary/30 overflow-y-auto lg:static lg:relative lg:z-auto lg:h-auto lg:border-0 lg:max-w-none lg:overflow-visible"
            role="complementary"
            aria-label="Product filters"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-primary/30 lg:hidden">
              <h2 className="font-serif text-xl font-semibold text-accent">Filters</h2>
              <button
                onClick={onClose}
                className="p-2 text-muted hover:text-text hover:bg-primary rounded-xl transition-colors"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 lg:p-0 space-y-6">
              {/* Search */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:hidden"
              >
                <label htmlFor="sidebar-search" className="label">Search Products</label>
                <div className="relative">
                  <input
                    id="sidebar-search"
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search..."
                    className="input pl-10"
                  />
                  <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" aria-hidden="true" />
                </div>
              </motion.div>

              {/* Categories */}
              <FilterSection
                title="Categories"
                icon={SlidersHorizontal}
                isExpanded={expandedSections.categories}
                onToggle={() => toggleSection('categories')}
              >
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label
                      key={category._id || category.slug}
                      className="flex items-center space-x-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.category?.includes(category._id || category.slug)}
                        onChange={() => handleCategoryChange(category._id || category.slug)}
                        className="w-4 h-4 rounded border-primary/50 text-accent focus:ring-accent focus:ring-2 transition-colors"
                      />
                      <span className="text-sm text-text group-hover:text-accent transition-colors">
                        {category.name}
                      </span>
                      <span className="ml-auto text-xs text-muted bg-primary/50 px-2 py-0.5 rounded-full">
                        {category.itemCount || 0}
                      </span>
                    </label>
                  ))}
                </div>
              </FilterSection>

              {/* Price Range */}
              <FilterSection
                title="Price Range"
                icon={SlidersHorizontal}
                isExpanded={expandedSections.price}
                onToggle={() => toggleSection('price')}
              >
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label
                      key={`${range.min}-${range.max}`}
                      className="flex items-center space-x-3 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="priceRange"
                        checked={filters.priceMin === range.min && filters.priceMax === (range.max === Infinity ? '' : range.max)}
                        onChange={() => handlePriceChange(range)}
                        className="w-4 h-4 rounded border-primary/50 text-accent focus:ring-accent focus:ring-2 transition-colors"
                      />
                      <span className="text-sm text-text group-hover:text-accent transition-colors">{range.label}</span>
                    </label>
                  ))}
                  <button
                    onClick={() => onFilterChange({ priceMin: '', priceMax: '' })}
                    className="text-sm text-secondary hover:text-accent transition-colors"
                  >
                    Clear price filter
                  </button>
                </div>
              </FilterSection>

              {/* Availability & Tags */}
              <FilterSection
                title="Availability & Tags"
                icon={SlidersHorizontal}
                isExpanded={expandedSections.availability}
                onToggle={() => toggleSection('availability')}
              >
                <div className="space-y-2">
                  {[
                    { key: 'isNewArrival', label: 'New Arrivals' },
                    { key: 'isBestSeller', label: 'Best Sellers' },
                    { key: 'isFeatured', label: 'Featured' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center space-x-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters[item.key]}
                        onChange={() => handleAvailabilityChange(item.key)}
                        className="w-4 h-4 rounded border-primary/50 text-accent focus:ring-accent focus:ring-2 transition-colors"
                      />
                      <span className="text-sm text-text group-hover:text-accent transition-colors">{item.label}</span>
                    </label>
                  ))}
                </div>
              </FilterSection>

              {/* Sort By */}
              <FilterSection
                title="Sort By"
                icon={SlidersHorizontal}
                isExpanded={expandedSections.tags}
                onToggle={() => toggleSection('tags')}
              >
                <select
                  value={filters.sortBy || 'newest'}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="input appearance-none bg-white"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </FilterSection>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-4 border-t border-primary/30"
                >
                  <button
                    onClick={onClearFilters}
                    className="w-full btn-outline justify-center"
                  >
                    <X className="w-4 h-4 mr-2" aria-hidden="true" />
                    Clear All Filters
                  </button>
                </motion.div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

function FilterSection({ title, icon: Icon, isExpanded, onToggle, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-primary/30 last:border-0"
    >
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full py-3 font-medium text-text hover:text-accent transition-colors"
        aria-expanded={isExpanded}
      >
        <span className="flex items-center space-x-2">
          <Icon className="w-5 h-5 text-muted" aria-hidden="true" />
          <span>{title}</span>
        </span>
        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-muted" aria-hidden="true" />
        </motion.span>
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="pt-2"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
