import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "../../../lib/mongodb";
import Enquiry from "../../../models/Enquiry";
import Product from "../../../models/Product";

// GET /api/enquiries (by sellerEmail, buyerEmail, or productId)
export async function GET(request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const sellerEmail = searchParams.get("sellerEmail");
    const buyerEmail = searchParams.get("buyerEmail");
    const productId = searchParams.get("productId");

    const filter = {};

    if (productId) {
      if (!mongoose.Types.ObjectId.isValid(productId)) {
        return NextResponse.json(
          { success: false, error: "Invalid productId" },
          { status: 400 }
        );
      }
      filter.productId = productId;
    }

    if (buyerEmail) {
      filter.buyerEmail = buyerEmail.toLowerCase();
    }

    // If querying by sellerEmail, find products owned by that seller first
    if (sellerEmail) {
      const sellerProducts = await Product.find({
        sellerEmail: sellerEmail.toLowerCase(),
      }).select("_id");
      const productIds = sellerProducts.map((p) => p._id);
      filter.productId = { $in: productIds };
    }

    const enquiries = await Enquiry.find(filter)
      .populate("productId", "name price images sellerName sellerEmail status")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    console.error("GET /api/enquiries error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch enquiries" },
      { status: 500 }
    );
  }
}

// POST /api/enquiries
export async function POST(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const { productId, buyerName, buyerEmail, message, offerPrice } = body;

    if (!productId || !buyerName || !buyerEmail || !message) {
      return NextResponse.json(
        {
          success: false,
          error: "Please fill in all required fields (productId, buyerName, buyerEmail, message)",
        },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { success: false, error: "Invalid productId format" },
        { status: 400 }
      );
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return NextResponse.json(
        { success: false, error: "Product does not exist" },
        { status: 404 }
      );
    }

    // Prevent seller from enquiring on their own product
    if (product.sellerEmail.toLowerCase() === buyerEmail.trim().toLowerCase()) {
      return NextResponse.json(
        { success: false, error: "You cannot submit an enquiry on your own listing" },
        { status: 400 }
      );
    }

    const enquiry = await Enquiry.create({
      productId,
      buyerName: buyerName.trim(),
      buyerEmail: buyerEmail.trim().toLowerCase(),
      message: message.trim(),
      offerPrice: offerPrice ? Number(offerPrice) : null,
      status: "Pending",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully to seller",
        data: enquiry,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/enquiries error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to submit enquiry" },
      { status: 400 }
    );
  }
}
