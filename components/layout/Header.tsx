"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, Phone, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { siteConfig } from "@/lib/data/settings"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Főoldal" },
  { href: "/szolgaltatasok", label: "Szolgáltatások" },
  { href: "/rolunk", label: "Rólunk" },
  { href: "/blog", label: "Blog" },
  { href: "/kapcsolat", label: "Kapcsolat" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur shadow-md"
          : "bg-[#FFFBF5]"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[#F4A442] flex items-center justify-center text-white font-bold text-lg group-hover:bg-[#E8902B] transition-colors">
              N
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-[#1F2937] text-lg leading-tight">
                Napsugár Vet
              </div>
              <div className="text-xs text-gray-500 leading-tight">
                Állatorvosi Rendelő
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-[#1F2937] hover:text-[#F4A442] rounded-lg hover:bg-[#F5EFE6] transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Phone */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-2 text-sm font-semibold text-[#F4A442] hover:text-[#E8902B] transition-colors"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
            <Button asChild size="sm">
              <Link href="/kapcsolat">Időpont foglalás</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="p-2 text-[#F4A442]"
              aria-label="Telefonhívás"
            >
              <Phone className="h-5 w-5" />
            </a>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button className="p-2 text-[#1F2937]" aria-label="Menü megnyitása">
                  {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle>Napsugár Vet</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-2 mt-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="px-4 py-3 text-base font-medium text-[#1F2937] hover:text-[#F4A442] hover:bg-[#F5EFE6] rounded-lg transition-all"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="mt-4 pt-4 border-t border-[#E5D9CC]">
                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      className="flex items-center gap-2 px-4 py-3 text-[#F4A442] font-semibold"
                    >
                      <Phone className="h-5 w-5" />
                      {siteConfig.phone}
                    </a>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
