import { NextRequest, NextResponse } from "next/server"
import { isAuthenticated } from "@/lib/auth"
import { readJsonFile, writeJsonFile } from "@/lib/content"

type ContentType = "hero" | "faq" | "testimonials" | "settings"

const fileMap: Record<ContentType, string> = {
  hero: "hero.json",
  faq: "faq.json",
  testimonials: "testimonials.json",
  settings: "settings.json",
}

export async function GET(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const type = searchParams.get("type") as ContentType

  if (!type || !fileMap[type]) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 })
  }

  try {
    const data = readJsonFile(fileMap[type])
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { type, data } = await req.json()

    if (!type || !fileMap[type as ContentType]) {
      return NextResponse.json({ error: "Invalid type" }, { status: 400 })
    }

    writeJsonFile(fileMap[type as ContentType], data)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Failed to save" }, { status: 500 })
  }
}
