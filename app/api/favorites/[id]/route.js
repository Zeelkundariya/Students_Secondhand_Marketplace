import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "../../../../lib/mongodb";
import Favorite from "../../../../models/Favorite";
import { MemoryStore } from "../../../../lib/memoryStore";

// DELETE /api/favorites/[id]
export async function DELETE(request, { params }) {
  const { id } = params;
  const { searchParams } = new URL(request.url);
  const userEmail = searchParams.get("userEmail");

  try {
    if (!mongoose.Types.ObjectId.isValid(id) || !userEmail) {
      MemoryStore.removeFavorite(userEmail || "", id);
      return NextResponse.json({ success: true, message: "Removed from favorites" });
    }

    await connectToDatabase();
    await Favorite.findOneAndDelete({
      userEmail: userEmail.toLowerCase(),
      $or: [{ _id: id }, { productId: id }],
    });

    return NextResponse.json({ success: true, message: "Removed from favorites" });
  } catch (error) {
    MemoryStore.removeFavorite(userEmail || "", id);
    return NextResponse.json({ success: true, message: "Removed from favorites" });
  }
}
