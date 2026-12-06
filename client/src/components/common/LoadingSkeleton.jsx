import React from 'react';

export function ProductCardSkeleton() {
  return (
    <div className="card card-hover group">
      <div className="aspect-square skeleton bg-gradient-to-r from-primary/30 via-primary/50 to-primary/30" />
      <div className="p-4 space-y-3">
        <div className="h-4 w-3/4 skeleton rounded" />
        <div className="h-3 w-1/2 skeleton rounded" />
        <div className="h-5 w-1/4 skeleton rounded" />
        <div className="h-10 w-full skeleton rounded-xl" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div className="card card-hover group aspect-square">
      <div className="absolute inset-0 skeleton bg-gradient-to-br from-primary/30 via-primary/50 to-primary/30" />
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-4 left-4 right-4 space-y-2">
        <div className="h-6 w-2/3 skeleton rounded bg-white/30" />
        <div className="h-3 w-1/3 skeleton rounded bg-white/20" />
      </div>
    </div>
  );
}

export function CategoryGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <CategoryCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-10 w-1/3 skeleton rounded" />
      <div className="h-6 w-1/2 skeleton rounded" />
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
      <div className="space-y-4">
        <div className="aspect-[4/5] skeleton bg-gradient-to-r from-primary/30 via-primary/50 to-primary/30 rounded-2xl" />
        <div className="grid grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-square skeleton bg-primary/30 rounded-xl" />
          ))}
        </div>
      </div>
      <div className="space-y-6">
        <PageHeaderSkeleton />
        <div className="space-y-3">
          <div className="h-6 w-1/4 skeleton rounded" />
          <div className="h-6 w-1/3 skeleton rounded" />
          <div className="h-20 w-full skeleton rounded" />
        </div>
        <div className="h-14 w-full skeleton rounded-xl" />
        <div className="grid grid-cols-2 gap-4">
          <div className="h-12 w-full skeleton rounded-xl" />
          <div className="h-12 w-full skeleton rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function CartSkeleton({ count = 3 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center space-4 p-4 bg-white rounded-xl border border-primary/30">
          <div className="w-20 h-20 skeleton rounded-xl" />
          <div className="flex-1 space-y-3">
            <div className="h-5 w-1/3 skeleton rounded" />
            <div className="h-4 w-1/4 skeleton rounded" />
            <div className="h-10 w-32 skeleton rounded" />
          </div>
          <div className="h-8 w-20 skeleton rounded" />
        </div>
      ))}
    </div>
  );
}

export function AdminTableSkeleton({ rows = 5 }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-left text-sm font-medium text-muted">
            <th className="pb-3 px-4">Product</th>
            <th className="pb-3 px-4">Category</th>
            <th className="pb-3 px-4">Price</th>
            <th className="pb-3 px-4">Stock</th>
            <th className="pb-3 px-4">Status</th>
            <th className="pb-3 px-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i} className="border-t border-primary/30">
              <td className="py-4 px-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 skeleton rounded-lg" />
                  <div className="space-y-2">
                    <div className="h-4 w-32 skeleton rounded" />
                    <div className="h-3 w-24 skeleton rounded" />
                  </div>
                </div>
              </td>
              <td className="py-4 px-4"><div className="h-4 w-20 skeleton rounded" /></td>
              <td className="py-4 px-4"><div className="h-5 w-16 skeleton rounded" /></td>
              <td className="py-4 px-4"><div className="h-5 w-12 skeleton rounded" /></td>
              <td className="py-4 px-4"><div className="h-6 w-20 skeleton rounded-full" /></td>
              <td className="py-4 px-4"><div className="h-8 w-24 skeleton rounded" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="card p-6">
      <div className="h-4 w-1/3 skeleton rounded mb-4" />
      <div className="h-10 w-1/2 skeleton rounded" />
    </div>
  );
}

export function FormSkeleton({ fields = 5 }) {
  return (
    <div className="space-y-6">
      {Array.from({ length: fields }).map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="h-4 w-1/4 skeleton rounded" />
          <div className="h-10 w-full skeleton rounded-xl" />
        </div>
      ))}
      <div className="h-12 w-40 skeleton rounded-xl mt-4" />
    </div>
  );
}
