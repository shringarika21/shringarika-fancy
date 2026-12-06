import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ChevronDown, X } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';

const sortOptions = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'best_selling', label: 'Best Selling' },
];

export default function SearchSortBar({ filters, onFilterChange, onSearch, totalProducts, viewMode, onViewModeChange }) {
  const [searchTerm, setSearchTerm] = React.useState(filters.keyword || '');
  const debouncedSearch = useDebounce(searchTerm, 300);

  React.useEffect(() => {
    if (debouncedSearch !== filters.keyword) {
      onFilterChange({ keyword: debouncedSearch });
    }
  }, [debouncedSearch, filters.keyword, onFilterChange]);

  // Sync local state with filters prop (for URL param changes)
  React.useEffect(() => {
    setSearchTerm(filters.keyword || '');
  }, [filters.keyword]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onFilterChange({ keyword: searchTerm.trim() });
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8 p-4 bg-white rounded-2xl border border-primary/30 shadow-soft">
      {/* Search */}
      <form onSubmit={handleSearchSubmit} className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" aria-hidden="true" />
        <input
          type="search"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search products..."
          className="input pl-12 pr-10"
          aria-label="Search products"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              onFilterChange({ keyword: '' });
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-accent transition-colors rounded-lg"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {/* Sort & View */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
        {/* Sort Dropdown */}
        <div className="relative flex-1 sm:w-48">
          <label htmlFor="sort-select" className="sr-only">Sort products</label>
          <select
            id="sort-select"
            value={filters.sortBy || 'newest'}
            onChange={(e) => onFilterChange({ sortBy: e.target.value })}
            className="input appearance-none pr-10 bg-white cursor-pointer"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" aria-hidden="true" />
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center space-x-1 bg-primary/30 rounded-xl p-1">
          <button
            onClick={() => onViewModeChange('grid')}
            className={`p-2 rounded-lg transition-all ${
              viewMode === 'grid'
                ? 'bg-white shadow-soft text-accent'
                : 'text-muted hover:text-text'
            }`}
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={`p-2 rounded-lg transition-all ${
              viewMode === 'list'
                ? 'bg-white shadow-soft text-accent'
                : 'text-muted hover:text-text'
            }`}
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between w-full sm:w-auto text-sm text-muted">
        <span>{totalProducts} product{totalProducts !== 1 ? 's' : ''} found</span>
        {filters.keyword && (
          <button
            onClick={() => onFilterChange({ keyword: '' })}
            className="flex items-center space-x-1 text-secondary hover:text-accent transition-colors"
          >
            <span>Clear search</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
