"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Heart, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import ProductCard from "../../components/ProductCard";
import LoadingSkeleton from "../../components/LoadingSkeleton";
import { useUser } from "../../lib/userContext";
import toast from "react-hot-toast";

export default function FavoritesPage() {
  const { currentUser } = useUser();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = useCallback(async () => {
    if (!currentUser?.email) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(`/api/favorites?userEmail=${encodeURIComponent(currentUser.email)}`);
      const data = await res.json();
      if (data.success) {
        setFavorites(data.data);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to load favorites");
    } finally {
      setLoading(false);
    }
  }, [currentUser?.email]);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  const handleRemoveFavorite = async (productId) => {
    try {
      const res = await fetch(`/api/favorites/${productId}?userEmail=${encodeURIComponent(currentUser.email)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setFavorites((prev) => prev.filter((fav) => fav.productId?._id !== productId && fav.productId !== productId));
        toast.success("Removed from favorites");
      }
    } catch (err) {
      toast.error("Failed to remove favorite");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-campus-border pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-campus-danger uppercase tracking-wider mb-1">
            <Heart className="w-4 h-4 fill-campus-danger text-campus-danger" />
            <span>Saved Wishlist</span>
          </div>
          <h1 className="text-3xl font-extrabold text-campus-text">Your Saved Items</h1>
          <p className="text-sm text-campus-muted mt-1">
            Student gear saved by <strong className="text-campus-text">{currentUser?.name}</strong> ({currentUser?.email})
          </p>
        </div>

        <Link
          href="/marketplace"
          className="px-5 py-2.5 rounded-xl bg-campus-burgundy text-white text-sm font-semibold hover:bg-campus-burgundy-hover transition inline-flex items-center gap-2 shadow-sm"
        >
          <span>Browse Marketplace</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Content */}
      {loading ? (
        <LoadingSkeleton count={4} />
      ) : favorites.length === 0 ? (
        /* Empty State */
        <div className="text-center py-20 px-4 bg-campus-surface rounded-3xl border border-dashed border-campus-border max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center mx-auto text-campus-danger mb-4">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-campus-text">No saved favorites yet</h3>
          <p className="text-sm text-campus-muted max-w-md mx-auto mt-2 mb-8 leading-relaxed">
            Click the heart icon on any textbook, scientific calculator, or dorm listing to bookmark items you're interested in.
          </p>
          <Link
            href="/marketplace"
            className="px-6 py-3 rounded-xl bg-campus-burgundy text-white text-sm font-semibold hover:bg-campus-burgundy-hover transition inline-flex items-center gap-2 shadow-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Discover Items Now</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((fav) => {
            const product = fav.productId;
            if (!product) return null;
            return (
              <ProductCard
                key={fav._id}
                product={product}
                isFavorite={true}
                onFavoriteToggle={() => handleRemoveFavorite(product._id)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
