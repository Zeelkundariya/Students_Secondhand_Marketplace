/**
 * Mongoose Schema for Saved Items (Wishlist)
 * Maps a student's campus email to a bookmarked product reference
 */

import mongoose from "mongoose";

const FavoriteSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: [true, "User email is required"],
    trim: true,
    lowercase: true,
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: [true, "Product reference is required"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Ensure a user cannot favorite the same product twice
FavoriteSchema.index({ userEmail: 1, productId: 1 }, { unique: true });

const Favorite = mongoose.models.Favorite || mongoose.model("Favorite", FavoriteSchema);

export default Favorite;
