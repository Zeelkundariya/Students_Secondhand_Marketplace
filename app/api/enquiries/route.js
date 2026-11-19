import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "../../../lib/mongodb";
import Enquiry from "../../../models/Enquiry";
import Product from "../../../models/Product";
import { MemoryStore } from "../../../lib/memoryStore";

/**
 * GET /api/enquiries
 * Retrieves enquiries filtered by:
 * - sellerEmail: enquiries received for listings owned by this seller
 * - buyerEmail: enquiries submitted by this student buyer (to track sent offers)
 * - productId: enquiries specific to a single product listing
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const sellerEmail = searchParams.get("sellerEmail");
  const buyerEmail = searchParams.get("buyerEmail");
  const productId = searchParams.get("productId");

  try {
    await connectToDatabase();
    const filter = {};

    if (productId) {
      filter.productId = productId;
    }

    // Filter offers sent by buyer
    if (buyerEmail) {
      filter.buyerEmail = buyerEmail.toLowerCase();
    }

    // Filter offers received by seller across all their listings
    if (sellerEmail) {
      const sellerProducts = await Product.find({ sellerEmail: sellerEmail.toLowerCase() }).select("_id");
      filter.productId = { $in: sellerProducts.map((p) => p._id) };
    }

    const enquiries = await Enquiry.find(filter)
      .populate("productId", "name price images sellerName sellerEmail status location")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, count: enquiries.length, data: enquiries });
  } catch (error) {
    // Memory store fallback
    const memoryEnqs = MemoryStore.getEnquiries(sellerEmail, buyerEmail);
    return NextResponse.json({ success: true, count: memoryEnqs.length, data: memoryEnqs });
  }
}

/**
 * POST /api/enquiries
 * Submits a new enquiry or counter-offer for a campus product.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { productId, buyerName, buyerEmail, message, offerPrice } = body;

    // Required fields check
    if (!productId || !buyerName || !buyerEmail || !message) {
      return NextResponse.json({ success: false, error: "Please fill in all required fields" }, { status: 400 });
    }

    try {
      if (!mongoose.Types.ObjectId.isValid(productId)) {
        const memoryEnq = MemoryStore.createEnquiry({ productId, buyerName, buyerEmail, message, offerPrice });
        return NextResponse.json({ success: true, message: "Enquiry submitted", data: memoryEnq }, { status: 201 });
      }

      await connectToDatabase();
      const product = await Product.findById(productId);

      // Business rule: student cannot negotiate on their own listing
      if (product && product.sellerEmail.toLowerCase() === buyerEmail.trim().toLowerCase()) {
        return NextResponse.json({ success: false, error: "You cannot enquire on your own listing" }, { status: 400 });
      }

      const enquiry = await Enquiry.create({
        productId,
        buyerName: buyerName.trim(),
        buyerEmail: buyerEmail.trim().toLowerCase(),
        message: message.trim(),
        offerPrice: offerPrice ? Number(offerPrice) : null,
      });

      return NextResponse.json({ success: true, message: "Enquiry submitted", data: enquiry }, { status: 201 });
    } catch (dbErr) {
      const memoryEnq = MemoryStore.createEnquiry({ productId, buyerName, buyerEmail, message, offerPrice });
      return NextResponse.json({ success: true, message: "Enquiry submitted", data: memoryEnq }, { status: 201 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
