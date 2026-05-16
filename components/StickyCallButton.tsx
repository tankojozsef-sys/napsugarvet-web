"use client"

import { Phone } from "lucide-react"
import { siteConfig } from "@/lib/data/settings"

export function StickyCallButton() {
  return (
    <a
      href={`tel:${siteConfig.phoneRaw}`}
      className="fixed bottom-6 right-6 z-50 lg:hidden flex items-center gap-2 bg-[#F4A442] hover:bg-[#E8902B] text-white px-5 py-3 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95"
      aria-label="Hívjon most"
    >
      <Phone className="h-5 w-5" />
      <span className="font-semibold text-sm">Hívjon most</span>
    </a>
  )
}
