"use client";

import Link from "next/link";
import { Heart, MapPin, Tag, Clock } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ProductCard({
  product,
  isFavorite = false,
  onFavoriteToggle,
  showActions = false,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const [favorite, setFavorite] = useState(isFavorite);
  const [loadingFav, setLoadingFav] = useState(false);

  const {
    _id,
    name,
    price,
    originalPrice,
    category,
    condition,
    listingType = "For Sale",
    images = [],
    sellerName,
    location,
    status = "Available",
    createdAt,
  } = product || {};

  const displayImage = images && images.length > 0
    ? images[0]
    : "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80";

  const discount = originalPrice && originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : null;

  const handleHeartClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onFavoriteToggle) {
      setLoadingFav(true);
      await onFavoriteToggle(_id, !favorite);
      setFavorite(!favorite);
      setLoadingFav(false);
    } else {
      setFavorite(!favorite);
      toast.success(!favorite ? "Added to favorites!" : "Removed from favorites");
    }
  };

  const getStatusBadge = () => {
    if (status === "Sold") {
      return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-campus-danger text-white">Sold</span>;
    }
    if (status === "Reserved") {
      return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-600 text-white">Reserved</span>;
    }
    return null;
  };

  return (
    <div className="group bg-campus-surface rounded-2xl border border-campus-border overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full relative">
      {/* Product Image */}
      <Link href={`/marketplace/${_id}`} className="block relative aspect-[4/3] overflow-hidden bg-campus-burgundy-light/20">
        <img
          src={displayImage}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Status / Condition Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 items-center">
          {getStatusBadge()}
          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-campus-surface/90 backdrop-blur-sm text-campus-text border border-campus-border">
            {condition}
          </span>
          {listingType !== "For Sale" && (
            <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-campus-burgundy text-white">
              {listingType}
            </span>
          )}
        </div>

        {/* Favorite Button */}
        {!showActions && (
          <button
            onClick={handleHeartClick}
            disabled={loadingFav}
            aria-label={favorite ? "Remove from favorites" : "Save to favorites"}
            className="absolute top-2.5 right-2.5 p-2 rounded-full bg-campus-surface/90 backdrop-blur-sm border border-campus-border text-campus-text hover:text-campus-danger hover:scale-110 transition shadow-sm"
          >
            <Heart
              className={`w-4 h-4 transition ${
                favorite ? "fill-campus-danger text-campus-danger" : "text-campus-muted"
              }`}
            />
          </button>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow justify-between gap-3">
        <div>
          {/* Category & Date */}
          <div className="flex items-center justify-between text-xs text-campus-muted mb-1">
            <span className="font-medium text-campus-burgundy uppercase tracking-wider text-[11px]">
              {category}
            </span>
            {createdAt && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {new Date(createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </span>
            )}
          </div>

          {/* Title */}
          <Link href={`/marketplace/${_id}`} className="block group-hover:text-campus-burgundy transition">
            <h3 className="font-semibold text-campus-text text-base line-clamp-1">
              {name}
            </h3>
          </Link>

          {/* Pricing */}
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-xl font-bold text-campus-burgundy">
              {listingType === "Free" ? "FREE" : `₹${Number(price || 0).toLocaleString("en-IN")}`}
            </span>
            {originalPrice && originalPrice > price && listingType !== "Free" && (
              <span className="text-xs text-campus-muted line-through">
                ₹{Number(originalPrice).toLocaleString("en-IN")}
              </span>
            )}
            {discount && (
              <span className="text-xs font-semibold text-campus-success bg-green-50 px-1.5 py-0.5 rounded">
                {discount}% off
              </span>
            )}
          </div>
        </div>

        {/* Seller Info & Location */}
        <div className="pt-2 border-t border-campus-border/60 flex items-center justify-between text-xs text-campus-muted">
          <span className="truncate font-medium text-campus-text/90">
            {sellerName || "Campus Peer"}
          </span>
          {location && (
            <span className="flex items-center gap-1 truncate max-w-[120px]">
              <MapPin className="w-3 h-3 text-campus-muted shrink-0" />
              <span className="truncate">{location}</span>
            </span>
          )}
        </div>

        {/* Optional Actions for My-Listings */}
        {showActions && (
          <div className="pt-2 border-t border-campus-border flex items-center gap-2">
            <button
              onClick={() => onEdit && onEdit(product)}
              className="flex-1 py-1.5 px-2 bg-campus-burgundy-light text-campus-burgundy rounded-lg text-xs font-semibold hover:bg-campus-burgundy hover:text-white transition"
            >
              Edit
            </button>
            <button
              onClick={() => onStatusChange && onStatusChange(product)}
              className="flex-1 py-1.5 px-2 bg-campus-surface border border-campus-border text-campus-text rounded-lg text-xs font-semibold hover:bg-campus-border transition"
            >
              Status
            </button>
            <button
              onClick={() => onDelete && onDelete(_id)}
              className="py-1.5 px-2 bg-rose-50 text-campus-danger rounded-lg text-xs font-semibold hover:bg-campus-danger hover:text-white transition"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
