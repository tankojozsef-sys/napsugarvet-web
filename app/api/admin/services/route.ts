import { NextResponse } from "next/server"
import { isAuthenticated } from "@/lib/auth"
import { services } from "@/lib/data/services"

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  return NextResponse.json(services)
}
