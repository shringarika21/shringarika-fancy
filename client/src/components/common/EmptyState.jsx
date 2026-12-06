import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Search, Box, Truck, Heart, Sparkles } from 'lucide-react';

const emptyStates = {
  cart: {
    icon: ShoppingBag,
    title: 'Your Cart is Empty',
    description: 'Looks like you haven\'t added any products yet. Start shopping to fill your cart with beautiful cosmetics and fancy items.',
    action: {
      label: 'Start Shopping',
      href: '/shop',
    },
  },
  search: {
    icon: Search,
    title: 'No Products Found',
    description: 'We couldn\'t find any products matching your search. Try adjusting your filters or search terms.',
    action: {
      label: 'Clear Filters',
      href: '/shop',
    },
  },
  category: {
    icon: Box,
    title: 'No Products in This Category',
    description: 'This category is currently empty. Check back soon for new arrivals!',
    action: {
      label: 'Browse All Products',
      href: '/shop',
    },
  },
  wishlist: {
    icon: Heart,
    title: 'Your Wishlist is Empty',
    description: 'Save your favorite products to your wishlist by clicking the heart icon on any product.',
    action: {
      label: 'Explore Products',
      href: '/shop',
    },
  },
  orders: {
    icon: Truck,
    title: 'No Orders Yet',
    description: 'You haven\'t placed any orders yet. Start shopping to see your orders here.',
    action: {
      label: 'Start Shopping',
      href: '/shop',
    },
  },
  default: {
    icon: Sparkles,
    title: 'Nothing Here Yet',
    description: 'There\'s nothing to show at the moment. Please check back later.',
    action: null,
  },
};

export function EmptyState({ type = 'default', customAction, className = '' }) {
  const state = emptyStates[type] || emptyStates.default;
  const Icon = state.icon;

  return (
    <div className={`flex flex-col items-center justify-center py-16 lg:py-24 px-4 text-center ${className}`} role="status">
      <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-accent" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-2xl font-semibold text-accent mb-2">{state.title}</h3>
      <p className="text-muted max-w-md mb-8 leading-relaxed">{state.description}</p>
      {state.action && (
        <Link
          to={state.action.href}
          className="btn-primary group"
        >
          {state.action.label}
          <Sparkles className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      )}
      {customAction && customAction}
    </div>
  );
}

export function ErrorState({ title = 'Something Went Wrong', message = 'An unexpected error occurred. Please try again.', onRetry, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center py-16 lg:py-24 px-4 text-center ${className}`} role="alert">
      <div className="w-20 h-20 rounded-2xl bg-red-50 flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h3 className="font-serif text-2xl font-semibold text-accent mb-2">{title}</h3>
      <p className="text-muted max-w-md mb-8 leading-relaxed">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn-primary"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
