import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "../../../../lib/mongodb";
import Product from "../../../../models/Product";
import Favorite from "../../../../models/Favorite";
import Enquiry from "../../../../models/Enquiry";
import { MemoryStore } from "../../../../lib/memoryStore";

// GET /api/products/[id]
export async function GET(request, { params }) {
  const { id } = params;

  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const memoryProd = MemoryStore.getProductById(id);
      if (memoryProd) return NextResponse.json({ success: true, data: memoryProd });
      return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
    }

    await connectToDatabase();
    const product = await Product.findById(id).lean();

    if (!product) {
      const memoryProd = MemoryStore.getProductById(id);
      if (memoryProd) return NextResponse.json({ success: true, data: memoryProd });
      return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: product });
  } catch (error) {
    const memoryProd = MemoryStore.getProductById(id);
    if (memoryProd) return NextResponse.json({ success: true, data: memoryProd });
    return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
  }
}

// PUT /api/products/[id]
export async function PUT(request, { params }) {
  const { id } = params;
  const body = await request.json();

  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const updated = MemoryStore.updateProduct(id, body);
      if (updated) return NextResponse.json({ success: true, message: "Updated", data: updated });
      return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
    }

    await connectToDatabase();
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      const updated = MemoryStore.updateProduct(id, body);
      if (updated) return NextResponse.json({ success: true, message: "Updated", data: updated });
      return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Product updated", data: updatedProduct });
  } catch (error) {
    const updated = MemoryStore.updateProduct(id, body);
    if (updated) return NextResponse.json({ success: true, message: "Updated", data: updated });
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

// DELETE /api/products/[id]
export async function DELETE(request, { params }) {
  const { id } = params;

  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const deleted = MemoryStore.deleteProduct(id);
      return NextResponse.json({ success: true, message: "Product deleted" });
    }

    await connectToDatabase();
    await Product.findByIdAndDelete(id);
    await Promise.all([
      Favorite.deleteMany({ productId: id }),
      Enquiry.deleteMany({ productId: id }),
    ]);

    return NextResponse.json({ success: true, message: "Product deleted" });
  } catch (error) {
    MemoryStore.deleteProduct(id);
    return NextResponse.json({ success: true, message: "Product deleted" });
  }
}
