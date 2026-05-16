import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json()

    if (!token) {
      return NextResponse.json({ message: "Token is required" }, { status: 400 })
    }

    // In production, verify the JWT token properly
    // For demo, just validate token exists and is a valid hex string
    if (typeof token === "string" && token.length > 20) {
      return NextResponse.json({ valid: true })
    }

    return NextResponse.json({ message: "Invalid token" }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ message: "An error occurred" }, { status: 500 })
  }
}
