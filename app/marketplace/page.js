"use client";

/**
 * Student Marketplace Catalog Page (/marketplace)
 * 
 * Features:
 * 1. Live text search by item name and description
 * 2. Category filtering (Books, Electronics, Furniture, Stationery, Other)
 * 3. Condition filtering (New, Like New, Good, Fair)
 * 4. Price range filtering (Min and Max price in ₹)
 * 5. Multi-option sorting (Newest, Price: Low to High, Price: High to Low, Oldest)
 * 6. Seller profile filter banner (supports "Browse other items by this seller")
 * 7. Quick wishlist bookmark toggling with feedback
 * 8. Suspense wrapper for Next.js App Router client-side URL params
 */

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, ArrowUpDown, RotateCcw, X, Filter, UserCheck } from "lucide-react";
import ProductGrid from "../../components/ProductGrid";
import LoadingSkeleton from "../../components/LoadingSkeleton";
import CategoryFilter from "../../components/CategoryFilter";
import { useUser } from "../../lib/userContext";
import { CONDITIONS } from "../../lib/validations";
import toast from "react-hot-toast";

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const { currentUser } = useUser();

  // Active filter state initialized from URL search params
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [condition, setCondition] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const sellerEmail = searchParams.get("sellerEmail");
  const sellerName = searchParams.get("sellerName");

  // Fetch products matching all active query filters from /api/products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      if (search.trim()) params.set("search", search.trim());
      if (category && category !== "All") params.set("category", category);
      if (condition && condition !== "All") params.set("condition", condition);
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);
      if (sort) params.set("sort", sort);
      if (sellerEmail) params.set("sellerEmail", sellerEmail);

      const res = await fetch(`/api/products?${params.toString()}`);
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
  }, [search, category, condition, minPrice, maxPrice, sort, sellerEmail]);

  // Load current user's saved wishlist for active heart state
  const fetchFavorites = useCallback(async () => {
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
  }, [currentUser?.email]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  // Toggle favorite / wishlist state for any product card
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

  // Reset all filters back to default state
  const handleResetFilters = () => {
    setSearch("");
    setCategory("All");
    setCondition("All");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    router.replace("/marketplace");
  };

  const hasActiveFilters = search || category !== "All" || condition !== "All" || minPrice || maxPrice || sort !== "newest" || sellerEmail;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-campus-border pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-campus-text">Student Marketplace</h1>
          <p className="text-sm text-campus-muted mt-1">
            Browse and filter {products.length} pre-owned student essentials
          </p>
        </div>

        {/* Search input in header */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-campus-muted pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search items, titles, hostels..."
            className="w-full pl-10 pr-9 py-2.5 bg-campus-surface rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-3 text-campus-muted hover:text-campus-text"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Seller Filter Banner if filtering by a specific seller */}
      {sellerEmail && (
        <div className="bg-campus-primary-light/70 p-4 rounded-2xl border border-campus-border flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-campus-text">
            <UserCheck className="w-5 h-5 text-campus-primary shrink-0" />
            <span>
              Showing listings by seller: <strong className="text-campus-primary font-semibold">{sellerName || sellerEmail}</strong>
            </span>
          </div>
          <button
            onClick={() => router.replace("/marketplace")}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-campus-surface border border-campus-border text-campus-text hover:bg-campus-primary hover:text-white transition flex items-center gap-1 shadow-sm"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear Seller Filter</span>
          </button>
        </div>
      )}

      {/* Category Pills Bar */}
      <CategoryFilter
        selectedCategory={category}
        onSelectCategory={(cat) => setCategory(cat)}
      />

      {/* Filter Controls Bar */}
      <div className="bg-campus-surface p-4 rounded-2xl border border-campus-border flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          {/* Condition Dropdown */}
          <div className="flex items-center gap-1.5 text-xs text-campus-muted">
            <span className="font-medium text-campus-text">Condition:</span>
            <select
              aria-label="Filter by Condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="px-2.5 py-1.5 bg-campus-bg rounded-lg border border-campus-border text-xs font-medium text-campus-text focus:outline-none focus:ring-1 focus:ring-campus-primary"
            >
              <option value="All">All Conditions</option>
              {CONDITIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="font-medium text-campus-text">Price (₹):</span>
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-16 sm:w-20 px-2 py-1.5 bg-campus-bg rounded-lg border border-campus-border text-xs focus:outline-none focus:ring-1 focus:ring-campus-primary"
              min="0"
            />
            <span className="text-campus-muted">-</span>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-16 sm:w-20 px-2 py-1.5 bg-campus-bg rounded-lg border border-campus-border text-xs focus:outline-none focus:ring-1 focus:ring-campus-primary"
              min="0"
            />
          </div>

          {/* Reset Filters button */}
          {hasActiveFilters && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-xs text-campus-primary hover:underline font-medium px-2 py-1 rounded bg-campus-primary-light/40"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 text-xs">
          <ArrowUpDown className="w-3.5 h-3.5 text-campus-muted" />
          <span className="font-medium text-campus-text">Sort by:</span>
          <select
            aria-label="Sort products by"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-2.5 py-1.5 bg-campus-bg rounded-lg border border-campus-border text-xs font-medium text-campus-text focus:outline-none focus:ring-1 focus:ring-campus-primary"
          >
            <option value="newest">Newest First</option>
            <option value="lowest">Price: Low to High</option>
            <option value="highest">Price: High to Low</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Main Content: Product Grid or Skeleton */}
      {loading ? (
        <LoadingSkeleton count={8} />
      ) : (
        <ProductGrid
          products={products}
          loading={loading}
          favorites={favorites}
          onFavoriteToggle={handleFavoriteToggle}
          onResetFilters={handleResetFilters}
        />
      )}
    </div>
  );
}

export default function MarketplacePage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8"><LoadingSkeleton count={8} /></div>}>
      <MarketplaceContent />
    </Suspense>
  );
}
