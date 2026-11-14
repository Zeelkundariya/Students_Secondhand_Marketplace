import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "../../../../lib/mongodb";
import Enquiry from "../../../../models/Enquiry";

// PATCH /api/enquiries/[id] – Update enquiry status (Pending, Accepted, Rejected)
export async function PATCH(request, { params }) {
  try {
    await connectToDatabase();
    const { id } = params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid enquiry ID format" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { status } = body;

    if (!["Pending", "Accepted", "Rejected"].includes(status)) {
      return NextResponse.json(
        { success: false, error: "Invalid status value. Must be Pending, Accepted, or Rejected" },
        { status: 400 }
      );
    }

    const updatedEnquiry = await Enquiry.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    );

    if (!updatedEnquiry) {
      return NextResponse.json(
        { success: false, error: "Enquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Enquiry offer marked as ${status}`,
      data: updatedEnquiry,
    });
  } catch (error) {
    console.error("PATCH /api/enquiries/[id] error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update enquiry status" },
      { status: 500 }
    );
  }
}
