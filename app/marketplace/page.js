"use client";

import { useState, useEffect } from "react";
import ProductGrid from "../../components/ProductGrid";
import LoadingSkeleton from "../../components/LoadingSkeleton";
import { useUser } from "../../lib/userContext";
import toast from "react-hot-toast";

export default function MarketplacePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const { currentUser } = useUser();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/products");
      const json = await res.json();
      if (json.success) {
        setProducts(json.data);
      }
    } catch (err) {
      console.error("Failed to load products:", err);
      toast.error("Could not load marketplace products");
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    if (!currentUser?.email) return;
    try {
      const res = await fetch(`/api/favorites?userEmail=${encodeURIComponent(currentUser.email)}`);
      const json = await res.json();
      if (json.success) {
        setFavorites(json.data);
      }
    } catch (err) {
      console.error("Failed to fetch favorites:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    fetchFavorites();
  }, [currentUser?.email]);

  const handleFavoriteToggle = async (productId, nextState) => {
    if (!currentUser?.email) {
      toast.error("Please select a student user profile");
      return;
    }

    try {
      if (nextState) {
        const res = await fetch("/api/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userEmail: currentUser.email, productId }),
        });
        const data = await res.json();
        if (data.success) {
          toast.success("Saved to favorites!");
          fetchFavorites();
        }
      } else {
        const res = await fetch(`/api/favorites/${productId}?userEmail=${encodeURIComponent(currentUser.email)}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (data.success) {
          toast.success("Removed from favorites");
          fetchFavorites();
        }
      }
    } catch (err) {
      console.error(err);
      toast.error("Action failed");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-campus-border pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-campus-text">Student Marketplace</h1>
          <p className="text-sm text-campus-muted mt-1">
            Browse verified second-hand gear listed by your campus peers
          </p>
        </div>
      </div>

      {loading ? (
        <LoadingSkeleton count={8} />
      ) : (
        <ProductGrid
          products={products}
          loading={loading}
          favorites={favorites}
          onFavoriteToggle={handleFavoriteToggle}
        />
      )}
    </div>
  );
}
