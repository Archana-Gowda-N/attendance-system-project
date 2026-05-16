import { type NextRequest, NextResponse } from "next/server"
import crypto from "crypto"

// Mock database connection (in production, use actual database)
const users: Record<string, any> = {
  admin: {
    id: 1,
    username: "admin",
    role: "admin",
    first_name: "Admin",
    last_name: "User",
    password_hash: "e4d909c290d0fb1ca068ffaddf22cbd0",
  },
  faculty1: {
    id: 2,
    username: "faculty1",
    role: "faculty",
    first_name: "Dr. Rajesh",
    last_name: "Sharma",
    password_hash: "f3d789c290d0fb1ca068ffaddf22cbd1",
  },
  student1: {
    id: 5,
    username: "student1",
    role: "student",
    first_name: "Ankit",
    last_name: "Singh",
    password_hash: "g4d909c290d0fb1ca068ffaddf22cbd2",
  },
}

function hashPassword(password: string): string {
  return crypto.createHash("md5").update(password).digest("hex")
}

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    if (!username || !password) {
      return NextResponse.json({ message: "Username and password are required" }, { status: 400 })
    }

    const user = users[username as keyof typeof users]
    if (!user) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })
    }

    // For demo purposes, just check if password matches expected pattern
    // In production, use proper bcrypt comparison
    const isValidPassword =
      (password === "admin123" && username === "admin") ||
      (password === "faculty123" && username.startsWith("faculty")) ||
      (password === "student123" && username.startsWith("student"))

    if (!isValidPassword) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })
    }

    // Create a mock JWT token
    const token = crypto.randomBytes(32).toString("hex")

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        first_name: user.first_name,
        last_name: user.last_name,
      },
    })
  } catch (error) {
    return NextResponse.json({ message: "An error occurred" }, { status: 500 })
  }
}
