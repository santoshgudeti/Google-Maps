import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/app/lib/db"
import Address from "@/app/models/Address"
import { addressFormSchema } from "@/app/lib/validation"

// Update an address
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()

    const body = await req.json()
    const userId = req.headers.get("x-user-id") || "demo-user"

    // Validate input
    const validation = addressFormSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json({ error: "Invalid address data", details: validation.error }, { status: 400 })
    }

    // Find and update address
    const address = await Address.findOneAndUpdate({ _id: params.id, userId }, validation.data, { new: true })

    if (!address) {
      return NextResponse.json({ error: "Address not found" }, { status: 404 })
    }

    return NextResponse.json(address)
  } catch (error) {
    console.error("PUT /api/user/addresses/[id] error:", error)
    return NextResponse.json({ error: "Failed to update address" }, { status: 500 })
  }
}

// Delete an address (soft delete)
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  console.log("DELETE request received for address ID:", params.id);
  try {
    await connectDB()

    const userId = req.headers.get("x-user-id") || "demo-user"
    console.log("User ID:", userId);

    const address = await Address.findOneAndUpdate({ _id: params.id, userId }, { isDeleted: true }, { new: true })
    console.log("Address found:", address);

    if (!address) {
      console.log("Address not found for ID:", params.id);
      return NextResponse.json({ error: "Address not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("DELETE /api/user/addresses/[id] error:", error)
    return NextResponse.json({ error: "Failed to delete address" }, { status: 500 })
  }
}
