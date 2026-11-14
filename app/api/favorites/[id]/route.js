import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "../../../../lib/mongodb";
import Favorite from "../../../../models/Favorite";

// DELETE /api/favorites/[id] (can be either Favorite._id or Product._id with ?userEmail=...)
export async function DELETE(request, { params }) {
  try {
    await connectToDatabase();
    const { id } = params;
    const { searchParams } = new URL(request.url);
    const userEmail = searchParams.get("userEmail");

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid ID format" },
        { status: 400 }
      );
    }

    let deleted;
    if (userEmail) {
      // Delete by productId and userEmail
      deleted = await Favorite.findOneAndDelete({
        userEmail: userEmail.toLowerCase(),
        $or: [{ _id: id }, { productId: id }],
      });
    } else {
      // Delete directly by favorite id
      deleted = await Favorite.findByIdAndDelete(id);
    }

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Favorite item not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Removed from favorites",
    });
  } catch (error) {
    console.error("DELETE /api/favorites/[id] error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to remove favorite" },
      { status: 500 }
    );
  }
}
