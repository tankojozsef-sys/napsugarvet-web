"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, FileText, Settings, Newspaper, Phone, Layout,
  LogOut, ExternalLink
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard", exact: true },
  { href: "/admin/tartalom", icon: Layout, label: "Tartalom" },
  { href: "/admin/szolgaltatasok", icon: FileText, label: "Szolgáltatások" },
  { href: "/admin/blog", icon: Newspaper, label: "Blog" },
  { href: "/admin/kapcsolat", icon: Phone, label: "Kapcsolat" },
  { href: "/admin/beallitasok", icon: Settings, label: "Beállítások" },
]

export function AdminSidebar() {
  const pathname = usePathname()

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" })
    window.location.href = "/admin/login"
  }

  return (
    <aside className="w-64 bg-[#1F2937] text-white flex flex-col min-h-screen shrink-0 hidden lg:flex">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F4A442] flex items-center justify-center text-white font-bold text-lg">
            N
          </div>
          <div>
            <div className="font-bold text-sm">Napsugár Vet</div>
            <div className="text-xs text-gray-400">Admin felület</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                isActive
                  ? "bg-[#F4A442] text-white"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-white/10 space-y-1">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-all"
        >
          <ExternalLink className="h-5 w-5" />
          Webhely megtekintése
        </a>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition-all"
        >
          <LogOut className="h-5 w-5" />
          Kijelentkezés
        </button>
      </div>
    </aside>
  )
}
