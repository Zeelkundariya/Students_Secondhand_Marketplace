/**
 * Mongoose Schema for CampusMart Enquiries & Peer Offers
 * Stores buyer messages, offer prices in ₹, and status (Pending, Accepted, Rejected)
 */

import mongoose from "mongoose";

const EnquirySchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: [true, "Product ID is required"],
  },
  buyerName: {
    type: String,
    required: [true, "Buyer name is required"],
    trim: true,
  },
  buyerEmail: {
    type: String,
    required: [true, "Buyer email is required"],
    trim: true,
    lowercase: true,
  },
  message: {
    type: String,
    required: [true, "Message is required"],
    trim: true,
    maxlength: [1000, "Message cannot exceed 1000 characters"],
  },
  offerPrice: {
    type: Number,
    default: null,
    min: [0, "Offer price cannot be negative"],
  },
  status: {
    type: String,
    enum: ["Pending", "Accepted", "Rejected"],
    default: "Pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Enquiry = mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);

export default Enquiry;
