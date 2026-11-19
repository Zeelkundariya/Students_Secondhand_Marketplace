import { NextResponse } from "next/server";
import connectToDatabase from "../../../lib/mongodb";
import Product from "../../../models/Product";
import { MemoryStore } from "../../../lib/memoryStore";

/**
 * GET /api/products
 * Fetches product listings with support for:
 * - Search keyword (matches title, description, or campus location)
 * - Category filter (Books, Electronics, Furniture, Stationery, Other)
 * - Condition filter (New, Like New, Good, Fair)
 * - Price range (minPrice, maxPrice)
 * - Sorting (newest, lowest price, highest price, oldest)
 * - Seller filter (sellerEmail)
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category");
  const condition = searchParams.get("condition");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const sort = searchParams.get("sort") || "newest";
  const sellerEmail = searchParams.get("sellerEmail");
  const status = searchParams.get("status");

  try {
    // 1. Establish cached MongoDB connection
    await connectToDatabase();

    // 2. Build MongoDB query filter
    const filter = {};

    // By default, public marketplace only shows active listings
    if (!sellerEmail) filter.isActive = true;

    // Filter by seller (used in seller dashboard or seller profile view)
    if (sellerEmail) filter.sellerEmail = sellerEmail.toLowerCase();

    // Category and condition filters
    if (category && category !== "All") filter.category = category;
    if (condition && condition !== "All") filter.condition = condition;
    if (status && status !== "All") filter.status = status;

    // Numerical price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Case-insensitive text search across name, description, and location
    if (search.trim()) {
      filter.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } },
        { location: { $regex: search.trim(), $options: "i" } },
      ];
    }

    // 3. Determine sorting order
    let sortOption = { createdAt: -1 }; // default: newest first
    if (sort === "lowest") sortOption = { price: 1 };
    else if (sort === "highest") sortOption = { price: -1 };
    else if (sort === "oldest") sortOption = { createdAt: 1 };

    const products = await Product.find(filter).sort(sortOption).lean();

    return NextResponse.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    // Graceful fallback to memory store if MongoDB is not locally running
    const fallbackProducts = MemoryStore.getProducts(
      { search, category, condition, minPrice, maxPrice, sellerEmail, status },
      sort
    );
    return NextResponse.json({
      success: true,
      count: fallbackProducts.length,
      data: fallbackProducts,
      isFallback: true,
    });
  }
}

/**
 * POST /api/products
 * Creates a new product listing with full input validation.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name,
      description,
      price,
      originalPrice,
      category,
      condition,
      listingType,
      images,
      sellerName,
      sellerEmail,
      sellerPhone,
      location,
    } = body;

    // Server-side required field validation
    if (!name || !description || price === undefined || !category || !condition || !sellerName || !sellerEmail || !location) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide all required fields",
        },
        { status: 400 }
      );
    }

    const payload = {
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : null,
      category,
      condition,
      listingType: listingType || "For Sale",
      images: Array.isArray(images) && images.length > 0 ? images : ["https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80"],
      sellerName: sellerName.trim(),
      sellerEmail: sellerEmail.trim().toLowerCase(),
      sellerPhone: sellerPhone ? sellerPhone.trim() : "",
      location: location.trim(),
      status: "Available",
      isActive: true,
    };

    try {
      await connectToDatabase();
      const newProduct = await Product.create(payload);
      return NextResponse.json({ success: true, message: "Product created successfully", data: newProduct }, { status: 201 });
    } catch (dbErr) {
      // Memory store fallback
      const memoryProduct = MemoryStore.createProduct(payload);
      return NextResponse.json({ success: true, message: "Product created successfully", data: memoryProduct }, { status: 201 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message || "Failed to create product" }, { status: 400 });
  }
}
