"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Upload,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Image as ImageIcon,
  IndianRupee,
} from "lucide-react";
import { CATEGORIES, CONDITIONS, LISTING_TYPES, validateProductForm } from "../lib/validations";
import { useUser } from "../lib/userContext";
import toast from "react-hot-toast";

// High-resolution student gear presets for quick testing and demonstration
const PRESET_IMAGES = [
  "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1580481077195-c3a82145d875?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
];

export default function ProductForm({
  initialData = null,
  isEdit = false,
  productId = null,
}) {
  const router = useRouter();
  const { currentUser } = useUser();

  // Form state initialized with editing data or defaults from active student user
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    price: initialData?.price !== undefined ? initialData.price : "",
    originalPrice: initialData?.originalPrice || "",
    category: initialData?.category || "Books",
    condition: initialData?.condition || "Good",
    listingType: initialData?.listingType || "For Sale",
    images: initialData?.images && initialData.images.length > 0
      ? initialData.images
      : [PRESET_IMAGES[0]],
    sellerName: initialData?.sellerName || currentUser?.name || "Zeel",
    sellerEmail: initialData?.sellerEmail || currentUser?.email || "zeel@campus.edu",
    sellerPhone: initialData?.sellerPhone || currentUser?.phone || "9876543210",
    location: initialData?.location || currentUser?.location || "Hostel Block A",
  });

  const [imageUrlInput, setImageUrlInput] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Field change helper with live error clearance
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  // Add image via direct URL
  const handleAddImageUrl = (url) => {
    const targetUrl = (url || imageUrlInput).trim();
    if (!targetUrl) return;
    if (formData.images.includes(targetUrl)) {
      toast.error("Image already added");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, targetUrl],
    }));
    setImageUrlInput("");
  };

  // Remove photo thumbnail
  const handleRemoveImage = (index) => {
    if (formData.images.length === 1) {
      toast.error("At least one image is recommended");
    }
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  // Local file upload with automatic Base64 conversion
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Only image files (.jpg, .png, .webp) are allowed");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image file size must be less than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target?.result;
      if (base64Url) {
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, base64Url],
        }));
        toast.success("Image uploaded!");
      }
    };
    reader.readAsDataURL(file);
  };

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Client-side validation check
    const { isValid, errors: validationErrors } = validateProductForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      toast.error("Please fill in all required fields correctly");
      return;
    }

    try {
      setSubmitting(true);
      const url = isEdit ? `/api/products/${productId}` : "/api/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        toast.success(isEdit ? "Listing updated successfully!" : "Product listed on CampusMart!");
        router.push(isEdit ? "/my-listings" : `/marketplace/${data.data._id}`);
      } else {
        toast.error(data.error || "Failed to save product");
      }
    } catch (err) {
      console.error(err);
      toast.error("Network error while submitting listing");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* 1. Item Details */}
      <div className="bg-campus-surface p-6 sm:p-8 rounded-3xl border border-campus-border shadow-sm space-y-6">
        <div>
          <h2 className="text-lg font-bold text-campus-text">Item Details</h2>
          <p className="text-xs text-campus-muted mt-0.5">
            Provide clear and accurate details so fellow students can find your item
          </p>
        </div>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
              Product Title *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="e.g. Casio FX-991EX ClassWiz or Engineering Maths Book"
              className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary"
            />
            {errors.name && <p className="text-xs text-campus-danger mt-1">{errors.name}</p>}
          </div>

          {/* Category & Condition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
                Category *
              </label>
              <select
                aria-label="Category"
                value={formData.category}
                onChange={(e) => handleInputChange("category", e.target.value)}
                className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <p className="text-xs text-campus-danger mt-1">{errors.category}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
                Condition *
              </label>
              <select
                aria-label="Condition"
                value={formData.condition}
                onChange={(e) => handleInputChange("condition", e.target.value)}
                className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary"
              >
                {CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>{cond}</option>
                ))}
              </select>
              {errors.condition && <p className="text-xs text-campus-danger mt-1">{errors.condition}</p>}
            </div>
          </div>

          {/* Listing Type & Pricing */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
                Listing Type
              </label>
              <select
                aria-label="Listing Type"
                value={formData.listingType}
                onChange={(e) => handleInputChange("listingType", e.target.value)}
                className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary"
              >
                {LISTING_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
                Selling Price (₹) *
              </label>
              <div className="relative">
                <input
                  type="number"
                  disabled={formData.listingType === "Free"}
                  value={formData.listingType === "Free" ? 0 : formData.price}
                  onChange={(e) => handleInputChange("price", e.target.value)}
                  placeholder="e.g. 450"
                  className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary disabled:opacity-60"
                  min="0"
                />
              </div>
              {errors.price && <p className="text-xs text-campus-danger mt-1">{errors.price}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
                Original Price (₹) (Optional)
              </label>
              <input
                type="number"
                value={formData.originalPrice}
                onChange={(e) => handleInputChange("originalPrice", e.target.value)}
                placeholder="e.g. 900"
                className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary"
                min="0"
              />
              {errors.originalPrice && <p className="text-xs text-campus-danger mt-1">{errors.originalPrice}</p>}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
              Description *
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="State the semester, edition, physical condition, missing accessories, or why you're selling it..."
              className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary resize-none"
            />
            {errors.description && <p className="text-xs text-campus-danger mt-1">{errors.description}</p>}
          </div>
        </div>
      </div>

      {/* 2. Product Images */}
      <div className="bg-campus-surface p-6 sm:p-8 rounded-3xl border border-campus-border shadow-sm space-y-6">
        <div>
          <h2 className="text-lg font-bold text-campus-text">Product Photos</h2>
          <p className="text-xs text-campus-muted mt-0.5">
            Upload a photo from your computer or paste an image URL
          </p>
        </div>

        {/* Existing / Selected Image Previews */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {formData.images.map((img, idx) => (
            <div key={idx} className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-campus-border bg-campus-bg group">
              <img src={img} alt="Product preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => handleRemoveImage(idx)}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-campus-surface/90 text-campus-danger hover:bg-campus-danger hover:text-white transition shadow-sm"
                title="Remove photo"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          {/* Upload Button */}
          <label className="flex flex-col items-center justify-center aspect-[4/3] rounded-2xl border-2 border-dashed border-campus-border hover:border-campus-primary/60 bg-campus-primary-light/20 cursor-pointer transition p-4 text-center">
            <Upload className="w-6 h-6 text-campus-primary mb-2" />
            <span className="text-xs font-semibold text-campus-primary">Upload File</span>
            <span className="text-[10px] text-campus-muted mt-0.5">PNG, JPG up to 5MB</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Or add via URL */}
        <div className="pt-2 border-t border-campus-border space-y-3">
          <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider">
            Or Paste Image URL:
          </label>
          <div className="flex gap-2">
            <input
              type="url"
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="flex-1 px-4 py-2 bg-campus-bg rounded-xl border border-campus-border text-xs focus:outline-none focus:ring-1 focus:ring-campus-primary"
            />
            <button
              type="button"
              onClick={() => handleAddImageUrl()}
              className="px-4 py-2 bg-campus-surface border border-campus-border text-campus-text rounded-xl text-xs font-semibold hover:bg-campus-primary hover:text-white transition"
            >
              Add URL
            </button>
          </div>

          {/* Quick Preset Images */}
          <div>
            <span className="text-[11px] text-campus-muted block mb-1.5">Quick campus sample photos:</span>
            <div className="flex flex-wrap gap-2">
              {PRESET_IMAGES.slice(0, 4).map((pImg, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleAddImageUrl(pImg)}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-campus-bg border border-campus-border text-campus-muted hover:text-campus-primary hover:border-campus-primary/40"
                >
                  Preset #{i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Seller Information */}
      <div className="bg-campus-surface p-6 sm:p-8 rounded-3xl border border-campus-border shadow-sm space-y-6">
        <div>
          <h2 className="text-lg font-bold text-campus-text">Seller & Campus Pickup Details</h2>
          <p className="text-xs text-campus-muted mt-0.5">
            How buyers on campus can reach you and where to meet
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
              Your Name *
            </label>
            <input
              type="text"
              value={formData.sellerName}
              onChange={(e) => handleInputChange("sellerName", e.target.value)}
              placeholder="e.g. Zeel Kundariya"
              className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary"
            />
            {errors.sellerName && <p className="text-xs text-campus-danger mt-1">{errors.sellerName}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
              College Email *
            </label>
            <input
              type="email"
              value={formData.sellerEmail}
              onChange={(e) => handleInputChange("sellerEmail", e.target.value)}
              placeholder="e.g. student@campus.edu"
              className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary"
            />
            {errors.sellerEmail && <p className="text-xs text-campus-danger mt-1">{errors.sellerEmail}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
              Phone / WhatsApp Number
            </label>
            <input
              type="tel"
              value={formData.sellerPhone}
              onChange={(e) => handleInputChange("sellerPhone", e.target.value)}
              placeholder="e.g. 9876543210"
              className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-campus-text uppercase tracking-wider mb-1.5">
              Campus Handover Spot *
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
              placeholder="e.g. Hostel A Common Room, Central Library"
              className="w-full px-4 py-3 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-primary"
            />
            {errors.location && <p className="text-xs text-campus-danger mt-1">{errors.location}</p>}
          </div>
        </div>
      </div>

      {/* 4. Action Buttons */}
      <div className="flex items-center justify-end gap-4 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 rounded-xl border border-campus-border text-sm font-semibold hover:bg-campus-surface transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="px-8 py-3.5 rounded-xl bg-campus-primary text-white text-sm font-semibold hover:bg-campus-primary-hover transition shadow-sm disabled:opacity-50 flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{submitting ? "Publishing Listing..." : isEdit ? "Update Listing" : "Post Product Now"}</span>
        </button>
      </div>
    </form>
  );
}
