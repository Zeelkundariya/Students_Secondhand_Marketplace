"use client";

/**
 * Product Details Page (/marketplace/[id])
 * 
 * Features:
 * 1. Fetches full product details by ID (images, price, condition, description, location)
 * 2. Fetches similar products in the same category for peer recommendations
 * 3. Shows seller profile information with total active listings count
 * 4. "View all listings by this seller" filter shortcut
 * 5. Add / remove from saved favorites
 * 6. Contact Seller & submit negotiation offer modal
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Heart,
  MapPin,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  ArrowLeft,
  MessageCircle,
  Tag,
  CheckCircle,
  Share2,
  ExternalLink,
  Store,
} from "lucide-react";
import EnquiryModal from "../../../components/EnquiryModal";
import ProductCard from "../../../components/ProductCard";
import { useUser } from "../../../lib/userContext";
import toast from "react-hot-toast";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const { currentUser } = useUser();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [sellerOtherCount, setSellerOtherCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  // Load product data, similar items, and seller listings count
  useEffect(() => {
    async function fetchProductDetails() {
      if (!id) return;
      try {
        setLoading(true);
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        if (data.success) {
          const prod = data.data;
          setProduct(prod);

          // Fetch similar products in same category for recommendations
          const simRes = await fetch(`/api/products?category=${encodeURIComponent(prod.category)}`);
          const simData = await simRes.json();
          if (simData.success) {
            setSimilarProducts(simData.data.filter((item) => String(item._id) !== String(id)).slice(0, 4));
          }

          // Fetch count of active listings published by this seller
          if (prod.sellerEmail) {
            const sellerRes = await fetch(`/api/products?sellerEmail=${encodeURIComponent(prod.sellerEmail)}`);
            const sellerData = await sellerRes.json();
            if (sellerData.success) {
              setSellerOtherCount(sellerData.data.length);
            }
          }
        } else {
          toast.error(data.error || "Product not found");
        }
      } catch (err) {
        console.error("Failed to fetch product:", err);
        toast.error("Could not load product details");
      } finally {
        setLoading(false);
      }
    }

    // Check if the current user has already bookmarked this product
    async function checkFavorite() {
      if (!currentUser?.email || !id) return;
      try {
        const res = await fetch(`/api/favorites?userEmail=${encodeURIComponent(currentUser.email)}`);
        const json = await res.json();
        if (json.success) {
          const exists = json.data.some((fav) => fav.productId?._id === id || fav.productId === id);
          setIsFavorite(exists);
        }
      } catch (e) {
        // ignore network error silently
      }
    }

    fetchProductDetails();
    checkFavorite();
  }, [id, currentUser?.email]);

  // Toggle adding or removing this item from the student's favorites
  const handleFavoriteToggle = async () => {
    if (!currentUser?.email) {
      toast.error("Please select a student user profile");
      return;
    }

    try {
      if (!isFavorite) {
        const res = await fetch("/api/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userEmail: currentUser.email, productId: id }),
        });
        const data = await res.json();
        if (data.success) {
          setIsFavorite(true);
          toast.success("Saved to favorites!");
        }
      } else {
        const res = await fetch(`/api/favorites/${id}?userEmail=${encodeURIComponent(currentUser.email)}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (data.success) {
          setIsFavorite(false);
          toast.success("Removed from favorites");
        }
      }
    } catch (e) {
      toast.error("Action failed");
    }
  };

  // Copy shareable link to clipboard
  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Product link copied to clipboard!");
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="animate-pulse space-y-8">
          <div className="h-6 w-32 bg-campus-border rounded" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-[4/3] bg-campus-primary-light/30 rounded-3xl" />
            <div className="space-y-4">
              <div className="h-8 bg-campus-border rounded w-3/4" />
              <div className="h-6 bg-campus-border rounded w-1/3" />
              <div className="h-24 bg-campus-border/60 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 px-4">
        <h2 className="text-2xl font-bold text-campus-text">Product not found</h2>
        <p className="text-sm text-campus-muted mt-2 mb-6">
          The listing you are looking for may have been deleted or sold by the owner.
        </p>
        <Link
          href="/marketplace"
          className="px-6 py-2.5 rounded-xl bg-campus-primary text-white text-sm font-medium hover:bg-campus-primary-hover transition inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </Link>
      </div>
    );
  }

  const images = product.images && product.images.length > 0
    ? product.images
    : ["https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80"];

  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const isOwner = currentUser?.email?.toLowerCase() === product.sellerEmail?.toLowerCase();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb / Back button */}
      <div>
        <Link
          href="/marketplace"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-campus-muted hover:text-campus-primary transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </Link>
      </div>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Column: Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-campus-surface border border-campus-border shadow-sm">
            <img
              src={images[selectedImage] || images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {/* Condition badge */}
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-campus-surface/90 backdrop-blur-md text-campus-text border border-campus-border shadow-sm">
                Condition: {product.condition}
              </span>
              {product.status !== "Available" && (
                <span className={`px-3 py-1 text-xs font-semibold rounded-full text-white shadow-sm ${
                  product.status === "Sold" ? "bg-campus-danger" : "bg-amber-600"
                }`}>
                  {product.status}
                </span>
              )}
            </div>
          </div>

          {/* Thumbnail list */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    selectedImage === idx
                      ? "border-campus-primary ring-2 ring-campus-primary/20"
                      : "border-campus-border hover:border-campus-primary/40"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Info & Actions */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Category & Listing Type */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-campus-primary bg-campus-primary-light px-2.5 py-1 rounded-md">
                {product.category}
              </span>
              <span className="text-xs text-campus-muted flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Listed on {new Date(product.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-bold text-campus-text leading-tight">
              {product.name}
            </h1>

            {/* Price section */}
            <div className="flex items-baseline gap-3 pt-1 border-b border-campus-border pb-4">
              <span className="text-3xl font-extrabold text-campus-primary">
                {product.listingType === "Free" ? "FREE" : `₹${Number(product.price).toLocaleString("en-IN")}`}
              </span>
              {product.originalPrice && product.originalPrice > product.price && product.listingType !== "Free" && (
                <span className="text-base text-campus-muted line-through">
                  ₹{Number(product.originalPrice).toLocaleString("en-IN")}
                </span>
              )}
              {discount && (
                <span className="text-xs font-bold text-campus-success bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                  Save {discount}%
                </span>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-sm font-semibold text-campus-text mb-2">Description</h3>
              <p className="text-sm text-campus-text/80 whitespace-pre-line leading-relaxed bg-campus-surface p-4 rounded-2xl border border-campus-border">
                {product.description}
              </p>
            </div>

            {/* Seller Contact Card with "View all listings by this seller" Button */}
            <div className="p-4 rounded-2xl bg-campus-surface border border-campus-border space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-campus-muted">
                    Seller Information
                  </h4>
                  <p className="text-base font-bold text-campus-text">{product.sellerName}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-campus-primary-light flex items-center justify-center text-campus-primary font-bold text-sm">
                  {product.sellerName.charAt(0)}
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-campus-muted pt-1">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-campus-primary shrink-0" />
                  <span>Campus Pickup: <strong className="text-campus-text">{product.location}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-campus-primary shrink-0" />
                  <span>{product.sellerEmail}</span>
                </div>
                {product.sellerPhone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-campus-primary shrink-0" />
                    <span>{product.sellerPhone}</span>
                  </div>
                )}
              </div>

              {/* View All Listings by this Seller Button */}
              <div className="pt-2 border-t border-campus-border/60">
                <Link
                  href={`/marketplace?sellerEmail=${encodeURIComponent(product.sellerEmail)}&sellerName=${encodeURIComponent(product.sellerName)}`}
                  className="w-full py-2 px-3 rounded-xl bg-campus-primary-light/60 hover:bg-campus-primary-light text-campus-primary text-xs font-semibold transition flex items-center justify-between group"
                >
                  <span className="flex items-center gap-1.5">
                    <Store className="w-4 h-4 text-campus-primary" />
                    <span>View all listings by {product.sellerName}</span>
                  </span>
                  <span className="text-[11px] bg-white px-2 py-0.5 rounded-full border border-campus-border font-medium text-campus-muted group-hover:text-campus-primary">
                    {sellerOtherCount} {sellerOtherCount === 1 ? "item" : "items"}
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              {isOwner ? (
                <Link
                  href="/my-listings"
                  className="flex-1 py-3.5 rounded-2xl bg-campus-primary text-white font-semibold text-center hover:bg-campus-primary-hover transition shadow-sm"
                >
                  Manage this Listing in Dashboard
                </Link>
              ) : (
                <button
                  onClick={() => setEnquiryOpen(true)}
                  disabled={product.status === "Sold"}
                  className="flex-1 py-3.5 px-6 rounded-2xl bg-campus-primary text-white font-semibold hover:bg-campus-primary-hover transition flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{product.status === "Sold" ? "Item Sold Out" : "Contact Seller / Make Offer"}</span>
                </button>
              )}

              {/* Favorite Button */}
              <button
                onClick={handleFavoriteToggle}
                className={`p-3.5 rounded-2xl border transition shadow-sm flex items-center justify-center ${
                  isFavorite
                    ? "bg-rose-50 border-rose-200 text-campus-danger"
                    : "bg-campus-surface border-campus-border text-campus-text hover:bg-campus-primary-light/40"
                }`}
                title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? "fill-campus-danger" : ""}`} />
              </button>

              {/* Share button */}
              <button
                onClick={handleShare}
                className="p-3.5 rounded-2xl bg-campus-surface border border-campus-border text-campus-text hover:bg-campus-primary-light/40 transition shadow-sm"
                title="Share Listing"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-xs text-campus-muted">
              <ShieldCheck className="w-4 h-4 text-campus-success" />
              <span>Campus verified student transaction. Meet in daylight on campus.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products Recommendation */}
      {similarProducts.length > 0 && (
        <section className="pt-8 border-t border-campus-border">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-campus-text">Similar in {product.category}</h2>
              <p className="text-xs text-campus-muted">Other pre-owned campus gear you might like</p>
            </div>
            <Link
              href={`/marketplace?category=${encodeURIComponent(product.category)}`}
              className="text-xs font-semibold text-campus-primary hover:underline"
            >
              See all in {product.category}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {similarProducts.map((sim) => (
              <ProductCard key={sim._id} product={sim} />
            ))}
          </div>
        </section>
      )}

      {/* Contact Seller / Enquiry Modal */}
      <EnquiryModal
        product={product}
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
