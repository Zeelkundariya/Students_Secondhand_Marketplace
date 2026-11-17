import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "../../../lib/mongodb";
import Favorite from "../../../models/Favorite";
import Product from "../../../models/Product";
import { MemoryStore } from "../../../lib/memoryStore";

// GET /api/favorites?userEmail=...
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userEmail = searchParams.get("userEmail");

  if (!userEmail) {
    return NextResponse.json({ success: false, error: "userEmail is required" }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const favorites = await Favorite.find({ userEmail: userEmail.toLowerCase() })
      .populate("productId")
      .sort({ createdAt: -1 })
      .lean();

    const validFavorites = favorites.filter((fav) => fav.productId && fav.productId.isActive !== false);

    return NextResponse.json({
      success: true,
      count: validFavorites.length,
      data: validFavorites,
    });
  } catch (error) {
    const memoryFavs = MemoryStore.getFavorites(userEmail);
    return NextResponse.json({
      success: true,
      count: memoryFavs.length,
      data: memoryFavs,
    });
  }
}

// POST /api/favorites
export async function POST(request) {
  try {
    const body = await request.json();
    const { userEmail, productId } = body;

    if (!userEmail || !productId) {
      return NextResponse.json({ success: false, error: "userEmail and productId are required" }, { status: 400 });
    }

    try {
      if (!mongoose.Types.ObjectId.isValid(productId)) {
        const memoryFav = MemoryStore.addFavorite(userEmail, productId);
        return NextResponse.json({ success: true, message: "Added to favorites", data: memoryFav }, { status: 201 });
      }

      await connectToDatabase();
      const existing = await Favorite.findOne({ userEmail: userEmail.toLowerCase(), productId });
      if (existing) {
        return NextResponse.json({ success: true, message: "Already in favorites", data: existing });
      }

      const favorite = await Favorite.create({ userEmail: userEmail.toLowerCase(), productId });
      return NextResponse.json({ success: true, message: "Added to favorites", data: favorite }, { status: 201 });
    } catch (dbErr) {
      const memoryFav = MemoryStore.addFavorite(userEmail, productId);
      return NextResponse.json({ success: true, message: "Added to favorites", data: memoryFav }, { status: 201 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
