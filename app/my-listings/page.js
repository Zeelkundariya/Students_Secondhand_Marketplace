"use client";

/**
 * Student Dashboard (/my-listings)
 * 
 * Features:
 * 1. "My Listings" tab (Seller view):
 *    - View all listings created by the active student
 *    - Edit listing details via inline ProductForm
 *    - Toggle status: Available / Reserved / Sold
 *    - Toggle visibility: Published (Active) vs Hidden (Inactive)
 *    - Permanently delete a listing
 * 2. "Received Offers" tab (Seller view):
 *    - View incoming enquiries and buyer offer prices
 *    - Accept or Decline offers with real-time status update
 *    - Quick contact link to buyer email
 * 3. "My Sent Offers" tab (Buyer view):
 *    - View all offers submitted to other campus sellers
 *    - Track negotiation status (Pending / Accepted / Rejected)
 *    - Direct mailto link to finalize campus meetup when accepted
 */

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  List,
  PlusCircle,
  Edit3,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  MessageSquare,
  Eye,
  EyeOff,
  Tag,
  AlertCircle,
  DollarSign,
  User,
  Send,
  ExternalLink,
  Mail,
} from "lucide-react";
import ProductForm from "../../components/ProductForm";
import { useUser } from "../../lib/userContext";
import toast from "react-hot-toast";

