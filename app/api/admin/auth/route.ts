import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getAdminCredentials, COOKIE_NAME, SESSION_VALUE } from "@/lib/auth"

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json()
    const credentials = getAdminCredentials()

    if (username === credentials.username && password === credentials.password) {
      const cookieStore = await cookies()
      cookieStore.set(COOKIE_NAME, SESSION_VALUE, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      })
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 })
  }
}

export async function DELETE() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
  return NextResponse.json({ success: true })
}
