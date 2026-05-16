"use client"

import { usePathname } from "next/navigation"
import { Bell } from "lucide-react"

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/tartalom": "Tartalom szerkesztő",
  "/admin/szolgaltatasok": "Szolgáltatások",
  "/admin/blog": "Blog bejegyzések",
  "/admin/blog/uj": "Új blog bejegyzés",
  "/admin/kapcsolat": "Kapcsolati adatok",
  "/admin/beallitasok": "Beállítások",
}

export function AdminHeader() {
  const pathname = usePathname()

  const getTitle = () => {
    if (pageTitles[pathname]) return pageTitles[pathname]
    if (pathname.startsWith("/admin/blog/") && pathname !== "/admin/blog/uj") {
      return "Blog bejegyzés szerkesztése"
    }
    return "Admin"
  }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold text-gray-900">{getTitle()}</h1>
      <div className="flex items-center gap-3">
        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
          <Bell className="h-5 w-5" />
        </button>
        <div className="w-8 h-8 rounded-full bg-[#F4A442] flex items-center justify-center text-white text-sm font-bold">
          A
        </div>
      </div>
    </header>
  )
}