export default function MyListingsPage() {
  const { currentUser, DEMO_USERS, switchUser } = useUser();
  const [activeTab, setActiveTab] = useState("listings"); // 'listings' | 'received-enquiries' | 'sent-offers'
  const [listings, setListings] = useState([]);
  const [receivedEnquiries, setReceivedEnquiries] = useState([]);
  const [sentOffers, setSentOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);

  // Fetch all products where current student is the seller
  const fetchMyListings = useCallback(async () => {
    if (!currentUser?.email) return;
    try {
      setLoading(true);
      const res = await fetch(`/api/products?sellerEmail=${encodeURIComponent(currentUser.email)}`);
      const data = await res.json();
      if (data.success) {
        setListings(data.data);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to load your listings");
    } finally {
      setLoading(false);
    }
  }, [currentUser?.email]);

  // Fetch received enquiries (as seller) and sent offers (as buyer)
  const fetchMyEnquiries = useCallback(async () => {
    if (!currentUser?.email) return;
    try {
      // Received enquiries (where current user is the seller)
      const resReceived = await fetch(`/api/enquiries?sellerEmail=${encodeURIComponent(currentUser.email)}`);
      const dataReceived = await resReceived.json();
      if (dataReceived.success) {
        setReceivedEnquiries(dataReceived.data);
      }

      // Sent offers (where current user is the buyer)
      const resSent = await fetch(`/api/enquiries?buyerEmail=${encodeURIComponent(currentUser.email)}`);
      const dataSent = await resSent.json();
      if (dataSent.success) {
        setSentOffers(dataSent.data);
      }
    } catch (err) {
      console.error(err);
    }
  }, [currentUser?.email]);

  useEffect(() => {
    fetchMyListings();
    fetchMyEnquiries();
  }, [fetchMyListings, fetchMyEnquiries]);

  // Handle product status change: Available / Reserved / Sold
  const handleStatusChange = async (productId, newStatus) => {
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Status updated to ${newStatus}`);
        fetchMyListings();
      } else {
        toast.error(data.error || "Update failed");
      }
    } catch (err) {
      toast.error("Network error");
    }
  };

  // Toggle active / inactive visibility in public marketplace
  const handleToggleActive = async (productId, currentActive) => {
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !currentActive }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(!currentActive ? "Listing published!" : "Listing hidden from marketplace");
        fetchMyListings();
      }
    } catch (err) {
      toast.error("Network error");
    }
  };

  // Delete product permanently
  const handleDeleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to permanently delete this listing?")) return;
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Listing deleted");
        fetchMyListings();
      } else {
        toast.error(data.error || "Failed to delete");
      }
    } catch (err) {
      toast.error("Network error");
    }
  };

  // Update enquiry offer status: Accepted / Rejected
  const handleEnquiryStatus = async (enquiryId, status) => {
    try {
      const res = await fetch(`/api/enquiries/${enquiryId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Offer marked as ${status}`);
        fetchMyEnquiries();
      } else {
        toast.error(data.error || "Update failed");
      }
    } catch (err) {
      toast.error("Network error");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-campus-border pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-campus-text">Student Dashboard</h1>
          <p className="text-sm text-campus-muted mt-1">
            Managing listings and negotiations for <strong className="text-campus-text">{currentUser?.name}</strong> ({currentUser?.email})
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/sell"
            className="px-5 py-2.5 rounded-xl bg-campus-primary text-white text-sm font-semibold hover:bg-campus-primary-hover transition flex items-center gap-2 shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Product</span>
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-campus-border gap-6 overflow-x-auto scrollbar-none">
        <button
          onClick={() => { setActiveTab("listings"); setEditingProduct(null); }}
          className={`pb-3 text-sm font-semibold transition border-b-2 flex items-center gap-2 whitespace-nowrap ${
            activeTab === "listings"
              ? "border-campus-primary text-campus-primary"
              : "border-transparent text-campus-muted hover:text-campus-text"
          }`}
        >
          <List className="w-4 h-4" />
          <span>My Listings ({listings.length})</span>
        </button>

        <button
          onClick={() => { setActiveTab("received-enquiries"); setEditingProduct(null); }}
          className={`pb-3 text-sm font-semibold transition border-b-2 flex items-center gap-2 whitespace-nowrap relative ${
            activeTab === "received-enquiries"
              ? "border-campus-primary text-campus-primary"
              : "border-transparent text-campus-muted hover:text-campus-text"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Received Offers ({receivedEnquiries.length})</span>
          {receivedEnquiries.filter((e) => e.status === "Pending").length > 0 && (
            <span className="w-2 h-2 rounded-full bg-campus-danger" />
          )}
        </button>

        {/* 3rd Tab: My Sent Offers (as Buyer) */}
        <button
          onClick={() => { setActiveTab("sent-offers"); setEditingProduct(null); }}
          className={`pb-3 text-sm font-semibold transition border-b-2 flex items-center gap-2 whitespace-nowrap ${
            activeTab === "sent-offers"
              ? "border-campus-primary text-campus-primary"
              : "border-transparent text-campus-muted hover:text-campus-text"
          }`}
        >
          <Send className="w-4 h-4" />
          <span>My Sent Offers ({sentOffers.length})</span>
        </button>
      </div>

      {/* Editing Modal / View */}
      {editingProduct && (
        <div className="p-6 bg-campus-surface rounded-3xl border border-campus-border shadow-md space-y-6">
          <div className="flex items-center justify-between border-b border-campus-border pb-4">
            <h2 className="text-xl font-bold text-campus-text">Edit Listing: {editingProduct.name}</h2>
            <button
              onClick={() => setEditingProduct(null)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-campus-border hover:bg-campus-bg"
            >
              Cancel Edit
            </button>
          </div>
          <ProductForm
            initialData={editingProduct}
            isEdit={true}
            productId={editingProduct._id}
          />
        </div>
      )}

      {/* Tab 1: Listings */}
      {activeTab === "listings" && !editingProduct && (
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-16 text-campus-muted">Loading your listings...</div>
          ) : listings.length === 0 ? (
            <div className="text-center py-16 px-4 bg-campus-surface rounded-3xl border border-dashed border-campus-border">
              <List className="w-12 h-12 mx-auto text-campus-muted mb-3" />
              <h3 className="text-lg font-bold text-campus-text">No listings yet</h3>
              <p className="text-sm text-campus-muted mt-1 mb-6">
                You haven't listed any items for sale under {currentUser?.email}.
              </p>
              <Link
                href="/sell"
                className="px-5 py-2.5 rounded-xl bg-campus-primary text-white text-sm font-medium hover:bg-campus-primary-hover transition inline-flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Post Your First Item</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {listings.map((item) => (
                <div
                  key={item._id}
                  className="bg-campus-surface p-4 sm:p-5 rounded-2xl border border-campus-border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  {/* Left: Thumbnail & Details */}
                  <div className="flex items-center gap-4">
                    <img
                      src={item.images?.[0] || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover border border-campus-border shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase text-campus-primary bg-campus-primary-light px-2 py-0.5 rounded">
                          {item.category}
                        </span>
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          item.status === "Available"
                            ? "bg-green-100 text-green-800"
                            : item.status === "Reserved"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-rose-100 text-rose-800"
                        }`}>
                          {item.status}
                        </span>
                        {!item.isActive && (
                          <span className="text-[11px] font-medium text-campus-muted bg-gray-100 px-2 py-0.5 rounded">
                            Hidden
                          </span>
                        )}
                      </div>
                      <Link href={`/marketplace/${item._id}`} className="font-bold text-campus-text hover:text-campus-primary transition line-clamp-1">
                        {item.name}
                      </Link>
                      <p className="text-sm font-bold text-campus-primary">
                        ₹{Number(item.price || 0).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex flex-wrap items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-campus-border">
                    {/* Status dropdown */}
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-campus-muted font-medium">Status:</span>
                      <select
                        aria-label="Listing Status"
                        value={item.status}
                        onChange={(e) => handleStatusChange(item._id, e.target.value)}
                        className="px-2.5 py-1.5 bg-campus-bg rounded-lg border border-campus-border text-xs font-semibold text-campus-text focus:outline-none focus:ring-1 focus:ring-campus-primary"
                      >
                        <option value="Available">Available</option>
                        <option value="Reserved">Reserved</option>
                        <option value="Sold">Sold</option>
                      </select>
                    </div>

                    {/* Visibility toggle */}
                    <button
                      onClick={() => handleToggleActive(item._id, item.isActive)}
                      className="p-2 rounded-lg border border-campus-border hover:bg-campus-bg text-campus-text transition text-xs font-medium flex items-center gap-1"
                      title={item.isActive ? "Hide from public marketplace" : "Make visible in marketplace"}
                    >
                      {item.isActive ? <Eye className="w-4 h-4 text-campus-success" /> : <EyeOff className="w-4 h-4 text-campus-muted" />}
                    </button>

                    {/* Edit button */}
                    <button
                      onClick={() => setEditingProduct(item)}
                      className="px-3 py-1.5 rounded-lg bg-campus-primary-light text-campus-primary text-xs font-semibold hover:bg-campus-primary hover:text-white transition flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    {/* Delete button */}
                    <button
                      onClick={() => handleDeleteProduct(item._id)}
                      className="p-2 rounded-lg bg-rose-50 text-campus-danger hover:bg-campus-danger hover:text-white transition"
                      title="Delete Listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Received Enquiries & Offers (Seller View) */}
      {activeTab === "received-enquiries" && !editingProduct && (
        <div className="space-y-4">
          {receivedEnquiries.length === 0 ? (
            <div className="text-center py-16 px-4 bg-campus-surface rounded-3xl border border-dashed border-campus-border">
              <MessageSquare className="w-12 h-12 mx-auto text-campus-muted mb-3" />
              <h3 className="text-lg font-bold text-campus-text">No received enquiries yet</h3>
              <p className="text-sm text-campus-muted mt-1">
                When campus buyers contact you about your items, their messages and price offers will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {receivedEnquiries.map((enq) => (
                <div
                  key={enq._id}
                  className="bg-campus-surface p-5 rounded-2xl border border-campus-border shadow-sm space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-campus-border pb-3">
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-semibold uppercase text-campus-muted">
                        Inquiry for: <strong className="text-campus-text">{enq.productId?.name || "Campus Item"}</strong>
                      </span>
                      <div className="flex items-center gap-2 text-xs text-campus-muted">
                        <span className="font-semibold text-campus-text">{enq.buyerName}</span>
                        <span>({enq.buyerEmail})</span>
                        <span>•</span>
                        <span>{new Date(enq.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                      </div>
                    </div>

                    {/* Offer badge & status */}
                    <div className="flex items-center gap-2">
                      {enq.offerPrice && (
                        <div className="px-3 py-1 bg-green-50 border border-green-200 rounded-lg text-xs font-bold text-campus-success flex items-center gap-1">
                          <span>Offered: ₹{enq.offerPrice}</span>
                        </div>
                      )}
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        enq.status === "Accepted"
                          ? "bg-green-100 text-green-800"
                          : enq.status === "Rejected"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-amber-100 text-amber-800"
                      }`}>
                        {enq.status}
                      </span>
                    </div>
                  </div>

                  {/* Message body */}
                  <p className="text-sm text-campus-text bg-campus-bg p-3.5 rounded-xl leading-relaxed">
                    "{enq.message}"
                  </p>

                  {/* Action buttons */}
                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={`mailto:${enq.buyerEmail}?subject=Re: Your enquiry for ${encodeURIComponent(enq.productId?.name || "CampusMart listing")}`}
                      className="text-xs font-semibold text-campus-primary hover:underline flex items-center gap-1"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Reply via Email ({enq.buyerEmail})</span>
                    </a>

                    <div className="flex items-center gap-2">
                      {enq.status !== "Accepted" && (
                        <button
                          onClick={() => handleEnquiryStatus(enq._id, "Accepted")}
                          className="px-3 py-1.5 rounded-lg bg-campus-success text-white text-xs font-semibold hover:opacity-90 transition flex items-center gap-1"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Accept Offer</span>
                        </button>
                      )}
                      {enq.status !== "Rejected" && (
                        <button
                          onClick={() => handleEnquiryStatus(enq._id, "Rejected")}
                          className="px-3 py-1.5 rounded-lg bg-rose-50 text-campus-danger text-xs font-semibold hover:bg-campus-danger hover:text-white transition flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Decline</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: My Sent Offers (Buyer View) */}
      {activeTab === "sent-offers" && !editingProduct && (
        <div className="space-y-4">
          {sentOffers.length === 0 ? (
            <div className="text-center py-16 px-4 bg-campus-surface rounded-3xl border border-dashed border-campus-border">
              <Send className="w-12 h-12 mx-auto text-campus-muted mb-3" />
              <h3 className="text-lg font-bold text-campus-text">No offers sent yet</h3>
              <p className="text-sm text-campus-muted mt-1 mb-6">
                You haven't submitted any enquiries or price counter-offers yet.
              </p>
              <Link
                href="/marketplace"
                className="px-5 py-2.5 rounded-xl bg-campus-primary text-white text-sm font-medium hover:bg-campus-primary-hover transition inline-flex items-center gap-2"
              >
                <span>Browse Marketplace</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {sentOffers.map((enq) => {
                const prod = enq.productId;
                return (
                  <div
                    key={enq._id}
                    className="bg-campus-surface p-5 rounded-2xl border border-campus-border shadow-sm space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-campus-border pb-3">
                      <div className="flex items-center gap-3">
                        {prod?.images?.[0] && (
                          <img
                            src={prod.images[0]}
                            alt=""
                            className="w-14 h-14 rounded-xl object-cover border border-campus-border shrink-0"
                          />
                        )}
                        <div>
                          <Link
                            href={`/marketplace/${prod?._id || enq.productId}`}
                            className="font-bold text-campus-text hover:text-campus-primary transition line-clamp-1 flex items-center gap-1"
                          >
                            <span>{prod?.name || "Campus Listing"}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-campus-muted" />
                          </Link>
                          <div className="text-xs text-campus-muted flex items-center gap-2 mt-0.5">
                            <span>Seller: <strong>{prod?.sellerName || "Campus Peer"}</strong></span>
                            {prod?.location && <span>• {prod.location}</span>}
                          </div>
                        </div>
                      </div>

                      {/* Status indicator */}
                      <div className="flex items-center gap-2">
                        {enq.offerPrice && (
                          <span className="text-xs font-bold text-campus-text bg-campus-bg px-2.5 py-1 rounded-lg border border-campus-border">
                            Your Offer: ₹{enq.offerPrice}
                          </span>
                        )}
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          enq.status === "Accepted"
                            ? "bg-green-100 text-green-800 border border-green-200"
                            : enq.status === "Rejected"
                            ? "bg-rose-100 text-rose-800 border border-rose-200"
                            : "bg-amber-100 text-amber-800 border border-amber-200"
                        }`}>
                          {enq.status === "Accepted" ? "🎉 Offer Accepted!" : enq.status === "Rejected" ? "Offer Declined" : "Pending Seller Review"}
                        </span>
                      </div>
                    </div>

                    {/* Message Details */}
                    <div className="bg-campus-bg p-3.5 rounded-xl space-y-2">
                      <p className="text-xs font-medium text-campus-muted">Your message to seller:</p>
                      <p className="text-sm text-campus-text">"{enq.message}"</p>
                    </div>

                    {/* Buyer Action / Notification */}
                    {enq.status === "Accepted" && (
                      <div className="bg-green-50 p-3 rounded-xl border border-green-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-green-900">
                        <span>Great news! The seller accepted your offer. Reach out to coordinate campus meetup.</span>
                        {prod?.sellerEmail && (
                          <a
                            href={`mailto:${prod.sellerEmail}?subject=CampusMart: Completing purchase for ${encodeURIComponent(prod.name)}`}
                            className="px-3 py-1.5 rounded-lg bg-green-700 text-white font-semibold hover:bg-green-800 transition shrink-0 inline-flex items-center gap-1.5"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Email Seller ({prod.sellerEmail})</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
