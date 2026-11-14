import { NextResponse } from "next/server";
import connectToDatabase from "../../../lib/mongodb";
import Product from "../../../models/Product";

// GET /api/products
export async function GET(request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category");
    const condition = searchParams.get("condition");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort") || "newest";
    const sellerEmail = searchParams.get("sellerEmail");
    const status = searchParams.get("status");

    // Build query filter
    const filter = {};

    // Only show active products unless requested by seller
    if (!sellerEmail) {
      filter.isActive = true;
    }

    if (sellerEmail) {
      filter.sellerEmail = sellerEmail.toLowerCase();
    }

    if (category && category !== "All") {
      filter.category = category;
    }

    if (condition && condition !== "All") {
      filter.condition = condition;
    }

    if (status && status !== "All") {
      filter.status = status;
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (search.trim()) {
      filter.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } },
        { location: { $regex: search.trim(), $options: "i" } },
      ];
    }

    // Sort order
    let sortOption = { createdAt: -1 }; // default newest
    if (sort === "lowest") {
      sortOption = { price: 1 };
    } else if (sort === "highest") {
      sortOption = { price: -1 };
    } else if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    }

    const products = await Product.find(filter).sort(sortOption).lean();

    return NextResponse.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch products",
      },
      { status: 500 }
    );
  }
}

// POST /api/products
export async function POST(request) {
  try {
    await connectToDatabase();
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

    // Validation
    if (!name || !description || price === undefined || !category || !condition || !sellerName || !sellerEmail || !location) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide all required fields (name, description, price, category, condition, sellerName, sellerEmail, location)",
        },
        { status: 400 }
      );
    }

    const newProduct = await Product.create({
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
    });

    return NextResponse.json(
      {
        success: true,
        message: "Product created successfully",
        data: newProduct,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to create product",
      },
      { status: 400 }
    );
  }
}
