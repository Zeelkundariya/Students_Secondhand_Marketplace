import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "../../../lib/mongodb";
import Favorite from "../../../models/Favorite";
import Product from "../../../models/Product"; // ensure Product model is registered for populate

// GET /api/favorites?userEmail=...
export async function GET(request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const userEmail = searchParams.get("userEmail");

    if (!userEmail) {
      return NextResponse.json(
        { success: false, error: "userEmail query parameter is required" },
        { status: 400 }
      );
    }

    const favorites = await Favorite.find({ userEmail: userEmail.toLowerCase() })
      .populate("productId")
      .sort({ createdAt: -1 })
      .lean();

    // Filter out favorites whose products might have been deleted
    const validFavorites = favorites.filter((fav) => fav.productId && fav.productId.isActive !== false);

    return NextResponse.json({
      success: true,
      count: validFavorites.length,
      data: validFavorites,
    });
  } catch (error) {
    console.error("GET /api/favorites error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch favorites" },
      { status: 500 }
    );
  }
}

// POST /api/favorites
export async function POST(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const { userEmail, productId } = body;

    if (!userEmail || !productId) {
      return NextResponse.json(
        { success: false, error: "userEmail and productId are required" },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { success: false, error: "Invalid productId format" },
        { status: 400 }
      );
    }

    // Check if favorite already exists
    const existing = await Favorite.findOne({
      userEmail: userEmail.toLowerCase(),
      productId,
    });

    if (existing) {
      return NextResponse.json({
        success: true,
        message: "Product is already in favorites",
        data: existing,
      });
    }

    const favorite = await Favorite.create({
      userEmail: userEmail.toLowerCase(),
      productId,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Added to favorites",
        data: favorite,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/favorites error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to add favorite" },
      { status: 400 }
    );
  }
}
