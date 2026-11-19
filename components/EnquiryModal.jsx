"use client";

/**
 * Enquiry and Offer Negotiation Modal Component
 * 
 * Allows a buyer to:
 * 1. Propose an offer price in ₹ (defaults to the listed price)
 * 2. Send a personalized campus pickup message to the seller
 * 3. Validates inputs before sending to /api/enquiries
 * 4. Prevents a seller from submitting an offer on their own listing
 */

import { useState } from "react";
import { X, Send, ShieldAlert } from "lucide-react";
import { useUser } from "../lib/userContext";
import { validateEnquiryForm } from "../lib/validations";
import toast from "react-hot-toast";

export default function EnquiryModal({
  product,
  isOpen,
  onClose,
  onSuccess,
}) {
  const { currentUser } = useUser();
  const [formData, setFormData] = useState({
    buyerName: currentUser?.name || "Student Buyer",
    buyerEmail: currentUser?.email || "student@campus.edu",
    message: `Hi, I am interested in your listing "${product?.name}". Is it still available to pick up on campus?`,
    offerPrice: product?.price || "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (!isOpen || !product) return null;

  // Handle enquiry and offer price submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    const { isValid, errors: validationErrors } = validateEnquiryForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      toast.error("Please correct the form errors");
      return;
    }

    // Guard: Prevent sending enquiry to own product
    if (formData.buyerEmail.toLowerCase() === product.sellerEmail?.toLowerCase()) {
      toast.error("You cannot send an enquiry to yourself!");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product._id,
          buyerName: formData.buyerName,
          buyerEmail: formData.buyerEmail,
          message: formData.message,
          offerPrice: formData.offerPrice ? Number(formData.offerPrice) : null,
        }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Enquiry & offer sent to seller!");
        if (onSuccess) onSuccess();
        onClose();
      } else {
        toast.error(data.error || "Failed to send enquiry");
      }
    } catch (err) {
      console.error(err);
      toast.error("Network error while submitting enquiry");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-campus-surface rounded-3xl border border-campus-border max-w-lg w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 rounded-full text-campus-muted hover:text-campus-text hover:bg-campus-burgundy-light/40 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-campus-burgundy">
            Campus Peer Negotiation
          </span>
          <h3 className="text-xl font-bold text-campus-text mt-0.5">Contact Seller</h3>
          <p className="text-xs text-campus-muted mt-1">
            Send a direct message or propose a student offer price for <strong className="text-campus-text">{product.name}</strong>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-campus-text mb-1">Your Name</label>
              <input
                type="text"
                value={formData.buyerName}
                onChange={(e) => setFormData({ ...formData, buyerName: e.target.value })}
                className="w-full px-3 py-2 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-burgundy"
                placeholder="e.g. Rahul Sharma"
              />
              {errors.buyerName && <p className="text-[11px] text-campus-danger mt-1">{errors.buyerName}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-campus-text mb-1">Your Campus Email</label>
              <input
                type="email"
                value={formData.buyerEmail}
                onChange={(e) => setFormData({ ...formData, buyerEmail: e.target.value })}
                className="w-full px-3 py-2 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-burgundy"
                placeholder="your.roll@campus.edu"
              />
              {errors.buyerEmail && <p className="text-[11px] text-campus-danger mt-1">{errors.buyerEmail}</p>}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-medium text-campus-text">Your Offer Price (₹)</label>
              <span className="text-[11px] text-campus-muted">Listed: ₹{product.price}</span>
            </div>
            <input
              type="number"
              value={formData.offerPrice}
              onChange={(e) => setFormData({ ...formData, offerPrice: e.target.value })}
              className="w-full px-3 py-2 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-burgundy"
              placeholder={`Offer amount (e.g. ${product.price})`}
              min="0"
            />
            {errors.offerPrice && <p className="text-[11px] text-campus-danger mt-1">{errors.offerPrice}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-campus-text mb-1">Message for Seller</label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-3 py-2 bg-campus-bg rounded-xl border border-campus-border text-sm focus:outline-none focus:ring-1 focus:ring-campus-burgundy resize-none"
              placeholder="Suggest a meetup spot on campus (e.g. Canteen, Library)..."
            />
            {errors.message && <p className="text-[11px] text-campus-danger mt-1">{errors.message}</p>}
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-campus-border text-sm font-medium hover:bg-campus-bg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-campus-burgundy text-white text-sm font-medium hover:bg-campus-burgundy-hover transition flex items-center gap-1.5 shadow-sm disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? "Sending..." : "Send Enquiry"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
