"use client";

import ProductCard from "./ProductCard";
import { PackageOpen } from "lucide-react";

export default function ProductGrid({
  products = [],
  loading = false,
  favorites = [],
  onFavoriteToggle,
  onResetFilters,
}) {
  if (products.length === 0 && !loading) {
    return (
      <div className="text-center py-16 px-4 bg-campus-surface rounded-3xl border border-dashed border-campus-border">
        <div className="w-16 h-16 rounded-2xl bg-campus-burgundy-light flex items-center justify-center mx-auto text-campus-burgundy mb-4">
          <PackageOpen className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-campus-text">No products found</h3>
        <p className="text-sm text-campus-muted max-w-md mx-auto mt-1 mb-6">
          We couldn't find any student items matching your criteria. Try adjusting your search query, condition, or price range.
        </p>
        {onResetFilters && (
          <button
            onClick={onResetFilters}
            className="px-5 py-2.5 rounded-xl bg-campus-burgundy text-white text-sm font-medium hover:bg-campus-burgundy-hover transition shadow-sm"
          >
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => {
        const isFav = favorites.some((fav) => fav.productId?._id === product._id || fav.productId === product._id);
        return (
          <ProductCard
            key={product._id}
            product={product}
            isFavorite={isFav}
            onFavoriteToggle={onFavoriteToggle}
          />
        );
      })}
    </div>
  );
}
