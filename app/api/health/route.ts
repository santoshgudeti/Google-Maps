import { NextResponse } from "next/server"
import connectDB from "@/app/lib/db"

/**
 * Health check endpoint
 * Tests database connectivity
 */
export async function GET() {
  try {
    await connectDB()
    return NextResponse.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      database: "connected",
    })
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        timestamp: new Date().toISOString(),
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
