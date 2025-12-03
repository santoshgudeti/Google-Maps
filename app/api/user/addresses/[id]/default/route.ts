import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/app/lib/db"
import Address from "@/app/models/Address"

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()

    const userId = req.headers.get("x-user-id") || "demo-user"

    // Remove default from all other addresses
    await Address.updateMany({ userId }, { isDefault: false })

    // Set as default
    const address = await Address.findOneAndUpdate({ _id: params.id, userId }, { isDefault: true }, { new: true })

    if (!address) {
      return NextResponse.json({ error: "Address not found" }, { status: 404 })
    }

    return NextResponse.json(address)
  } catch (error) {
    console.error("PUT /api/user/addresses/[id]/default error:", error)
    return NextResponse.json({ error: "Failed to set default address" }, { status: 500 })
  }
}
