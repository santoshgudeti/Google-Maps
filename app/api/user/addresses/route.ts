import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/app/lib/db"
import Address from "@/app/models/Address"
import { addressFormSchema } from "@/app/lib/validation"

// Get all addresses for a user
export async function GET(req: NextRequest) {
  try {
    await connectDB()

    // For demo: using a hardcoded userId. In production, extract from auth/JWT
    const userId = req.headers.get("x-user-id") || "demo-user"

    const addresses = await Address.find({ userId, isDeleted: false }).sort({
      isDefault: -1,
      createdAt: -1,
    })

    return NextResponse.json(addresses)
  } catch (error) {
    console.error("GET /api/user/addresses error:", error)
    return NextResponse.json({ error: "Failed to fetch addresses" }, { status: 500 })
  }
}

// Create a new address
export async function POST(req: NextRequest) {
  try {
    await connectDB()

    const body = await req.json()
    const userId = req.headers.get("x-user-id") || "demo-user"

    // Validate input
    const validation = addressFormSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json({ error: "Invalid address data", details: validation.error }, { status: 400 })
    }

    // Create address
    const address = await Address.create({
      userId,
      ...validation.data,
    })

    return NextResponse.json(address, { status: 201 })
  } catch (error) {
    console.error("POST /api/user/addresses error:", error)
    return NextResponse.json({ error: "Failed to create address" }, { status: 500 })
  }
}
