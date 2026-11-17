import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "../../../../lib/mongodb";
import Enquiry from "../../../../models/Enquiry";
import { MemoryStore } from "../../../../lib/memoryStore";

// PATCH /api/enquiries/[id]
export async function PATCH(request, { params }) {
  const { id } = params;

  try {
    const body = await request.json();
    const { status } = body;

    if (!["Pending", "Accepted", "Rejected"].includes(status)) {
      return NextResponse.json({ success: false, error: "Invalid status value" }, { status: 400 });
    }

    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        const updated = MemoryStore.updateEnquiryStatus(id, status);
        return NextResponse.json({ success: true, message: `Offer marked as ${status}`, data: updated });
      }

      await connectToDatabase();
      const updatedEnquiry = await Enquiry.findByIdAndUpdate(id, { $set: { status } }, { new: true });
      if (!updatedEnquiry) {
        const updated = MemoryStore.updateEnquiryStatus(id, status);
        return NextResponse.json({ success: true, message: `Offer marked as ${status}`, data: updated });
      }

      return NextResponse.json({ success: true, message: `Offer marked as ${status}`, data: updatedEnquiry });
    } catch (dbErr) {
      const updated = MemoryStore.updateEnquiryStatus(id, status);
      return NextResponse.json({ success: true, message: `Offer marked as ${status}`, data: updated });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
